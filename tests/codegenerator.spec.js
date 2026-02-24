import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('maddy@123');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('iampsychedelic');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('mathan@123');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('');
  await page.locator('#loginusername').press('CapsLock');
  await page.locator('#loginusername').fill('A');
  await page.locator('#loginusername').press('CapsLock');
  await page.locator('#loginusername').fill('Ananya@305');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('');
  await page.locator('#loginpassword').press('NumLock');
  await page.locator('#loginpassword').fill('90944939');
  await page.locator('#loginpassword').press('NumLock');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
});