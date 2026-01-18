import { Config } from '@stencil/core'; 
import { reactOutputTarget } from '@stencil/react-output-target';
import storyGenerator from './src/scripts/story-gen';
export const config: Config = {
  namespace: 'lux',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
      empty: false,
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
      empty: false,
    },
    {
      type: 'docs-json',
      file: '../../apps/storybook/src/generated-custom-elements/custom-elements.json',
    },
    {
      type: 'docs-readme',
    },
    { 
        type: 'docs-vscode',
        file: '../../.vscode/custom-elements.json',
    },
    {
      type: 'docs-custom',
      generator: storyGenerator,
    },
    {
      type: 'www',
      serviceWorker: null, 
    },
    reactOutputTarget({
      outDir: '../react-lib/lib/components/stencil-generated/', 
      customElementsDir: 'components',  
    }),
  ],
  testing: {
    browserHeadless: "shell",
    browserArgs: [
      '--disable-breakpad',
      '--disable-features=MetricsReporting,Crashpad',
      '--disable-extensions',
      '--no-default-browser-check',
    ],
  }, 
  globalScript: 'src/utils/autoStart.ts'
};
