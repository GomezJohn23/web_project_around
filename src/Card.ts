import { CardData } from "./types.js";

export class Card {
  private data: CardData;
  private templateSelector: string;
  private userId: string;
  private handleCardClick: (image: HTMLImageElement) => void;
  private handleCardLike: (
    cardId: string,
    isLiked: boolean
  ) => Promise<CardData>;
  private handleCardDelete: (cardId: string, cardElement: HTMLElement) => void;

  constructor(
    data: CardData,
    templateSelector: string,
    userId: string,
    handleCardClick: (image: HTMLImageElement) => void,
    handleCardLike: (cardId: string, isLiked: boolean) => Promise<CardData>,
    handleCardDelete: (cardId: string, cardElement: HTMLElement) => void
  ) {
    this.data = data;
    this.templateSelector = templateSelector;
    this.userId = userId;
    this.handleCardClick = handleCardClick;
    this.handleCardLike = handleCardLike;
    this.handleCardDelete = handleCardDelete;
  }

  private getTemplate(): DocumentFragment {
    const template = document.querySelector(
      this.templateSelector
    ) as HTMLTemplateElement;
    return template.content.cloneNode(true) as DocumentFragment;
  }

  private setData(): HTMLElement {
    const cardElement = this.getTemplate();
    const cardImage = cardElement.querySelector(
      ".card__image"
    ) as HTMLImageElement;
    const cardTitle = cardElement.querySelector(".card__title") as HTMLElement;
    const likeButton = cardElement.querySelector(
      ".card__like-button"
    ) as HTMLButtonElement;
    const deleteButton = cardElement.querySelector(
      ".card__delete-button"
    ) as HTMLButtonElement;

    cardImage.src = this.data.link;
    cardImage.alt = this.data.name;
    cardTitle.textContent = this.data.name;

    if (this.data.isLiked) {
      likeButton.classList.add("card__like-button_is-active");
    }

    if (this.data.owner !== this.userId) {
      deleteButton.remove();
    }

    return cardElement as unknown as HTMLElement;
  }

  private setEventListeners(cardElement: HTMLElement): void {
    const likeButton = cardElement.querySelector(
      ".card__like-button"
    ) as HTMLButtonElement;
    const deleteButton = cardElement.querySelector(
      ".card__delete-button"
    ) as HTMLButtonElement;
    const cardImage = cardElement.querySelector(
      ".card__image"
    ) as HTMLImageElement;

    likeButton.addEventListener("click", async () => {
      try {
        const updatedCard = await this.handleCardLike(
          this.data._id,
          this.data.isLiked
        );

        this.data.isLiked = updatedCard.isLiked;
        likeButton.classList.toggle(
          "card__like-button_is-active",
          updatedCard.isLiked
        );
      } catch (err) {
        console.error(err);
      }
    });

    if (deleteButton) {
      deleteButton.addEventListener("click", () => {
        const card = deleteButton.closest(".card") as HTMLElement;
        this.handleCardDelete(this.data._id, card);
      });
    }

    cardImage.addEventListener("click", () => {
      this.handleCardClick(cardImage);
    });
  }

  public getElement(): HTMLElement {
    const cardElement = this.setData();
    this.setEventListeners(cardElement);
    return cardElement;
  }
}
