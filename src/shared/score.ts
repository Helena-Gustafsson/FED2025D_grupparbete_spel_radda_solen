//  max poäng 1000
// 5 poäng avdrag per sekund

export function calculateScore(timeMs: number): number {
	const timeSeconds = timeMs / 1000
	const score = Math.max(0, 1000 - Math.floor(timeSeconds * 5))

	return score
}
