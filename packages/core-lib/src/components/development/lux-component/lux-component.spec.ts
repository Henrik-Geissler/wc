import { newSpecPage } from '@stencil/core/testing';
import { LuxComponent } from './lux-component';

describe('lux-component', () => {
  it('renders', async () => {
    const { root } = await newSpecPage({
      components: [LuxComponent],
      html: '<lux-component></lux-component>',
    });
    expect(root).toEqualHtml(`
      <lux-component>
        <mock:shadow-root>
          <div>
            Hello, World! I'm
          </div>
        </mock:shadow-root>
      </lux-component>
    `);
  });

  it('renders with values', async () => {
    const { root } = await newSpecPage({
      components: [LuxComponent],
      html: `<lux-component first="Stencil" middle="'Don't call me a framework'" last="JS"></lux-component>`,
    });
    expect(root).toEqualHtml(`
      <lux-component first="Stencil" middle="'Don't call me a framework'" last="JS">
        <mock:shadow-root>
          <div>
            Hello, World! I'm Stencil 'Don't call me a framework' JS
          </div>
        </mock:shadow-root>
      </lux-component>
    `);
  });
});
