// Fill these in yourself. An empty email hides the email tiles, mailto links and the hero meta entry.
export const CONTACT = {
  email: "work@rohmantr.dev",
  linkedin: "https://www.linkedin.com/in/rohmantr/",
};

// Apply the constants to the profile: email plus a LinkedIn URL/handle/experience deep link that
// can never disagree with each other.
export function withContact(profile) {
  const li = CONTACT.linkedin?.replace(/\/*$/, "/") || null;
  const social = (profile.socials || []).find((s) => s.icon === "linkedin");
  if (social) {
    social.url = li;
    social.handle = li?.replace(/^https?:\/\/(www\.)?linkedin\.com\//, "").replace(/\/$/, "");
  }
  return {
    ...profile,
    email: CONTACT.email || null,
    linkedin: { ...profile.linkedin, experience: li ? `${li}details/experience/` : null },
  };
}
