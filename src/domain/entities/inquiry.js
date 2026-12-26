/**
 * Domain entity: Inquiry (a prospective client's project brief).
 * validateInquiry returns a map of field -> message; empty map means valid.
 */
export const PROJECT_TYPES = Object.freeze([
  'New build',
  'Renovation or extension',
  'Masterplan or feasibility',
  'Interior architecture',
  'Not sure yet',
]);

export const TIMELINES = Object.freeze([
  'Within 3 months',
  '3 to 6 months',
  '6 to 12 months',
  'Exploring options',
]);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(i) {
  const errors = {};
  if (!i.name?.trim()) errors.name = 'Please tell us your name.';
  if (!i.email?.trim()) errors.email = 'Please enter an email address.';
  else if (!EMAIL.test(i.email.trim())) errors.email = 'This email address looks incomplete.';
  if (!PROJECT_TYPES.includes(i.type)) errors.type = 'Please choose a project type.';
  if (!i.message?.trim() || i.message.trim().length < 20)
    errors.message = 'A few sentences (at least 20 characters) help us respond well.';
  return errors;
}
