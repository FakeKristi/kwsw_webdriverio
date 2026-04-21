import { $ } from '@wdio/globals'
import Page from './page.js';


class InventoryPage extends Page {
    /**
     * define selectors using getter methods
     */
    public get logoutButton() {
        return $('#logout_sidebar_link');
    }

    public get menuButton() {
        return $('#react-burger-menu-btn');
    }

    public async logout() {
        await this.menuButton.click();
        await this.logoutButton.click();
    }
}

export default new InventoryPage();
