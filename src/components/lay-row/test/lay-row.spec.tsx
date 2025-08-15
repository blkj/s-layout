import { newSpecPage } from '@stencil/core/testing';
import { LayRow } from '../lay-row';

describe('lay-row', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [LayRow],
      html: `<lay-row></lay-row>`,
    });
    expect(page.root).toEqualHtml(`
      <lay-row>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </lay-row>
    `);
  });
});
