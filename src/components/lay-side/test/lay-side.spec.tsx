import { newSpecPage } from '@stencil/core/testing';
import { LaySide } from '../lay-side';

describe('lay-side', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [LaySide],
      html: `<lay-side></lay-side>`,
    });
    expect(page.root).toEqualHtml(`
      <lay-side>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </lay-side>
    `);
  });
});
