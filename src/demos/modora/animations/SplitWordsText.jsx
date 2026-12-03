import React from "react";

/**
 * Splits a string into overflow-hidden word masks for clean GSAP editorial reveals.
 * Safe for i18n text updates and requires no external paid text-splitting plugins.
 */
export default function SplitWordsText({
  text = "",
  wordClassName = "modora-split-word",
  className = "",
}) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);

  return (
    <span className={className}>
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
            <span className={`inline-block ${wordClassName}`}>{word}</span>
          </span>
          {index < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}
