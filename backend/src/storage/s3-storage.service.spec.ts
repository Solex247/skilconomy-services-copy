import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import { Readable } from 'node:stream';
import { describe, expect, it } from 'vitest';
import { S3StorageService } from './s3-storage.service.js';

const make = (reply: unknown = {}) => {
  const sent: unknown[] = [];
  const service = new S3StorageService('bucket-1', { send: async (c) => { sent.push(c); return reply; } });
  return { service, sent };
};

describe('S3StorageService', () => {
  it('puts the object privately with its type and length', async () => {
    const { service, sent } = make();
    await service.put('proofs/a/b.png', Buffer.from('abc'), 'image/png');
    expect(sent[0]).toBeInstanceOf(PutObjectCommand);
    expect((sent[0] as PutObjectCommand).input).toMatchObject({ Bucket: 'bucket-1', Key: 'proofs/a/b.png', ContentType: 'image/png', ContentLength: 3 });
    expect((sent[0] as PutObjectCommand).input).not.toHaveProperty('ACL');
  });

  it('returns the body as a stream, and fails when there is none', async () => {
    const body = Readable.from(['x']);
    const { service, sent } = make({ Body: body });
    await expect(service.getStream('k/1')).resolves.toBe(body);
    expect(sent[0]).toBeInstanceOf(GetObjectCommand);
    await expect(make({}).service.getStream('k/1')).rejects.toThrow('no body');
  });

  it('propagates "not found" so callers can answer 404', async () => {
    const service = new S3StorageService('b', { send: async () => { throw Object.assign(new Error('nope'), { name: 'NoSuchKey' }); } });
    await expect(service.getStream('missing')).rejects.toThrow('nope');
  });

  it('deletes', async () => {
    const { service, sent } = make();
    await service.delete('k/1');
    expect(sent[0]).toBeInstanceOf(DeleteObjectCommand);
  });

  it.each(['', '/abs', '../x', 'a/../b'])('refuses unsafe key %j', async (key) => {
    const { service, sent } = make();
    await expect(service.put(key, Buffer.alloc(1), 'image/png')).rejects.toThrow('Invalid storage key');
    await expect(service.getStream(key)).rejects.toThrow('Invalid storage key');
    await expect(service.delete(key)).rejects.toThrow('Invalid storage key');
    expect(sent).toHaveLength(0);
  });
});
