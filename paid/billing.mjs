// 统计和界面共用 UTC 零点。每个月都从配置日重新算，避免二月截短后永久漂移。
export function billingPeriod(configuredDay, now = new Date()) {
	const value = Number.parseInt(configuredDay, 10);
	const billingDay = Number.isFinite(value) ? Math.min(31, Math.max(1, value)) : 1;
	const year = now.getUTCFullYear();
	const month = now.getUTCMonth();
	function boundary(index) {
		const lastDay = new Date(Date.UTC(year, index + 1, 0)).getUTCDate();
		return new Date(Date.UTC(year, index, Math.min(billingDay, lastDay)));
	}

	const current = boundary(month);
	const beforeReset = now < current;
	return {
		billingDay,
		periodStart: (beforeReset ? boundary(month - 1) : current).toISOString(),
		nextResetAt: (beforeReset ? current : boundary(month + 1)).toISOString()
	};
}
