/**
 * The original Jai Shree flame mark (vector paths taken from the Jai Shree Group site repo,
 * the same mark shown in the logo on shreeperforators.com), paired with the
 * "SHREE PERFORATORS" name and the line the current site uses under it.
 * The dark half of the flame uses currentColor, so it reverses on dark backgrounds.
 */
export function FlameMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 83.67" className={className} aria-hidden="true">
      <g transform="translate(-53.242 -55.948) scale(0.26857)">
        <path fill="currentColor" fillRule="evenodd" d="M357.7466,384.4689C343.1582,346.3424 304.2567,335.5518 295.4057,298.7282C291.5228,282.5733 292.5256,261.2005 305.4142,230.6578C302.8471,257.8175 305.4242,278.1160 311.5491,292.7072C328.4517,332.9739 368.8546,335.5955 383.4852,381.3059C392.0855,408.1740 388.1259,428.0155 379.9317,445.8034C366.1227,475.7823 337.0821,495.1367 312.5311,497.5069C358.0460,477.1103 374.9773,429.4989 357.7466,384.4689Z" />
        <path fill="#E84512" fillRule="evenodd" d="M273.5422,327.3368C265.5392,335.7731 256.7183,339.7133 247.1783,339.6954C263.0072,325.4115 274.7032,309.3562 282.1933,291.4988C293.7848,334.0010 313.1335,339.5414 330.8011,361.9393C349.0718,385.1007 357.6700,408.8473 353.0457,435.2642C346.9695,469.9755 322.5718,489.3800 282.1933,490.8756C248.0973,492.1384 227.4199,473.5669 223.2863,438.5597C220.5809,415.6469 233.1644,391.6037 256.8988,371.5381C238.1317,403.8613 235.2810,428.7898 241.2010,445.8063C253.3905,480.8414 302.5470,479.6015 321.7904,453.3035C330.3011,441.6734 334.0164,426.5930 331.2130,410.2591C325.7678,378.5418 290.1074,358.8414 273.5422,327.3368Z" />
      </g>
    </svg>
  );
}

/** Kept for places that used the v2 mark (favicons, 404). */
export const LogoMark = FlameMark;

export function Logo({ tone = "dark", size = "md" }: { tone?: "dark" | "light"; size?: "md" | "lg" }) {
  const sub = tone === "light" ? "text-white/60" : "text-ink-3";
  const big = size === "lg";
  return (
    <span className="flex items-center gap-2.5">
      <FlameMark className={big ? "h-12 w-auto" : "h-10 w-auto"} />
      <span className="leading-none">
        <span className={`block font-extrabold uppercase tracking-[0.02em] ${big ? "text-[22px]" : "text-[17px]"}`}>
          Shree <span className="text-cobalt">Perforators</span>
        </span>
        <span className={`mt-1.5 block text-[10.5px] font-medium tracking-[0.04em] ${sub}`}>An ISO 9001:2015 Certified Company</span>
      </span>
    </span>
  );
}
