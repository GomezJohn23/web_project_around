export class Popup {
    constructor(popupSelector) {
        this.popupElement = document.querySelector(popupSelector);
    }
    open() {
        this.popupElement.classList.add("popup_is-opened");
    }
    close() {
        this.popupElement.classList.remove("popup_is-opened");
    }
    handleEscClose(evt) {
        if (evt.key === "Escape") {
            this.close();
        }
    }
    setEventListeners() {
        const closeButton = this.popupElement.querySelector(".popup__close");
        const popupContent = this.popupElement.querySelector(".popup__content");
        closeButton.addEventListener("click", () => {
            this.close();
        });
        this.popupElement.addEventListener("click", (evt) => {
            if (evt.target === this.popupElement) {
                this.close();
            }
        });
        document.addEventListener("keydown", (evt) => {
            if (this.popupElement.classList.contains("popup_is-opened")) {
                this.handleEscClose(evt);
            }
        });
    }
}
