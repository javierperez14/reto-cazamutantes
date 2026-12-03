import { expect, test } from '@playwright/test';

test('should register an afiliado and show it in the list', async ({ page }) => {
  // Arrange: nombre único para encontrar MI registro
  const nombre = `E2E ${Date.now()}`;
  await page.goto('/');

  // Act: lleno el formulario
  await page.getByLabel('Nombre').fill(nombre);
  await page.getByLabel('Empresa').fill('empresa');
  await page.getByLabel('Beneficiarios').fill('4');
  await page.getByRole('button', { name: 'Guardar' }).click();

  // Assert: aparece en la lista con sus tres campos
  await expect(page.getByRole('list', { name: 'Afiliados' }))
    .toContainText(`${nombre} — empresa (4)`);
});