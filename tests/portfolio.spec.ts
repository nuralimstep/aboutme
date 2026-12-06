import { test, expect } from '@playwright/test';
test.beforeEach(async({page})=>{await page.goto('/');});
test('AC-01 identity and education',async({page})=>{await expect(page.locator('h1')).toContainText('Building things.');await expect(page.locator('.education-pin')).toContainText('KBTU');});
test('AC-02 development filter',async({page})=>{await page.getByRole('button',{name:'Development',exact:true}).click();await expect(page.locator('.project-pin')).toHaveCount(3);await expect(page.locator('.photo-pin')).toHaveCount(0);});
test('AC-03 music filter',async({page})=>{await page.getByRole('button',{name:'Music',exact:true}).click();await expect(page.locator('.project-pin')).toHaveCount(0);await expect(page.locator('.stage-pin')).toContainText('Kilemger');await expect(page.locator('.record-pin')).toContainText('keipker');});
test('AC-04 Russian localization',async({page})=>{await page.getByRole('button',{name:'Русский'}).click();await expect(page.locator('html')).toHaveAttribute('lang','ru');await expect(page.locator('h1')).toContainText('Создаю проекты.');await expect(page).toHaveTitle(/Абиш Нуралим/);});
test('AC-04 Kazakh localization',async({page})=>{await page.getByRole('button',{name:'Қазақша'}).click();await expect(page.locator('html')).toHaveAttribute('lang','kk');await expect(page.locator('h1')).toContainText('Жобалар жасаймын.');await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',/ҚБТУ/);});
test('language persistence',async({page})=>{await page.getByRole('button',{name:'Русский'}).click();await page.reload();await expect(page.locator('html')).toHaveAttribute('lang','ru');});
test('AC-05 dialog keyboard and focus return',async({page})=>{const button=page.getByRole('button',{name:'Explore project'}).first();await button.click();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();await expect(button).toBeFocused();});
test('AC-06 contact destinations',async({page})=>{await expect(page.getByRole('link',{name:/Telegram @mapyraq/})).toHaveAttribute('href','https://t.me/mapyraq');await expect(page.getByRole('link',{name:/Instagram @mapyraq/})).toHaveAttribute('rel','noopener noreferrer');});
test('AC-07 320px no overflow in each language',async({page})=>{await page.setViewportSize({width:320,height:720});for(const name of ['English','Русский','Қазақша']){await page.getByRole('button',{name,exact:true}).click();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}});
test('AC-08 reduced motion exposes cards',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await expect(page.locator('.project-pin').first()).toHaveCSS('opacity','1');await expect(page.locator('.cursor')).toHaveCSS('display','none');});
test('images load and no runtime errors',async({page})=>{const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.reload();await page.locator('.photo-pin').scrollIntoViewIfNeeded();await expect.poll(()=>page.locator('img').evaluateAll(imgs=>imgs.every(i=>(i as HTMLImageElement).complete&&(i as HTMLImageElement).naturalWidth>0))).toBe(true);expect(errors).toEqual([]);});
test('blocked storage still permits language change',async({page})=>{await page.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})});await page.reload();await page.getByRole('button',{name:'Русский'}).click();await expect(page.locator('html')).toHaveAttribute('lang','ru');});
test('all filters recover and section links work',async({page})=>{await page.getByRole('button',{name:'About me',exact:true}).click();await expect(page.locator('.pin')).toHaveCount(3);await page.getByRole('button',{name:'Everything',exact:true}).click();await expect(page.locator('.pin')).toHaveCount(10);await page.locator('nav a[href="#contact"]').click();await expect(page).toHaveURL(/#contact$/);});
test('screenshots desktop and mobile',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:1000});await page.reload();await page.screenshot({path:'test-results/desktop.png',fullPage:true});await page.setViewportSize({width:390,height:844});await page.screenshot({path:'test-results/mobile.png',fullPage:true});});
test('filtered rows fill the board and title stays in the header',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const width of [1440,900,600,390,320]){
  await page.setViewportSize({width,height:1000});
  for(const language of ['English','Русский','Қазақша']){
   await page.getByRole('button',{name:language,exact:true}).click();
   await expect(page.locator('.site-header #board-title')).toBeVisible();
   for(const category of ['all','dev','music','about']){
    await page.locator('.filters button').nth(['all','dev','music','about'].indexOf(category)).click();
    const geometry=await page.locator('.board').evaluate(board=>{
     const bounds=board.getBoundingClientRect();
     const rows=new Map<number,DOMRect[]>();
     for(const card of board.children){const rect=card.getBoundingClientRect();const top=Math.round(rect.top);rows.set(top,[...(rows.get(top)||[]),rect]);}
     return [...rows.values()].every(row=>Math.abs(row[0].left-bounds.left)<2&&Math.abs(row[row.length-1].right-bounds.right)<2&&row.every(rect=>Math.abs(rect.height-row[0].height)<2));
    });
    expect(geometry,`${width}/${language}/${category}`).toBe(true);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   }
  }
 }
 await page.setViewportSize({width:1440,height:1000});
 await page.getByRole('button',{name:'English',exact:true}).click();
 for(const category of ['all','dev','music','about']){
  await page.locator('.filters button').nth(['all','dev','music','about'].indexOf(category)).click();
  await page.locator('#board').scrollIntoViewIfNeeded();
  await page.screenshot({path:`test-results/layout-${category}.png`});
 }
});

test('school, plans and Kazakh name are localized', async ({ page }) => {
 for (const [language, school, plans] of [
  ['English', 'Mahatma Gandhi Specialized School No. 92', 'Nazarbayev University'],
  ['Русский', 'школу № 92 имени Махатмы Ганди', 'Назарбаев Университет'],
  ['Қазақша', 'Махатма Ганди атындағы № 92', 'Назарбаев Университетінде'],
 ]) {
  await page.getByRole('button', { name: language, exact: true }).click();
  await expect(page.locator('.education-school')).toContainText(school);
  await expect(page.locator('.experience-plans')).toContainText(plans);
 }
 await expect(page).toHaveTitle(/Әбіш Нұрәлім/);
 await expect(page.locator('.hero-name')).toHaveText('Әбіш Нұрәлім');
});

test('CSS arrow and native cursor on the music badge', async ({ page }) => {
 const heroArrow = page.locator('.hero .button .arrow-icon');
 await expect(heroArrow).toBeVisible();
 await expect(heroArrow).toHaveText('');
 await expect(heroArrow).toHaveCSS('transform', 'matrix(0, 1, -1, 0, 0, 0)');
 await page.locator('.hero .button').hover();
 await expect(page.locator('html')).toHaveClass(/custom-cursor/);
 await page.getByRole('button', { name: 'Music', exact: true }).click();
 await page.locator('.photo-tag').hover();
 await expect(page.locator('html')).not.toHaveClass(/custom-cursor/);
 await expect(page.locator('.photo-tag .arrow-icon')).toBeVisible();
});
