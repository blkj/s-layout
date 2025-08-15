import { newSpecPage } from '@stencil/core/testing';
import { LayCol } from '../lay-col';

describe('lay-col', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [LayCol],
      html: `<lay-col></lay-col>`,
    });
    expect(page.root).toEqualHtml(`
      <lay-col>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </lay-col>
    `);
  });
});
