import { Popup } from "./Popup.js";

type FormSubmitCallback = (
  data: Record<string, string>
) => void | Promise<void>;

export class PopupWithForm extends Popup {
  private formElement: HTMLFormElement;
  private submitButton: HTMLButtonElement;
  private handleSubmit: FormSubmitCallback;
  private defaultButtonText: string;
  private loadingText: string;

  constructor(
    popupSelector: string,
    handleSubmit: FormSubmitCallback,
    loadingText: string
  ) {
    super(popupSelector);
    this.formElement = this.popupElement.querySelector(
      ".popup__form"
    ) as HTMLFormElement;
    this.submitButton = this.formElement.querySelector(
      ".popup__button"
    ) as HTMLButtonElement;
    this.handleSubmit = handleSubmit;
    this.defaultButtonText = this.submitButton.textContent || "";
    this.loadingText = loadingText;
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
    this.formElement.addEventListener("submit", async (evt: SubmitEvent) => {
      evt.preventDefault();
      this.submitButton.textContent = this.loadingText;
      this.submitButton.disabled = true;

      try {
        await this.handleSubmit(this.getInputValues());
        this.close();
      } finally {
        this.submitButton.textContent = this.defaultButtonText;
      }
    });
  }

  public close(): void {
    this.formElement.reset();
    this.submitButton.textContent = this.defaultButtonText;
    super.close();
  }
}
