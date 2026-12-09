import * as React from 'react';
import { Eyebrow } from '@/components/layout/section';

/**
 * A ruled table for the eSeals page — real <table> markup, server-rendered.
 *
 * The first cell of each row is its row header (`th scope="row"`), so a screen
 * reader announces "Who pays, ECTS, The transporter or agent…" rather than a
 * bare cell. Spec-table styling, after components/product/product-specs.tsx:
 * hairline rules, no card, no zebra.
 *
 * ── On a phone ──────────────────────────────────────────────────────────────
 * The wrapper scrolls sideways inside itself instead of pushing the page wide.
 * It is a focusable, labelled region so a keyboard user can scroll it too
 * (WCAG 2.1.1); `min-w` keeps three columns of text readable rather than
 * squeezing each to a word per line.
 */
export function DataTable({
  caption,
  headers,
  rows,
  minWidth = '40rem',
}: {
  caption: string;
  headers: string[];
  rows: React.ReactNode[][];
  minWidth?: string;
}) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="mt-6 overflow-x-auto rounded-data"
    >
      <table className="w-full border-collapse text-left" style={{ minWidth }}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border-strong [[data-section=dark]_&]:border-border-strong-inverse">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="py-3 pr-6 align-bottom font-mono text-label uppercase tracking-[0.08em] text-text-secondary [[data-section=dark]_&]:text-text-secondary-inverse"
              >
                {/* A blank corner cell still needs a name for a screen reader. */}
                {header || <span className="sr-only">Item</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, r) => (
            <tr
              key={r}
              className="border-b border-border-hairline align-top [[data-section=dark]_&]:border-border-hairline-inverse"
            >
              {cells.map((cell, c) =>
                c === 0 ? (
                  <th
                    key={c}
                    scope="row"
                    className="py-3.5 pr-6 text-body font-medium text-text-primary [[data-section=dark]_&]:text-text-inverse"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={c}
                    className="py-3.5 pr-6 text-body text-text-secondary [[data-section=dark]_&]:text-text-secondary-inverse"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Section heading pair used by every eSeals section, so the rhythm is set once. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-prose">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className="mt-4 font-display text-h2 text-text-primary md:text-md-h2 [[data-section=dark]_&]:text-text-inverse"
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
