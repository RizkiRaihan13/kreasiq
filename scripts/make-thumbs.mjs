// Membuat thumbnail WebP ringan untuk gambar portofolio.
// Jalankan: npm run thumbs   (setiap kali menambah / mengganti gambar di src/assets)
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "src", "assets");
const outDir = path.join(srcDir, "thumbs");

const WIDTH = 960; // cukup tajam untuk card & banner modal (retina)
const QUALITY = 78;
const SKIP = new Set(["hero.png"]);

await mkdir(outDir, { recursive: true });

const files = (await readdir(srcDir)).filter(
  (f) => /\.(png|jpe?g)$/i.test(f) && !SKIP.has(f),
);

let before = 0;
let after = 0;

for (const file of files) {
  const input = path.join(srcDir, file);
  const output = path.join(outDir, `${path.parse(file).name}.webp`);

  await sharp(input)
    .resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(output);

  const [a, b] = await Promise.all([stat(input), stat(output)]);
  before += a.size;
  after += b.size;
  console.log(
    `${file.padEnd(42)} ${(a.size / 1024).toFixed(0).padStart(6)} KB -> ${(b.size / 1024).toFixed(0).padStart(4)} KB`,
  );
}

console.log(
  `\nTotal: ${(before / 1024 / 1024).toFixed(1)} MB -> ${(after / 1024 / 1024).toFixed(2)} MB`,
);
