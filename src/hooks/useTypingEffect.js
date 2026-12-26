import { useEffect, useState } from "react";

export function useTypingEffect(phrases) {
  const [text, setText] = useState(phrases[0] || "");

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !phrases?.length ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let pIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;
    let timer;

    const tick = () => {
      const current = phrases[pIdx];
      if (!deleting) {
        charIdx += 1;
        setText(current.slice(0, charIdx));
        if (charIdx === current.length) {
          deleting = true;
          timer = setTimeout(tick, 2000);
          return;
        }
        timer = setTimeout(tick, 58);
      } else {
        charIdx -= 1;
        setText(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          timer = setTimeout(tick, 320);
          return;
        }
        timer = setTimeout(tick, 30);
      }
    };

    timer = setTimeout(tick, 2100);
    return () => clearTimeout(timer);
  }, [phrases]);

  return text;
}
