import { enableValidation } from "./validate.js";
// Array con las tarjetas iniciales
let initialCards = [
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

// Activa/desactiva el botón de "Me gusta"
function handleLikeButtonClick(evt) {
  const likeButton = evt.target;
  likeButton.classList.toggle("card__like-button_is-active");
}

// Elimina una tarjeta del DOM
function handleDeleteButtonClick(evt) {
  const deleteButton = evt.target;
  const card = deleteButton.closest(".card");
  if (card) {
    card.remove();
  }
}
// Crea un elemento de tarjeta con datos y event listeners

function getCardElement(data = {}) {
  const { name = "Sin nombre", link = "" } = data;
  const template = document.querySelector("#card-template");
  const cardElement = template.content.cloneNode(true);

  const cardImage = cardElement.querySelector(".card__image");
  const cardTitle = cardElement.querySelector(".card__title");
  const likeButton = cardElement.querySelector(".card__like-button");
  const deleteButton = cardElement.querySelector(".card__delete-button");

  cardImage.src = link;
  cardImage.alt = name;
  cardTitle.textContent = name;

  likeButton.addEventListener("click", handleLikeButtonClick);
  deleteButton.addEventListener("click", handleDeleteButtonClick);
  cardImage.addEventListener("click", handleCardImageClick);

  return cardElement;
  // Abre el modal con la imagen ampliada
}

function handleCardImageClick(evt) {
  const image = evt.target;
  imagePopupImage.src = image.src;
  imagePopupImage.alt = image.alt;
  imagePopupCaption.textContent = image.alt;
  openModal(imagePopup);
  // Renderiza una tarjeta en el contenedor
}

function renderCard(name, link, container) {
  const cardElement = getCardElement({ name, link });
  container.prepend(cardElement);
  // Renderiza todas las tarjetas iniciales
}

const cardsContainer = document.querySelector(".cards__list");

initialCards.forEach((item) => {
  // Elementos del DOM para editar perfil
  renderCard(item.name, item.link, cardsContainer);
});

const editProfileButton = document.querySelector(".profile__edit-button");
const editProfileModal = document.querySelector("#edit-popup");
const closeButton = editProfileModal.querySelector(".popup__close");
const profileName = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");

const profileNameInput = document.querySelector(".popup__input_type_name");
const profileDescriptionInput = document.querySelector(
  ".popup__input_type_description",
);

function openModal(modal) {
  modal.classList.add("popup_is-opened");

  document.addEventListener("keydown", handleEscClose);
}

// Carga los datos actuales del perfil en el formulario
function closeModal(modal) {
  modal.classList.remove("popup_is-opened");

  document.removeEventListener("keydown", handleEscClose);
}

// Cierra el modal al hacer clic en el fondo
function handleOverlayClick(evt) {
  if (evt.target === evt.currentTarget) {
    closeModal(evt.currentTarget);
  }
}

// Cierra el modal al presionar la tecla "Escape"
function handleEscClose(evt) {
  if (evt.key === "Escape") {
    const openedPopup = document.querySelector(".popup_is-opened");

    closeModal(openedPopup);
  }
}

// Abre el modal de edición del perfil
function fillProfileForm() {
  profileNameInput.value = profileName.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  openModal(editProfileModal);
}

editProfileButton.addEventListener("click", handleOpenEditModal);

closeButton.addEventListener("click", function () {
  // Guarda los cambios del perfil
  closeModal(editProfileModal);
});

let formElement = editProfileModal.querySelector(".popup__form");

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  let nameInput = profileNameInput.value;
  let descriptionInput = profileDescriptionInput.value;

  profileName.textContent = nameInput;
  profileDescription.textContent = descriptionInput;

  // Elementos del DOM para agregar nuevas tarjetas
  closeModal(editProfileModal);
}

formElement.addEventListener("submit", handleProfileFormSubmit);

const addCardButton = document.querySelector(".profile__add-button");
// Abre el modal para agregar tarjeta
const newCardModal = document.querySelector("#new-card-popup");
const newCardCloseButton = newCardModal.querySelector(".popup__close");
const newCardForm = document.querySelector("#new-card-form");
const cardNameInput = newCardForm.querySelector(".popup__input_type_card-name");
// Agrega una nueva tarjeta y reinicia el formulario
const cardLinkInput = newCardForm.querySelector(".popup__input_type_url");
const popups = document.querySelectorAll(".popup");

// Cierra el modal al hacer clic en el fondo
popups.forEach((popup) => {
  popup.addEventListener("click", handleOverlayClick);
});

function handleOpenNewCardModal() {
  openModal(newCardModal);
}

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  const name = cardNameInput.value;
  const link = cardLinkInput.value;

  renderCard(name, link, cardsContainer);

  closeModal(newCardModal);
  newCardForm.reset();
}
// Elementos del DOM para ver imagen ampliada

addCardButton.addEventListener("click", handleOpenNewCardModal);

newCardCloseButton.addEventListener("click", function () {
  closeModal(newCardModal);
});

const imagePopup = document.querySelector("#image-popup");
const imagePopupCloseButton = imagePopup.querySelector(".popup__close");
const imagePopupImage = imagePopup.querySelector(".popup__image");
const imagePopupCaption = imagePopup.querySelector(".popup__caption");

imagePopupCloseButton.addEventListener("click", function () {
  closeModal(imagePopup);
});

newCardForm.addEventListener("submit", handleCardFormSubmit);

enableValidation();
