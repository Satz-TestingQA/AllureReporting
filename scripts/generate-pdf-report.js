import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';
import open from 'open'; // opens files in default system app

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const reportPath = path.join(__dirname, '..', 'allure-report', 'index.html'); // Allure HTML report
const pdfPath = path.join(__dirname, '..', 'allure-report', 'allure-report.pdf');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(`file://${reportPath}`, { waitUntil: 'networkidle0' });
    await page.pdf({ path: pdfPath, format: 'A4' });
    await browser.close();
    console.log('✅ PDF generated at:', pdfPath);

    // Open PDF automatically
    await open(pdfPath);
})();
