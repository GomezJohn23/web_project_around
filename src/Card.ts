export interface CardData {
  name: string;
  link: string;
}

export class Card {
  private data: CardData;
  private templateSelector: string;
  private handleCardClick: (image: HTMLImageElement) => void;

  constructor(
    data: CardData,
    templateSelector: string,
    handleCardClick: (image: HTMLImageElement) => void
  ) {
    this.data = data;
    this.templateSelector = templateSelector;
    this.handleCardClick = handleCardClick;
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

    cardImage.src = this.data.link;
    cardImage.alt = this.data.name;
    cardTitle.textContent = this.data.name;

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

    likeButton.addEventListener("click", () => {
      likeButton.classList.toggle("card__like-button_is-active");
    });

    deleteButton.addEventListener("click", () => {
      const card = deleteButton.closest(".card") as HTMLElement;
      if (card) {
        card.remove();
      }
    });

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
