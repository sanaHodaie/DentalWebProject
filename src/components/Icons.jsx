import React from "react";
export function Tooth() {
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M24 7C15-1 3 4 5 17c1 9 5 12 6 22 1 11 6 15 9 3l2-12c1-5 4-5 5 0l2 12c3 12 8 8 9-3 1-10 5-13 6-22C46 4 33-1 24 7Z" />
      <path d="m24 7 7 4" />
    </svg>
  );
}
export function FeatureIcon({ type }) {
  if (type === 0) return <Tooth />;
  return (
    <svg
      viewBox="0 0 32 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {type === 1 ? (
        <>
          <path d="M16 3 28 8v9c0 8-7 13-12 16C11 30 4 25 4 17V8Z" />
          <path d="m10 17 4 4 8-9" />
        </>
      ) : (
        <path d="M16 30S3 22 3 13C3 4 13 3 16 11 19 3 29 4 29 13c0 9-13 17-13 17Z" />
      )}
    </svg>
  );
}
export function CardArrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="m12 5-5 5 5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
