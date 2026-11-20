import { CaseStudy, ContactFormData, ContactFormErrors, Discipline } from '../types/index.ts';

/**
 * Calculates estimated reading time in minutes from a text body or word count.
 * Standard adult reading speed is approximately 200 words per minute.
 */
export function calculateReadingTime(textOrWordCount: string | number, wpm = 200): number {
  let words = 0;
  if (typeof textOrWordCount === 'number') {
    words = textOrWordCount;
  } else {
    words = textOrWordCount.trim().split(/\s+/).filter(Boolean).length;
  }
  const minutes = Math.ceil(words / wpm);
  return Math.max(1, minutes);
}

/**
 * Client-side validation for editorial contact and inquiry form.
 */
export function validateContactForm(data: Partial<ContactFormData>): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Please provide your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please provide a valid work email address.';
  }

  if (!data.message || data.message.trim().length < 15) {
    errors.message = 'Please share brief context on your project goals (at least 15 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Filters case studies by discipline category or returns all if 'all'.
 */
export function filterCaseStudies(studies: CaseStudy[], filter: string): CaseStudy[] {
  if (!filter || filter.toLowerCase() === 'all') {
    return studies;
  }
  return studies.filter((study) => study.discipline.toLowerCase() === filter.toLowerCase());
}

/**
 * Normalizes text to a clean URL anchor slug.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}
