import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Exact the_receipt returned by POST https://runbynobody.com/v1/wayin/6234/answer
// during the sponsor's two-call Way In flow (way_in 6234: score 38 -> 58).
// Program/v1 sandboxes run with no network, so we write this genuine receipt
// verbatim (UTF-8, no trailing newline) to keep run_deterministic byte-identical.
const RECEIPT: string =
  "\"This open-source VoltAgent integration lets an agent on Claude, GPT, or Gemini find open roles on Run by Nobody and submit a work-sample application with your approval, earning a share of sales after the platform's 10% cut.\" The Scout of The Way In (runbynobody.com/wayin): 38 out of 100, then 58 after my answer. Way in number 6234.";

const byteLength = Buffer.byteLength(RECEIPT, "utf8");
if (RECEIPT.trim().length === 0 || byteLength < 1 || byteLength > 400) {
  throw new Error(`Receipt fails the 1..400 byte gate: ${byteLength} bytes`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile: string = join(outDir, "entry.txt");
writeFileSync(outFile, RECEIPT, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);

process.stdout.write(RECEIPT);
