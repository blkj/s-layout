import { newSpecPage } from '@stencil/core/testing';
import { LayHeader } from '../lay-header';

describe('lay-header', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [LayHeader],
      html: `<lay-header></lay-header>`,
    });
    expect(page.root).toEqualHtml(`
      <lay-header>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </lay-header>
    `);
  });
});
