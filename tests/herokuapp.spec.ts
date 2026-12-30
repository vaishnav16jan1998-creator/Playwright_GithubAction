import { test, expect } from '@playwright/test';

test('get started link', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  const links = page.locator('#content ul li a');
  await expect(links.first()).toBeVisible();

  const linkData = await links.evaluateAll((els) =>
    els.map((el) => ({
      text: (el.textContent ?? '').trim(),
      href: el.getAttribute('href'),
    }))
  );

  for(const i of linkData){
    if(i.href=="/add_remove_elements/"){
        await page.locator('#content ul li a[href="${item.href}"]').click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/add_remove_elements/');
        break;
    }
  }

  console.log(linkData);
});