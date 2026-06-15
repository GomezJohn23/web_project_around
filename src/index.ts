import { Card, CardData } from "./Card.js";
import { Section } from "./Section.js";
import { FormValidator } from "./FormValidator.js";
import { defaultFormConfig } from "./utils/constants.js";
import { Popup } from "./Popup.js";
import { PopupWithImage } from "./PopupWithImage.js";
import { PopupWithForm } from "./PopupWithForm.js";
import { UserInfo } from "./UserInfo.js";

const initialCards: CardData[] = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
});

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

const handleCardClick = (image: HTMLImageElement) => {
  imagePopup.open(image.src, image.alt);
};

const cardSection = new Section<CardData>(
  {
    items: initialCards,
    renderer: (item: CardData) => {
      const card = new Card(item, "#card-template", handleCardClick);
      return card.getElement();
    },
  },
  ".cards__list"
);

cardSection.render();

const editProfileForm = document.querySelector(
  "#edit-profile-form"
) as HTMLFormElement;
const editProfilePopup = new PopupWithForm(
  "#edit-popup",
  (data: Record<string, string>) => {
    userInfo.setUserInfo({
      name: data.name,
      job: data.description,
    });
  }
);

editProfilePopup.setEventListeners();

const editProfileValidator = new FormValidator(defaultFormConfig, editProfileForm);
editProfileValidator.enableValidation();

const editProfileButton = document.querySelector(
  ".profile__edit-button"
) as HTMLButtonElement;
editProfileButton.addEventListener("click", () => {
  const currentInfo = userInfo.getUserInfo();
  const nameInput = editProfileForm.querySelector(
    ".popup__input_type_name"
  ) as HTMLInputElement;
  const descriptionInput = editProfileForm.querySelector(
    ".popup__input_type_description"
  ) as HTMLInputElement;

  nameInput.value = currentInfo.name;
  descriptionInput.value = currentInfo.job;

  editProfileValidator.resetValidation();
  editProfilePopup.open();
});

const newCardForm = document.querySelector(
  "#new-card-form"
) as HTMLFormElement;
const newCardPopup = new PopupWithForm(
  "#new-card-popup",
  (data: Record<string, string>) => {
    const newCard = new Card(
      { name: data["place-name"], link: data.link },
      "#card-template",
      handleCardClick
    );
    cardSection.addItem(newCard.getElement());
  }
);

newCardPopup.setEventListeners();

const newCardValidator = new FormValidator(defaultFormConfig, newCardForm);
newCardValidator.enableValidation();

const addCardButton = document.querySelector(
  ".profile__add-button"
) as HTMLButtonElement;
addCardButton.addEventListener("click", () => {
  newCardValidator.resetValidation();
  newCardPopup.open();
});
