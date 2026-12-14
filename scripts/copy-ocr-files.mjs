// Copies the Tesseract.js engine and its English model into public/ocr, so the
// document pre-check never loads anything from another server.
// Runs after `npm install`. public/ocr is generated and not committed.
import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const modules = new URL("../node_modules/", import.meta.url);
const target = new URL("../public/ocr/", import.meta.url);

const files = [
  "tesseract.js/dist/worker.min.js",
  // The browser loads only the one its processor supports.
  "tesseract.js-core/tesseract-core-lstm.wasm.js",
  "tesseract.js-core/tesseract-core-simd-lstm.wasm.js",
  "tesseract.js-core/tesseract-core-relaxedsimd-lstm.wasm.js",
  "@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz",
];

await mkdir(target, { recursive: true });
await Promise.all(
  files.map((file) =>
    copyFile(
      new URL(file, modules),
      new URL(file.slice(file.lastIndexOf("/") + 1), target)
    )
  )
);
console.log(`Copied ${files.length} OCR files to ${fileURLToPath(target)}`);
