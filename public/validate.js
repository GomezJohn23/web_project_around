// Verificar la validez del campo de entrada
function showInputError(inputElement, errorMessage) {
    const errorElement = document.querySelector(`#${inputElement.name}-error`);
    inputElement.classList.add("popup__input_type_error");
    errorElement.textContent = errorMessage;
}
//remover el mensaje de error
function hideInputError(inputElement) {
    const errorElement = document.querySelector(`#${inputElement.name}-error`);
    inputElement.classList.remove("popup__input_type_error");
    errorElement.textContent = "";
}
function checkInputValidity(inputElement) {
    if (!inputElement.validity.valid) {
        showInputError(inputElement, inputElement.validationMessage);
    }
    else {
        hideInputError(inputElement);
    }
}
//Verificar si hay un error de validación en el campo de entrada
function hasInvalidInput(inputList) {
    return inputList.some((inputElement) => {
        return !inputElement.validity.valid;
    });
}
//Activar o desactivar el botón de envío del formulario
function toggleButtonState(inputList, buttonElement) {
    if (hasInvalidInput(inputList)) {
        buttonElement.disabled = true;
        buttonElement.classList.add("popup__button_disabled");
    }
    else {
        buttonElement.disabled = false;
        buttonElement.classList.remove("popup__button_disabled");
    }
}
// Actualiza el mensaje de error
function setEventListeners(formElement) {
    const inputList = Array.from(formElement.querySelectorAll(".popup__input"));
    const buttonElement = formElement.querySelector(".popup__button");
    toggleButtonState(inputList, buttonElement);
    inputList.forEach((inputElement) => {
        inputElement.addEventListener("input", () => {
            checkInputValidity(inputElement);
            toggleButtonState(inputList, buttonElement);
        });
    });
}
//exportar la funcion 
export function enableValidation() {
    const formList = Array.from(document.querySelectorAll(".popup__form"));
    formList.forEach((formElement) => {
        setEventListeners(formElement);
    });
}
