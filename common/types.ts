export type Promo = {
	full: number
	cut: number
}

export type DishSpec = {
	name: string
	price: number
}

export type Dish = {
	id: string
	name: string
	price: number
	desc: string
	monthSales: number
	group: string
	image: string
	specs?: DishSpec[]
}

export type Shop = {
	id: string
	name: string
	category: string
	rating: number
	monthSales: number
	minutes: number
	distance: string
	deliveryFee: number
	minPrice: number
	freeDeliveryAt: number
	hours: string
	notice: string
	phone: string
	location: string
	latitude: number
	longitude: number
	coverText: string
	coverColor: string
	coverImage: string
	tags: string[]
	promo: Promo | null
	dishes: Dish[]
}

export type CartLine = {
	dishId: string
	name: string
	price: number
	count: number
	spec: string
}

export type OrderStatus = '待支付' | '已接单' | '骑手取餐' | '配送中' | '已送达' | '已取消'

export type Order = {
	id: string
	shopId: string
	shopName: string
	items: CartLine[]
	address: string
	contact: string
	remark: string
	goodsAmount: number
	discount: number
	deliveryFee: number
	couponId: string
	couponCut: number
	total: number
	status: OrderStatus
	createdAt: number
	deliverType: string
	tableware: string
	payMethod: string
	reviewId: string
	cancelReason: string
	riderName: string
	riderPhone: string
	invoice: string
	refundStatus: string
	refundReason: string
	memberCut?: number
	cardCut?: number
	cardId?: string
	beanCut?: number
	giftId?: string
	giftCut?: number
	balanceCut?: number
	assetsApplied?: boolean
	beansGranted?: boolean
}

export type Profile = {
	name: string
	phone: string
	loggedIn: boolean
}

export type Footprint = {
	shopId: string
	at: number
}

export type AppMessage = {
	id: string
	title: string
	body: string
	time: string
	image: string
}

export type Address = {
	id: string
	contact: string
	phone: string
	label: string
	area: string
	door: string
	gender: string
	isDefault: boolean
	latitude: number
	longitude: number
}

export type Coupon = {
	id: string
	title: string
	cut: number
	min: number
	shopId: string
	expire: string
	used: boolean
}

export type Review = {
	id: string
	shopId: string
	orderId: string
	user: string
	stars: number
	text: string
	tags: string[]
	createdAt: number
	dish: string
}
