interface UserData {
  nameSelector: string;
  jobSelector: string;
}

interface UserInfoData {
  name: string;
  job: string;
}

export class UserInfo {
  private nameElement: HTMLElement;
  private jobElement: HTMLElement;

  constructor(selectors: UserData) {
    this.nameElement = document.querySelector(selectors.nameSelector) as HTMLElement;
    this.jobElement = document.querySelector(selectors.jobSelector) as HTMLElement;
  }

  public getUserInfo(): UserInfoData {
    return {
      name: this.nameElement.textContent || "",
      job: this.jobElement.textContent || "",
    };
  }

  public setUserInfo(data: UserInfoData): void {
    this.nameElement.textContent = data.name;
    this.jobElement.textContent = data.job;
  }
}
