import { newSpecPage } from '@stencil/core/testing';
import { LayFooter } from '../lay-footer';

describe('lay-footer', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [LayFooter],
      html: `<lay-footer></lay-footer>`,
    });
    expect(page.root).toEqualHtml(`
      <lay-footer>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </lay-footer>
    `);
  });
});
