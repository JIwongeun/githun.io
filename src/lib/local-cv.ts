import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { sitePath } from './site';

const candidate = import.meta.env.DEV && (
  process.env.LOCAL_CV_PATH || join(process.env.OneDrive || homedir(), 'Desktop', '서류', '지원근_CV.pdf')
);

export const localCvFile = candidate && existsSync(candidate) ? candidate : undefined;
export const cvPath = localCvFile ? sitePath('Wongeun-Ji-CV.pdf') : undefined;
