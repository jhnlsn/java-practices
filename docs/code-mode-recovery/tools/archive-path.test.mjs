import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { archivePath } from './archive-path.mjs';

test('archive paths allow nested modules and reject escapes', t => {
  const root = mkdtempSync(path.join(tmpdir(), 'archive-'));
  t.after(() => rmSync(root, { recursive: true }));
  assert.equal(archivePath(root, 'src/app.js'), path.join(root, 'src/app.js'));
  symlinkSync(tmpdir(), path.join(root, 'link'), 'dir');
  for (const name of ['../app.js', 'src/../../app.js', '/tmp/app.js', 'link', 'link/app.js']) {
    assert.throws(() => archivePath(root, name), /archive path/);
  }
});
