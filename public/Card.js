export class Card {
    constructor(data, templateSelector, userId, handleCardClick, handleCardLike, handleCardDelete) {
        this.data = data;
        this.templateSelector = templateSelector;
        this.userId = userId;
        this.handleCardClick = handleCardClick;
        this.handleCardLike = handleCardLike;
        this.handleCardDelete = handleCardDelete;
    }
    getTemplate() {
        const template = document.querySelector(this.templateSelector);
        return template.content.cloneNode(true);
    }
    setData() {
        const cardElement = this.getTemplate();
        const cardImage = cardElement.querySelector(".card__image");
        const cardTitle = cardElement.querySelector(".card__title");
        const likeButton = cardElement.querySelector(".card__like-button");
        const deleteButton = cardElement.querySelector(".card__delete-button");
        cardImage.src = this.data.link;
        cardImage.alt = this.data.name;
        cardTitle.textContent = this.data.name;
        if (this.data.isLiked) {
            likeButton.classList.add("card__like-button_is-active");
        }
        if (this.data.owner !== this.userId) {
            deleteButton.remove();
        }
        return cardElement;
    }
    setEventListeners(cardElement) {
        const likeButton = cardElement.querySelector(".card__like-button");
        const deleteButton = cardElement.querySelector(".card__delete-button");
        const cardImage = cardElement.querySelector(".card__image");
        likeButton.addEventListener("click", async () => {
            try {
                const updatedCard = await this.handleCardLike(this.data._id, this.data.isLiked);
                this.data.isLiked = updatedCard.isLiked;
                likeButton.classList.toggle("card__like-button_is-active", updatedCard.isLiked);
            }
            catch (err) {
                console.error(err);
            }
        });
        if (deleteButton) {
            deleteButton.addEventListener("click", () => {
                const card = deleteButton.closest(".card");
                this.handleCardDelete(this.data._id, card);
            });
        }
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
