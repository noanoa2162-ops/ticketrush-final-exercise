const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('club members may buy up to 4', function () { assertEq(maxTickets(true), 4); });
test('two member tickets cost 584 (fee is not discounted)', function () { assertEq(calcTotal(2, true), 584); });
test('zero tickets is not a valid order', function () { assertEq(calcTotal(0, false), null); });
test('regular customers cannot order 9', function () { assertEq(calcTotal(9, false), null); });
test('regular customers can order exactly 8', function () { assertEq(calcTotal(8, false), 2896); });
test('members cannot order 5', function () { assertEq(calcTotal(5, true), null); });
test('members can order exactly 4', function () { assertEq(calcTotal(4, true), 1168); });
