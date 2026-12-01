import React from "react";

interface SplitCharsProps {
  text: string;
  charClassName: string;
  className?: string;
}

/**
 * Splits a string into word-wrapped character spans so GSAP can animate
 * character-by-character reveals or scroll-scrubbed sweeps without breaking words mid-line.
 */
export function SplitChars({
  text,
  charClassName,
  className = "",
}: SplitCharsProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, wordIdx) => (
        <React.Fragment key={`${word}-${wordIdx}`}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, charIdx) => (
              <span
                key={`${wordIdx}-${charIdx}`}
                className={`inline-block will-change-transform ${charClassName}`}
              >
                {char}
              </span>
            ))}
          </span>
          {wordIdx < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </span>
  );
}

