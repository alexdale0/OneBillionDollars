import { expect, test } from '@playwright/test';

test.describe('notepad visualization', () => {
  test('shows the $1B milestone in the editable notepad', async ({ page }) => {
    await page.goto('/');

    const notepad = page.getByTestId('notepad');
    await expect(notepad).toBeEditable();
    await expect(notepad).toHaveAttribute('data-step-id', '100k');

    await page.getByRole('button', { name: /Show \$1,000,000,000/i }).click();

    await expect(notepad).toHaveAttribute('data-step-id', '1b');
    await expect(notepad).toHaveAttribute('data-chunk-count', '10000');
  await expect(notepad).toHaveAttribute('data-total-value', '1000000000');
  await expect(notepad).toHaveAttribute('data-total-percent', '1');

    const summary = page.getByTestId('step-summary');
    await expect(summary).toContainText('10,000 copies of $100,000');
    const lineCountAttr = await summary.getAttribute('data-line-count');
    expect(lineCountAttr).not.toBeNull();
    expect(Number(lineCountAttr)).toBeGreaterThan(1000);

    const slider = page.getByTestId('zoom-slider');
    await expect(slider).toBeEnabled();
    const minValue = await slider.getAttribute('min');
    expect(minValue).not.toBeNull();

    await slider.evaluate((element, value) => {
      const input = element as HTMLInputElement;
      const nextValue = value ?? input.min;
      input.value = nextValue;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }, minValue);

    const preview = page.getByTestId('zoom-preview');
    await expect(preview).toBeVisible();
    await expect(notepad).toBeEditable();
    const zoomAttr = await notepad.getAttribute('data-zoom-scale');
    expect(zoomAttr).not.toBeNull();
    if (minValue && zoomAttr) {
      expect(Number(zoomAttr)).toBeCloseTo(Number(minValue), 2);
    }

    await slider.evaluate((element) => {
      const input = element as HTMLInputElement;
      input.value = '1';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });

    await expect(notepad).toHaveAttribute('data-zoom-scale', '1');
  });
});
