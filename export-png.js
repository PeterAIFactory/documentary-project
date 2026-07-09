// 用法： node export-png.js [scale]
// scale 預設 3（等於 3x 解析度，適合印刷/放大檢視）
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const scale = Number(process.argv[2]) || 3;
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 794, height: 1123 },
    deviceScaleFactor: scale, // 關鍵：這個才是真正提升畫質的參數
  });
  const page = await context.newPage();
  const filePath = 'file:///' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');
  await page.goto(filePath);
  await page.waitForTimeout(300); // 等字體/圖片載入完成
  await page.screenshot({ path: path.resolve(__dirname, 'dm-onepager.png'), fullPage: true });
  await browser.close();
  console.log(`已輸出 dm-onepager.png（${scale}x 解析度）`);
})();
