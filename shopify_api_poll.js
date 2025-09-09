const fs = require('fs');
const https = require('https');

// Load credentials
const creds = JSON.parse(fs.readFileSync('shopify_api_credentials.json', 'utf8'));

const SHOP_DOMAIN = 'rakshit-xeno-test.myshopify.com';
const ACCESS_TOKEN = creds.shopify_admin_access_token;

function fetchShopify(endpoint, outputFile) {
  const options = {
    hostname: SHOP_DOMAIN,
    path: `/admin/api/2025-01/${endpoint}`,
    method: 'GET',
    headers: {
      'X-Shopify-Access-Token': ACCESS_TOKEN,
      'Content-Type': 'application/json'
    }
  };

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      try {
        const json = JSON.parse(data);
        fs.writeFileSync(outputFile, JSON.stringify(json, null, 2), 'utf8');
        console.log(`${endpoint} data saved to ${outputFile}`);
      } catch (e) {
        console.error('Failed to parse JSON:', e);
      }
    });
  });

  req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
  });

  req.end();
}

// Fetch customers
fetchShopify('customers.json', 'shopify_customers.json');
// Fetch products
fetchShopify('products.json', 'shopify_products.json');
