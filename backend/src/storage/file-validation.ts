import { createHash } from 'node:crypto';

export interface DetectedFile {
  mimeType: 'image/jpeg' | 'image/png' | 'application/pdf';
  extension: 'jpg' | 'png' | 'pdf';
}

/** Payment proofs: screenshots/photos of the transfer receipt, or the bank's PDF. */
export const PROOF_MAX_BYTES = 5 * 1024 * 1024;

/**
 * Identifies the file by its first bytes ("magic number"), never by the client-supplied name or
 * Content-Type, which are trivial to fake. Returns null for anything that is not JPEG, PNG or PDF.
 */
export function detectProofFile(data: Buffer): DetectedFile | null {
  if (data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) {
    return { mimeType: 'image/jpeg', extension: 'jpg' };
  }
  if (data.length >= 8 && data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { mimeType: 'image/png', extension: 'png' };
  }
  if (data.length >= 5 && data.subarray(0, 5).toString('latin1') === '%PDF-') {
    return { mimeType: 'application/pdf', extension: 'pdf' };
  }
  return null;
}

export const sha256 = (data: Buffer): string => createHash('sha256').update(data).digest('hex');

/** Keeps only a safe, short display name; the stored object key never uses it. */
export function safeFileName(original: string, extension: string, fallback = 'proof'): string {
  const base = (original.split(/[\\/]/).pop() ?? '').replace(/\.[^.]*$/, '').replace(/[^\w\- ]+/g, '').trim().slice(0, 60) || fallback;
  return `${base}.${extension}`;
}

// ── Course material uploaded by staff ──

/** Course files: PDF and images by signature; Word/PowerPoint/Excel/ZIP are all ZIP containers, so they also need a matching extension. */
export const RESOURCE_MAX_BYTES = 25 * 1024 * 1024;

const OFFICE_TYPES: Record<string, string> = {
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  zip: 'application/zip',
};

export interface DetectedResource {
  mimeType: string;
  extension: string;
}

export function detectResourceFile(data: Buffer, originalName: string): DetectedResource | null {
  const proof = detectProofFile(data);
  if (proof) return { mimeType: proof.mimeType, extension: proof.extension };
  const isZip = data.length >= 4 && data[0] === 0x50 && data[1] === 0x4b && data[2] === 0x03 && data[3] === 0x04;
  const ext = (originalName.split('.').pop() ?? '').toLowerCase();
  if (isZip && OFFICE_TYPES[ext]) return { mimeType: OFFICE_TYPES[ext]!, extension: ext };
  return null;
}

// ── Website images (Labs covers, media) ──

export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;

export interface DetectedImage {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  extension: 'jpg' | 'png' | 'webp';
}

/** JPEG, PNG or WebP by signature. PDFs and everything else are refused. */
export function detectImageFile(data: Buffer): DetectedImage | null {
  const base = detectProofFile(data);
  if (base?.mimeType === 'image/jpeg') return { mimeType: 'image/jpeg', extension: 'jpg' };
  if (base?.mimeType === 'image/png') return { mimeType: 'image/png', extension: 'png' };
  if (data.length >= 12 && data.subarray(0, 4).toString('latin1') === 'RIFF' && data.subarray(8, 12).toString('latin1') === 'WEBP') {
    return { mimeType: 'image/webp', extension: 'webp' };
  }
  return null;
}
