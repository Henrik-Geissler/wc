import type { Preview } from '@storybook/web-components-vite'
import { setCustomElementsManifest } from '@storybook/web-components';
import customElements from '../custom-elements.json';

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
    }
  },
};

export default preview;