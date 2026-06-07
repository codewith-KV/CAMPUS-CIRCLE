const https = require('https');
const url = new URL('https://newsdata.io/api/1/news');
url.searchParams.set('apikey', 'pub_ccb15d3f9c424d5b820e80986d81549a');
url.searchParams.set('q', 'university,karachi,software,tech');
url.searchParams.set('language', 'en');
url.searchParams.set('page', '1');

https.get(url.toString(), res => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('status', res.statusCode);
    console.log(body);
  });
}).on('error', err => console.error(err));
