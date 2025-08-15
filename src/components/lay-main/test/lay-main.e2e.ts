import { newE2EPage } from '@stencil/core/testing';

describe('lay-main', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<lay-main></lay-main>');

    const element = await page.find('lay-main');
    expect(element).toHaveClass('hydrated');
  });
});
