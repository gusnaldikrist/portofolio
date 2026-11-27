/**
 * Fixed, non-interactive daylight backdrop providing subtle ambient pastel refraction
 * behind frosted glass panels without GPU scroll overhead.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#E5EBF2]"
    >
      <div className="bg-dot-grid absolute inset-0 opacity-70" />
      <div
        className="absolute -left-32 -top-36 h-[560px] w-[560px] rounded-full opacity-40 blur-[140px]"
        style={{ background: "#93C5FD" }}
      />
      <div
        className="absolute left-1/3 top-1/4 h-[460px] w-[460px] rounded-full opacity-30 blur-[130px]"
        style={{ background: "#C7D2FE" }}
      />
      <div
        className="absolute -bottom-32 -right-24 h-[520px] w-[520px] rounded-full opacity-25 blur-[140px]"
        style={{ background: "#FCD34D" }}
      />
    </div>
  );
}
