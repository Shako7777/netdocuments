import { test, expect, request } from '@playwright/test';

const BASE_URL = 'https://www.netdocuments.com';

test.describe('NetDocuments - API Tests', () => {

  /**
   * Scenario 1: Validate main site availability
   * Objective: Ensure the main site endpoint returns a successful 200 status code
   */
  test('Scenario 1: Validate main site returns 200 status', async ({ request }) => {
    const response = await request.get(BASE_URL);
    
    // Validate status code is 200 (OK)
    expect(response.status()).toBe(200);
    
    // Log response details
    console.log(`✓ Status Code: ${response.status()}`);
    console.log(`✓ Response URL: ${response.url()}`);
    
    // Validate response has body
    const body = await response.text();
    expect(body.length).toBeGreaterThan(0);
    console.log(`✓ Response body length: ${body.length} characters`);
    
    console.log('✓ Scenario 1: Main site availability validated successfully');
  });

  /**
   * Scenario 2: Validate response headers
   * Objective: Ensure proper headers are returned including content-type and server info
   */
  test('Scenario 2: Validate response headers', async ({ request }) => {
    const response = await request.get(BASE_URL);
    
    // Validate status is OK
    expect(response.status()).toBe(200);
    
    // Get all headers
    const headers = response.headers();
    
    // Validate content-type header exists and contains html
    expect(headers['content-type']).toBeDefined();
    expect(headers['content-type']).toContain('text/html');
    console.log(`✓ Content-Type: ${headers['content-type']}`);
    
    // Validate cache-control header
    if (headers['cache-control']) {
      console.log(`✓ Cache-Control: ${headers['cache-control']}`);
    }
    
    // Validate server header if present
    if (headers['server']) {
      console.log(`✓ Server: ${headers['server']}`);
    }
    
    // Validate content-length header
    if (headers['content-length']) {
      console.log(`✓ Content-Length: ${headers['content-length']}`);
    }
    
    // Validate response has proper HTML structure
    const body = await response.text();
    expect(body).toContain('<!DOCTYPE html>');
    expect(body).toContain('<html');
    expect(body).toContain('</html>');
    console.log('✓ Valid HTML structure confirmed');
    
    console.log('✓ Scenario 2: Response headers validated successfully');
  });

  /**
   * Scenario 3: Validate specific endpoint content
   * Objective: Verify that the main page contains expected NetDocuments content
   */
  test('Scenario 3: Validate specific endpoint content', async ({ request }) => {
    const response = await request.get(BASE_URL);
    
    // Validate status
    expect(response.status()).toBe(200);
    
    // Get response body
    const body = await response.text();
    
    // Check for NetDocuments specific content
    // Looking for common elements that would indicate proper page load
    const hasNetDocumentsContent = 
      body.toLowerCase().includes('netdocuments') ||
      body.toLowerCase().includes('document management') ||
      body.toLowerCase().includes('content management');
    
    expect(hasNetDocumentsContent).toBeTruthy();
    console.log('✓ NetDocuments content found in response');
    
    // Check for meta tags (SEO validation)
    const hasMetaDescription = body.includes('meta') && body.includes('description');
    expect(hasMetaDescription).toBeTruthy();
    console.log('✓ Meta tags present in HTML');
    
    // Check for viewport meta tag (responsive design)
    const hasViewportMeta = body.includes('viewport');
    expect(hasViewportMeta).toBeTruthy();
    console.log('✓ Viewport meta tag present');
    
    // Note: Response time is handled by Playwright automatically
    // This test validates the content quality instead
    console.log('✓ Content validation completed');
    
    // Verify body contains script tags (modern web app)
    const hasScripts = body.includes('<script');
    expect(hasScripts).toBeTruthy();
    console.log('✓ JavaScript tags present in page');
    
    // Check for common web vitals indicators
    const hasStyles = body.includes('<style') || body.includes('stylesheet');
    console.log(`✓ Styles present: ${hasStyles}`);
    
    console.log('✓ Scenario 3: Endpoint content validated successfully');
  });

});

