import './unpack-assets.mjs';
import fs from 'node:fs';import crypto from 'node:crypto';
fs.mkdirSync('.private',{recursive:true});if(!fs.existsSync('.private/owner-password.txt'))fs.writeFileSync('.private/owner-password.txt',crypto.randomBytes(24).toString('base64url'));
console.log('Local setup complete. Owner email: admin@velmora.example. Read .private/owner-password.txt for the local password. Never commit that file.');
