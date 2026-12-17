const paths = {
  key: <><circle cx="8" cy="15" r="4" /><path d="M10.8 12.2 20 3M17 6l3 3M14 9l2 2" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
  radar: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 12 18 6" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></>,
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  finger: <><path d="M6 11a6 6 0 0 1 12 0v2" /><path d="M9 21c1-2 1.5-4.5 1.5-8a1.5 1.5 0 0 1 3 0c0 3.5-.5 6.5-1.5 8" /><path d="M15.5 20c.5-1.5.8-3.3.8-5.5" /><path d="M6 15c0 2-.3 3.5-1 5" /></>,
  check: <path d="m5 12 5 5 9-10" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  send: <path d="M12 19V5M6 11l6-6 6 6" />,
  receive: <path d="M12 5v14M6 13l6 6 6-6" />,
  shield: <><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  android: <><path d="M5 10h14v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7Z" /><path d="M5 10a7 7 0 0 1 14 0M8 4 6.5 2M16 4l1.5-2" /></>,
  apple: <><path d="M16 13c0-2.5 2-3.2 2-3.2-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.7.8-3.4.8s-1.8-.8-3-.8C6.6 8 5 9.5 5 12.6c0 3.7 2.6 8.4 4.3 8.4 1 0 1.4-.7 2.7-.7s1.6.7 2.7.7c1.4 0 3-3.2 3.3-4.3 0 0-2-.8-2-3.7Z" /><path d="M14 5.5C14.6 4.7 15 3.8 14.9 3c-.9 0-1.9.6-2.5 1.4-.5.6-1 1.6-.8 2.5.9.1 1.8-.5 2.4-1.4Z" /></>,
}

export default function Icon({ name, size = 22, stroke = 1.6, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
