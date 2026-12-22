#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const [, , type, ...titleParts] = process.argv;

if (!type || !['blog', 'til'].includes(type)) {
	console.error('Usage: node scripts/new-content.mjs <blog|til> "Your Title"');
	process.exit(1);
}

const rawTitle = titleParts.join(' ').trim();
if (!rawTitle) {
	console.error(`Please provide a title. Example:\n  npm run new:${type === 'blog' ? 'post' : 'til'} "My Title"`);
	process.exit(1);
}

const slug = rawTitle
	.toLowerCase()
	.normalize('NFD')
	.replace(/[\u0300-\u036f]/g, '')
	.replace(/[^a-z0-9]+/g, '-')
	.replace(/^-+|-+$/g, '');

const today = new Date().toISOString().slice(0, 10);
const dir = path.resolve(process.cwd(), 'src', 'content', type);
const filePath = path.join(dir, `${slug}.md`);

if (fs.existsSync(filePath)) {
	console.error(`File already exists: ${filePath}`);
	process.exit(1);
}

fs.mkdirSync(dir, { recursive: true });

const escapedTitle = rawTitle.replace(/'/g, "''");
const content =
	type === 'blog'
		? `---
title: '${escapedTitle}'
description: 'Short summary of this article.'
pubDate: '${today}'
tags: []
draft: true
---

Write your article here.
`
		: `---
title: '${escapedTitle}'
pubDate: '${today}'
tags: []
draft: true
---

Write your short TIL note here.
`;

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Created ${path.relative(process.cwd(), filePath)}`);
