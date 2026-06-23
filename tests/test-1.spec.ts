import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.mercadolibre.com.pe/');
  await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).click();
  await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).fill('iphone');
  await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).press('Enter');
  await page.getByRole('link', { name: 'Apple iPhone 17e (256 Gb) - Negro - Distribuidor Autorizado Imagen - 1/' }).click();
  await page.getByRole('button', { name: 'Comprar ahora' }).click();
  await page.pause();
});