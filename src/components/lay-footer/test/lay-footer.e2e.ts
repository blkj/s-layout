import { newE2EPage } from '@stencil/core/testing';

describe('lay-footer', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<lay-footer></lay-footer>');

    const element = await page.find('lay-footer');
    expect(element).toHaveClass('hydrated');
  });
});
