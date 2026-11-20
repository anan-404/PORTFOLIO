import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateReadingTime, validateContactForm, filterCaseStudies, slugify } from './logic.ts';
import { CaseStudy } from '../types/index.ts';

test('calculateReadingTime calculates correctly for word counts and strings', () => {
  assert.equal(calculateReadingTime(200), 1);
  assert.equal(calculateReadingTime(450), 3);
  assert.equal(calculateReadingTime(50), 1);

  const sampleProse = new Array(600).fill('word').join(' ');
  assert.equal(calculateReadingTime(sampleProse), 3);
});

test('validateContactForm checks name, email, and message requirements', () => {
  const invalidResult = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    message: 'short',
  });
  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.name);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.message);

  const validResult = validateContactForm({
    inquiryType: 'Product Design',
    name: 'Elena Rostova',
    email: 'elena@studio.design',
    organization: 'Acme Laboratories',
    timeline: 'Immediate (1-2 mo)',
    budgetTier: '$50k – $100k',
    message: 'We are designing a new surgical telemetry dashboard and require iterative design research.',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('filterCaseStudies correctly filters by discipline or returns all', () => {
  const mockStudies: Partial<CaseStudy>[] = [
    { id: '1', title: 'Aura', discipline: 'Spatial Systems' },
    { id: '2', title: 'Strata', discipline: 'Fintech & Data Systems' },
    { id: '3', title: 'Chronos', discipline: 'Archival & Editorial' },
  ];

  assert.equal(filterCaseStudies(mockStudies as CaseStudy[], 'all').length, 3);
  assert.equal(filterCaseStudies(mockStudies as CaseStudy[], 'Spatial Systems').length, 1);
  assert.equal(filterCaseStudies(mockStudies as CaseStudy[], 'Fintech & Data Systems')[0].title, 'Strata');
  assert.equal(filterCaseStudies(mockStudies as CaseStudy[], 'Nonexistent').length, 0);
});

test('slugify cleans and transforms titles to URL slugs', () => {
  assert.equal(slugify('01. Spatial Acoustic Architecture & OS!'), '01-spatial-acoustic-architecture-os');
  assert.equal(slugify('Aura OS // Design'), 'aura-os-design');
});
