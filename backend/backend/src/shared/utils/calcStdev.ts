export function calcStdev(ppValues: number[]): number {
	if (ppValues.length !== 4) {
		throw new Error(
			`calcStdev should contain exactly 4 pp values, received ${ppValues.length}`,
		);
	}

	let total: number = ppValues.reduce((acc, curr) => acc + curr, 0);

	const mean = total / 4;
	const variance = ppValues.reduce((sum, val) => sum + (val - mean) ** 2, 0) / 3;

	const stdev = Math.sqrt(variance);

	return Number((total - 2 * stdev).toFixed(3));
}
