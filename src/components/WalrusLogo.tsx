interface WalrusLogoProps {
  className?: string;
  withSquircle?: boolean;
}

export function WalrusLogo({ className = 'h-8 w-8', withSquircle = true }: WalrusLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      className={className}
      aria-hidden="true"
    >
      {withSquircle && (
        <rect
          x="64"
          y="64"
          width="896"
          height="896"
          rx="200"
          fill="#121212"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="18"
        />
      )}
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 382 344 C 330 324, 330 264, 376 260 C 398 258, 410 274, 412 290" />
        <path d="M 642 344 C 694 324, 694 264, 648 260 C 626 258, 614 274, 612 290" />
        <path
          d="M 512 232 C 594 232, 634 282, 652 362 L 694 568 C 642 598, 582 612, 512 612 C 442 612, 382 598, 330 568 L 372 362 C 390 282, 430 232, 512 232 Z"
          fill={withSquircle ? '#121212' : '#09090b'}
        />
        <circle cx="444" cy="382" r="24" fill="currentColor" stroke="none" />
        <circle cx="580" cy="382" r="24" fill="currentColor" stroke="none" />
        <path
          d="M 418 556 C 418 656, 436 756, 468 824 C 475 838, 487 835, 485 818 C 476 744, 472 652, 474 558"
          fill={withSquircle ? '#121212' : '#09090b'}
        />
        <path
          d="M 606 556 C 606 656, 588 756, 556 824 C 549 838, 537 835, 539 818 C 548 744, 552 652, 550 558"
          fill={withSquircle ? '#121212' : '#09090b'}
        />
        <path
          d="M 512 456 C 444 456, 404 492, 404 540 C 404 582, 440 598, 476 584 C 492 578, 503 566, 512 558 C 521 566, 532 578, 548 584 C 584 598, 620 582, 620 540 C 620 492, 580 456, 512 456 Z"
          fill={withSquircle ? '#121212' : '#09090b'}
        />
      </g>
    </svg>
  );
}
