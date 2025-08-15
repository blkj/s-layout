import { newE2EPage } from '@stencil/core/testing';

describe('lay-layout', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<lay-layout></lay-layout>');

    const element = await page.find('lay-layout');
    expect(element).toHaveClass('hydrated');
  });
});
