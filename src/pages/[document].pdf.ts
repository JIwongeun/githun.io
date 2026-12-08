import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { localCvFile } from '../lib/local-cv';

export const getStaticPaths = (() => localCvFile
  ? [{ params: { document: 'Wongeun-Ji-CV' }, props: { file: localCvFile } }]
  : []) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const original = await readFile(props.file);
  return new Response(new Uint8Array(original), {
    headers: { 'Content-Type': 'application/pdf', 'Cache-Control': 'no-store' },
  });
};
