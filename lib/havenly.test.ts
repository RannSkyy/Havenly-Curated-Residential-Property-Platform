import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RESIDENCES,
  filterAndSortResidences,
  matchLifestyleResidences,
  formatUsd,
  formatSqft,
  validateContactForm,
} from './havenly';

test('filterAndSortResidences filters by category and sorts by price ascending', () => {
  const result = filterAndSortResidences(RESIDENCES, {
    category: 'places',
    region: 'all',
    sortBy: 'price-asc',
  });
  assert.equal(result.length, 2);
  assert.equal(result[0].id, 'casa-azzurra');
  assert.equal(result[1].id, 'cala-serena');
});

test('filterAndSortResidences filters to saved residences only', () => {
  const result = filterAndSortResidences(RESIDENCES, {
    category: 'all',
    region: 'all',
    sortBy: 'featured',
    savedIds: ['podere-ulivo'],
    onlySaved: true,
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].title, 'Podere Ulivo');
});

test('matchLifestyleResidences prioritizes exact setting and light matches', () => {
  const matches = matchLifestyleResidences(RESIDENCES, {
    setting: 'coastal',
    light: 'sea-breeze',
    pace: 'quiet-retreat',
  });
  assert.equal(matches.length, 3);
  assert.equal(matches[0].id, 'casa-azzurra');
  assert.equal(matches[0].matchScore, 5);
});

test('formatUsd and formatSqft produce tabular-friendly formatted strings', () => {
  assert.equal(formatUsd(1850000), '$1,850,000');
  assert.equal(formatSqft(2640), '2,640 sq ft');
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({
    fullName: '',
    email: 'invalid-email',
    inquiryType: '',
    residenceInterest: '',
    preferredDate: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.inquiryType);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    fullName: 'Clara Moreau',
    email: 'clara@example.com',
    inquiryType: 'Private Property Viewing',
    residenceInterest: 'Villa Solare',
    preferredDate: '2026-12-18',
    message: 'Looking for a sunlit Mediterranean residence with garden terrace.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
