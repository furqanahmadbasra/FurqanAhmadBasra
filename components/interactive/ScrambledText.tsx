"use client";

import { useCallback, useEffect, useState, useRef } from "react";

interface ScrambledTextProps {
  text: string;
  speed?: number;
  delay?: number;
  scrambleCount?: number;
  triggerOnHover?: boolean;
  className?: string;
}

const chars =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+-/[]{}<>";

export function ScrambledText({
  text,
  speed = 40,
  delay = 0,
  scrambleCount = 3,
  triggerOnHover = false,
  className = "",
}: ScrambledTextProps) {
  const [displayText, setDisplayText] = useState(text);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startAnimation = useCallback(() => {
    if (timerRef.current) return;

    let iteration = 0;

    timerRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join(""),
      );

      if (iteration >= text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = null;
      }

      iteration += 1 / scrambleCount;
    }, speed);
  }, [text, speed, scrambleCount]);

  useEffect(() => {
    const startDelay = triggerOnHover
      ? undefined
      : setTimeout(startAnimation, delay);
    return () => {
      clearTimeout(startDelay);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [delay, startAnimation, triggerOnHover]);

  return (
    <span
      className={`font-mono ${className}`}
      onMouseEnter={triggerOnHover ? startAnimation : undefined}
    >
      {displayText}
    </span>
  );
}
