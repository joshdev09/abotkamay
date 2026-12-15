export type ReadErrorCode =
  | "not-image"
  | "too-large"
  | "cannot-open"
  | "reader-failed";

export class ReadError extends Error {
  constructor(readonly code: ReadErrorCode, options?: ErrorOptions) {
    super(code, options);
  }
}

/** Copied from the installed packages by scripts/copy-ocr-files.mjs. */
const OCR_FILES = "/ocr";
const MAX_FILE_BYTES = 20 * 1024 * 1024;
/** Enough detail for small print without running phones out of memory. */
const MAX_SIDE = 2200;
const MIN_SIDE = 1400;
const TIMEOUT_MS = 120_000;
/** Shading is measured over about a fortieth of the photo, wider than any letter. */
const SHADE_DIVISOR = 40;
/** A real word: three letters or more, read with this much confidence. */
const CLEAR_WORD_CONFIDENCE = 75;

/**
 * Turns the photo grey and divides each pixel by the light around it. Shadows,
 * warm room light, and the table fade to white, so the text stands out.
 */
function evenOutLight(context: CanvasRenderingContext2D, width: number, height: number) {
  const image = context.getImageData(0, 0, width, height);
  const pixels = image.data;
  const grey = new Float32Array(width * height);
  for (let i = 0; i < grey.length; i += 1) {
    grey[i] =
      0.299 * pixels[i * 4] + 0.587 * pixels[i * 4 + 1] + 0.114 * pixels[i * 4 + 2];
  }

  // Running totals give the average of any square in four lookups.
  const stride = width + 1;
  const sums = new Float64Array(stride * (height + 1));
  for (let y = 0; y < height; y += 1) {
    let row = 0;
    for (let x = 0; x < width; x += 1) {
      row += grey[y * width + x];
      sums[(y + 1) * stride + x + 1] = sums[y * stride + x + 1] + row;
    }
  }

  const radius = Math.max(8, Math.round(Math.max(width, height) / SHADE_DIVISOR));
  for (let y = 0; y < height; y += 1) {
    const top = Math.max(0, y - radius);
    const bottom = Math.min(height, y + radius + 1);
    for (let x = 0; x < width; x += 1) {
      const left = Math.max(0, x - radius);
      const right = Math.min(width, x + radius + 1);
      const total =
        sums[bottom * stride + right] -
        sums[top * stride + right] -
        sums[bottom * stride + left] +
        sums[top * stride + left];
      const around = Math.max(1, total / ((bottom - top) * (right - left)));
      const value = Math.min(255, (grey[y * width + x] / around) * 255);
      const i = (y * width + x) * 4;
      pixels[i] = pixels[i + 1] = pixels[i + 2] = value;
    }
  }
  context.putImageData(image, 0, 0);
}

async function prepareImage(
  file: File
): Promise<{ canvas: HTMLCanvasElement; width: number }> {
  if (!file.type.startsWith("image/")) {
    throw new ReadError("not-image");
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new ReadError("too-large");
  }

  try {
    const image = await createImageBitmap(file);
    // The photo's own width, turned the right way up.
    const width = image.width;
    const longest = Math.max(image.width, image.height);
    const scale =
      longest > MAX_SIDE
        ? MAX_SIDE / longest
        : longest < MIN_SIDE
          ? Math.min(2, MIN_SIDE / longest)
          : 1;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Canvas is not available");
    }
    // Transparent images would otherwise turn black.
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    evenOutLight(context, canvas.width, canvas.height);
    return { canvas, width };
  } catch (cause) {
    throw new ReadError("cannot-open", { cause });
  }
}

/**
 * Reads the text in a photo inside this browser. The photo and its text are
 * never sent anywhere, and nothing is kept once this finishes.
 */
export async function readDocument(
  file: File,
  {
    signal,
    onProgress,
  }: { signal: AbortSignal; onProgress: (fraction: number) => void }
): Promise<{ text: string; clearWords: number; width: number }> {
  const { canvas, width } = await prepareImage(file);
  signal.throwIfAborted();

  let stop = () => {};
  const stopped = new Promise<never>((_, reject) => {
    const timer = window.setTimeout(
      () => reject(new ReadError("reader-failed")),
      TIMEOUT_MS
    );
    const handleAbort = () => reject(signal.reason);
    signal.addEventListener("abort", handleAbort);
    stop = () => {
      window.clearTimeout(timer);
      signal.removeEventListener("abort", handleAbort);
    };
  });

  const starting = import("tesseract.js").then(({ createWorker, OEM }) =>
    createWorker("eng", OEM.LSTM_ONLY, {
      workerPath: `${OCR_FILES}/worker.min.js`,
      corePath: OCR_FILES,
      langPath: OCR_FILES,
      workerBlobURL: false,
      logger: ({ status, progress }) => {
        if (status === "recognizing text") {
          onProgress(progress);
        }
      },
    })
  );

  try {
    const worker = await Promise.race([starting, stopped]);
    const { data } = await Promise.race([
      worker.recognize(canvas, { rotateAuto: true }, { text: true, blocks: true }),
      stopped,
    ]);
    // Counted, not averaged: a table or shadow in the photo reads as many
    // made-up words, which would pull an average down for a perfectly clear page.
    const words = (data.blocks ?? []).flatMap((block) =>
      block.paragraphs.flatMap((paragraph) =>
        paragraph.lines.flatMap((line) => line.words)
      )
    );
    const clearWords = words.filter(
      ({ text, confidence }) =>
        confidence >= CLEAR_WORD_CONFIDENCE && /[a-z]{3,}/i.test(text)
    ).length;
    return { text: data.text, clearWords, width };
  } catch (cause) {
    signal.throwIfAborted();
    throw cause instanceof ReadError
      ? cause
      : new ReadError("reader-failed", { cause });
  } finally {
    stop();
    // Also frees a worker that finishes starting after a cancel.
    void starting.then((worker) => worker.terminate()).catch(() => {});
  }
}
