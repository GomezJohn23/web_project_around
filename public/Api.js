export class Api {
    constructor(options) {
        this.baseUrl = options.baseUrl;
        this.headers = options.headers;
    }
    async _checkResponse(res) {
        if (!res.ok) {
            throw new Error(`Error: ${res.status}`);
        }
        return res.json();
    }
    async getUserInfo() {
        const res = await fetch(`${this.baseUrl}/users/me`, {
            headers: this.headers,
        });
        return this._checkResponse(res);
    }
    async getInitialCards() {
        const res = await fetch(`${this.baseUrl}/cards/`, {
            headers: this.headers,
        });
        return this._checkResponse(res);
    }
    async updateUserInfo(data) {
        const res = await fetch(`${this.baseUrl}/users/me`, {
            method: "PATCH",
            headers: this.headers,
            body: JSON.stringify(data),
        });
        return this._checkResponse(res);
    }
    async addCard(data) {
        const res = await fetch(`${this.baseUrl}/cards/`, {
            method: "POST",
            headers: this.headers,
            body: JSON.stringify(data),
        });
        return this._checkResponse(res);
    }
    async changeCardLikeStatus(cardId, isLiked) {
        const res = await fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
            method: isLiked ? "DELETE" : "PUT",
            headers: this.headers,
        });
        return this._checkResponse(res);
    }
    async deleteCard(cardId) {
        const res = await fetch(`${this.baseUrl}/cards/${cardId}`, {
            method: "DELETE",
            headers: this.headers,
        });
        if (!res.ok) {
            throw new Error(`Error: ${res.status}`);
        }
    }
    async updateAvatar(data) {
        const res = await fetch(`${this.baseUrl}/users/me/avatar`, {
            method: "PATCH",
            headers: this.headers,
            body: JSON.stringify(data),
        });
        return this._checkResponse(res);
    }
}
