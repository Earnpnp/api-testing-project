import { APIRequestContext, expect } from "@playwright/test";
export class ProfileService {
  constructor(private request: APIRequestContext) {}
  async getProfileById(id: number) {
    return await this.request.get(`/api/users/${id}`, {
      headers: {
        "x-api-key": "free_user_3Dqj4Kj6NXFmYRMO1YPC9FNP1xn",
      },
    });
  }
}
