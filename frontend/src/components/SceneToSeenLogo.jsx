export default function SceneToSeenLogo({ className = '' }) {
  return (
    <div className={`d-inline-block ${className}`} style={{ width: 'clamp(260px, 52vw, 460px)' }}>
      <svg
        viewBox="-40 0 580 560"
        overflow="visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-100 h-auto"
        role="img"
        aria-label="SCENE TO SEEN logo"
      >
        <defs>
          {/* Soft translucent light beam from camera */}
          <linearGradient id="cameraBeam" x1="0%" y1="50%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#F3EBD8" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#F3EBD8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F3EBD8" stopOpacity="0" />
          </linearGradient>

          {/* 3D extruded drop shadow filter (light from top-right -> shadow bottom-left) */}
          <filter id="extrude3d" x="-25%" y="-25%" width="150%" height="150%">
            <feOffset dx="-2" dy="3" in="SourceAlpha" result="off1" />
            <feFlood floodColor="#6E1F12" floodOpacity="1" result="col1" />
            <feComposite in="col1" in2="off1" operator="in" result="sh1" />

            <feOffset dx="-5" dy="7" in="SourceAlpha" result="off2" />
            <feFlood floodColor="#54150B" floodOpacity="0.95" result="col2" />
            <feComposite in="col2" in2="off2" operator="in" result="sh2" />

            <feOffset dx="-8" dy="11" in="SourceAlpha" result="off3" />
            <feFlood floodColor="#3D0D06" floodOpacity="0.65" result="col3" />
            <feComposite in="col3" in2="off3" operator="in" result="sh3" />

            <feMerge>
              <feMergeNode in="sh3" />
              <feMergeNode in="sh2" />
              <feMergeNode in="sh1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Circular badge clip with generous bottom margin for drop shadows */}
          <clipPath id="badgeCircle">
            <circle cx="240" cy="275" r="192" />
          </clipPath>
        </defs>

        {/* Soft translucent light beam */}
        <polygon points="355,155 475,130 465,220" fill="url(#cameraBeam)" />

        {/* Minimalist 3D film camera perched on top-right edge */}
        <g filter="url(#extrude3d)" transform="translate(302, 74) rotate(12)">
          {/* Reels */}
          <circle cx="26" cy="20" r="16" fill="#F3EBD8" />
          <circle cx="26" cy="20" r="5.5" fill="#A83825" />
          <circle cx="58" cy="20" r="16" fill="#F3EBD8" />
          <circle cx="58" cy="20" r="5.5" fill="#A83825" />
          {/* Camera body */}
          <rect x="16" y="34" width="52" height="32" rx="5" fill="#F3EBD8" />
          {/* Lens */}
          <polygon points="68,42 86,35 86,65 68,58" fill="#F3EBD8" />
          {/* Back viewfinder */}
          <polygon points="16,42 3,36 3,62 16,56" fill="#F3EBD8" />
        </g>

        {/* Circular badge typography */}
        <g filter="url(#extrude3d)" clipPath="url(#badgeCircle)">
          {/* Upper half: SCENE */}
          <text
            x="240"
            y="246"
            textAnchor="middle"
            fill="#F3EBD8"
            fontFamily="Rubik, sans-serif"
            fontWeight="900"
            fontSize="94"
            letterSpacing="-3"
          >
            SCENE
          </text>

          {/* Tapered horizontal divider with centered TO */}
          <polygon points="72,270 198,263 198,277" fill="#F3EBD8" />
          <polygon points="408,270 282,263 282,277" fill="#F3EBD8" />
          <text
            x="240"
            y="282"
            textAnchor="middle"
            fill="#F3EBD8"
            fontFamily="Rubik, sans-serif"
            fontWeight="900"
            fontSize="36"
            letterSpacing="1"
          >
            TO
          </text>

          {/* Lower half: SEEN */}
          <text
            x="240"
            y="386"
            textAnchor="middle"
            fill="#F3EBD8"
            fontFamily="Rubik, sans-serif"
            fontWeight="900"
            fontSize="112"
            letterSpacing="-3"
          >
            SEEN
          </text>
        </g>
      </svg>
    </div>
  )
}
