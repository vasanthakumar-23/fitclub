// Run from inside your fitclub folder:  node fix-fitclub.js
const fs = require("fs");
const path = require("path");

function edit(file, fn) {
  if (!fs.existsSync(file)) return console.log("skip (not found):", file);
  const before = fs.readFileSync(file, "utf8");
  const after = fn(before);
  if (after !== before) {
    fs.writeFileSync(file, after);
    console.log("fixed:", file);
  }
}

// 1. Broken viewport tag + page title
edit("public/index.html", (s) =>
  s
    .replace('initial-scale=1,  />', 'initial-scale=1" />')
    .replace("<title>React App</title>", "<title>FitClub</title>")
);

// 2. Add alt="" to every <img> that has no alt
const dir = "src/components";
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".jsx"))) {
  edit(path.join(dir, f), (s) =>
    s.replace(/<\s*img\b[^>]*>/g, (tag) =>
      /\balt\s*=/.test(tag) ? tag : tag.replace(/<\s*img\b/, '<img alt=""')
    )
  );
}

// 3. Unused React import in header.jsx
edit("src/components/header.jsx", (s) =>
  s.replace(/^import react,\s*\{\s*useState\s*\}\s*from\s*['"]react['"];?/m, "import { useState } from 'react';")
);

// 4. .gitignore
if (!fs.existsSync(".gitignore")) {
  fs.writeFileSync(".gitignore", "node_modules\n/build\n.env\n.DS_Store\n");
  console.log("created: .gitignore");
}

// 5. Remove unused emailjs packages from package.json
edit("package.json", (s) =>
  s.split(/\r?\n/).filter((l) => !/"emailjs(-com)?":/.test(l)).join("\n")
);

console.log("\nDone. Now run: npm install");