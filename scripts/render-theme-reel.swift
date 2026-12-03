import AVFoundation
import CoreImage
import Foundation

// Run from the site checkout. Pass a new output path so an interrupted encode
// cannot replace the working film. Only macOS system frameworks are required.
struct Reel: Decodable {
  struct Theme: Decodable { let id: String }
  let secondsPerTheme: Int
  let themes: [Theme]
}

struct RenderError: LocalizedError {
  let message: String
  var errorDescription: String? { message }
  init(_ message: String) { self.message = message }
}

func render(to destination: URL) throws {
  let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
  let data = try Data(contentsOf: root.appendingPathComponent("src/lib/theme-reel.json"))
  let reel = try JSONDecoder().decode(Reel.self, from: data)
  let size = CGSize(width: 1664, height: 992)
  let bounds = CGRect(origin: .zero, size: size)
  let framesPerSecond: Int32 = 24
  let framesPerTheme = reel.secondsPerTheme * Int(framesPerSecond)
  let wipeFrames = 24
  let matte = CIImage(color: CIColor(red: 7/255, green: 18/255, blue: 27/255)).cropped(to: bounds)
  let images = try reel.themes.map { theme -> CIImage in
    let url = root.appendingPathComponent("src/assets/themes/\(theme.id).webp")
    guard let image = CIImage(contentsOf: url) else { throw RenderError("Cannot read \(url.lastPathComponent)") }
    let scaled = image.transformed(by: CGAffineTransform(scaleX: size.width / image.extent.width, y: size.height / image.extent.height))
    return scaled.composited(over: matte)
  }
  guard !images.isEmpty, framesPerTheme > wipeFrames else { throw RenderError("Invalid reel timing or empty theme list") }

  let writer = try AVAssetWriter(outputURL: destination, fileType: .mp4)
  writer.shouldOptimizeForNetworkUse = true
  let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: Int(size.width), AVVideoHeightKey: Int(size.height),
    AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: 2_000_000, AVVideoAllowFrameReorderingKey: false]
  ])
  let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: Int(size.width), kCVPixelBufferHeightKey as String: Int(size.height)
  ])
  writer.add(input)
  guard writer.startWriting() else { throw writer.error ?? RenderError("Cannot start the H.264 encoder") }
  writer.startSession(atSourceTime: .zero)
  let context = CIContext()
  let colorSpace = CGColorSpace(name: CGColorSpace.sRGB)!
  func append(_ image: CIImage, at frame: Int) throws {
    while !input.isReadyForMoreMediaData && writer.status == .writing { Thread.sleep(forTimeInterval: 0.002) }
    guard writer.status == .writing, let pool = adaptor.pixelBufferPool else { throw writer.error ?? RenderError("Encoder unavailable") }
    var buffer: CVPixelBuffer?
    guard CVPixelBufferPoolCreatePixelBuffer(nil, pool, &buffer) == kCVReturnSuccess, let buffer else {
      throw RenderError("Cannot allocate a video frame")
    }
    context.render(image, to: buffer, bounds: bounds, colorSpace: colorSpace)
    let time = CMTime(value: Int64(frame), timescale: framesPerSecond)
    guard adaptor.append(buffer, withPresentationTime: time) else { throw writer.error ?? RenderError("Cannot write frame \(frame)") }
  }

  for (index, current) in images.enumerated() {
    let start = index * framesPerTheme
    let next = images[(index + 1) % images.count]
    try append(current, at: start)
    // Hold the still, then pass a soft diagonal edge across the same native layout.
    for step in 0..<wipeFrames {
      try autoreleasepool {
        let t = CGFloat(step + 1) / CGFloat(wipeFrames)
        let eased = t * t * (3 - 2 * t)
        let x = -size.width * 0.15 + size.width * 1.3 * eased
        let mask = CIFilter(name: "CILinearGradient", parameters: [
          "inputPoint0": CIVector(x: x - 22, y: size.height / 2 - 4),
          "inputPoint1": CIVector(x: x + 22, y: size.height / 2 + 4),
          "inputColor0": CIColor.white, "inputColor1": CIColor.black
        ])!.outputImage!
        let wipe = next.applyingFilter("CIBlendWithMask", parameters: [
          kCIInputBackgroundImageKey: current, kCIInputMaskImageKey: mask.cropped(to: bounds)
        ])
        try append(wipe, at: start + framesPerTheme - wipeFrames + step)
      }
    }
  }

  writer.endSession(atSourceTime: CMTime(value: Int64(framesPerTheme * images.count), timescale: framesPerSecond))
  input.markAsFinished()
  let finished = DispatchSemaphore(value: 0)
  writer.finishWriting { finished.signal() }
  finished.wait()
  guard writer.status == .completed else { throw writer.error ?? RenderError("Incomplete video") }
}

do {
  guard CommandLine.arguments.count == 2 else { throw RenderError("Usage: swift scripts/render-theme-reel.swift <new-output.mp4>") }
  try render(to: URL(fileURLWithPath: CommandLine.arguments[1]))
} catch {
  FileHandle.standardError.write(Data((error.localizedDescription + "\n").utf8))
  exit(1)
}
