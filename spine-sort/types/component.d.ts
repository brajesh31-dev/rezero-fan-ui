/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#sort": HTMLSelectElement;
  readonly "#reverse": HTMLInputElement;
  readonly "#shelf": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
