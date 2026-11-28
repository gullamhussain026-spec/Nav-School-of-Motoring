import { memo } from 'react';
import InstagramIcon from './InstagramIcon';
import { INSTAGRAM_URL } from '../constants/links';

function FloatingInstagram() {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="relative pointer-events-auto w-12 h-12 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center glow-instagram hover-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
      title="Follow Nav School of Motoring on Instagram"
      aria-label="Follow Nav School of Motoring on Instagram"
    >
      <InstagramIcon className="w-5 h-5 drop-shadow-xs" />
    </a>
  );
}

export default memo(FloatingInstagram);
