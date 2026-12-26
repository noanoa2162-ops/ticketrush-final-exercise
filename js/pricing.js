// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MEMBER_DISCOUNT_PERCENT = 20;  // הנחת מועדון על מחיר הכרטיס בלבד
const STUDENT_DISCOUNT_PERCENT = 15; // מבצע סטודנטיות על מחיר הכרטיס בלבד
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_MAX_TICKETS = 4; // מקסימום כרטיסים להזמנה לחברת מועדון

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

// ההנחות לא מצטברות: מי שזכאית לשתיהן מקבלת רק את הגדולה
function discountPercent(isMember, isStudent) {
  return Math.max(
    isMember ? MEMBER_DISCOUNT_PERCENT : 0,
    isStudent ? STUDENT_DISCOUNT_PERCENT : 0
  );
}

function calcTotal(qty, isMember, isStudent) {
  if (qty < 1 || qty > maxTickets(isMember)) return null;

  const ticketPrice = TICKET_PRICE * (100 - discountPercent(isMember, isStudent)) / 100;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, maxTickets, calcTotal };
}
