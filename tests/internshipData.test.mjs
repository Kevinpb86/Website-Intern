import assert from 'node:assert/strict';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

// Stub static binary image imports cleanly so Node can execute TypeScript data tests natively.
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.png') || url.endsWith('.jpg') || url.endsWith('.jpeg')) {
      return {
        format: 'module',
        shortCircuit: true,
        source: `export default ${JSON.stringify(path.basename(url))};`,
      };
    }
    return nextLoad(url, context);
  },
});

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const {
  ALUMNI_STORIES,
  DEPARTMENT_OVERVIEWS,
  FAQ_ITEMS,
  INTERN_PROJECTS,
  INTERNSHIP_POSITIONS,
  PROGRAM_BENEFITS,
  PROGRAM_CONFIG,
  SELECTION_STAGES,
  TRACK_CATEGORIES,
} = await import('../src/data/internshipData.ts');

describe('Growthernship data & SEO consistency', () => {
  it('defines 24 unique internship positions matching department roleCount totals', () => {
    assert.equal(INTERNSHIP_POSITIONS.length, 24);

    const ids = new Set(INTERNSHIP_POSITIONS.map((pos) => pos.id));
    assert.equal(ids.size, INTERNSHIP_POSITIONS.length);

    for (const dept of Object.values(DEPARTMENT_OVERVIEWS)) {
      const rolesInDept = INTERNSHIP_POSITIONS.filter(
        (pos) => pos.track === dept.track
      );
      assert.equal(
        rolesInDept.length,
        dept.roleCount,
        `Expected ${dept.roleCount} roles in ${dept.track}, got ${rolesInDept.length}`
      );
    }
  });

  it('ensures every role has responsibilities, requirements, and skills', () => {
    for (const pos of INTERNSHIP_POSITIONS) {
      assert.ok(TRACK_CATEGORIES.includes(pos.track));
      assert.ok(pos.title.length > 0);
      assert.ok(pos.summary.length > 20);
      assert.ok(pos.youWillLearn.length >= 2, `${pos.id} needs >=2 skills`);
      assert.ok(
        pos.responsibilities.length >= 3,
        `${pos.id} needs >=3 responsibilities`
      );
      assert.ok(
        pos.requirements.length >= 2,
        `${pos.id} needs >=2 requirements`
      );
    }
  });

  it('validates alumni, projects targetTrack, benefits, and sequential timeline stages', () => {
    assert.equal(PROGRAM_BENEFITS.length, 6);
    assert.equal(ALUMNI_STORIES.length, 3);
    assert.equal(INTERN_PROJECTS.length, 3);
    assert.equal(SELECTION_STAGES.length, 5);

    SELECTION_STAGES.forEach((stage, index) => {
      assert.equal(stage.step, `0${index + 1}`);
    });

    for (const project of INTERN_PROJECTS) {
      assert.ok(project.targetTrack in DEPARTMENT_OVERVIEWS);
    }
  });

  it('keeps official contact and social URLs well-formed', () => {
    assert.match(PROGRAM_CONFIG.contactEmail, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    for (const key of ['instagramUrl', 'linkedinUrl', 'linktreeUrl']) {
      const parsed = new URL(PROGRAM_CONFIG[key]);
      assert.equal(parsed.protocol, 'https:');
    }
  });

  it('keeps index.html FAQPage JSON-LD synchronized with FAQ_ITEMS', () => {
    const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    const match = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
    );
    assert.ok(match, 'JSON-LD script block must exist in index.html');

    const parsed = JSON.parse(match[1]);
    assert.ok(Array.isArray(parsed['@graph']));

    const faqSchema = parsed['@graph'].find((item) => item['@type'] === 'FAQPage');
    assert.ok(faqSchema, 'FAQPage schema must exist');
    assert.equal(faqSchema.mainEntity.length, FAQ_ITEMS.length);

    FAQ_ITEMS.forEach((faq, idx) => {
      assert.equal(faqSchema.mainEntity[idx].name, faq.question);
    });
  });

  it('includes valid manifest.webmanifest pointing to favicon asset', () => {
    const manifestPath = path.join(rootDir, 'public', 'manifest.webmanifest');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert.equal(manifest.lang, 'id');
    assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
    const iconFile = path.join(
      rootDir,
      'public',
      manifest.icons[0].src.replace(/^\//, '')
    );
    assert.ok(fs.existsSync(iconFile));
  });
});
