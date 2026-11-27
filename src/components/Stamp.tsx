import { useId } from "react";

type Props = {
  text: string;
  center: string;
  className?: string;
};

/** Round rubber-stamp badge with text running around the edge. */
export function Stamp({ text, center, className }: Props) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <path id={`ring-${id}`} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 5" />
      <g className="stamp-ring">
        <text fontFamily="var(--font-display)" fontSize="27" letterSpacing="3.4" fill="currentColor">
          <textPath href={`#ring-${id}`} textLength="446" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </g>
      <text
        x="100"
        y="110"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="30"
        fill="currentColor"
      >
        {center}
      </text>
    </svg>
  );
}
