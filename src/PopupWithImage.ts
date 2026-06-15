import { Popup } from "./Popup.js";

export class PopupWithImage extends Popup {
  private imageElement: HTMLImageElement;
  private captionElement: HTMLElement;

  constructor(popupSelector: string) {
    super(popupSelector);
    this.imageElement = this.popupElement.querySelector(
      ".popup__image"
    ) as HTMLImageElement;
    this.captionElement = this.popupElement.querySelector(
      ".popup__caption"
    ) as HTMLElement;
  }

  public open(imageSrc?: string, imageAlt?: string): void {
    if (imageSrc && imageAlt) {
      this.imageElement.src = imageSrc;
      this.imageElement.alt = imageAlt;
      this.captionElement.textContent = imageAlt;
    }
    super.open();
  }
}
