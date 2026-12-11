// A clothes hanger: a hook, a neck, two shoulder arms and a flat bar. Products
// hang with their shoulders resting under the bar.
export default function Hanger({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 232 84" aria-hidden="true" focusable="false">
      <path d="M116 4 C116 -1 125 -1 125 5 C125 10 117 12 116 18" />
      <path d="M116 18 L116 26" />
      <path d="M116 26 L28 56 Q22 60 30 62 L202 62 Q210 60 204 56 Z" />
    </svg>
  );
}
