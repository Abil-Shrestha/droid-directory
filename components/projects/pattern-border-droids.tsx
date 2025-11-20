export default function PatternBorderDroids() {
    return (
      <div className="w-full h-6 relative overflow-hidden">
        <svg width="100%" height="24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <pattern id="diagonal-pattern-droids" patternUnits="userSpaceOnUse" width="4" height="4">
              <g clipPath="url(#clip0-droids)">
                <path d="M1 -1L5 3" stroke="#333333" strokeWidth="0.5"></path>
                <path d="M-1 1L3 5" stroke="#333333" strokeWidth="0.5"></path>
              </g>
            </pattern>
            <clipPath id="clip0-droids">
              <rect width="4" height="4" fill="white"></rect>
            </clipPath>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#diagonal-pattern-droids)"></rect>
        </svg>
      </div>
    )
  }
