/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#symbol": HTMLSelectElement;
  readonly "#frame": HTMLSelectElement;
  readonly "#label": HTMLElement;
  readonly "#emblem": HTMLSpanElement;
  readonly "#plate": HTMLDivElement;
  readonly "#status": HTMLParagraphElement;
}
