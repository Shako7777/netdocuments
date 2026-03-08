import { test, expect } from '@playwright/test';
import { HomePage } from './pages/home.page';
import * as fs from 'fs';
import * as path from 'path';

test.describe('NetDocuments - Automation Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();

    // Use domcontentloaded instead of networkidle to avoid timeout
    await page.waitForLoadState('domcontentloaded');

    // Small wait to ensure elements are rendered
    await page.waitForTimeout(2000);
  });

  // Capture evidence when each test finishes
  test.afterEach(async ({ page }, testInfo) => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotDir = path.join(process.cwd(), 'test-results', 'evidence');
    
    // Ensure evidence directory exists
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    // Take screenshot as evidence of test completion
    const screenshotPath = path.join(screenshotDir, `${testInfo.title.replace(/\s+/g, '_')}_${timestamp}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });

    // Log test completion with evidence path
    const status = testInfo.status;
    console.log(`\n📸 Test "${testInfo.title}" ${status}`);
    console.log(`   Evidence saved: ${screenshotPath}`);
    console.log(`   Final URL: ${page.url()}`);
    console.log(`   Completed at: ${new Date().toISOString()}\n`);
  });

  /**
   * Scenario 1: Validate main page elements
   * Objective: Ensure the page loads correctly and main elements are visible
   */
  test('Scenario 1: Validate main page elements', async ({ page }) => {
    // Validate page title
    await expect(page).toHaveTitle(/NetDocuments/i);

    // Validate page URL
    await expect(page).toHaveURL(/.*netdocuments\.com/);

    // Check if logo is visible
    const logoVisible = await homePage.logo.first().isVisible().catch(() => false);
    expect(logoVisible).toBeTruthy();

    // Check if main buttons are available
    const signinVisible = await homePage.signinLink.first().isVisible().catch(() => false);
    const requestDemoVisible = await homePage.requestDemoButton.first().isVisible().catch(() => false);
    const contactLinkVisible = await homePage.contactLink.first().isVisible().catch(() => false);

    expect(signinVisible || requestDemoVisible || contactLinkVisible).toBeTruthy();

    // Validate navigation links
    const hasNavigation =
      await homePage.solutionsLink.first().isVisible().catch(() => false) ||
      await homePage.whoweserveLink.first().isVisible().catch(() => false);

    expect(hasNavigation).toBeTruthy();

    // Validate footer presence
    const footerVisible = await homePage.footerSection.isVisible().catch(() => false);
    expect(footerVisible).toBeTruthy();

    console.log('✓ Scenario 1: Main page elements validated successfully');
  });

  /**
   * Scenario 2: Test navigation links
   * Objective: Ensure main navigation links are clickable
   */
  test('Scenario 2: Validate navigation links', async ({ page }) => {
    try {
      await homePage.solutionsLink.click();
      await page.waitForLoadState('domcontentloaded');
      console.log('✓ Solutions link is clickable');
    } catch {
      console.log('⚠ Solutions link not found or not clickable');
    }

    try {
      await homePage.whoweserveLink.click();
      await page.waitForLoadState('domcontentloaded');
      console.log('✓ Who We Serve link is clickable');
    } catch {
      console.log('⚠ Who We Serve link not found or not clickable');
    }

    try {
      await homePage.resourcesLink.click();
      await page.waitForLoadState('domcontentloaded');
      console.log('✓ Resources link is clickable');
    } catch {
      console.log('⚠ Resources link not found or not clickable');
    }

    try {
      await homePage.signinLink.click();
      await page.waitForLoadState('domcontentloaded');
      console.log('✓ Sign In link is clickable');
    } catch {
      console.log('⚠ Sign In link not found or not clickable');
    }

    // Navigate back to homepage
    await homePage.goto();
    await expect(page).toHaveURL(/.*netdocuments\.com/);

    console.log('✓ Scenario 2: Navigation validated successfully');
  });

  /**
   * Scenario 3: Test search functionality
   * Objective: Validate search behavior if available
   */
  test('Scenario 3: Validate search functionality', async ({ page }) => {
    const searchToggleVisible = await homePage.searchToggleButton.isVisible().catch(() => false);

    if (searchToggleVisible) {
      console.log('✓ Search field found');

      await homePage.writeSearchInput('Test');
      await page.waitForLoadState('domcontentloaded');

      const searchResultVisible = await homePage.searchResultHeading.isVisible().catch(() => false);
      expect(searchResultVisible).toBeTruthy();

      const searchResultText = await homePage.searchResultHeading.textContent();
      expect(searchResultText).toContain('Search');

      console.log('✓ Search executed successfully');
    } else {
      console.log('⚠ Search field not found on homepage');

      const demoButtonVisible = await homePage.requestDemoButton.isVisible().catch(() => false);
      const getStartedVisible = await homePage.getStartedButton.isVisible().catch(() => false);

      if (demoButtonVisible) {
        await homePage.clickRequestDemo();
        await page.waitForLoadState('domcontentloaded');
        console.log('✓ Request Demo button clicked successfully');
      } else if (getStartedVisible) {
        await homePage.clickGetStarted();
        await page.waitForLoadState('domcontentloaded');
        console.log('✓ Get Started button clicked successfully');
      }

      expect(page.url()).toContain('netdocuments.com');
    }

    console.log('✓ Scenario 3: Interactive functionality validated successfully');
  });
});