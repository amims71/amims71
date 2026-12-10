// Approved copy. Resume wording; Blubird framing per the user's preference.
// No email address and no phone number — constraint C4.
// Years since the first job (Feb 2016), rounded like amims71.github.io does.
const now = new Date();
const months = (now.getFullYear() - 2016) * 12 + (now.getMonth() - 1);

export const PROFILE = Object.freeze({
  login: "amims71",
  name: "Md Amimul Ehshan",
  role: "Senior Software Engineer",
  company: "Blubird Interactive Ltd",
  location: "Dhaka, Bangladesh",
  experience: `${Math.round(months / 12)}+ years · PHP / Laravel`,
  focus: "SaaS platforms & API integrations",
  status: "Open to backend problems",
  portfolio: "amims71.github.io",
  linkedin: "amims71",
});

export const ROLES = Object.freeze([
  ["2021–now", "Blubird Interactive Ltd"],
  ["2020–2021", "Banglalink Digital"],
  ["2017–2020", "Digicon Technologies Ltd"],
  ["2016–2017", "Digicon Technologies Ltd (Jr)"],
]);
