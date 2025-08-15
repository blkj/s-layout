import { newE2EPage } from '@stencil/core/testing';

describe('lay-col', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<lay-col></lay-col>');

    const element = await page.find('lay-col');
    expect(element).toHaveClass('hydrated');
  });
});
