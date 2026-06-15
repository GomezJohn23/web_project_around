export class Popup {
  protected popupElement: HTMLElement;

  constructor(popupSelector: string) {
    this.popupElement = document.querySelector(popupSelector) as HTMLElement;
  }

  public open(): void {
    this.popupElement.classList.add("popup_is-opened");
  }

  public close(): void {
    this.popupElement.classList.remove("popup_is-opened");
  }

  private handleEscClose(evt: KeyboardEvent): void {
    if (evt.key === "Escape") {
      this.close();
    }
  }

  public setEventListeners(): void {
    const closeButton = this.popupElement.querySelector(
      ".popup__close"
    ) as HTMLButtonElement;
    const popupContent = this.popupElement.querySelector(
      ".popup__content"
    ) as HTMLElement;

    closeButton.addEventListener("click", () => {
      this.close();
    });

    this.popupElement.addEventListener("click", (evt: Event) => {
      if (evt.target === this.popupElement) {
        this.close();
      }
    });

    document.addEventListener("keydown", (evt: KeyboardEvent) => {
      if (this.popupElement.classList.contains("popup_is-opened")) {
        this.handleEscClose(evt);
      }
    });
  }
}
