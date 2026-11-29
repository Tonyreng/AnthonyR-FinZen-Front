import { expect, test } from '@playwright/test'

test('FinZen muestra la conexión con PostgreSQL en la página servida', async ({ page }) => {
  const readiness = page.waitForResponse((response) =>
    new URL(response.url()).pathname === '/api/actuator/health/readiness',
  )

  const document = await page.goto('/')
  expect(document?.status()).toBe(200)
  await expect(page.getByRole('heading', { name: 'FinZen' })).toBeVisible()

  const response = await readiness
  expect(new URL(response.url()).origin).toBe(new URL(page.url()).origin)
  expect(response.status()).toBe(200)
  expect(await response.json()).toEqual({ status: 'UP' })
  await expect(page.getByRole('status')).toHaveText('API conectada a PostgreSQL.')
})
