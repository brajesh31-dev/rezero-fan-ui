/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#old": HTMLSelectElement;
  readonly "#new": HTMLSelectElement;
  readonly "#diff": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
