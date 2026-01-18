import type { Preview } from '@storybook/web-components-vite'
import { setCustomElementsManifest } from '@storybook/web-components-vite';
import customElements from '../src/generated-custom-elements/custom-elements.json';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    a11y: {
      // TODO: 'error' - fail CI on a11y violations
      test: 'todo'
    },
    docs: {
      autodocs: true,
    },
  },
};

setCustomElementsManifest(customElements);
export default preview;