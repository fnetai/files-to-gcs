import { test, expect, afterAll } from 'bun:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import filesToGcs from '../.workspace/bun/dist/default/esm/index.js';

const ROOT = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'fnet-files-to-gcs-test-')));
afterAll(() => fs.rmSync(ROOT, { recursive: true, force: true }));

test('rejects missing required inputs', async () => {
  await expect(filesToGcs({})).rejects.toThrow(/projectId is required/);
  await expect(filesToGcs({ projectId: 'p' })).rejects.toThrow(/keyFilename is required/);
  await expect(filesToGcs({ projectId: 'p', keyFilename: 'k.json' })).rejects.toThrow(/bucketName is required/);
  await expect(filesToGcs({ projectId: 'p', keyFilename: 'k.json', bucketName: 'b' })).rejects.toThrow(/pattern is required/);
});

test('dryRun lists matched files with default GCS and custom domain URLs without uploading', async () => {
  fs.mkdirSync(path.join(ROOT, 'dist', 'assets'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'dist', 'index.js'), 'export default 1;\n');
  fs.writeFileSync(path.join(ROOT, 'dist', 'assets', 'app.css'), 'body{}\n');

  const res = await filesToGcs({
    projectId: 'demo-project',
    keyFilename: path.join(ROOT, 'fake-key.json'),
    bucketName: 'demo-bucket',
    dir: ROOT,
    pattern: ['dist/**/*.js', 'dist/**/*.css'],
    destDir: 'pkg/1.0.0',
    dryRun: true,
  });

  expect(res.files.length).toBe(2);
  const byTo = Object.fromEntries(res.files.map((f) => [f.to, f]));
  expect(byTo['pkg/1.0.0/dist/index.js']).toEqual({
    from: path.join(ROOT, 'dist', 'index.js'),
    to: 'pkg/1.0.0/dist/index.js',
    url: 'https://demo-bucket.storage.googleapis.com/pkg/1.0.0/dist/index.js',
  });

  const withDomain = await filesToGcs({
    projectId: 'demo-project',
    keyFilename: path.join(ROOT, 'fake-key.json'),
    bucketName: 'demo-bucket',
    dir: ROOT,
    pattern: 'dist/**/*.js',
    destDir: 'pkg/1.0.0',
    domain: 'cdn.example.com',
    dryRun: true,
  });
  expect(withDomain.files[0].url).toBe('https://cdn.example.com/pkg/1.0.0/dist/index.js');
});
