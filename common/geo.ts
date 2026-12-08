export type GeoPoint = {
	latitude: number
	longitude: number
}

export const homePoint: GeoPoint = { latitude: 22.5406, longitude: 113.9514 }
export const workPoint: GeoPoint = { latitude: 22.5502, longitude: 113.9428 }

export function pointFromText(text: string): GeoPoint {
	let hash = 0
	for (let i = 0; i < text.length; i++) {
		hash = (hash * 33 + text.charCodeAt(i)) % 10000
	}
	return {
		latitude: 22.541 + ((hash % 80) - 40) * 0.00022,
		longitude: 113.949 + ((Math.floor(hash / 80) % 80) - 40) * 0.00022
	}
}

export function mixPoint(from: GeoPoint, to: GeoPoint, rate: number): GeoPoint {
	return {
		latitude: from.latitude + (to.latitude - from.latitude) * rate,
		longitude: from.longitude + (to.longitude - from.longitude) * rate
	}
}

export function riderOnRoute(status: string, shop: GeoPoint, user: GeoPoint): GeoPoint | null {
	if (status === '已接单') {
		const start: GeoPoint = { latitude: shop.latitude + 0.0062, longitude: shop.longitude - 0.0048 }
		return mixPoint(start, shop, 0.42)
	}
	if (status === '骑手取餐') return shop
	if (status === '配送中') return mixPoint(shop, user, 0.58)
	if (status === '已送达') return user
	return null
}

export function mapSrc(shop: GeoPoint, user: GeoPoint, rider: GeoPoint | null, shopName: string, userName: string, riderName: string): string {
	let url = '/static/map/track.html?slat=' + shop.latitude + '&slng=' + shop.longitude
	url += '&ulat=' + user.latitude + '&ulng=' + user.longitude
	url += '&sname=' + encodeURIComponent(shopName)
	url += '&uname=' + encodeURIComponent(userName)
	if (rider != null) {
		url += '&rlat=' + rider.latitude + '&rlng=' + rider.longitude
		url += '&rname=' + encodeURIComponent(riderName)
	}
	return url
}

export function pinSrc(point: GeoPoint, name: string): string {
	return '/static/map/pin.html?lat=' + point.latitude + '&lng=' + point.longitude + '&name=' + encodeURIComponent(name)
}
