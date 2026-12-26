// רשימת המתנה להופעה שהכרטיסים אליה אזלו
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// מחזירה מערך חדש עם המייל. מייל לא תקין או כפול: הרשימה חוזרת כמו שהיא
function joinWaitlist(list, email) {
  const normalized = email.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(normalized)) return list;
  if (list.includes(normalized)) return list;
  return [...list, normalized];
}

if (typeof module !== 'undefined') {
  module.exports = { joinWaitlist };
}
