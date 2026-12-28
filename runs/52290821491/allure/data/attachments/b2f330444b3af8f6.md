# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpage.spec.ts >> verify company logo exists on product page
- Location: tests/productpage.spec.ts:11:1

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'E-Mail Address' })

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | import { BasePage } from "./BasePage.js";
  3  | 
  4  | export class LoginPage extends BasePage {
  5  | 
  6  |     //private Locators:
  7  |     private readonly emailId: Locator;
  8  |     private readonly password: Locator;
  9  |     private readonly loginBtn: Locator;
  10 |     private readonly forgottenPasswordLink: Locator;
  11 |     private readonly loginErrorMessage: Locator;
  12 | 
  13 |     constructor(page: Page) {
  14 |         super(page);
  15 |         this.emailId = page.getByRole('textbox', { name: 'E-Mail Address' });
  16 |         this.password = page.getByRole('textbox', { name: 'Password' });
  17 |         this.loginBtn = page.getByRole('button', { name: 'Login' });
  18 |         this.forgottenPasswordLink = page.getByRole('link', { name: 'Forgotten Password' }).first();
  19 |         this.loginErrorMessage = page.locator('.alert.alert-danger.alert-dismissible');
  20 |     }
  21 | 
  22 |     //public page actions(method)/behaviour
  23 |     async goToLoginPage(): Promise<void> {
  24 |         await this.page.goto('opencart/index.php?route=account/login');
  25 |     }
  26 | 
  27 |     // async getLoginPageTitle(): Promise<string> {
  28 |     //     return await this.page.title();
  29 |     // }
  30 | 
  31 |     async isForgotPwdLinkExist(): Promise<boolean> {
  32 |         return await this.forgottenPasswordLink.isVisible();
  33 |     }
  34 | 
  35 |     async doLogin(username: string, password: string): Promise<void> {
  36 |         console.log(`user creds: ${username} : ${password}`);
> 37 |         await this.emailId.fill(username);
     |                            ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  38 |         await this.password.fill(password);
  39 |         await this.loginBtn.click();
  40 |     }
  41 | 
  42 |     async isInvalidLoginErrorDisplayed(): Promise<boolean> {
  43 |         return await this.loginErrorMessage.isVisible();
  44 |     }
  45 | } 
```