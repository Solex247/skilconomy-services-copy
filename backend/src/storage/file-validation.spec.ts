import { describe, expect, it } from 'vitest';
import { detectImageFile, detectProofFile, detectResourceFile, safeFileName, sha256 } from './file-validation.js';

describe('detectProofFile', () => {
  it('recognises JPEG, PNG and PDF by their signatures', () => {
    expect(detectProofFile(Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0]))?.mimeType).toBe('image/jpeg');
    expect(detectProofFile(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0]))?.extension).toBe('png');
    expect(detectProofFile(Buffer.from('%PDF-1.7\n...'))?.mimeType).toBe('application/pdf');
  });

  it('rejects everything else, whatever the file is called', () => {
    expect(detectProofFile(Buffer.from('<script>alert(1)</script>'))).toBeNull();
    expect(detectProofFile(Buffer.from('MZ\x90\x00'))).toBeNull(); // Windows executable
    expect(detectProofFile(Buffer.alloc(0))).toBeNull();
    expect(detectProofFile(Buffer.from('GIF89a'))).toBeNull();
  });
});

describe('safeFileName', () => {
  it('strips paths and odd characters and forces the detected extension', () => {
    expect(safeFileName('../../etc/passwd.exe', 'pdf')).toBe('passwd.pdf');
    expect(safeFileName('../../etc/passwd.exe', 'pdf')).not.toContain('/');
    expect(safeFileName('../../etc/passwd.exe', 'pdf').endsWith('.pdf')).toBe(true);
    expect(safeFileName('???.png', 'png')).toBe('proof.png');
  });
});

describe('sha256', () => {
  it('hashes bytes', () => {
    expect(sha256(Buffer.from('abc'))).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
});

describe('detectResourceFile', () => {
  const zip = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0, 0, 0, 0]);
  it('accepts Office and ZIP files only when the signature and extension agree', () => {
    expect(detectResourceFile(zip, 'Week1.DOCX')?.extension).toBe('docx');
    expect(detectResourceFile(zip, 'slides.pptx')?.mimeType).toContain('presentationml');
    expect(detectResourceFile(zip, 'bundle.zip')?.mimeType).toBe('application/zip');
    expect(detectResourceFile(zip, 'notes.exe')).toBeNull();
    expect(detectResourceFile(Buffer.from('plain text'), 'notes.docx')).toBeNull();
  });
  it('still accepts PDFs and images, whatever they are called', () => {
    expect(detectResourceFile(Buffer.from('%PDF-1.4 x'), 'whatever.bin')?.mimeType).toBe('application/pdf');
  });
});

describe('detectImageFile', () => {
  const webp = Buffer.concat([Buffer.from('RIFF'), Buffer.from([1, 2, 3, 4]), Buffer.from('WEBPVP8 '), Buffer.alloc(20)]);
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(20)]);
  const jpg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(20)]);

  it('accepts JPEG, PNG and WebP by signature', () => {
    expect(detectImageFile(jpg)?.extension).toBe('jpg');
    expect(detectImageFile(png)?.extension).toBe('png');
    expect(detectImageFile(webp)).toEqual({ mimeType: 'image/webp', extension: 'webp' });
  });

  it('refuses PDFs, other RIFF files and junk', () => {
    expect(detectImageFile(Buffer.from('%PDF-1.7\n'))).toBeNull();
    expect(detectImageFile(Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4), Buffer.from('WAVEfmt '), Buffer.alloc(8)]))).toBeNull();
    expect(detectImageFile(Buffer.from('hello'))).toBeNull();
  });
});
