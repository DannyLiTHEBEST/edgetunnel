import assert from 'node:assert/strict';
import test from 'node:test';
import { billingPeriod } from './billing.mjs';

for (const [name, day, now, start, next] of [
	['默认计费日及跨年', undefined, '2026-12-25T15:47:45+08:00', '2026-12-01', '2027-01-01'],
	['北京时间重置前一秒', '1', '2027-01-01T07:59:59+08:00', '2026-12-01', '2027-01-01'],
	['北京时间重置瞬间', '1', '2027-01-01T08:00:00+08:00', '2027-01-01', '2027-02-01'],
	['非月初计费', '15', '2026-01-12T00:00Z', '2025-12-15', '2026-01-15'],
	['小月取最后一天', '31', '2026-04-29T23:59Z', '2026-03-31', '2026-04-30'],
	['平年二月', '31', '2027-02-26T10:00Z', '2027-01-31', '2027-02-28'],
	['闰年二月', '31', '2028-02-28T10:00Z', '2028-01-31', '2028-02-29'],
	['下月恢复原计费日', '31', '2028-03-01T10:00Z', '2028-02-29', '2028-03-31']
]) {
	test(name, () => {
		const result = billingPeriod(day, new Date(now));
		assert.equal(result.periodStart, `${start}T00:00:00.000Z`);
		assert.equal(result.nextResetAt, `${next}T00:00:00.000Z`);
		assert.equal(result.billingDay, Number(day ?? 1));
	});
}
