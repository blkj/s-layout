import { newE2EPage } from '@stencil/core/testing';

describe('lay-header', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<lay-header></lay-header>');

    const element = await page.find('lay-header');
    expect(element).toHaveClass('hydrated');
  });
});
