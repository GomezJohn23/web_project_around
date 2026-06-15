import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    constructor(popupSelector, handleSubmit) {
        super(popupSelector);
        this.formElement = this.popupElement.querySelector(".popup__form");
        this.handleSubmit = handleSubmit;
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
        this.formElement.addEventListener("submit", (evt) => {
            evt.preventDefault();
            this.handleSubmit(this.getInputValues());
            this.close();
        });
    }
    close() {
        this.formElement.reset();
        super.close();
    }
}
