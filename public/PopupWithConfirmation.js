import { Popup } from "./Popup.js";
export class PopupWithConfirmation extends Popup {
    constructor(popupSelector, handleConfirm) {
        super(popupSelector);
        this.confirmButton = this.popupElement.querySelector(".popup__button");
        this.handleConfirm = handleConfirm;
    }
    setEventListeners() {
        super.setEventListeners();
        this.confirmButton.addEventListener("click", () => {
            this.handleConfirm();
            this.close();
        });
    }
}
