/** Decorative flat pine tree used across event promotions. */
export function PineTree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 230" className={className} aria-hidden="true" focusable="false">
      <polygon points="100,8 106,22 121,22 109,31 113,45 100,37 87,45 91,31 79,22 94,22" fill="#D6AD5D" />
      <polygon points="100,40 150,100 50,100" fill="#3E7D5A" />
      <polygon points="100,72 165,145 35,145" fill="#356F50" />
      <polygon points="100,108 182,195 18,195" fill="#2C6045" />
      <rect x="88" y="195" width="24" height="26" rx="3" fill="#8A5A3B" />
      <path d="M62 98 Q100 112 138 96" stroke="#FDF5E8" strokeWidth="2.5" fill="none" strokeDasharray="2 6" strokeLinecap="round" />
      <path d="M50 142 Q100 160 152 138" stroke="#FDF5E8" strokeWidth="2.5" fill="none" strokeDasharray="2 6" strokeLinecap="round" />
      <circle cx="82" cy="88" r="6" fill="#B23A32" />
      <circle cx="122" cy="122" r="7" fill="#D6AD5D" />
      <circle cx="70" cy="130" r="7" fill="#FDF5E8" />
      <circle cx="135" cy="176" r="8" fill="#B23A32" />
      <circle cx="60" cy="180" r="7" fill="#D6AD5D" />
      <circle cx="100" cy="168" r="6" fill="#FDF5E8" />
    </svg>
  );
}
