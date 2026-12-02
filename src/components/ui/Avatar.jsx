import { useState } from 'react';

// Shows the person's initials on a solid tile when the photo
// cannot be loaded (for example when the image host is unreachable).
export default function Avatar({ name, src, className }) {
  const [failed, setFailed] = useState(false);
  const initials = (name || '?')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (!src || failed) {
    return (
      <span className={`grid shrink-0 place-items-center bg-royal font-bold text-white ${className || ''}`}>
        {initials}
      </span>
    );
  }

  return (
    <img src={src} alt={name} onError={() => setFailed(true)} className={className} />
  );
}
