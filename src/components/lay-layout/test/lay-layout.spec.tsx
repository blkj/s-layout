import { newSpecPage } from '@stencil/core/testing';
import { LayLayout } from '../lay-layout';

describe('lay-layout', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [LayLayout],
      html: `<lay-layout></lay-layout>`,
    });
    expect(page.root).toEqualHtml(`
      <lay-layout>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </lay-layout>
    `);
  });
});
