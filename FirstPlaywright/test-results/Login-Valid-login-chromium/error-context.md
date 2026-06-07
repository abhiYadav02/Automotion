# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.js >> Valid login
- Location: tests\Login.spec.js:3:1

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://www.saucedemo.com/", waiting until "load"

```

# Test source

```ts
  1  | const {test,expect}=require("@playwright/test");
  2  | 
  3  | test("Valid login",function({page}){
> 4  |     page.goto("https://www.saucedemo.com/");
     |          ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  5  |     page.locator("#user-name").type("standard_user");
  6  |     page.locator("#password").type("secret_sauce");
  7  |     page.locator("#login-button").click();
  8  |     expect(page.locator(".title")).toHaveText("Products");
  9  | });
  10 | 
  11 | 
```