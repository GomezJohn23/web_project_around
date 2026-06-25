import {
  CardData,
  CardFormData,
  UserAvatarFormData,
  UserData,
  UserProfileFormData,
} from "./types.js";

interface ApiOptions {
  baseUrl: string;
  headers: Record<string, string>;
}

export class Api {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor(options: ApiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  private async _checkResponse<T>(res: Response): Promise<T> {
    if (!res.ok) {
      throw new Error(`Error: ${res.status}`);
    }

    return res.json();
  }

  async getUserInfo(): Promise<UserData> {
    const res = await fetch(`${this.baseUrl}/users/me`, {
      headers: this.headers,
    });

    return this._checkResponse<UserData>(res);
  }

  async getInitialCards(): Promise<CardData[]> {
    const res = await fetch(`${this.baseUrl}/cards/`, {
      headers: this.headers,
    });

    return this._checkResponse<CardData[]>(res);
  }

  async updateUserInfo(data: UserProfileFormData): Promise<UserData> {
    const res = await fetch(`${this.baseUrl}/users/me`, {
      method: "PATCH",
      headers: this.headers,
      body: JSON.stringify(data),
    });

    return this._checkResponse<UserData>(res);
  }

  async addCard(data: CardFormData): Promise<CardData> {
    const res = await fetch(`${this.baseUrl}/cards/`, {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify(data),
    });

    return this._checkResponse<CardData>(res);
  }

  async changeCardLikeStatus(
    cardId: string,
    isLiked: boolean
  ): Promise<CardData> {
    const res = await fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
      method: isLiked ? "DELETE" : "PUT",
      headers: this.headers,
    });

    return this._checkResponse<CardData>(res);
  }

  async deleteCard(cardId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this.headers,
    });

    if (!res.ok) {
      throw new Error(`Error: ${res.status}`);
    }
  }

  async updateAvatar(data: UserAvatarFormData): Promise<UserData> {
    const res = await fetch(`${this.baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this.headers,
      body: JSON.stringify(data),
    });

    return this._checkResponse<UserData>(res);
  }
}
