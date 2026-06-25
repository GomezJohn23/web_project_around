import { Popup } from "./Popup.js";

export class PopupWithConfirmation extends Popup {
  private confirmButton: HTMLButtonElement;
  private handleConfirm: () => void;

  constructor(popupSelector: string, handleConfirm: () => void) {
    super(popupSelector);
    this.confirmButton = this.popupElement.querySelector(
      ".popup__button"
    ) as HTMLButtonElement;
    this.handleConfirm = handleConfirm;
  }

  public setEventListeners(): void {
    super.setEventListeners();
    this.confirmButton.addEventListener("click", () => {
      this.handleConfirm();
      this.close();
    });
  }
}
