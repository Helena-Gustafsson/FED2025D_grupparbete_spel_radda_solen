//  max poäng 1000
// 10 poäng avdrag per sekund

export function calculatePoints(timeMs: number): number {
	const timeSeconds = timeMs / 1000
	const points = Math.max(0, 1000 - Math.floor(timeSeconds * 10))

	return points
}
