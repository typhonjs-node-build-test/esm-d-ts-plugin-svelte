import {
   beforeAll,
   expect,
   vi }           from 'vitest';

import {
   checkDTS,
   generateDTS }  from '@typhonjs-build-test/esm-d-ts';

import fs         from 'fs-extra';

describe('Svelte-4 (javascript)', () =>
{
   beforeAll(() =>
   {
      fs.ensureDirSync('./test/fixture/output/svelte-4/javascript');
      fs.emptyDirSync('./test/fixture/output/svelte-4/javascript');
   });

   describe('valid', () =>
   {
      it('checkDTS', async () =>
      {
         const consoleLog = [];
         vi.spyOn(console, 'log').mockImplementation((...args) => consoleLog.push(args));

         await checkDTS({
            input: './test/fixture/src/svelte-4/javascript/valid/index.js',
            logLevel: 'debug',
            plugins: ['./src/index.js']
         });

         vi.restoreAllMocks();

         await expect(JSON.stringify(consoleLog, null, 2)).toMatchFileSnapshot(
          './fixture/snapshot/svelte-4/javascript/valid/checkDTS-console-log.json');
      });

      it('generateDTS', async () =>
      {
         await generateDTS({
            input: './test/fixture/src/svelte-4/javascript/valid/index.js',
            output: './test/fixture/output/svelte-4/javascript/valid/index.d.ts',
            logLevel: 'debug',
            compilerOptions: { outDir: './test/fixture/output/svelte-4/javascript/valid/.dts' },
            plugins: ['./src/index.js']
         });

         const result = fs.readFileSync('./test/fixture/output/svelte-4/javascript/valid/index.d.ts', 'utf-8');

         await expect(result).toMatchFileSnapshot('./fixture/snapshot/svelte-4/javascript/valid/index.d.ts');
      });
   });
});

describe('Svelte-5 (javascript)', () =>
{
   beforeAll(() =>
   {
      fs.ensureDirSync('./test/fixture/output/svelte-5/javascript');
      fs.emptyDirSync('./test/fixture/output/svelte-5/javascript');
   });

   describe('valid', () =>
   {
      it('checkDTS', async () =>
      {
         const consoleLog = [];
         vi.spyOn(console, 'log').mockImplementation((...args) => consoleLog.push(args));

         await checkDTS({
            input: './test/fixture/src/svelte-5/javascript/valid/index.js',
            logLevel: 'debug',
            plugins: ['./src/index.js']
         });

         vi.restoreAllMocks();

         await expect(JSON.stringify(consoleLog, null, 2)).toMatchFileSnapshot(
          './fixture/snapshot/svelte-5/javascript/valid/checkDTS-console-log.json');
      });

      it('generateDTS', async () =>
      {
         await generateDTS({
            input: './test/fixture/src/svelte-5/javascript/valid/index.js',
            output: './test/fixture/output/svelte-5/javascript/valid/index.d.ts',
            logLevel: 'debug',
            compilerOptions: { outDir: './test/fixture/output/svelte-5/javascript/valid/.dts' },
            plugins: ['./src/index.js']
         });

         const result = fs.readFileSync('./test/fixture/output/svelte-5/javascript/valid/index.d.ts', 'utf-8');

         await expect(result).toMatchFileSnapshot('./fixture/snapshot/svelte-5/javascript/valid/index.d.ts');
      });
   });
});
