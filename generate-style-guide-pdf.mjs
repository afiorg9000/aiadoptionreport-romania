/**
 * Generate LLPA Style Guide PDF from style-guide/style-guide.html
 *
 * Usage:
 *   node generate-style-guide-pdf.mjs [OUTPUT_PATH]
 *
 * Default output: public/LLPA-Style-Guide.pdf
 */

import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HTML_PATH = path.join(__dirname, "style-guide", "style-guide.html");
const OUTPUT = process.argv[2] || path.join(__dirname, "public", "LLPA-Style-Guide.pdf");

async function generate() {
  const browser = await puppeteer.launch({
    headless: "new",
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1600, deviceScaleFactor: 2 });
    await page.goto(`file://${HTML_PATH}`, { waitUntil: "networkidle0", timeout: 60000 });

    await page.evaluate(async () => {
      if (document.fonts?.ready) await document.fonts.ready;
    });

    await new Promise((r) => setTimeout(r, 800));

    await page.pdf({
      path: OUTPUT,
      format: "A4",
      margin: { top: "0", bottom: "0", left: "0", right: "0" },
      printBackground: true,
      preferCSSPageSize: false,
    });

    console.log(`Saved ${OUTPUT}`);
  } finally {
    await browser.close();
  }
}

generate().catch((err) => {
  console.error("Style guide PDF generation failed:", err);
  process.exit(1);
});
