"use client";
/**
 * SectionLabel
 * ─────────────────────────────────────────────────────────────────────────────
 * Reusable "label + decorative bar" component used across all sections.
 *
 * Props:
 *   text        (string)   – Label text to display                [required]
 *   color       (string)   – Tailwind text-color class            [default: 'text-gray-500']
 *   barColor    (string)   – Tailwind bg-color class for the bar  [default: 'bg-gray-600']
 *   barW        (string)   – Tailwind width class for the bar     [default: 'w-6']
 *   barH        (string)   – Tailwind height class for the bar    [default: 'h-[2px]']
 *   className   (string)   – Extra wrapper classes                [optional]
 */
export const SectionLabel = ({
  text,
  color    = 'text-gray-500',
  barColor = 'bg-gray-600',
  barW     = 'w-10',
  barH     = 'h-[2px]',
  className = '',
}) => {
  return (
    <div className={`${className}`}>
      <span
        className={`block text-fluid-label ${color} uppercase font-semibold mb-2`}
      >
        {text}
      </span>
      <div className={`${barW} ${barH} ${barColor}`} />
    </div>
  );
};
