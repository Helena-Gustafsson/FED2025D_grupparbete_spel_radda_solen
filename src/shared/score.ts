//  max poäng 1000
// 10 poäng avdrag per sekund

export function calculateScore(timeMs: number): number {
	const timeSeconds = timeMs / 1000
	const score = Math.max(0, 1000 - Math.floor(timeSeconds * 10))

	return score
}
