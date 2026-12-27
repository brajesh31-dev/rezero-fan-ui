/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#activity": HTMLInputElement;
  readonly "#start": HTMLSelectElement;
  readonly "#duration": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#entries": HTMLDivElement;
  readonly "#hours": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
