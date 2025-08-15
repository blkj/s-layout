import { newE2EPage } from '@stencil/core/testing';

describe('lay-row', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<lay-row></lay-row>');

    const element = await page.find('lay-row');
    expect(element).toHaveClass('hydrated');
  });
});
