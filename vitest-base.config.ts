import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  plugins: [
    {
      name: 'fix-angular-vitest-parentheses-path',
      configResolved(config) {
        console.log('--- vitest-base.config.ts: configResolved hook called ---');
        console.log('Resolved root:', config.root);
        console.log('Resolved test include before:', config.test?.include);
        if (config.test && config.test.include) {
          config.test.include = config.test.include.map((filePath) => {
            if (path.isAbsolute(filePath)) {
              const rel = path.relative(config.root || process.cwd(), filePath);
              console.log(`Mapping absolute path '${filePath}' to relative '${rel}'`);
              return rel;
            }
            return filePath;
          });
          console.log('Resolved test include after:', config.test.include);
        }
      }
    }
  ]
});
