const {test,expect}=require("@playwright/test");

test("Valid login",function({page}){
    page.goto("https://www.saucedemo.com/");
    page.locator("#user-name").type("standard_user");
    page.locator("#password").type("secret_sauce");
    page.locator("#login-button").click();
    expect(page.locator(".title")).toHaveText("Products");
});

