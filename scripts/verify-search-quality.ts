import { normalizeSearchText, scoreSearchEntry } from '../src/utils/calculatorSearch.ts';

let passed = 0;
let failed = 0;
function check(condition: boolean, label: string): void {
  if (condition) {
    passed++;
    console.log(`PASS: ${label}`);
  } else {
    failed++;
    console.error(`FAIL: ${label}`);
  }
}

check(normalizeSearchText('  Crème Brûlée & Fees ') === 'creme brulee and fees', 'Search normalization removes accents and normalizes punctuation');
check(scoreSearchEntry('bmi', { title: 'Body Mass Index Calculator', slug: 'body-mass-index-calculator' }) > 0, 'BMI finds Body Mass Index');
check(scoreSearchEntry('bmi calculator', { title: 'Body Mass Index Calculator', slug: 'body-mass-index-calculator' }) > 0, 'BMI calculator finds Body Mass Index Calculator');
check(scoreSearchEntry('bmi unrelated', { title: 'Body Mass Index Calculator', slug: 'body-mass-index-calculator' }) === 0, 'Synonym matching does not ignore unrelated extra terms');
check(scoreSearchEntry('car loan', { title: 'Auto Loan Calculator', slug: 'auto-loan-calculator' }) > 0, 'Car loan finds auto loan');
check(scoreSearchEntry('car loan calculator', { title: 'Auto Loan Calculator', slug: 'auto-loan-calculator' }) > 0, 'Car loan calculator finds auto loan calculator');
check(scoreSearchEntry('mortgage', { title: 'Home Loan Calculator', slug: 'home-loan-calculator' }) > 0, 'Mortgage finds home loan');
check(scoreSearchEntry('roi', { title: 'Return on Investment Calculator', slug: 'return-on-investment-calculator' }) > 0, 'ROI finds return on investment');
check(scoreSearchEntry('grade point average', { title: 'GPA Calculator', slug: 'gpa-calculator' }) > 0, 'Grade point average finds GPA');
check(scoreSearchEntry('compound interest', { title: 'Compound Interest Calculator', slug: 'compound-interest-calculator' }) > scoreSearchEntry('compound interest', { title: 'Interest Calculator', slug: 'interest-calculator' }), 'Specific title ranks above broad partial match');
check(scoreSearchEntry('unrelated query', { title: 'Mortgage Calculator', slug: 'mortgage-calculator' }) === 0, 'Unrelated searches do not return irrelevant results');

console.log(`Search quality: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
