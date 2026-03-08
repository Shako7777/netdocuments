export const TestData = {

  // URLs
  baseUrl: 'https://www.netdocuments.com',

  // Search data
  searchTerms: {
    valid: 'document management',
    invalid: 'xyz123nonexistent'
  },

  // Expected texts
  expectedContent: {
    heroTitle: 'Document Management',
    companyName: 'NetDocuments',
    navigationItems: ['Products', 'Solutions', 'Pricing', 'Resources', 'About', 'Contact']
  },

  // Timeouts in milliseconds
  timeouts: {
    short: 5000,
    medium: 10000,
    long: 30000
  }

};