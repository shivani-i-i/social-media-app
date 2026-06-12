function IconBase({ children, className = 'h-5 w-5', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function BrandMark({ className = 'h-7 w-7' }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      <path d="M12 7.5 9.2 12H12l-1 4.5 3.8-5H12z" fill="#0f172a" stroke="none" />
    </IconBase>
  );
}

export function HomeIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6.5 10.5V20h11V10.5" />
    </IconBase>
  );
}

export function CompassIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="m14.5 9.5-1 4.5-4.5 1 1-4.5z" />
    </IconBase>
  );
}

export function BellIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M6.5 17h11l-1.2-2V11a4.3 4.3 0 1 0-8.6 0v4z" />
      <path d="M10 18.5a2 2 0 0 0 4 0" />
    </IconBase>
  );
}

export function MessageIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M20 14a4 4 0 0 1-4 4H8l-4 3v-3.7A4.3 4.3 0 0 1 4 12.8V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4z" />
    </IconBase>
  );
}

export function BookmarkIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3-6 3V5a1 1 0 0 1 1-1z" />
    </IconBase>
  );
}

export function UserIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="8.5" r="3.2" />
      <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
    </IconBase>
  );
}

export function SettingsIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a7.9 7.9 0 0 0 .1-2l2-1.1-2-3.4-2.2.6a7.8 7.8 0 0 0-1.7-1l-.4-2.2H11l-.4 2.2a7.8 7.8 0 0 0-1.7 1L6.7 8.5l-2 3.4 2 1.1a7.9 7.9 0 0 0 .1 2l-2 1.1 2 3.4 2.2-.6a7.8 7.8 0 0 0 1.7 1l.4 2.2h4l.4-2.2a7.8 7.8 0 0 0 1.7-1l2.2.6 2-3.4z" />
    </IconBase>
  );
}

export function SearchIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="5.5" />
      <path d="m16 16 4 4" />
    </IconBase>
  );
}

export function MoonIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M14.5 4a7.5 7.5 0 1 0 5.5 12.7A8.5 8.5 0 1 1 14.5 4z" />
    </IconBase>
  );
}

export function SunIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="3.8" />
      <path d="M12 2.8V5" />
      <path d="M12 19v2.2" />
      <path d="m4.9 4.9 1.6 1.6" />
      <path d="m17.5 17.5 1.6 1.6" />
      <path d="M2.8 12H5" />
      <path d="M19 12h2.2" />
      <path d="m4.9 19.1 1.6-1.6" />
      <path d="m17.5 6.5 1.6-1.6" />
    </IconBase>
  );
}

export function PlusIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </IconBase>
  );
}

export function ImageIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="m7 15 3-3 2 2 3-4 2 3" />
      <circle cx="9" cy="9" r="1.4" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function SmileIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 10.5h.01" />
      <path d="M15.5 10.5h.01" />
      <path d="M8.5 14c1 .9 2.2 1.4 3.5 1.4s2.5-.5 3.5-1.4" />
    </IconBase>
  );
}

export function HeartIcon({ filled = false, ...props }) {
  if (filled) {
    return (
      <IconBase {...props}>
        <path d="M12 20.2 4.8 13A4.4 4.4 0 0 1 11 6.8l1 1 1-1a4.4 4.4 0 0 1 6.2 6.2z" fill="currentColor" stroke="none" />
      </IconBase>
    );
  }

  return (
    <IconBase {...props}>
      <path d="M12 20.2 4.8 13A4.4 4.4 0 0 1 11 6.8l1 1 1-1a4.4 4.4 0 0 1 6.2 6.2z" />
    </IconBase>
  );
}

export function CommentIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M20 14a4 4 0 0 1-4 4H9l-4 3v-3.5A4.5 4.5 0 0 1 4.5 13v-4.5A4.5 4.5 0 0 1 9 4h7a4 4 0 0 1 4 4z" />
    </IconBase>
  );
}

export function ShareIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M15 7 20 12 15 17" />
      <path d="M20 12H9a5 5 0 0 0-5 5v1" />
      <path d="M10 7V4H4" />
    </IconBase>
  );
}

export function TrashIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M5 7h14" />
      <path d="M10 11v5" />
      <path d="M14 11v5" />
      <path d="M7 7.5 7.8 19h8.4L17 7.5" />
      <path d="M9 7l.7-2h4.6l.7 2" />
    </IconBase>
  );
}

export function SparklesIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m12 3 1.8 5.1L19 10l-5.2 1.9L12 17l-1.8-5.1L5 10l5.2-1.9z" />
      <path d="m19 3 .7 2.1L22 6l-2.3.9L19 9l-.7-2.1L16 6l2.3-.9z" />
    </IconBase>
  );
}

export function ClockIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8.5V12l2.8 1.8" />
    </IconBase>
  );
}

export function PencilIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4.5 19.5 7 19l10-10a1.8 1.8 0 0 0-2.5-2.5l-10 10z" />
      <path d="M12.5 7.5 16 11" />
    </IconBase>
  );
}

export function CloseIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </IconBase>
  );
}