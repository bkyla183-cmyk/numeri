import type { FAQItem } from '../calculatorFaqs.ts';

export const launch1000Faqs: Record<string, FAQItem[]> = {
  'geometric-mean-calculator': [
    { question: 'What is the geometric mean of 2, 8, and 32?', answer: 'It is 8: the product is 512, and the cube root of 512 is 8. The calculator evaluates the equivalent log-domain expression to reduce overflow risk.' },
    { question: 'Can the geometric mean include zero or negative numbers?', answer: 'Not in this real-valued positive-data calculator. Every observation must be greater than zero; zero and negative entries are rejected with an explanation.' },
    { question: 'When is geometric mean more appropriate than arithmetic mean?', answer: 'It is useful for multiplicative factors such as investment growth factors, index relatives, and proportional changes. For additive quantities, the arithmetic mean is usually the more suitable summary.' },
  ],
  'harmonic-mean-calculator': [
    { question: 'What is the harmonic mean of 30 and 60?', answer: 'HM = 2 ÷ (1/30 + 1/60) = 40. If the values are speeds over equal distances, 40 is the correct combined average speed.' },
    { question: 'Why is the harmonic mean used for average speed?', answer: 'For equal-distance segments, travel time is inversely proportional to speed. The harmonic mean correctly weights the slower segment more heavily than a simple arithmetic average.' },
    { question: 'Can I enter zero or negative values?', answer: 'No. This calculator is designed for positive rates and values. Zero makes a reciprocal undefined, while negative values do not fit the positive-rate interpretation.' },
  ],
  'aspect-ratio-calculator': [
    { question: 'What aspect ratio do 1920 by 1080 dimensions produce?', answer: '1920:1080 reduces proportionally to 16:9, or approximately 1.7778:1. The calculator also reports the diagonal in the same unit used for the dimensions.' },
    { question: 'Do width and height need the same unit?', answer: 'Yes. Use pixels for both, centimetres for both, or another consistent unit. Mixing units produces a meaningless ratio and diagonal.' },
    { question: 'Does changing resolution change aspect ratio?', answer: 'Not when both dimensions are scaled by the same factor. For example, 1280×720 and 1920×1080 both have a 16:9 ratio.' },
  ],
  'fuel-cost-calculator': [
    { question: 'How much fuel does a 350 km trip use at 7.5 L/100 km?', answer: 'Fuel required = 350 × 7.5 ÷ 100 = 26.25 litres. The cost is 26.25 multiplied by the price per litre you enter.' },
    { question: 'Does this calculator use live fuel prices?', answer: 'No. Enter the price per litre yourself. The tool does not retrieve live prices, convert currencies, or include tolls and maintenance.' },
    { question: 'What if my vehicle reports km per litre or miles per gallon?', answer: 'Convert the consumption figure to litres per 100 kilometres before entering it. Do not place km/L or mpg directly into the L/100 km field.' },
  ],
  'relative-error-calculator': [
    { question: 'What is the percent error when the measured value is 9.8 and the reference is 10?', answer: 'Absolute error is |9.8−10| = 0.2. Relative error is 0.2/10 = 0.02, so absolute percent error is 2%. The measured value is below the reference; the percentage reports magnitude, while the signed difference preserves direction.' },
    { question: 'Why can the reference value not be zero?', answer: 'Relative error divides the absolute difference by the magnitude of the reference. A zero reference would require division by zero, so the result is undefined.' },
    { question: 'What is the difference between signed error and absolute percent error?', answer: 'Signed error preserves direction (measured minus reference). Absolute percent error removes the sign and expresses the magnitude relative to the reference as a percentage.' },
  ],
};
