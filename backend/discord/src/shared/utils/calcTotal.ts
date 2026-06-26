export function calcTotal(ppValues: number[]): number {
	if (ppValues.length !== 4) {
		throw new Error(
			`calcTotal should contain exactly 4 pp values, received ${ppValues.length}`,
		);
	}

	return Number(
		Object.values(ppValues)
			.reduce((acc, n) => acc + n, 0)
			.toFixed(3),
	);
}
