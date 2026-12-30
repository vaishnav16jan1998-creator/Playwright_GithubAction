import{test,expect} from '@playwright/test'

test('iterating over the menu bar',async({page})=>{
    await page.goto('https://www.amazon.in./');
    const fresh= page.getByText('Fresh',{exact:true});
    await fresh.click();
    // getting all the subheaders from the fresh page: 
    const gridItems = page.locator(
        'div[data-cel-widget=acsux-widgets_content-grid_row2-col1] img[alt]'
    );

    const itemname = await gridItems.getAttribute('alt');
    console.log(itemname);
    

    

} )