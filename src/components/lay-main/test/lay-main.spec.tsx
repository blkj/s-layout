import { newSpecPage } from '@stencil/core/testing';
import { LayMain } from '../lay-main';

describe('lay-main', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [LayMain],
      html: `<lay-main></lay-main>`,
    });
    expect(page.root).toEqualHtml(`
      <lay-main>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </lay-main>
    `);
  });
});
