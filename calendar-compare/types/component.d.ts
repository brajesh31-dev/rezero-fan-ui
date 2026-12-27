/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#start": HTMLInputElement;
  readonly "#end": HTMLInputElement;
  readonly "#days": HTMLParagraphElement;
  readonly "#weeks": HTMLParagraphElement;
  readonly "#months": HTMLDivElement;
  readonly "#status": HTMLParagraphElement;
}
