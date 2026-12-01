import { MongoMemoryServer } from 'mongodb-memory-server';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve('data');
await mkdir(resolve(root, 'db'), { recursive: true });
const binaryDir = resolve(root, 'mongodb-binaries');
await mkdir(binaryDir, { recursive: true });
const mongo = await MongoMemoryServer.create({
  instance: { dbPath: resolve(root, 'db'), port: 27017, storageEngine: 'wiredTiger' },
  binary: { version: '4.4.29', downloadDir: binaryDir }
});
console.log(`Local MongoDB running at ${mongo.getUri('supportdesk')}`);
const stop = async () => { await mongo.stop(); process.exit(0); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
