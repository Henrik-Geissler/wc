import { Config } from '@stencil/core'; 
import { reactOutputTarget } from '@stencil/react-output-target';
import storyGenerator from './src/scripts/story-gen';
import { cemOutputTarget } from './src/output-targets/cem-output-target';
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
      type: 'docs-vscode', //this should be cem analizer
      file: '../../apps/storybook/src/generated-custom-elements/custom-elements.json',
    },    { 
      type: 'docs-vscode',
      file: '../../.vscode/custom-elements.json',
  },
  {
    type: 'docs-custom',
    generator: storyGenerator, // this should create stories
  },
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, 
    },
    reactOutputTarget({
      outDir: '../react-lib/lib/components/stencil-generated/', 
      customElementsDir: 'components',  
    }),
    cemOutputTarget(),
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
