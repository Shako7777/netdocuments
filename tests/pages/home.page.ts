import { Page, Locator } from '@playwright/test';

export class HomePage {

  readonly page: Page;

  // Main elements
  readonly logo: Locator;

  // Search elements
  readonly searchToggleButton: Locator;
  readonly searchInput: Locator;
  readonly searchResultHeading: Locator;

  // Navigation links
  readonly solutionsLink: Locator;
  readonly whoweserveLink: Locator;
  readonly resourcesLink: Locator;
  readonly signinLink: Locator;
  readonly contactLink: Locator;

  // Buttons
  readonly getStartedButton: Locator;
  readonly requestDemoButton: Locator;

  // Footer
  readonly footerSection: Locator;

  constructor(page: Page) {
    this.page = page;

    // Main elements
    this.logo = page.locator('a[href="/"], a[class*="c-site-logo"]');

    // Search elements
    this.searchToggleButton = page.locator('button[title="Toggle Search Overlay"]');
    this.searchInput = page.locator('input[name="s"].global-search__overlay-form-input');
    this.searchResultHeading = page.locator('h1.wp-block-heading.has-text-align-center');

    // Navigation links
    this.solutionsLink = page.locator('button[aria-label="Toggle Solutions Sub-Menu"]');
    this.whoweserveLink = page.locator('button[aria-label="Toggle Who We Serve Sub-Menu"]');
    this.resourcesLink = page.locator('button[aria-label="Toggle Resources Sub-Menu"]');
    this.signinLink = page.locator('button[aria-label="Toggle Sign In Sub-Menu"]');
    this.contactLink = page.locator('a[href="/contact/"], a[id="menu-item-2863"]');

    // Buttons
    this.getStartedButton = page.locator('a:has-text("Get Started"), button:has-text("Get Started")');
    this.requestDemoButton = page.locator('a[href*="demo-request"]');

    // Footer
    this.footerSection = page.locator('footer');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async clickGetStarted(): Promise<void> {
    await this.getStartedButton.first().click();
  }

  async clickRequestDemo(): Promise<void> {
    await this.requestDemoButton.first().click();
  }

  /**
   * Opens the search overlay, types the term and presses Enter
   */
  async writeSearchInput(term: string): Promise<void> {
    await this.searchToggleButton.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

}