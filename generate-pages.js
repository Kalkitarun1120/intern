const fs = require('fs');
const path = require('path');

const contactHtml = fs.readFileSync('www.kelvaris.com/contact.html', 'utf8');

// The base template splits at:
// 1. Where page script is injected
// 2. <div id="__next">
// 3. __NEXT_DATA__

const pageScriptTarget = '<script src="/_next/static/chunks/pages/contact-1ed2d404b333b0c7.js" defer=""></script>';
const nextDivStart = '<div id="__next">';
const nextDataTarget = '<script id="__NEXT_DATA__" type="application/json">{"props":{"pageProps":{}},"page":"/contact","query":{},"buildId":"hDf1-DRs2sZCTRi4-oioU","nextExport":true,"autoExport":true,"isFallback":false,"scriptLoader":[]}</script>';

// Page manifests based on _buildManifest.js
const pages = {
  '/': [
    'static/chunks/94726e6d-e0a7007e933e2fa7.js',
    'static/chunks/6242-6b29a95a187aa76b.js',
    'static/chunks/6137-5fc686ee6f3e5974.js',
    'static/chunks/7990-5691db5ca5002adc.js',
    'static/chunks/pages/index-9ed4284ffb8a1f43.js'
  ],
  '/about': [
    'static/chunks/6242-6b29a95a187aa76b.js',
    'static/chunks/7990-5691db5ca5002adc.js',
    'static/chunks/pages/about-0e7bd14c1ee3c2e1.js'
  ],
  '/courses': [
    'static/chunks/7990-5691db5ca5002adc.js',
    'static/chunks/5154-f3cf169e59b41e53.js',
    'static/chunks/4156-00e9f8a303252044.js',
    'static/chunks/pages/courses-9cdf9c22457c6cdf.js'
  ],
  '/internships': [
    'static/chunks/7990-5691db5ca5002adc.js',
    'static/chunks/5154-f3cf169e59b41e53.js',
    'static/chunks/4156-00e9f8a303252044.js',
    'static/chunks/pages/internships-3efd15bdf16e2b96.js'
  ],
  '/services': [
    'static/chunks/2902-8051b16d8cc7fab9.js',
    'static/chunks/pages/services-39b74d737273ecf7.js'
  ],
  '/login': [
    'static/chunks/pages/login-38c0b26f520c7ebf.js'
  ],
  '/signup': [
    'static/chunks/pages/signup-911f888ed617daef.js'
  ]
};

const preNext = contactHtml.slice(0, contactHtml.indexOf(nextDivStart));
const postNext = contactHtml.slice(contactHtml.indexOf(nextDataTarget));

for (const [route, chunks] of Object.entries(pages)) {
  const fileName = route === '/' ? 'index.html' : route.slice(1) + '.html';
  const outPath = path.join('www.kelvaris.com', fileName);

  const scriptTags = chunks.map(c => `<script src="/_next/${c}" defer=""></script>`).join('');
  let headWithScripts = preNext.replace(pageScriptTarget, scriptTags);
  
  // Replace title if needed
  if (route === '/') {
    headWithScripts = headWithScripts.replace(
      /<title>.*?<\/title>/,
      '<title>Kelvaris Technologies | Premier Tech Training & Internships</title>'
    );
  }

  const nextData = `<script id="__NEXT_DATA__" type="application/json">{"props":{"pageProps":{}},"page":"${route}","query":{},"buildId":"hDf1-DRs2sZCTRi4-oioU","nextExport":true,"autoExport":true,"isFallback":false,"scriptLoader":[]}</script></body></html>`;

  const finalHtml = headWithScripts + '<div id="__next"></div>' + nextData;
  fs.writeFileSync(outPath, finalHtml, 'utf8');
  console.log('Created:', outPath, 'size:', finalHtml.length);
}
