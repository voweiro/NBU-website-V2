const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const mod = { exports: {} };
const source = fs.readFileSync(require('node:path').join(__dirname, '../src/lib/jobApplicationValidation.ts'), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
new Function('module', 'exports', compiled)(mod, mod.exports);
const { checkApplication, applicationResponseIssue, MAX_CV_BYTES } = mod.exports;

const valid = { fullName: 'Sample Applicant', email: 'person@example.test', coverLetter: 'I am applying for this role because I have the relevant experience.' };
const pdf = { name: 'CV.PDF', type: 'application/pdf', size: MAX_CV_BYTES };

test('only name, email, CV and cover letter are required', () => {
  assert.deepEqual(Object.keys(checkApplication({}, null)).sort(), ['coverLetter', 'email', 'fullName', 'resume']);
  assert.deepEqual(checkApplication(valid, pdf), {});
  assert.deepEqual(checkApplication({ ...valid, email: ' person@example.test ' }, { ...pdf, type: '' }), {});
});

test('rejects invalid email, optional links and phone, short cover letters, and unsuitable files', () => {
  const err = checkApplication({ ...valid, email: 'missing-domain', portfolioUrl: 'ftp://example.test', phone: '123', coverLetter: 'short' }, { ...pdf, size: MAX_CV_BYTES + 1 });
  assert.deepEqual(Object.keys(err).sort(), ['coverLetter', 'email', 'phone', 'portfolioUrl', 'resume']);
  assert.ok(checkApplication(valid, { ...pdf, type: 'image/png' }).resume);
  assert.ok(checkApplication(valid, { ...pdf, name: 'CV.docx' }).resume);
  assert.deepEqual(checkApplication({ ...valid, phone: '+234 701 234 5678', linkedInUrl: 'https://example.test/person' }, pdf), {});
});

test('maps duplicate and file errors, preserving useful field feedback without exposing server failures', () => {
  assert.ok(applicationResponseIssue({ status: 409 }).fields.email);
  assert.ok(applicationResponseIssue({ status: 413 }).fields.resume);
  assert.ok(applicationResponseIssue({ status: 400, data: { error: 'Resume must be a PDF file' } }).fields.resume);
  assert.deepEqual(applicationResponseIssue({ status: 400, data: { errors: { email: 'Check email', unexpected: 'Ignore me' } } }).fields, { email: 'Check email' });
  assert.match(applicationResponseIssue({ status: 404 }).message, /no longer/);
  assert.match(applicationResponseIssue({ status: 429 }).message, /Wait/);
  assert.match(applicationResponseIssue({ status: 'FETCH_ERROR' }).message, /still here/);
  assert.doesNotMatch(applicationResponseIssue({ status: 500, data: { error: 'private error text' } }).message, /private error/);
});
