#!/usr/bin/env node

// has - Hash string
// Usage: has <string> [algo]

const crypto = require('crypto');

const args = process.argv.slice(2);

if (!args[0] || args.includes('--help')) {
  console.log(`has #️⃣  - Hash string

Usage: has <string> [algo]

Algorithms: md5, sha1, sha256, sha512 (default: sha256)

Examples:
  has "hello"
  has "hello" md5
`);
  process.exit(0);
}

const str = args[0];
const algo = args[1] || 'sha256';

const hash = crypto.createHash(algo).update(str).digest('hex');
console.log(hash);