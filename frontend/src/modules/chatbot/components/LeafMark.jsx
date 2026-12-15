export default function LeafMark({ className = 'size-5' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
    >
      <path d="M20 4c-8 0-13 3.8-13 10a6 6 0 0 0 6 6c6.2 0 7-8 7-16Z" />
      <path d="M4 21c2-5 5.5-8.5 11-12" />
    </svg>
  );
}
