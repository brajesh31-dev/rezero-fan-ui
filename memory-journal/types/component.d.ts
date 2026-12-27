/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#body": HTMLTextAreaElement;
  readonly "#add": HTMLButtonElement;
  readonly "#save": HTMLButtonElement;
  readonly "#notes": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
