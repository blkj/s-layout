import { newE2EPage } from '@stencil/core/testing';

describe('lay-side', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<lay-side></lay-side>');

    const element = await page.find('lay-side');
    expect(element).toHaveClass('hydrated');
  });
});
