// Run with npm run serve in another terminal. Use a disposable browser profile.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
  });
  try {
    const page = await browser.newPage({hasTouch:true});
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.argv[2] || 'http://127.0.0.1:8080/');
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    await page.evaluate(() => localStorage.setItem('best_runner','321'));
    const snapshot = () => page.evaluate(() => ({...localStorage}));
    for (const [width,height] of [[390,844],[844,390],[768,1024],[1440,900],[320,568]]) {
      await page.setViewportSize({width,height});
      if (width === 320) {
        await page.context().setOffline(true);
        await page.reload();
      }
      await page.locator('#launchSplash[hidden]').waitFor({state:'attached'});
      assert.equal(await page.locator('.gameCard').count(),12);
      const before = await snapshot();
      await page.locator('#christmas').tap();
      const game = page.frameLocator('#play iframe');
      await game.locator('#play').tap();
      await game.locator('#action').tap();
      assert.match(await game.locator('#round').innerText(),/Casa 1/i);
      const box = await page.locator('#play iframe').boundingBox();
      console.log(width,height,box);
      assert(box.y+box.height <= height+1 && box.width >= width*0.9);
      await page.locator('#back').tap();
      assert.equal(await page.locator('iframe').count(),0);
      assert.equal(await page.evaluate(()=>document.activeElement.id),'christmas');
      assert.deepEqual(await snapshot(),before);
    }
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
