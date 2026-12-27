/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#date": HTMLInputElement;
  readonly "#duration": HTMLInputElement;
  readonly "#due": HTMLParagraphElement;
  readonly "#span": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
