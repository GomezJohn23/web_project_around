import { Card } from "./Card.js";
import { Section } from "./Section.js";
import { FormValidator } from "./FormValidator.js";
import { defaultFormConfig, apiConfig } from "./utils/constants.js";
import { PopupWithImage } from "./PopupWithImage.js";
import { PopupWithForm } from "./PopupWithForm.js";
import { PopupWithConfirmation } from "./PopupWithConfirmation.js";
import { UserInfo } from "./UserInfo.js";
import { Api } from "./Api.js";
import { CardData } from "./types.js";

const api = new Api(apiConfig);

let cardSection: Section<CardData>;
let currentUserId = "";
let cardToDelete: { id: string; element: HTMLElement } | null = null;

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  aboutSelector: ".profile__description",
  avatarSelector: ".profile__image",
});

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

const deleteCardPopup = new PopupWithConfirmation(
  "#delete-card-popup",
  async () => {
    if (!cardToDelete) {
      return;
    }

    try {
      await api.deleteCard(cardToDelete.id);
      cardToDelete.element.remove();
      cardToDelete = null;
    } catch (err) {
      console.error(err);
    }
  }
);
deleteCardPopup.setEventListeners();

const handleCardClick = (image: HTMLImageElement) => {
  imagePopup.open(image.src, image.alt);
};

const handleCardLike = (cardId: string, isLiked: boolean) => {
  return api.changeCardLikeStatus(cardId, isLiked);
};

const handleCardDelete = (cardId: string, cardElement: HTMLElement) => {
  cardToDelete = { id: cardId, element: cardElement };
  deleteCardPopup.open();
};

const editProfileForm = document.querySelector(
  "#edit-profile-form"
) as HTMLFormElement;
const editProfilePopup = new PopupWithForm(
  "#edit-popup",
  async (data: Record<string, string>) => {
    try {
      const updatedUser = await api.updateUserInfo({
        name: data.name,
        about: data.description,
      });

      userInfo.setUserInfo({
        name: updatedUser.name,
        about: updatedUser.about,
        avatar: updatedUser.avatar,
      });
    } catch (err) {
      console.error(err);
    }
  },
  "Guardando..."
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
  descriptionInput.value = currentInfo.about;

  editProfileValidator.resetValidation();
  editProfilePopup.open();
});

const editAvatarForm = document.querySelector(
  "#edit-avatar-form"
) as HTMLFormElement;
const editAvatarPopup = new PopupWithForm(
  "#edit-avatar-popup",
  async (data: Record<string, string>) => {
    try {
      const updatedUser = await api.updateAvatar({ avatar: data.avatar });

      userInfo.setUserInfo({
        name: updatedUser.name,
        about: updatedUser.about,
        avatar: updatedUser.avatar,
      });
    } catch (err) {
      console.error(err);
    }
  },
  "Guardando..."
);

editAvatarPopup.setEventListeners();

const editAvatarValidator = new FormValidator(defaultFormConfig, editAvatarForm);
editAvatarValidator.enableValidation();

const editAvatarButton = document.querySelector(
  ".profile__image-edit-button"
) as HTMLButtonElement;
editAvatarButton.addEventListener("click", () => {
  const avatarInput = editAvatarForm.querySelector(
    ".popup__input_type_avatar"
  ) as HTMLInputElement;

  avatarInput.value = userInfo.getUserInfo().avatar;
  editAvatarValidator.resetValidation();
  editAvatarPopup.open();
});

const newCardForm = document.querySelector(
  "#new-card-form"
) as HTMLFormElement;
const newCardPopup = new PopupWithForm(
  "#new-card-popup",
  async (data: Record<string, string>) => {
    try {
      const newCardData = await api.addCard({
        name: data["place-name"],
        link: data.link,
      });

      const card = new Card(
        newCardData,
        "#card-template",
        currentUserId,
        handleCardClick,
        handleCardLike,
        handleCardDelete
      );
      cardSection.addItem(card.getElement());
    } catch (err) {
      console.error(err);
    }
  },
  "Creando..."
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

async function init() {
  try {
    const [userData, initialCards] = await Promise.all([
      api.getUserInfo(),
      api.getInitialCards(),
    ]);

    currentUserId = userData._id;
    userInfo.setUserInfo({
      name: userData.name,
      about: userData.about,
      avatar: userData.avatar,
    });

    cardSection = new Section<CardData>(
      {
        items: initialCards,
        renderer: (item: CardData) => {
          const card = new Card(
            item,
            "#card-template",
            currentUserId,
            handleCardClick,
            handleCardLike,
            handleCardDelete
          );
          return card.getElement();
        },
      },
      ".cards__list"
    );

    cardSection.render();
  } catch (err) {
    console.error("Fallo al cargar datos iniciales:", err);
  }
}

init();
