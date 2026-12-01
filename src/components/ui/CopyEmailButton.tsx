import { useEffect, useRef, useState } from 'react';
import CheckIcon from '~icons/heroicons/check';
import { profile } from '../../data/profile';
import { Button } from './Button';

/**
 * Both labels are stacked and cross-faded with a blur, so the button never
 * changes width when it flips to "Copied". The tick grows in from half size
 * as the label resolves, so it reads as the button confirming, not swapping.
 */
const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timeout.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard can be blocked (insecure context, permissions) — fall back to a mail client.
      location.assign(`mailto:${profile.email}`);
    }
  };

  return (
    <Button onClick={copy} size="lg">
      <span
        className={`transition-[opacity,filter,scale] duration-300 ease-out ${copied ? 'opacity-0 blur-xs motion-safe:scale-95' : ''}`}
      >
        Copy my email
      </span>
      <span
        className={`absolute inline-flex items-center gap-1.5 transition-[opacity,filter] duration-300 ease-out ${copied ? '' : 'opacity-0 blur-xs'}`}
        aria-hidden="true"
      >
        <CheckIcon
          className={`size-4 transition-[scale,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'scale-100 opacity-100 delay-75' : 'opacity-0 motion-safe:scale-50'}`}
        />
        Copied
      </span>
    </Button>
  );
};

export default CopyEmailButton;
