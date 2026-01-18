import type { Preview } from '@storybook/web-components'
import { getCustomElements, setCustomElementsManifest } from '@storybook/web-components';
import customElementsManifest from '../src/generated-custom-elements/custom-elements.json';


setCustomElementsManifest(customElementsManifest);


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
      //customElements
    },
  },
  initialGlobals: {
    backgrounds: { value: 'light' }
  },
};

console.log('CE JSON loaded:', getCustomElements());

 
export default preview;