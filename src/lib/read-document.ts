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

async function prepareImage(file: File): Promise<HTMLCanvasElement> {
  if (!file.type.startsWith("image/")) {
    throw new ReadError("not-image");
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new ReadError("too-large");
  }

  try {
    const image = await createImageBitmap(file);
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
    return canvas;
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
): Promise<{ text: string; confidence: number }> {
  const canvas = await prepareImage(file);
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
      worker.recognize(canvas, { rotateAuto: true }),
      stopped,
    ]);
    return { text: data.text, confidence: data.confidence };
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
