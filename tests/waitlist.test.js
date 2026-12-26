const { joinWaitlist } = require('../js/waitlist');

const sameList = function (actual, expected) { assertEq(JSON.stringify(actual), JSON.stringify(expected)); };

test('adds an email to the waitlist', function () { sameList(joinWaitlist(['a@b.com'], 'c@d.com'), ['a@b.com', 'c@d.com']); });
test('returns a new array and keeps the original unchanged', function () {
  const list = ['a@b.com'];
  assertEq(joinWaitlist(list, 'c@d.com') === list, false);
  sameList(list, ['a@b.com']);
});
test('trims spaces and lowercases the email', function () { sameList(joinWaitlist([], '  Dana@Mail.COM '), ['dana@mail.com']); });
test('ignores an email without @', function () { sameList(joinWaitlist(['a@b.com'], 'dana.mail.com'), ['a@b.com']); });
test('ignores an email without a dot after the @', function () { sameList(joinWaitlist(['a@b.com'], 'dana.k@mail'), ['a@b.com']); });
test('does not add the same email twice', function () { sameList(joinWaitlist(['a@b.com'], ' A@B.com '), ['a@b.com']); });
