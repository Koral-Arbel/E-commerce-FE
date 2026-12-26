const assert = require('node:assert/strict');
const { createRequire } = require('node:module');

// Exercise the transitive consumers affected by the security override.
const renderRequire = createRequire(require.resolve('renderkid'));
const { parseDocument, parseFeed } = renderRequire('htmlparser2');
const select = renderRequire('css-select');
const doc = parseDocument('<div class="test"><span>hello</span></div>');
assert.equal(select.selectOne('div.test > span', doc.children).children[0].data, 'hello');

const feed = parseFeed('<rss><channel><title>test</title><item><title>outer</title><item><title>nested</title></item></item></channel></rss>');
assert.equal(feed.items.length, 1);
assert.equal(feed.items[0].title, 'outer');

const svgoRequire = createRequire(require.resolve('postcss-svgo'));
const { optimize } = svgoRequire('svgo');
const result = optimize('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>path{fill:red}</style><path d="M0 0h10v10H0Z"/></svg>');
assert.match(result.data, /<svg/);
assert.match(result.data, /<path/);

const RenderKid = require('renderkid');
assert.match(new RenderKid().render('<div>Hello</div>'), /Hello/);
console.log('PASS: CSS selector, nested feed handling, SVG optimizer, and renderer');
