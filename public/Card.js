export class Card {
    constructor(data, templateSelector, handleCardClick) {
        this.data = data;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;
    }
    getTemplate() {
        const template = document.querySelector(this.templateSelector);
        return template.content.cloneNode(true);
    }
    setData() {
        const cardElement = this.getTemplate();
        const cardImage = cardElement.querySelector(".card__image");
        const cardTitle = cardElement.querySelector(".card__title");
        cardImage.src = this.data.link;
        cardImage.alt = this.data.name;
        cardTitle.textContent = this.data.name;
        return cardElement;
    }
    setEventListeners(cardElement) {
        const likeButton = cardElement.querySelector(".card__like-button");
        const deleteButton = cardElement.querySelector(".card__delete-button");
        const cardImage = cardElement.querySelector(".card__image");
        likeButton.addEventListener("click", () => {
            likeButton.classList.toggle("card__like-button_is-active");
        });
        deleteButton.addEventListener("click", () => {
            const card = deleteButton.closest(".card");
            if (card) {
                card.remove();
            }
        });
        cardImage.addEventListener("click", () => {
            this.handleCardClick(cardImage);
        });
    }
    getElement() {
        const cardElement = this.setData();
        this.setEventListeners(cardElement);
        return cardElement;
    }
}
