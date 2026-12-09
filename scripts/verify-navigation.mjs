import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const site = 'https://kubernauts.de';
const read = path => readFileSync(path, 'utf8');
const ids = ['expertise', 'services', 'technologies', 'community', 'company'];
const labels = {
  en: ['Expertise', 'Services', 'Technologies', 'Community', 'Company'],
  de: ['Expertise', 'Leistungen', 'Technologien', 'Community', 'Unternehmen'],
};
const expected = {
  expertise: ['/#approach', '/industries/', '/industries/industrial-manufacturing/',
    '/industries/banking-and-insurance/', '/industries/use-cases-and-success-stories/'],
  services: ['/kubernauts-kubernetes-services/', '/kubernauts-kubernetes-services/platform-engineering/',
    '/kubernauts-kubernetes-services/cloud-native-transformation/', '/services/enterprise-ai-engineering/',
    '/#services', '/kubernauts-kubernetes-services/ai-mlops-services/',
    '/kubernauts-kubernetes-services/sovereign-agentic-ai-operations/'],
  technologies: ['/openkubes/', '/kubernautic/', '/products/', '/products/#products-solutions',
    '/openkubes/inhouse-ai/', '/products/bare-metal/', '/products/robotics/', '/products/security/', '/openkubes/openkubes-edge/'],
  community: ['/insights/', 'https://www.meetup.com/kubernauts/', '/insights/adrs-contracts/', '/insights/ai-thinks-evidence-proves/'],
  company: ['/contact/', '/careers/', '/imprint/', '/privacy/'],
};

const html = new Map(readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html')).map(file => [
  '/' + file.replace(/(^|\/)index\.html$/, '$1'), read('dist/' + file),
]));
const pageLinks = {};
const inventory = {};

function mapMenu(nav, variant, locale, page) {
  const menus = [...nav.matchAll(/<details ([^>]*data-mega-menu="([^"]+)"[^>]*)>([\s\S]*?)<\/details>/g)];
  assert.deepEqual(menus.map(([, , id]) => id), ids, page);
  return Object.fromEntries(menus.map(([, attrs, id, content], index) => {
    assert(attrs.includes('name="' + variant + '-mega-menus"'));
    const control = variant + '-mega-' + id;
    assert(content.includes('aria-controls="' + control + '"'));
    assert(content.includes('id="' + control + '"'));
    const label = content.match(/<summary[^>]*>\s*([^<]+)</)?.[1]?.trim();
    assert.equal(label, labels[locale][index]);
    const links = [...content.matchAll(/<a ([^>]+)>/g)].map(([, link]) => {
      const href = link.match(/\bhref="([^"]+)"/)?.[1];
      assert(href, content);
      const url = new URL(href, site);
      if (url.origin !== site) {
        assert.equal(href, 'https://www.meetup.com/kubernauts/');
        assert(link.includes('target="_blank"') && link.includes('rel="noopener noreferrer"'));
        return { href, route: href, featured: link.includes('class="mega-feature"') };
      }
      assert(url.pathname.startsWith('/' + locale + '/'), href + ' has the wrong language');
      const target = html.get(url.pathname);
      assert(target, href + ' must resolve to a built page');
      if (url.hash) assert(target.includes('id="' + url.hash.slice(1) + '"'), href + ' missing anchor');
      assert.equal(link.includes('aria-current="page"'), !url.hash && url.pathname === page, page + ' active link ' + href);
      const translated = url.pathname.slice(3).replace(/^\/impressum\/$/, '/imprint/').replace(/^\/datenschutz\/$/, '/privacy/');
      return { href, route: translated + url.hash, featured: link.includes('class="mega-feature"') };
    });
    assert.equal(links.filter(link => link.featured).length, 2, id + ' featured cards');
    assert.deepEqual(links.map(link => link.route), expected[id]);
    return [id, links];
  }));
}

for (const [path, document] of html) {
  const header = document.match(/<header class="site-header">([\s\S]*?)<\/header>/)?.[1];
  if (!header) {
    inventory[path] = { sharedNavigation: false };
    continue;
  }
  const locale = path.split('/')[1];
  assert(['en', 'de'].includes(locale));
  const other = locale === 'en' ? 'de' : 'en';
  const desktop = header.match(/<nav class="navigation desktop-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  const mobile = header.match(/<nav class="mobile-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert(desktop && mobile, 'Both navigation variants must render in the page HTML: ' + path);
  const headerIds = [...header.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(headerIds).size, headerIds.length, 'Duplicate navigation ID on ' + path);
  const currentMenus = mapMenu(desktop, 'desktop', locale, path);
  assert.deepEqual(currentMenus, mapMenu(mobile, 'mobile', locale, path));
  if (pageLinks[locale]) assert.deepEqual(currentMenus, pageLinks[locale]);
  pageLinks[locale] = currentMenus;

  const languageSwitch = header.match(/<a class="lang"[^>]*\bhref="([^"]+)"/)?.[1];
  assert(languageSwitch?.startsWith('/' + other + '/') && html.has(languageSwitch.replace(/\/index\.html$/, '/')), path + ' language switch ' + languageSwitch);
  if (path.includes('/insights/')) assert.equal(languageSwitch, '/' + other + path.slice(3));
  const cta = header.match(/<a class="btn outline"[^>]*\bhref="([^"]+)"/)?.[1];
  assert.equal(cta, '/' + locale + '/contact/', path + ' primary CTA');

  inventory[path] = { sharedNavigation: true, languageSwitch, cta };
}
assert.deepEqual(
  Object.values(pageLinks.en).map(links => links.map(link => link.route)),
  Object.values(pageLinks.de).map(links => links.map(link => link.route)),
);
const sharedPages = Object.values(inventory).filter(route => route.sharedNavigation).length;
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify({ routes: inventory, menus: pageLinks }, null, 2) + '\n');
const count = Object.values(expected).flat().length;
console.log('Navigation passed: ' + sharedPages + ' shared headers, ' + html.size +
  ' built pages inventoried, and ' + count + ' menu entries per language verified.');
