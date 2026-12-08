import { cn } from "@/lib/utils";

interface CountryFlagSvgProps {
  countryId: string;
  className?: string;
}

export function CountryFlagSvg({ countryId, className }: CountryFlagSvgProps) {
  switch (countryId) {
    case "uk":
      return (
        <svg
          viewBox="0 0 60 30"
          preserveAspectRatio="xMidYMid slice"
          className={cn("w-full h-full", className)}
          aria-hidden="true"
        >
          <clipPath id="uk-clip">
            <rect width="60" height="30" />
          </clipPath>
          <g clipPath="url(#uk-clip)">
            <rect width="60" height="30" fill="#012169" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2.4" />
            <path d="M30,0 V30 M0,15 H60" stroke="#FFFFFF" strokeWidth="10" />
            <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
          </g>
        </svg>
      );

    case "canada":
      return (
        <svg
          viewBox="0 0 60 30"
          preserveAspectRatio="xMidYMid slice"
          className={cn("w-full h-full", className)}
          aria-hidden="true"
        >
          <rect width="60" height="30" fill="#FFFFFF" />
          <rect width="15" height="30" fill="#D80621" />
          <rect x="45" width="15" height="30" fill="#D80621" />
          <path
            d="M30 4.8 L31.6 9.3 L34.6 8.3 L33.4 13.4 L36.6 11.7 L36.1 13.8 L39.2 14.5 L38.1 16.4 L39.4 17.6 L34.8 19.6 L35.2 21.3 L30.7 20.6 L30.7 25.2 H29.3 L29.3 20.6 L24.8 21.3 L25.2 19.6 L20.6 17.6 L21.9 16.4 L20.8 14.5 L23.9 13.8 L23.4 11.7 L26.6 13.4 L25.4 8.3 L28.4 9.3 Z"
            fill="#D80621"
          />
        </svg>
      );

    case "australia":
      return (
        <svg
          viewBox="0 0 60 30"
          preserveAspectRatio="xMidYMid slice"
          className={cn("w-full h-full", className)}
          aria-hidden="true"
        >
          <rect width="60" height="30" fill="#012169" />
          {/* Canton Union Jack */}
          <clipPath id="au-canton">
            <rect width="30" height="15" />
          </clipPath>
          <g clipPath="url(#au-canton)">
            <path d="M0,0 L30,15 M30,0 L0,15" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M0,0 L30,15 M30,0 L0,15" stroke="#C8102E" strokeWidth="1.3" />
            <path d="M15,0 V15 M0,7.5 H30" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M15,0 V15 M0,7.5 H30" stroke="#C8102E" strokeWidth="3" />
          </g>
          {/* Commonwealth & Southern Cross Stars */}
          <circle cx="15" cy="22.5" r="2.2" fill="#FFFFFF" />
          <circle cx="45" cy="6.5" r="1.4" fill="#FFFFFF" />
          <circle cx="39" cy="13" r="1.3" fill="#FFFFFF" />
          <circle cx="51" cy="12" r="1.3" fill="#FFFFFF" />
          <circle cx="45" cy="23.5" r="1.4" fill="#FFFFFF" />
          <circle cx="48" cy="17.5" r="0.9" fill="#FFFFFF" />
        </svg>
      );

    case "usa":
      return (
        <svg
          viewBox="0 0 57 30"
          preserveAspectRatio="xMidYMid slice"
          className={cn("w-full h-full", className)}
          aria-hidden="true"
        >
          <rect width="57" height="30" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((idx) => (
            <rect
              key={idx}
              y={(idx * 30) / 13}
              width="57"
              height={30 / 13}
              fill="#B22234"
            />
          ))}
          <rect width="23" height={(30 * 7) / 13} fill="#3C3B6E" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={2.8 + col * 4.3 + (row % 2) * 1.8}
                cy={2.4 + row * 3.6}
                r="0.7"
                fill="#FFFFFF"
              />
            ))
          )}
        </svg>
      );

    case "germany":
      return (
        <svg
          viewBox="0 0 60 36"
          preserveAspectRatio="xMidYMid slice"
          className={cn("w-full h-full", className)}
          aria-hidden="true"
        >
          <rect width="60" height="12" y="0" fill="#1D1B1A" />
          <rect width="60" height="12" y="12" fill="#DD0000" />
          <rect width="60" height="12" y="24" fill="#FFCE00" />
        </svg>
      );

    default:
      return null;
  }
}
