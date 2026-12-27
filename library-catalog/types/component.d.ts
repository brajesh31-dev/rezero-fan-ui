/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#query": HTMLInputElement;
  readonly "#genre": HTMLSelectElement;
  readonly "#era": HTMLSelectElement;
  readonly "#catalog": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
