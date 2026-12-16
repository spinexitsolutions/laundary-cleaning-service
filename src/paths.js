const path = require('path');
const fs = require('fs');

// On Vercel the project folder is read-only, so runtime files go to /tmp.
// /tmp is temporary there: data resets whenever a new instance starts.
const ROOT = path.join(__dirname, '..');
const ON_VERCEL = !!process.env.VERCEL;

const DATA_DIR = process.env.DATA_DIR || (ON_VERCEL ? '/tmp/data' : path.join(ROOT, 'data'));
const UPLOAD_DIR = process.env.UPLOAD_DIR || (ON_VERCEL ? '/tmp/uploads' : path.join(ROOT, 'uploads'));

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

module.exports = { ROOT, ON_VERCEL, DATA_DIR, UPLOAD_DIR };
