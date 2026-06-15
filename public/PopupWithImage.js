import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    constructor(popupSelector) {
        super(popupSelector);
        this.imageElement = this.popupElement.querySelector(".popup__image");
        this.captionElement = this.popupElement.querySelector(".popup__caption");
    }
    open(imageSrc, imageAlt) {
        if (imageSrc && imageAlt) {
            this.imageElement.src = imageSrc;
            this.imageElement.alt = imageAlt;
            this.captionElement.textContent = imageAlt;
        }
        super.open();
    }
}
