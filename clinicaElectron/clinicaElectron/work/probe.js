const { open, log } = require('./harness');
const views = process.argv.slice(2);
(async () => {
  const { browser, page } = await open({ auth: true });
  for (const v of views) {
    log.push('== ' + v);
    await page.evaluate(v => window.loadView(v), v);
    await new Promise(r => setTimeout(r, 2500));
    await page.screenshot({ path: 'stills/probe-' + v.replace(/ /g, '_') + '.png' });
  }
  console.log(log.join('\n'));
  await browser.close();
})();
