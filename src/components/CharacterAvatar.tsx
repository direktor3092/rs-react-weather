import { useState } from 'react';

interface CharacterAvatarProps {
  src: string;
  alt: string;
  className: string;
}

export function CharacterAvatar({ src, alt, className }: CharacterAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={className.replace('avatar', 'avatar-placeholder')} aria-label={alt}>
        {alt.slice(0, 1).toUpperCase()}
      </div>
    );
  }

  return (
    <img src={src} alt={alt} className={className} onError={() => setFailed(true)} loading="lazy" />
  );
}
