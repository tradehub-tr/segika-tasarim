/* Motion behavior complements the existing layout and product interaction audits. */
module.exports = async function experienceAudit(page, paths, root = 'http://127.0.0.1:8765') {
  const fs = require('node:fs');
  const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js',{paths:[process.cwd(),process.env.SEGIKA_PLAYWRIGHT || process.cwd()]}),'utf8');
  const checks = [];
  const check = (path,name,passed,detail) => checks.push({path,name,passed:Boolean(passed),...(detail?{detail}:{})});
  let timedPlaybackChecked = false;
  for (const path of paths) {
    await page.setViewportSize({width:1440,height:900});
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.goto(root+path);
    await page.waitForFunction(() => document.querySelector('[data-ax-root]')?.dataset.axEnabled === 'true');
    const scene = page.locator('[data-ax-root]');
    check(path,'Exactly one subject-specific scene',await scene.count()===1);
    const kind = await scene.getAttribute('data-ax-kind');
    if (await scene.getAttribute('data-ax-auto') === 'true') {
      await scene.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector('[data-ax-root]').dataset.axRunning === 'true');
      if (!timedPlaybackChecked) {
        const previous = await scene.getAttribute('data-ax-stage');
        await page.waitForFunction(previous => document.querySelector('[data-ax-root]').dataset.axStage !== previous,previous,{timeout:5000});
        check(path,'Visible playback advances automatically',true);
        await page.evaluate(() => { Object.defineProperty(document,'hidden',{configurable:true,get:()=>true}); document.dispatchEvent(new Event('visibilitychange')); });
        check(path,'Tab visibility signal suspends playback',await scene.getAttribute('data-ax-running')==='false');
        await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
        await page.waitForFunction(() => document.querySelector('[data-ax-root]').dataset.axRunning==='true');
        timedPlaybackChecked = true;
      }
      await scene.locator('[data-ax-step]').last().press('Enter');
      check(path,'Keyboard stage selection pauses playback',await scene.getAttribute('data-ax-stage')==='2' && await scene.getAttribute('data-ax-running')==='false');
      await scene.locator('[data-ax-play]').press('Enter');
      await page.waitForFunction(() => document.querySelector('[data-ax-root]').dataset.axRunning === 'true');
      await page.evaluate(() => scrollTo({top:document.body.scrollHeight,behavior:'instant'}));
      await page.waitForFunction(() => document.querySelector('[data-ax-root]').dataset.axRunning === 'false');
      check(path,'Offscreen playback stops',true);
    } else if (kind === 'directory') {
      await scene.locator('[data-ax-query]').last().click();
      const query = await scene.locator('[data-ax-query]').last().getAttribute('data-ax-query');
      check(path,'Directory topic drives the actual content filter',await page.locator('#ap-search').inputValue()===query && await page.locator('#icerikler [data-ap-card]:visible').count()>0);
      await page.locator('[data-ap-reset]').click();
      await page.waitForFunction(() => document.querySelector('[data-ax-query=""]').getAttribute('aria-pressed')==='true');
      check(path,'Reset restores the topic index',true);
    } else if (kind === 'dossier') {
      await page.emulateMedia({reducedMotion:'reduce'});
      await scene.locator('[data-ax-jump]').last().press('Enter');
      check(path,'Guide chapter jump moves focus to reading content',await page.evaluate(()=>document.activeElement.matches('.ap-prose section[id]')));
      await page.waitForFunction(()=>Number(document.querySelector('.ax-reading-track').getAttribute('aria-valuenow'))>0);
      check(path,'Reading progress and current chapter update',await page.locator('.ap-toc a[aria-current="location"]').count()===1);
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    await scene.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('[data-ax-root]').dataset.axRunning === 'false');
    const motion = await scene.evaluate(e=>e.getAnimations({subtree:true}).filter(a=>a.playState==='running').length);
    check(path,'Reduced motion leaves the scene still',motion===0,{runningAnimations:motion});
    if (await scene.locator('[data-ax-play]').count()) check(path,'Reduced motion removes the play control',!await scene.locator('[data-ax-play]').isVisible());
    // A pointer click does not focus links in WebKit; modal closure must restore
    // the actual trigger explicitly, for Escape and the close control alike.
    const zoomTrigger = page.locator('[data-device-zoom]').first();
    if (await zoomTrigger.count()) {
      const dialog = page.getByRole('dialog',{name:'Uygulama ekranı önizlemesi',exact:true});
      for (const method of ['Escape','close button']) {
        await zoomTrigger.click();
        await dialog.waitFor();
        await page.waitForFunction(()=>{const image=document.querySelector('.sg-device-dialog img');return image?.complete && image.naturalWidth>0});
        if (method === 'Escape') await page.keyboard.press('Escape');
        else await dialog.getByRole('button',{name:'Kapat',exact:true}).click();
        await dialog.waitFor({state:'hidden'});
        const restored = await page.waitForFunction(el=>document.activeElement===el,await zoomTrigger.elementHandle(),{timeout:2000}).then(()=>true,()=>false);
        check(path,'Product image '+method+' restores trigger focus',restored);
      }
    }
    await page.addScriptTag({content:axeSource});
    const violations = await page.evaluate(async () => (await axe.run()).violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>({id:v.id,count:v.nodes.length})));
    check(path,'No serious accessibility violations',violations.length===0,violations);

  }
  return {browser:page.context().browser().browserType().name(),checks,passed:checks.every(x=>x.passed)};
};
