import { Popup } from "./Popup.js";

type FormSubmitCallback = (data: Record<string, string>) => void;

export class PopupWithForm extends Popup {
  private formElement: HTMLFormElement;
  private handleSubmit: FormSubmitCallback;

  constructor(popupSelector: string, handleSubmit: FormSubmitCallback) {
    super(popupSelector);
    this.formElement = this.popupElement.querySelector(
      ".popup__form"
    ) as HTMLFormElement;
    this.handleSubmit = handleSubmit;
  }

  private getInputValues(): Record<string, string> {
    const inputList = Array.from(
      this.formElement.querySelectorAll(".popup__input")
    ) as HTMLInputElement[];
    const formData: Record<string, string> = {};

    inputList.forEach((input) => {
      formData[input.name] = input.value;
    });

    return formData;
  }

  public setEventListeners(): void {
    super.setEventListeners();
    this.formElement.addEventListener("submit", (evt: SubmitEvent) => {
      evt.preventDefault();
      this.handleSubmit(this.getInputValues());
      this.close();
    });
  }

  public close(): void {
    this.formElement.reset();
    super.close();
  }
}
