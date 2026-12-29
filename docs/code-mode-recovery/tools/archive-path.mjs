import { lstatSync } from 'node:fs';
import path from 'node:path';

// Validate each existing component before reading or creating archive files.
export function archivePath(root, name) {
  const parts = name.split('/');
  if (parts.some(part => !part || part === '.' || part === '..' || /[\\:]/.test(part))) {
    throw new Error('Unsafe archive path');
  }
  let target = root;
  for (const part of parts) {
    target = path.join(target, part);
    if (lstatSync(target, { throwIfNoEntry: false })?.isSymbolicLink()) {
      throw new Error('Symlink in archive path');
    }
  }
  return target;
}
