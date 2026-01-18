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
    backgrounds: {
      options: {
        light: { name: 'Light', value: '#ffffff' },
        dark: { name: 'Dark', value: '#333333' },
        gray: { name: 'Gray', value: '#808080' },
      },
      default: 'light',
    },
    actions: {
      handles: ['click', 'change', 'input'],
    },
    a11y: {
      // TODO: 'error' - fail CI on a11y violations
      test: 'todo'
    },
    docs: {
      autodocs: true,
    },
  },
  initialGlobals: {
    backgrounds: { value: 'light' }
  },
};

setCustomElementsManifest(customElements);
export default preview;