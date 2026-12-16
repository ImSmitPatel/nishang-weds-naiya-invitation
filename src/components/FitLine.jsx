import { useLayoutEffect, useRef } from 'react';

/**
 * Text that always stays on one line: it keeps the size from `className` when it fits
 * and shrinks just enough when it doesn't.
 */
export default function FitLine({ children, className = '', ...rest }) {
  const boxRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    const fit = () => {
      text.style.fontSize = '';
      const room = box.clientWidth;
      const full = text.offsetWidth;
      if (!room || full <= room) return;
      const base = parseFloat(getComputedStyle(text).fontSize);
      text.style.fontSize = `${Math.floor(((base * room) / full) * 0.99 * 10) / 10}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    // the wedding font is wider or narrower than the fallback, so measure again once it arrives
    document.fonts?.addEventListener?.('loadingdone', fit);
    document.fonts?.ready.then(fit);
    return () => {
      ro.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', fit);
    };
  }, [children, className]);

  return (
    <span ref={boxRef} className={`block whitespace-nowrap ${className}`} {...rest}>
      <span ref={textRef} className="inline-block">
        {children}
      </span>
    </span>
  );
}
