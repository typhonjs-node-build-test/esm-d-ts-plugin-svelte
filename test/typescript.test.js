import {
   beforeAll,
   expect,
   vi }           from 'vitest';

import {
   checkDTS,
   generateDTS }  from '@typhonjs-build-test/esm-d-ts';

import fs         from 'fs-extra';

describe('Svelte-4 (typescript)', () =>
{
   beforeAll(() =>
   {
      fs.ensureDirSync('./test/fixture/output/svelte-4/typescript');
      fs.emptyDirSync('./test/fixture/output/svelte-4/typescript');
   });

   describe('valid', () =>
   {
      it('checkDTS', async () =>
      {
         const consoleLog = [];
         vi.spyOn(console, 'log').mockImplementation((...args) => consoleLog.push(args));

         await checkDTS({
            input: './test/fixture/src/svelte-4/typescript/valid/index.ts',
            logLevel: 'debug',
            plugins: ['./src/index.js']
         });

         vi.restoreAllMocks();

         await expect(JSON.stringify(consoleLog, null, 2)).toMatchFileSnapshot(
          './fixture/snapshot/svelte-4/typescript/valid/checkDTS-console-log.json');
      });

      it('generateDTS', async () =>
      {
         await generateDTS({
            input: './test/fixture/src/svelte-4/typescript/valid/index.ts',
            output: './test/fixture/output/svelte-4/typescript/valid/index.d.ts',
            logLevel: 'debug',
            compilerOptions: { outDir: './test/fixture/output/svelte-4/typescript/valid/.dts' },
            plugins: ['./src/index.js']
         });

         const result = fs.readFileSync('./test/fixture/output/svelte-4/typescript/valid/index.d.ts', 'utf-8');

         await expect(result).toMatchFileSnapshot('./fixture/snapshot/svelte-4/typescript/valid/index.d.ts');
      });
   });
});

describe('Svelte-5 (typescript)', () =>
{
   beforeAll(() =>
   {
      fs.ensureDirSync('./test/fixture/output/svelte-5/typescript');
      fs.emptyDirSync('./test/fixture/output/svelte-5/typescript');
   });

   describe('valid', () =>
   {
      it('checkDTS', async () =>
      {
         const consoleLog = [];
         vi.spyOn(console, 'log').mockImplementation((...args) => consoleLog.push(args));

         await checkDTS({
            input: './test/fixture/src/svelte-5/typescript/valid/index.ts',
            logLevel: 'debug',
            plugins: ['./src/index.js']
         });

         vi.restoreAllMocks();

         await expect(JSON.stringify(consoleLog, null, 2)).toMatchFileSnapshot(
          './fixture/snapshot/svelte-5/typescript/valid/checkDTS-console-log.json');
      });

      it('generateDTS', async () =>
      {
         await generateDTS({
            input: './test/fixture/src/svelte-5/typescript/valid/index.ts',
            output: './test/fixture/output/svelte-5/typescript/valid/index.d.ts',
            logLevel: 'debug',
            compilerOptions: { outDir: './test/fixture/output/svelte-5/typescript/valid/.dts' },
            plugins: ['./src/index.js']
         });

         const result = fs.readFileSync('./test/fixture/output/svelte-5/typescript/valid/index.d.ts', 'utf-8');

         await expect(result).toMatchFileSnapshot('./fixture/snapshot/svelte-5/typescript/valid/index.d.ts');
      });
   });
});
