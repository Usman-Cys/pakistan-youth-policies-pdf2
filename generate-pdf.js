const path = require('path');
const puppeteer = require('puppeteer');

async function generatePdf() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    const htmlPath = path.resolve(__dirname, 'index.html');

    await page.goto(`file://${htmlPath}`, {
      waitUntil: 'networkidle0',
    });

    await page.pdf({
      path: path.resolve(__dirname, 'Pakistan_Cybersecurity_Strategy_2026_2030.pdf'),
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: '0mm',
        right: '0mm',
        bottom: '0mm',
        left: '0mm',
      },
    });
  } finally {
    await browser.close();
  }
}

generatePdf()
  .then(() => {
    console.log('PDF generated: Pakistan_Cybersecurity_Strategy_2026_2030.pdf');
  })
  .catch((error) => {
    console.error('Failed to generate PDF:', error);
    process.exit(1);
  });
