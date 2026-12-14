import fs from 'node:fs';
import path from 'node:path';

const treeText = `
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── features/
│   │   └── page.tsx
│   ├── solutions/
│   │   └── page.tsx
│   ├── pricing/
│   │   └── page.tsx
│   └── dashboard/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── site-header.tsx
│   │   └── site-footer.tsx
│   ├── marketing/
│   │   ├── hero-section.tsx
│   │   ├── dashboard-preview.tsx
│   │   ├── features-section.tsx
│   │   └── cta-section.tsx
│   ├── dashboard/
│   └── ui/
└── lib/
    └── utils.ts
`;

function createStructureFromTree(tree, baseDir = process.cwd()) {
  const lines = tree
    .split('\n')
    .map((line) => line.replace(/\r$/, ''))
    .filter((line) => line.trim().length > 0);

  // Stack keeps track of the current directory path at each depth level
  const pathStack = [];

  for (const line of lines) {
    // Match the prefix (spaces, │, ├──, └──) and the actual file/folder name
    const match = line.match(/^([│\s├└─]*)(.+)$/);
    if (!match) continue;

    const [, prefix, rawName] = match;
    const name = rawName.trim();
    const isDirectory = name.endsWith('/');
    const cleanName = isDirectory ? name.slice(0, -1) : name;

    // Each tree indentation level is 4 characters wide (e.g., "│   " or "├── ")
    const depth = Math.floor(prefix.length / 4);

    // Trim the stack to the parent directory of the current depth
    pathStack.length = depth;

    const currentFullPath = path.join(baseDir, ...pathStack, cleanName);

    if (isDirectory) {
      fs.mkdirSync(currentFullPath, { recursive: true });
      pathStack[depth] = cleanName;
      console.log(`📁 Created dir:  ${path.relative(baseDir, currentFullPath)}/`);
    } else {
      // Ensure parent directory exists before writing the file
      fs.mkdirSync(path.dirname(currentFullPath), { recursive: true });
      // 'wx' flag creates the file only if it doesn't exist (avoids overwriting)
      fs.writeFileSync(currentFullPath, '', { flag: 'a' });
      console.log(`📄 Created file: ${path.relative(baseDir, currentFullPath)}`);
    }
  }
}

createStructureFromTree(treeText);
