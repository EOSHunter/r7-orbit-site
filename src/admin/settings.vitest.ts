import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import site from '../data/site.json';
import { siteSchema, waitlistSchema } from '../lib/site-settings';
import { buildConfig, CMS_AUTH_URL, CMS_REPO } from './config';
import { waitlistState } from '../lib/waitlist';
import { SETTINGS_FILE, settingsCollection, settingsCollections, siteLinksError, waitlistKeyError } from './settings';

// The Site settings collection against the schema the build reads the file with (src/lib/site-settings.ts): the same fields under the
// same names, the same rules, and nothing the author should not edit from a browser.

type Field = Record<string, unknown> & {
  name: string;
  fields?: Field[];
  pattern?: [string, string];
  required?: boolean;
};

const file = (settingsCollection as unknown as { files: Field[] }).files[0];
const fields = file.fields as Field[];
const named = (list: Field[], name: string) => list.find((f) => f.name === name) as Field;

/** Every field path in the form, e.g. author.name, nav.label. */
const paths = (list: Field[], prefix = ''): string[] =>
  list.flatMap((f) => [`${prefix}${f.name}`, ...(f.fields ? paths(f.fields, `${prefix}${f.name}.`) : [])]);

/** Every key path in the settings file (list items read through their first item). */
const keys = (value: unknown, prefix = ''): string[] => {
  if (Array.isArray(value)) return value.length ? [...new Set(value.flatMap((v) => keys(v, prefix)))] : [];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => [`${prefix}${k}`, ...keys(v, `${prefix}${k}.`)]);
  }
  return [];
};

describe('the Site settings collection', () => {
  it('edits src/data/site.json, the file every page reads, as JSON, and cannot delete it', () => {
    expect(settingsCollection).toMatchObject({ name: 'settings', label: 'Site settings', delete: false });
    expect(file).toMatchObject({ name: 'site', file: SETTINGS_FILE, format: 'json' });
    expect(SETTINGS_FILE).toBe('src/data/site.json');
    expect(readFileSync('src/data/site.ts', 'utf8')).toContain("from './site.json'");
  });

  it('comes after the posts, the authors and the pages', () => {
    const { collections } = buildConfig({ repo: 'o/n', branch: 'main', local: true });
    expect(collections.map((c) => c.name).slice(-2)).toEqual(['pages', 'settings']);
    expect(settingsCollections).toEqual([settingsCollection]);
  });

  it('has a field for every setting in the file, except the address of the site', () => {
    const inFile = keys(site).filter(
      (k) => !['nav.footer', 'nav.icon', 'footer.links.href', 'footer.links.social'].includes(k),
    );
    const inForm = paths(fields);
    expect(inFile.filter((k) => !inForm.includes(k)).sort()).toEqual(['url']);
    // And no field the schema does not know (it is strict, so it would fail the build).
    // A list's item fields are known even while the list is empty (the author may remove every footer link).
    const known = new Set([
      ...keys(site),
      'nav.footer',
      'nav.icon',
      'footer.links.label',
      'footer.links.icon',
      'footer.links.href',
      'footer.links.social',
    ]);
    expect(inForm.filter((p) => !known.has(p))).toEqual([]);
  });

  it('holds nothing about where the editor commits or signs in, and no secret', () => {
    // The hints may name a secret to say where it goes instead (the Turnstile secret key): the fields and values may not.
    const text = JSON.stringify(settingsCollection, (key, value) => (key === 'hint' ? undefined : value));
    for (const secret of [CMS_REPO, CMS_AUTH_URL, 'token', 'secret', 'CF_DEPLOY_HOOK'])
      expect(text).not.toContain(secret);
    expect(paths(fields)).not.toContain('url');
    // The newsletter group holds the public Buttondown username only: no API key (2026-11-10).
    expect(paths(fields).filter((p) => p.startsWith('newsletter'))).toEqual([
      'newsletter',
      'newsletter.enabled',
      'newsletter.username',
      'newsletter.heading',
      'newsletter.text',
      'newsletter.buttonLabel',
      'newsletter.emailLabel',
    ]);
  });

  it('marks optional exactly what the schema lets be empty', () => {
    const optional = (list: Field[], prefix = ''): string[] =>
      list.flatMap((f) => [
        ...(f.required === false ? [`${prefix}${f.name}`] : []),
        ...(f.fields ? optional(f.fields, `${prefix}${f.name}.`) : []),
      ]);
    expect(optional(fields).sort()).toEqual(
      [
        'links.github',
        'links.youtube',
        'nav.footer',
        'nav.icon',
        'footer.links.href',
        'footer.links.social',
        'footer.text',
        'footer.note',
        'newsletter.enabled',
        'newsletter.username',
        'waitlist.enabled',
        'waitlist.turnstileSiteKey',
      ].sort(),
    );
  });

  it('checks addresses in the form the way the build does', () => {
    const test = (field: Field, value: string) => new RegExp(field.pattern![0]).test(value);
    const accepts = (change: (s: typeof site) => void) => {
      const copy = structuredClone(site);
      change(copy);
      return siteSchema.safeParse(copy).success;
    };
    const social = named(named(fields, 'links').fields!, 'github');
    for (const value of ['https://github.com/a', 'http://github.com/a', 'github.com/a', 'javascript:alert(1)', 'https://']) {
      expect(test(social, value), value).toBe(accepts((s) => (s.links.github = value)));
    }
    const href = named(named(fields, 'nav').fields!, 'href');
    for (const value of [
      '/notes/',
      '/#top',
      'https://example.org/',
      'blog/',
      '//evil.example/',
      'http://example.org/',
      'mailto:a@b.co',
    ]) {
      expect(test(href, value), value).toBe(accepts((s) => (s.nav[0].href = value)));
    }
  });

  it('has no email field and offers only GitHub and YouTube as profile links', () => {
    // The waitlist's and the newsletter's `emailLabel` are the label of the box readers type their own address into, not an address.
    expect(paths(fields).filter((p) => /email|mail/i.test(p))).toEqual(['waitlist.emailLabel', 'newsletter.emailLabel']);
    expect(named(named(fields, 'links').fields!, 'github')).toBeTruthy();
    expect(named(fields, 'links').fields!.map((f) => f.name)).toEqual(['github', 'youtube']);
    const social = named(named(named(fields, 'footer').fields!, 'links').fields!, 'social');
    expect((social.options as { value: string }[]).map((o) => o.value)).toEqual(['github', 'youtube']);
  });

  it('has the waitlist group: off by default, the public site key only, and every word', () => {
    const waitlist = named(fields, 'waitlist').fields!;
    // A field for every setting of the schema, and the file has no other: the editor writes the keys in its own order, so the
    // order is not compared. Whether the waitlist is on is the author's choice, so the file's values are not either.
    const names = waitlist.map((f) => f.name).sort();
    expect(names).toEqual(Object.keys(waitlistSchema.shape).sort());
    expect(Object.keys(site.waitlist).sort()).toEqual(names);
    expect(named(waitlist, 'enabled')).toMatchObject({ widget: 'boolean', default: false });
    expect(waitlistSchema.parse({ ...site.waitlist, enabled: undefined }).enabled, 'a file without the switch is off').toBe(false);
    expect(paths(fields).some((p) => /secret/i.test(p))).toBe(false);
    for (const f of waitlist) expect(String(f.hint ?? ''), f.name).toMatch(/\S/);
  });

  it('checks the site key and the words in the form the way the build does', () => {
    const waitlist = named(fields, 'waitlist').fields!;
    const accepts = (change: (s: typeof site) => void) => {
      const copy = structuredClone(site);
      change(copy);
      return siteSchema.safeParse(copy).success;
    };
    const key = named(waitlist, 'turnstileSiteKey');
    for (const value of ['', '0x4AAAAAAABkMYinukE8nzY', '1x00000000000000000000AA', '3x00000000000000000000FF', '0x4AAA AAAA', 'secret', 'https://x.test']) {
      expect(new RegExp(key.pattern![0]).test(value), value).toBe(accepts((s) => (s.waitlist.turnstileSiteKey = value)));
    }
    const heading = named(waitlist, 'heading');
    for (const value of ['Join the waitlist', '', 'x'.repeat(80), 'x'.repeat(81)]) {
      expect(new RegExp(heading.pattern![0]).test(value), value).toBe(accepts((s) => (s.waitlist.heading = value)));
    }
    // The form is a little stricter than the schema: one line, no leading space.
    expect(new RegExp(heading.pattern![0]).test('two\nlines')).toBe(false);
  });
});

describe('the waitlist as the editor saves it', () => {
  const KEY = '0x4AAAAAAABkMYinukE8nzY';

  it('refuses "Enabled" with an empty site key in the form, and says why', () => {
    expect(named(named(fields, 'waitlist').fields!, 'turnstileSiteKey').widget).toBe('waitlist-key');
    for (const key of ['', '  ', undefined, null]) {
      expect(waitlistKeyError(true, key)?.message, String(key)).toMatch(
        /^Waitlist: "Enabled" is ticked but the Turnstile site key is empty, so no waitlist form shows anywhere\./,
      );
    }
  });

  it('takes the switch off with or without a key, and on with a key', () => {
    expect(waitlistKeyError(false, '')).toBeUndefined();
    expect(waitlistKeyError(undefined, '')).toBeUndefined();
    expect(waitlistKeyError(false, KEY)).toBeUndefined();
    expect(waitlistKeyError(true, KEY)).toBeUndefined();
  });

  it('writes a file the build reads and that draws the forms: a real boolean, the keys in any order', () => {
    // The order Decap wrote them in when the author saved the waitlist on (src/data/site.json, 2026-10-10).
    const order = ['enabled', 'heading', 'buttonLabel', 'successMessage', 'removeSuccessMessage', 'text', 'turnstileSiteKey'];
    const saved = Object.fromEntries(
      [...order, ...Object.keys(site.waitlist).filter((k) => !order.includes(k))].map((k) => [k, site.waitlist[k as keyof typeof site.waitlist]]),
    );
    const parsed = siteSchema.parse({ ...site, waitlist: { ...saved, enabled: true, turnstileSiteKey: ` ${KEY} ` } });
    expect(parsed.waitlist).toMatchObject({ enabled: true, turnstileSiteKey: KEY });
    expect(waitlistState(parsed.waitlist, { dev: false, preview: false })).toEqual({ show: true, siteKey: KEY });
    // A string from a hand edit is refused, not read as on.
    expect(siteSchema.safeParse({ ...site, waitlist: { ...saved, enabled: 'true', turnstileSiteKey: KEY } }).success).toBe(false);
  });
});

describe('the check of the nav and footer links (siteLinksError)', () => {
  // The two deploys that failed on 2026-10-21: Site settings saved with two footer links to the same address.
  const meridian = { label: 'Meridian', icon: 'link', href: 'https://r7meridian.app/' };
  const withFooter = (links: unknown[]) => ({ ...site, footer: { ...site.footer, links } });

  it('passes the settings as they are', () => {
    expect(siteLinksError(site)).toBeUndefined();
  });

  it('refuses two footer links to one address, as the build does', () => {
    const data = withFooter([meridian, { ...meridian, label: 'Meridian again' }]);
    expect(siteSchema.safeParse(data).success).toBe(false);
    expect(siteLinksError(data)?.message).toBe(
      'Nav and footer links: two footer links go to https://r7meridian.app/: each address is in the footer once. Fix that, then save.',
    );
  });

  it('refuses a footer link with neither an address nor a profile, and a doubled nav link', () => {
    const data = { ...withFooter([{ label: 'Nowhere', icon: 'link' }]), nav: [...site.nav, { ...site.nav[0] }] };
    const message = siteLinksError(data)?.message ?? '';
    expect(message).toContain('"Nowhere" needs either an address or a profile link, not neither');
    expect(message).toContain(`two nav links go to ${site.nav[0].href}`);
  });

  it('with the list of pages, refuses a nav or footer link to a page the site does not have, as the build does', () => {
    const files = { pages: ['index.astro', 'blog/index.astro', 'blog/[slug].astro', 'about.astro'], publicFiles: ['/og-default.png'] };
    expect(siteLinksError(site, { ...files, pages: [...files.pages, ...[...site.nav, ...site.footer.links].map((i) => `${i.href?.replace(/^\/|\/$/g, '')}/index.astro`)] })).toBeUndefined();
    const nav = [{ label: 'About', href: '/about' }, { label: 'Notes', href: '/notes/' }];
    const data = { ...site, nav, footer: { ...site.footer, links: [] } };
    expect(siteLinksError(data, files)?.message).toBe(
      'Nav and footer links: "About" /about is not a page or file of this site; "Notes" /notes/ is not a page or file of this site. Fix that, then save.',
    );
  });

  it('reads a half-filled form without throwing: a new link with no fields yet, no footer, no data', () => {
    expect(() => siteLinksError({ nav: [{}], footer: { links: [{}] } })).not.toThrow();
    expect(siteLinksError({ nav: [{}] })).toBeUndefined();
    expect(siteLinksError(undefined)).toBeUndefined();
  });
});
