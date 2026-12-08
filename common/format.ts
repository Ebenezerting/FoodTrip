export function money(value: number): string {
	const rounded = Math.round(value * 100) / 100
	if (Math.abs(rounded - Math.round(rounded)) < 0.001) {
		return String(Math.round(rounded))
	}
	return rounded.toFixed(2)
}

export function formatTime(ts: number): string {
	const date = new Date(ts)
	const pad = (num: number): string => (num < 10 ? '0' + num : String(num))
	return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes())
}

export function distanceMeters(distance: string): number {
	if (distance.indexOf('km') >= 0) return parseFloat(distance) * 1000
	return parseFloat(distance)
}

export function itemCount(items: { count: number }[]): number {
	let total = 0
	for (let i = 0; i < items.length; i++) {
		total += items[i].count
	}
	return total
}
