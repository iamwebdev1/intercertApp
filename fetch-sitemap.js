// fetch-sitemap.js
const https = require('https');
const fs = require('fs');

const sitemapUrl = 'https://admin.inter-cert.com/sitemap.xml';
const outputPath = './src/assets/sitemap.xml';

https.get(sitemapUrl, (res) => {
  if (res.statusCode !== 200) {
    console.error(`❌ Failed to fetch sitemap: Status ${res.statusCode}`);
    res.resume();
    return;
  }

  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    fs.writeFileSync(outputPath, data);
    console.log('✅ Sitemap saved to', outputPath);
  });
}).on('error', (e) => {
  console.error(`❌ Error fetching sitemap: ${e.message}`);
});
