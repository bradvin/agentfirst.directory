// Synthetic Git histories and API records only; no real PR or D1 access.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const gate = await import(process.env.SUBMISSION_GATE_MODULE ? pathToFileURL(process.env.SUBMISSION_GATE_MODULE).href : '../scripts/submission-gate.mjs');
const repository = 'bradvin/agentfirst.directory';
const record = `https://github.com/${repository}/issues/999`;
const marker = '<!-- agentfirst-policy-approval -->';
const listing = 'tools/synthetic.md';
const map = value => JSON.stringify(value, null, 2);
const before = { [listing]: 'Synthetic listing\n', 'tools/other.md': 'Other listing\n', 'tool-submitters.json': map({ synthetic: 'synthetic-author', other: 'other-author' }) };
const after = { 'tools/other.md': before['tools/other.md'], 'tool-submitters.json': map({ other: 'other-author' }) };

async function fixture(t, { baseFiles = before, headFiles = after, symlink = false, headExecutable = false } = {}) {
  const directory = await mkdtemp(join(tmpdir(), 'agentfirst-removal-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const git = args => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_AUTHOR_NAME: 'Synthetic Test', GIT_AUTHOR_EMAIL: 'test@example.invalid', GIT_COMMITTER_NAME: 'Synthetic Test', GIT_COMMITTER_EMAIL: 'test@example.invalid' } });
  const write = async files => {
    for (const [path, content] of Object.entries(files)) {
      await mkdir(dirname(join(directory, path)), { recursive: true });
      await writeFile(join(directory, path), content);
    }
  };
  git(['init', '-q']);
  await write(baseFiles);
  git(['add', '.']);
  if (symlink) {
    const blob = git(['hash-object', '-w', listing]).trim();
    git(['update-index', '--cacheinfo', `120000,${blob},${listing}`]);
  }
  git(['commit', '-qm', 'Synthetic base']);
  const baseline = git(['rev-parse', 'HEAD']).trim();
  for (const path of Object.keys(baseFiles)) if (!(path in headFiles)) await rm(join(directory, path));
  await write(headFiles);
  git(['add', '.']);
  if (headExecutable) git(['update-index', '--chmod=+x', 'tool-submitters.json']);
  git(['commit', '--allow-empty', '-qm', 'Synthetic removal']);
  const head = git(['rev-parse', 'HEAD']).trim();
  const tree = git(['rev-parse', 'HEAD^{tree}']).trim();
  const packet = { repository, pr: 999, head, policy: 'v0.3', decision: 'approve-removal', slug: 'synthetic', record };
  const review = (patch = {}, body = packet) => ({ id: 1, state: 'APPROVED', commit_id: head, user: { login: 'bradvin', type: 'User' }, body: `${marker}\n${JSON.stringify(body)}`, ...patch });
  const files = [{ filename: listing, status: 'removed' }, { filename: 'tool-submitters.json', status: 'modified' }];
  const pr = { number: 999, head: { sha: head }, base: { ref: 'main', repo: { full_name: repository } }, user: { login: 'synthetic-author' }, changed_files: 2, state: 'closed', merged_at: '2026-01-01T00:00:00Z', merge_commit_sha: head };
  const root = `repos/${repository}`;
  const responses = {
    [`${root}/git/ref/heads/main`]: { object: { sha: head } },
    [`${root}/commits/${head}/pulls?per_page=100&page=1`]: [pr],
    [`${root}/pulls/999`]: pr,
    [`${root}/pulls/999/files?per_page=100&page=1`]: files,
    [`${root}/pulls/999/reviews?per_page=100&page=1`]: [review()],
    [`${root}/git/commits/${head}`]: { tree: { sha: tree } },
    [`${root}/issues/999`]: { html_url: record, title: 'Synthetic removal reason', body: 'Remove this synthetic listing: it no longer meets policy.' },
  };
  const calls = [];
  const api = async (path, body) => {
    calls.push({ path, body });
    if (!(path in responses)) throw new Error(`Unexpected API ${path}`);
    return responses[path];
  };
  return { input: { api, repository, ref: 'refs/heads/main', sha: head, baseline, git }, responses, root, head, packet, review, pr, files, calls };
}

const run = f => gate.checkPublication(f.input);

test('approve-removal admits an exact existing listing deletion and only its submitter removal through the real publication audit', async t => {
  const f = await fixture(t);
  assert.deepEqual(await run(f), { approved: true, commits: 1 });
  assert.ok(f.calls.some(call => call.path === `${f.root}/issues/999`));
  assert.equal(f.calls.some(call => call.body), false, 'Publication is read-only');
});

test('removal approval never replaces public submission-policy approval', async t => {
  const f = await fixture(t);
  f.pr.state = 'open';
  const statuses = [];
  const api = async (path, body) => body ? statuses.push({ path, body }) : f.input.api(path);
  await assert.rejects(gate.checkPR({ api, repository, number: 999 }), /removal|attestation/i);
  assert.deepEqual(statuses.map(s => s.body.state), ['pending', 'failure']);
  assert.equal(f.calls.some(c => c.path.includes('/issues/')), false, 'PR checks do not enter removal publication path');
});

test('a distinct squash commit is accepted only with the exact approved head tree', async t => {
  const f = await fixture(t);
  const tree = f.input.git(['rev-parse', `${f.head}^{tree}`]).trim();
  const squash = f.input.git(['commit-tree', tree, '-p', f.input.baseline, '-m', 'Synthetic squash']).trim();
  assert.notEqual(squash, f.head);
  f.input.git(['checkout', '-q', '--detach', squash]);
  f.input.sha = squash;
  f.pr.merge_commit_sha = squash;
  f.responses[`${f.root}/git/ref/heads/main`].object.sha = squash;
  f.responses[`${f.root}/commits/${squash}/pulls?per_page=100&page=1`] = [f.pr];
  assert.equal((await run(f)).approved, true);
});

test('missing, stale, revoked, malformed and non-independent approvals refuse', async t => {
  const cases = {
    missing: f => [],
    stale: f => [f.review({ commit_id: 'f'.repeat(40) })],
    untrusted: f => [f.review({ user: { login: 'synthetic-author', type: 'User' } })],
    bot: f => [f.review({ user: { login: 'bradvin', type: 'Bot' } })],
    dismissed: f => [f.review(), f.review({ id: 2, state: 'DISMISSED' })],
    changesRequested: f => [f.review(), f.review({ id: 2, state: 'CHANGES_REQUESTED' })],
    laterComment: f => [f.review(), f.review({ id: 2, state: 'COMMENTED' })],
    laterStaleApproval: f => [f.review(), f.review({ id: 2, commit_id: 'f'.repeat(40) })],
    laterInvalidPacket: f => [f.review(), f.review({ id: 2, body: 'LGTM' })],
    nullReviews: f => null,
    malformedReview: f => [f.review(), { ...f.review(), id: null }],
    malformedReviewer: f => [f.review(), f.review({ id: 2, user: null })],
    unknownState: f => [f.review(), f.review({ id: 2, state: 'UNKNOWN' })],
    nullPacket: f => [f.review({}, null)],
    arrayPacket: f => [f.review({}, [])],
    invalidJSON: f => [f.review({ body: `${marker}\n{` })],
    wrongRepository: f => [f.review({}, { ...f.packet, repository: 'synthetic/other' })],
    wrongPR: f => [f.review({}, { ...f.packet, pr: 998 })],
    stalePacket: f => [f.review({}, { ...f.packet, head: 'f'.repeat(40) })],
    wrongPolicy: f => [f.review({}, { ...f.packet, policy: 'v0.2' })],
    wrongSlug: f => [f.review({}, { ...f.packet, slug: 'other' })],
    unsafeSlug: f => [f.review({}, { ...f.packet, slug: '../synthetic' })],
    missingSlug: f => [f.review({}, { ...f.packet, slug: undefined })],
    hold: f => [f.review({}, { ...f.packet, decision: 'hold' })],
  };
  for (const [name, reviews] of Object.entries(cases)) await t.test(name, async t => {
    const f = await fixture(t);
    f.responses[`${f.root}/pulls/999/reviews?per_page=100&page=1`] = reviews(f);
    await assert.rejects(run(f));
  });
  await t.test('self approval', async t => {
    const f = await fixture(t); f.pr.user.login = 'bradvin';
    await assert.rejects(run(f));
  });
  await t.test('pagination includes later revocation', async t => {
    const f = await fixture(t);
    f.responses[`${f.root}/pulls/999/reviews?per_page=100&page=1`] = Array.from({ length: 100 }, (_, i) => f.review({ id: i + 1 }));
    f.responses[`${f.root}/pulls/999/reviews?per_page=100&page=2`] = [f.review({ id: 101, state: 'DISMISSED' })];
    await assert.rejects(run(f));
  });
  await t.test('pending draft does not revoke latest published approval', async t => {
    const f = await fixture(t);
    f.responses[`${f.root}/pulls/999/reviews?per_page=100&page=1`] = [f.review({ id: 2, state: 'PENDING' }), f.review()];
    assert.equal((await run(f)).approved, true);
  });
});

test('reason record must be a retrievable nonempty canonical issue in this repository', async t => {
  for (const value of [undefined, null, '', {}, 'https://example.invalid/reason', `${record}#issuecomment-1`, `${record}/`, `https://github.com/${repository}/issues/0`, `https://github.com/${repository}/issues/0999`, `https://github.com/${repository}/pull/999`, 'https://github.com/synthetic/other/issues/999']) await t.test(String(value), async t => {
    const f = await fixture(t);
    f.responses[`${f.root}/pulls/999/reviews?per_page=100&page=1`] = [f.review({}, { ...f.packet, record: value })];
    await assert.rejects(run(f));
  });
  for (const issue of [null, {}, { html_url: record, title: 'Reason', body: '' }, { html_url: record, title: ' ', body: 'Reason' }, { html_url: record, title: 'Reason', body: null }, { html_url: record, title: 'Reason', body: 'Reason', pull_request: {} }, { html_url: 'https://example.invalid', title: 'Reason', body: 'Reason' }]) await t.test(JSON.stringify(issue), async t => {
    const f = await fixture(t); f.responses[`${f.root}/issues/999`] = issue;
    await assert.rejects(run(f));
  });
  await t.test('record unavailable', async t => {
    const f = await fixture(t); delete f.responses[`${f.root}/issues/999`];
    await assert.rejects(run(f), /Unexpected API/);
  });
});

test('immutable Git delta rejects additions, edits, unrelated changes and wrong or malformed submitter removals even if API file data claims a valid deletion', async t => {
  const cases = {
    listingEdit: { ...after, [listing]: 'Edited listing\n' },
    noListingDeletion: { ...after, [listing]: before[listing] },
    extraListingDeletion: { 'tool-submitters.json': map({}) },
    addedListing: { ...after, 'tools/new.md': 'New listing\n' },
    renamedListing: { ...after, 'tools/renamed.md': before[listing] },
    unrelatedEdit: { ...after, 'tools/other.md': 'Edited other listing\n' },
    unrelatedFile: { ...after, 'README.md': 'Unrelated\n' },
    missingSubmitterRemoval: { ...after, 'tool-submitters.json': before['tool-submitters.json'] },
    wrongSubmitterRemoval: { ...after, 'tool-submitters.json': map({ synthetic: 'synthetic-author' }) },
    extraSubmitterRemoval: { ...after, 'tool-submitters.json': map({}) },
    editedSubmitter: { ...after, 'tool-submitters.json': map({ other: 'changed-author' }) },
    addedSubmitter: { ...after, 'tool-submitters.json': map({ other: 'other-author', new: 'new-author' }) },
    nullSubmitters: { ...after, 'tool-submitters.json': 'null' },
    arraySubmitters: { ...after, 'tool-submitters.json': '[]' },
    malformedSubmitters: { ...after, 'tool-submitters.json': '{' },
    malformedValue: { ...after, 'tool-submitters.json': map({ other: {} }) },
    removedSubmitterFile: { 'tools/other.md': before['tools/other.md'] },
  };
  for (const [name, headFiles] of Object.entries(cases)) await t.test(name, async t => {
    const f = await fixture(t, { headFiles });
    await assert.rejects(run(f));
  });
  for (const [name, options] of Object.entries({
    nonexistentListing: { baseFiles: { 'tool-submitters.json': before['tool-submitters.json'], 'tools/other.md': before['tools/other.md'] } },
    missingBaseSubmitter: { baseFiles: { ...before, 'tool-submitters.json': map({ other: 'other-author' }) } },
    malformedBaseMap: { baseFiles: { ...before, 'tool-submitters.json': 'null' } },
    symlinkListing: { symlink: true },
    executableSubmitters: { headExecutable: true },
  })) await t.test(name, async t => {
    const f = await fixture(t, options); await assert.rejects(run(f));
  });
});

test('API scope, exact tree and history coverage remain mandatory for removal', async t => {
  for (const mutate of [
    f => { f.files.splice(0); f.pr.changed_files = 0; },
    f => { f.files.splice(0, 2, { filename: 'README.md', status: 'modified' }); f.pr.changed_files = 1; },
    f => {
      f.files.splice(0, 2, { filename: 'README.md', status: 'modified' }); f.pr.changed_files = 1;
      f.responses[`${f.root}/pulls/999/reviews?per_page=100&page=1`] = [f.review({}, { ...f.packet, head: 'f'.repeat(40), pr: 998, policy: 'v0.2' })];
    },
    f => {
      f.files.splice(0, 2, ...Array.from({ length: 100 }, (_, i) => ({ filename: `docs/synthetic-${i}.md`, status: 'modified' })));
      f.responses[`${f.root}/pulls/999/files?per_page=100&page=2`] = [{ filename: 'README.md', status: 'modified' }];
      f.pr.changed_files = 101;
    },
    f => { f.files[0].status = 'added'; },
    f => { f.files[0].status = 'modified'; },
    f => { f.files[0].previous_filename = 'tools/old.md'; },
    f => { f.files.pop(); },
    f => { f.files.push({ filename: 'README.md', status: 'modified' }); f.pr.changed_files++; },
    f => { f.responses[`${f.root}/git/commits/${f.head}`].tree.sha = 'f'.repeat(40); },
    f => { f.responses[`${f.root}/commits/${f.head}/pulls?per_page=100&page=1`] = []; },
    f => { const git = f.input.git; f.input.git = args => args.includes('--first-parent') ? `${'e'.repeat(40)}\n${f.head}` : git(args); },
    f => { const git = f.input.git; f.input.git = args => args[0] === 'show' ? (() => { throw new Error('Missing Git object'); })() : git(args); },
  ]) await t.test(mutate.toString(), async t => {
    const f = await fixture(t); mutate(f); await assert.rejects(run(f));
    assert.equal(f.calls.some(c => c.body), false);
  });
});
