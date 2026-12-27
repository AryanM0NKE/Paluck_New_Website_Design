// Who receives what. Recipients are decided here on the server, never taken from the browser.
// Override any address in .env (SALES_EMAIL, INVESTORS_EMAIL, HR_EMAIL) without touching code.
const SALES = process.env.SALES_EMAIL || 'sales@palucktechno.com';
const INVESTORS = process.env.INVESTORS_EMAIL || 'investors@palucktechno.com';
const HR = process.env.HR_EMAIL || 'hr@palucktechno.com';

// Values of the contact form's "I'm interested in" dropdown (the <option value>s in the site build).
const services = {
  telecom: 'Telecom Engineering Services',
  automobile: 'Automobile Services',
  'kirloskar-dg': 'Kirloskar DG & Power Solutions',
  'equipment-rental': 'Construction Equipment & RMC Rental',
  logistics: 'Logistics Services',
  'renewable-energy': 'Renewable & Clean Energy',
};

// Returns { to: [...], topic } for a dropdown value, or null if the value is unknown.
function contactRoute(value) {
  if (services[value]) return { to: [SALES], topic: services[value] };
  if (value === 'investor') return { to: [INVESTORS], topic: 'Investor relations' };
  // a Set, so one mailbox configured for both teams gets a single copy
  if (value === 'other') return { to: [...new Set([HR, SALES])], topic: 'Something else' };
  return null;
}

const careersTo = [HR];

module.exports = { contactRoute, careersTo, services };
