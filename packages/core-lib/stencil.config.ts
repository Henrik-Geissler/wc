import { Config } from '@stencil/core'; 
import { reactOutputTarget } from '@stencil/react-output-target';
export const config: Config = {
  namespace: 'lux',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
      empty: false,
    },
    {
      type: 'docs-json',
      file: '../../apps/storybook/custom-elements.json',
    },
    reactOutputTarget({
      outDir: '../react-lib/lib/components/stencil-generated/', 
      customElementsDir: 'components',  
    }),
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
      empty: false,
    },
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, 
    },
  ],
  testing: {
    browserHeadless: "shell",
  }, 
  globalScript: 'src/utils/autoStart.ts'
};
