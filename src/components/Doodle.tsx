import { doodles, type DoodleName } from "./doodle-data";

type Props = {
  name: DoodleName;
  className?: string;
  /** Rotation in degrees */
  tilt?: number;
  title?: string;
};

/** A single doodle from the Sabor packaging. Colour follows `currentColor`. */
export function Doodle({ name, className, tilt = 0, title }: Props) {
  const { viewBox, d } = doodles[name];
  return (
    <svg
      viewBox={viewBox}
      className={className}
      style={tilt ? { rotate: `${tilt}deg` } : undefined}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path fill="currentColor" d={d} />
    </svg>
  );
}
