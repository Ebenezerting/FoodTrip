export function openMain(url: string): void {
	const pages = getCurrentPages()
	let route = ''
	if (pages.length > 0) {
		const current = pages[pages.length - 1]
		route = current.route != null ? current.route : ''
	}
	const target = url.indexOf('/') === 0 ? url.slice(1) : url
	if (route === target) return
	uni.reLaunch({ url })
}
