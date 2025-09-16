import { test } from "../fixtures/pom-fixture";

test("Temp test", async ({ page, loginPage }) => {
  await loginPage.goToOrangeHrm();
  await loginPage.loginOrangeHrm("Admin", "admin123");
});
