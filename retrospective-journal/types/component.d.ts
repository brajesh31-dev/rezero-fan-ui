/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#schedule": HTMLDivElement;
  readonly "#name": HTMLInputElement;
  readonly "#save": HTMLButtonElement;
  readonly "#branch": HTMLSelectElement;
  readonly "#restore": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#history": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
