
import   path from 'path';
import   fs from 'fs';
import config from './config.json';

export default (docs) => {
    const outDir = path.resolve(
      __dirname,
      config.outDir
    );

    fs.mkdirSync(outDir, { recursive: true });

    for (const c of docs.components) {
      const file = path.join(outDir, `${c.tag}.mdx`);

      const content = `import { Meta } from '@storybook/addon-docs/blocks';

<Meta title="Components/${c.tag}" />

# ${c.tag}

<${c.tag}></${c.tag}>
`;

      fs.writeFileSync(file, content.trim() + '\n');
    }
  }