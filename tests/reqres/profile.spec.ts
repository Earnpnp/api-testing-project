import { test, expect } from "@playwright/test";
import { ProfileService } from "../../services/reqres/ProfileService";

test.describe("Reqres API", async () => {
  let profileService: ProfileService;
  test.beforeEach(async ({ request }) => {
    profileService = new ProfileService(request);
  });
  test("@reqres Get user profile success", async () => {
    const response = await profileService.getProfileById(12);
    expect(response.status()).toBe(200);
    // console.log(response.json());

    const body = await response.json();
    //เช็คทีละ field ดีกว่า
    const expectedBody = {
      id: "12",
      Email: "rachel.howell@reqres.in",
      FirstName: "Rachel",
      LastName: "Howell",
      Avatar: "https://reqres.in/img/faces/12-image.jpg",
    };

    expect(body).toMatchObject(expectedBody);
  });

  //   test("Get user profile but user not found", async () => {
  //     const response = await profileService.getProfileById(1234);
  //     expect(response.status()).toBe(404);
  //     const body = await response.json();
  //     expect(body).toEqual({});
  //   });
});
