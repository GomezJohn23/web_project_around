import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    constructor(popupSelector, handleSubmit, loadingText) {
        super(popupSelector);
        this.formElement = this.popupElement.querySelector(".popup__form");
        this.submitButton = this.formElement.querySelector(".popup__button");
        this.handleSubmit = handleSubmit;
        this.defaultButtonText = this.submitButton.textContent || "";
        this.loadingText = loadingText;
    }
    getInputValues() {
        const inputList = Array.from(this.formElement.querySelectorAll(".popup__input"));
        const formData = {};
        inputList.forEach((input) => {
            formData[input.name] = input.value;
        });
        return formData;
    }
    setEventListeners() {
        super.setEventListeners();
        this.formElement.addEventListener("submit", async (evt) => {
            evt.preventDefault();
            this.submitButton.textContent = this.loadingText;
            this.submitButton.disabled = true;
            try {
                await this.handleSubmit(this.getInputValues());
                this.close();
            }
            finally {
                this.submitButton.textContent = this.defaultButtonText;
            }
        });
    }
    close() {
        this.formElement.reset();
        this.submitButton.textContent = this.defaultButtonText;
        super.close();
    }
}
