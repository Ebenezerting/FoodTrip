import { reactive } from 'vue'
import { claimableCoupons, findShop, messages, seedReviews } from './data'
import { homePoint, pointFromText, workPoint } from './geo'
import type { Address, AppMessage, CartLine, Coupon, Dish, Footprint, Order, OrderStatus, Profile, Review, Shop } from './types'

const CART_KEY = 'fantu_cart_v1'
const ORDER_KEY = 'fantu_orders_v1'
const SEED_KEY = 'fantu_order_seed_v1'
const PROFILE_KEY = 'fantu_profile_v1'
const ADDR_KEY = 'fantu_addr_v1'
const COUPON_KEY = 'fantu_coupon_v1'
const FAV_KEY = 'fantu_fav_v1'
const HISTORY_KEY = 'fantu_history_v1'
const REVIEW_KEY = 'fantu_review_v1'
const FOOT_KEY = 'fantu_foot_v1'
const READ_KEY = 'fantu_read_v1'
const INVOICE_KEY = 'fantu_invoice_v1'
const CITY_KEY = 'fantu_city_v1'
const WALLET_KEY = 'fantu_wallet_v1'
const NOTE_KEY = 'fantu_note_v1'
const NOTICE_KEY = 'fantu_notice_v1'

export type FeedbackNote = {
	id: string
	text: string
	time: string
}

const defaultProfile: Profile = {
	name: '饭途用户',
	phone: '13800000000',
	loggedIn: true
}

function defaultAddresses(): Address[] {
	return [
		{
			id: 'addr-home',
			contact: '饭途用户',
			phone: '13800000000',
			label: '家',
			area: '科技园创新大厦 A 座',
			door: '1208',
			gender: '',
			isDefault: true,
			latitude: homePoint.latitude,
			longitude: homePoint.longitude
		},
		{
			id: 'addr-work',
			contact: '饭途用户',
			phone: '13800000000',
			label: '公司',
			area: '软件园二期 3 号楼',
			door: '前台',
			gender: '',
			isDefault: false,
			latitude: workPoint.latitude,
			longitude: workPoint.longitude
		}
	]
}

function defaultCoupons(): Coupon[] {
	return [
		{ id: 'cp-all5', title: '全场红包', cut: 5, min: 20, shopId: '', expire: '2026-12-31', used: false },
		{ id: 'cp-new8', title: '新客红包', cut: 8, min: 30, shopId: '', expire: '2026-12-31', used: false },
		{ id: 'cp-tea3', title: '山茶花奶茶券', cut: 3, min: 15, shopId: 'tea', expire: '2026-12-31', used: false }
	]
}

export const profile = reactive<Profile>({
	name: defaultProfile.name,
	phone: defaultProfile.phone,
	loggedIn: true
})

export const book = reactive({
	list: defaultAddresses(),
	currentId: 'addr-home'
})

export const cart = reactive({
	shopId: '',
	lines: [] as CartLine[]
})

export const orders = reactive({
	list: [] as Order[]
})

export const coupons = reactive({
	list: defaultCoupons()
})

export const favorites = reactive({
	ids: [] as string[]
})

export const searchHistory = reactive({
	words: [] as string[]
})

export const notes = reactive({
	list: [] as FeedbackNote[]
})

export const userReviews = reactive({
	list: [] as Review[]
})

export const checkout = reactive({
	couponId: '',
	deliverType: '尽快送达',
	tableware: '无需餐具',
	payMethod: '微信支付',
	remark: '',
	needInvoice: false,
	useBeans: false,
	useBalance: false,
	useCard: false,
	giftId: ''
})

export const invoice = reactive({
	title: '',
	taxNo: '',
	email: ''
})

export const region = reactive({
	name: '深圳'
})

export const addressPick = reactive({
	area: '',
	door: '',
	latitude: 0,
	longitude: 0,
	token: 0
})

export type GiftCard = {
	id: string
	title: string
	amount: number
	used: boolean
}

export type BeanLog = {
	id: string
	title: string
	delta: number
	time: string
}

export type FoodCard = {
	id: string
	title: string
	left: number
	cut: number
	expire: string
}

function defaultGifts(): GiftCard[] {
	return [
		{ id: 'gift-50', title: '饭途礼品卡', amount: 50, used: false },
		{ id: 'gift-30', title: '生日礼品卡', amount: 30, used: false }
	]
}

function defaultBeanLogs(): BeanLog[] {
	return [
		{ id: 'bean-open', title: '会员开通', delta: 50, time: '01-08' },
		{ id: 'bean-order', title: '订单奖励', delta: 36, time: '06-18' }
	]
}

export const wallet = reactive({
	beans: 86,
	balance: 12.6,
	vipUntil: '2026-12-31',
	gifts: defaultGifts(),
	logs: defaultBeanLogs(),
	lastBeanDay: '',
	cards: [] as FoodCard[]
})

export const footprints = reactive({
	list: [] as Footprint[]
})

export const inbox = reactive({
	readIds: [] as string[],
	notes: [] as AppMessage[]
})

let loaded = false

type CartSave = {
	shopId: string
	lines: CartLine[]
}

type AddressSave = {
	list: Address[]
	currentId: string
}

export type Quote = {
	shop: Shop | null
	goodsAmount: number
	discount: number
	couponCut: number
	deliveryFee: number
	memberCut: number
	cardCut: number
	cardId: string
	beanCut: number
	giftId: string
	giftCut: number
	balanceCut: number
	total: number
	lack: number
	count: number
}

function readStorage(key: string): unknown {
	try {
		const raw = uni.getStorageSync(key) as unknown
		if (raw == null || raw === '') return null
		if (typeof raw === 'string') {
			return JSON.parse(raw) as unknown
		}
		return raw
	} catch (err) {
		return null
	}
}

function writeStorage(key: string, value: unknown): void {
	uni.setStorageSync(key, JSON.parse(JSON.stringify(value)))
}

function normalizeOrder(raw: Order): Order {
	return {
		id: raw.id,
		shopId: raw.shopId,
		shopName: raw.shopName,
		items: Array.isArray(raw.items) ? raw.items : [],
		address: raw.address != null ? raw.address : '',
		contact: raw.contact != null ? raw.contact : '',
		remark: raw.remark != null ? raw.remark : '',
		goodsAmount: raw.goodsAmount != null ? raw.goodsAmount : 0,
		discount: raw.discount != null ? raw.discount : 0,
		deliveryFee: raw.deliveryFee != null ? raw.deliveryFee : 0,
		couponId: raw.couponId != null ? raw.couponId : '',
		couponCut: raw.couponCut != null ? raw.couponCut : 0,
		total: raw.total != null ? raw.total : 0,
		status: raw.status,
		createdAt: raw.createdAt != null ? raw.createdAt : Date.now(),
		deliverType: raw.deliverType != null ? raw.deliverType : '尽快送达',
		tableware: raw.tableware != null ? raw.tableware : '无需餐具',
		payMethod: raw.payMethod != null ? raw.payMethod : '微信支付',
		reviewId: raw.reviewId != null ? raw.reviewId : '',
		cancelReason: raw.cancelReason != null ? raw.cancelReason : '',
		riderName: raw.riderName != null ? raw.riderName : '王师傅',
		riderPhone: raw.riderPhone != null ? raw.riderPhone : '13900001111',
		invoice: raw.invoice != null ? raw.invoice : '',
		refundStatus: raw.refundStatus != null ? raw.refundStatus : '',
		refundReason: raw.refundReason != null ? raw.refundReason : '',
		memberCut: typeof raw.memberCut === 'number' ? raw.memberCut : 0,
		cardCut: typeof raw.cardCut === 'number' ? raw.cardCut : 0,
		cardId: raw.cardId != null ? raw.cardId : '',
		beanCut: typeof raw.beanCut === 'number' ? raw.beanCut : 0,
		giftId: raw.giftId != null ? raw.giftId : '',
		giftCut: typeof raw.giftCut === 'number' ? raw.giftCut : 0,
		balanceCut: typeof raw.balanceCut === 'number' ? raw.balanceCut : 0,
		assetsApplied: raw.assetsApplied === true,
		beansGranted: raw.beansGranted === true
	}
}

function normalizeAddress(raw: Address): Address {
	let latitude = typeof raw.latitude === 'number' ? raw.latitude : 0
	let longitude = typeof raw.longitude === 'number' ? raw.longitude : 0
	if (latitude === 0 || longitude === 0) {
		if (raw.id === 'addr-work') {
			latitude = workPoint.latitude
			longitude = workPoint.longitude
		} else if (raw.id === 'addr-home' || raw.id === 'addr-legacy') {
			latitude = homePoint.latitude
			longitude = homePoint.longitude
		} else {
			const point = pointFromText(raw.area + raw.door)
			latitude = point.latitude
			longitude = point.longitude
		}
	}
	return {
		id: raw.id,
		contact: raw.contact,
		phone: raw.phone,
		label: raw.label,
		area: raw.area,
		door: raw.door,
		gender: raw.gender === '先生' || raw.gender === '女士' ? raw.gender : '',
		isDefault: raw.isDefault,
		latitude: latitude,
		longitude: longitude
	}
}

export function hydrate(): void {
	if (loaded) return
	let legacyAddress = ''
	const savedProfile = readStorage(PROFILE_KEY)
	if (savedProfile != null && typeof savedProfile === 'object') {
		const data = savedProfile as Profile & { address?: string }
		if (typeof data.name === 'string' && data.name !== '') profile.name = data.name
		if (typeof data.phone === 'string' && data.phone !== '') profile.phone = data.phone
		if (data.loggedIn === false) profile.loggedIn = false
		if (typeof data.address === 'string') legacyAddress = data.address
	}
	const savedBook = readStorage(ADDR_KEY)
	if (savedBook != null && typeof savedBook === 'object') {
		const data = savedBook as AddressSave
		if (Array.isArray(data.list) && data.list.length > 0) {
			const next: Address[] = []
			for (let i = 0; i < data.list.length; i++) next.push(normalizeAddress(data.list[i]))
			book.list = next
			book.currentId = typeof data.currentId === 'string' ? data.currentId : data.list[0].id
		}
	} else if (legacyAddress !== '') {
		book.list = [{
			id: 'addr-legacy',
			contact: profile.name,
			phone: profile.phone,
			label: '家',
			area: legacyAddress,
			door: '',
			gender: '',
			isDefault: true,
			latitude: homePoint.latitude,
			longitude: homePoint.longitude
		}]
		book.currentId = 'addr-legacy'
	}
	const savedCart = readStorage(CART_KEY)
	if (savedCart != null && typeof savedCart === 'object') {
		const data = savedCart as CartSave
		cart.shopId = typeof data.shopId === 'string' ? data.shopId : ''
		cart.lines = []
		if (Array.isArray(data.lines)) {
			for (let i = 0; i < data.lines.length; i++) {
				const line = data.lines[i]
				cart.lines.push({
					dishId: line.dishId,
					name: line.name,
					price: line.price,
					count: line.count,
					spec: line.spec != null ? line.spec : ''
				})
			}
		}
	}
	const savedOrders = readStorage(ORDER_KEY)
	if (Array.isArray(savedOrders)) {
		const next: Order[] = []
		for (let i = 0; i < savedOrders.length; i++) {
			next.push(normalizeOrder(savedOrders[i] as Order))
		}
		orders.list = next
	}
	const savedCoupons = readStorage(COUPON_KEY)
	if (Array.isArray(savedCoupons) && savedCoupons.length > 0) {
		coupons.list = savedCoupons as Coupon[]
	}
	const savedFav = readStorage(FAV_KEY)
	if (Array.isArray(savedFav)) favorites.ids = savedFav as string[]
	const savedHistory = readStorage(HISTORY_KEY)
	if (Array.isArray(savedHistory)) searchHistory.words = savedHistory as string[]
	const savedReviews = readStorage(REVIEW_KEY)
	if (Array.isArray(savedReviews)) userReviews.list = savedReviews as Review[]
	const savedNotes = readStorage(NOTE_KEY)
	if (Array.isArray(savedNotes)) notes.list = savedNotes as FeedbackNote[]
	const savedFoot = readStorage(FOOT_KEY)
	if (Array.isArray(savedFoot)) footprints.list = savedFoot as Footprint[]
	const savedRead = readStorage(READ_KEY)
	if (Array.isArray(savedRead)) inbox.readIds = savedRead as string[]
	const savedInvoice = readStorage(INVOICE_KEY)
	if (savedInvoice != null && typeof savedInvoice === 'object') {
		const data = savedInvoice as { title?: string, taxNo?: string, email?: string }
		invoice.title = data.title != null ? data.title : ''
		invoice.taxNo = data.taxNo != null ? data.taxNo : ''
		invoice.email = data.email != null ? data.email : ''
	}
	const savedCity = readStorage(CITY_KEY)
	if (savedCity != null && typeof savedCity === 'object') {
		const data = savedCity as { name?: string }
		if (typeof data.name === 'string' && data.name !== '') region.name = data.name
	}
	const savedWallet = readStorage(WALLET_KEY)
	if (savedWallet != null && typeof savedWallet === 'object') {
		const data = savedWallet as { beans?: number, balance?: number, vipUntil?: string, gifts?: GiftCard[], logs?: BeanLog[], lastBeanDay?: string, cards?: FoodCard[] }
		if (typeof data.beans === 'number') wallet.beans = data.beans
		if (typeof data.balance === 'number') wallet.balance = data.balance
		if (typeof data.vipUntil === 'string' && data.vipUntil !== '') wallet.vipUntil = data.vipUntil
		if (Array.isArray(data.gifts) && data.gifts.length > 0) wallet.gifts = data.gifts
		if (Array.isArray(data.logs) && data.logs.length > 0) wallet.logs = data.logs
		if (typeof data.lastBeanDay === 'string') wallet.lastBeanDay = data.lastBeanDay
		if (Array.isArray(data.cards)) wallet.cards = data.cards
	}
	const savedNotices = readStorage(NOTICE_KEY)
	if (Array.isArray(savedNotices) && savedNotices.length > 0) {
		inbox.notes = savedNotices as AppMessage[]
	} else {
		inbox.notes = defaultNotices()
	}
	ensureOrderSeeds()
	loaded = true
}

function orderLine(dishId: string, name: string, price: number, count: number): CartLine {
	return { dishId: dishId, name: name, price: price, count: count, spec: '' }
}

function seedOrders(): Order[] {
	const now = Date.now()
	const hour = 60 * 60 * 1000
	const home = '科技园创新大厦 A 座 1208'
	const work = '软件园二期 3 号楼 前台'
	const who = '饭途用户  13800000000'
	const rows: Order[] = [
		{
			id: 'FT-S01', shopId: 'hmj', shopName: '巷口黄焖鸡',
			items: [orderLine('hmj-small', '黄焖鸡小份', 22, 1), orderLine('hmj-rice', '加米饭', 2, 1)],
			address: home, contact: who, remark: '不要香菜',
			goodsAmount: 24, discount: 0, deliveryFee: 3, couponId: '', couponCut: 0, total: 27,
			status: '待支付', createdAt: now - hour, deliverType: '尽快送达', tableware: '1 份', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '王师傅', riderPhone: '13900001111', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S02', shopId: 'lamian', shopName: '阿强兰州拉面',
			items: [orderLine('lamian-beef', '牛肉拉面', 18, 2)],
			address: work, contact: who, remark: '',
			goodsAmount: 36, discount: 3, deliveryFee: 0, couponId: '', couponCut: 0, total: 33,
			status: '待支付', createdAt: now - 2 * hour, deliverType: '12:00-12:30', tableware: '无需餐具', payMethod: '支付宝',
			reviewId: '', cancelReason: '', riderName: '王师傅', riderPhone: '13900001111', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S03', shopId: 'tea', shopName: '山茶花奶茶',
			items: [orderLine('tea-oolong', '山茶乌龙', 16, 1), orderLine('tea-pearl', '珍珠', 2, 1)],
			address: home, contact: who, remark: '少冰',
			goodsAmount: 18, discount: 0, deliveryFee: 4, couponId: '', couponCut: 0, total: 22,
			status: '已接单', createdAt: now - 3 * hour, deliverType: '尽快送达', tableware: '无需餐具', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '李师傅', riderPhone: '13900002222', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S04', shopId: 'jiaozi', shopName: '老城饺子馆',
			items: [orderLine('jz-pork', '猪肉白菜水饺', 22, 1), orderLine('jz-soup', '酸辣汤', 8, 1)],
			address: work, contact: who, remark: '',
			goodsAmount: 30, discount: 0, deliveryFee: 3, couponId: '', couponCut: 0, total: 33,
			status: '已接单', createdAt: now - 4 * hour, deliverType: '尽快送达', tableware: '2 份', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '赵师傅', riderPhone: '13900003333', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S05', shopId: 'bbq', shopName: '半夜烧烤',
			items: [orderLine('bbq-lamb', '羊肉串', 4, 8), orderLine('bbq-beer', '冰啤酒', 8, 1)],
			address: home, contact: who, remark: '微辣',
			goodsAmount: 40, discount: 0, deliveryFee: 5, couponId: '', couponCut: 0, total: 45,
			status: '骑手取餐', createdAt: now - 5 * hour, deliverType: '尽快送达', tableware: '无需餐具', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '陈师傅', riderPhone: '13900004444', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S06', shopId: 'chuan', shopName: '川味小馆',
			items: [orderLine('chuan-mapo', '麻婆豆腐', 18, 1), orderLine('chuan-rice', '米饭', 2, 1)],
			address: home, contact: who, remark: '',
			goodsAmount: 20, discount: 0, deliveryFee: 4, couponId: '', couponCut: 0, total: 24,
			status: '骑手取餐', createdAt: now - 6 * hour, deliverType: '尽快送达', tableware: '1 份', payMethod: '支付宝',
			reviewId: '', cancelReason: '', riderName: '周师傅', riderPhone: '13900005555', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S07', shopId: 'hmj', shopName: '巷口黄焖鸡',
			items: [orderLine('hmj-big', '黄焖鸡大份', 28, 1), orderLine('hmj-egg', '卤蛋', 3, 1)],
			address: work, contact: who, remark: '多加汤',
			goodsAmount: 31, discount: 6, deliveryFee: 3, couponId: '', couponCut: 0, total: 28,
			status: '配送中', createdAt: now - 7 * hour, deliverType: '尽快送达', tableware: '1 份', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '李师傅', riderPhone: '13900002222', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S08', shopId: 'lamian', shopName: '阿强兰州拉面',
			items: [orderLine('lamian-mix', '牛杂面', 20, 1), orderLine('lamian-liangpi', '凉皮', 12, 1)],
			address: home, contact: who, remark: '',
			goodsAmount: 32, discount: 3, deliveryFee: 2, couponId: '', couponCut: 0, total: 31,
			status: '配送中', createdAt: now - 8 * hour, deliverType: '18:00-18:30', tableware: '无需餐具', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '王师傅', riderPhone: '13900001111', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S09', shopId: 'tea', shopName: '山茶花奶茶',
			items: [orderLine('tea-mango', '杨枝甘露', 18, 1), orderLine('tea-roast', '烤奶', 15, 1)],
			address: home, contact: who, remark: '正常糖',
			goodsAmount: 33, discount: 4, deliveryFee: 4, couponId: '', couponCut: 0, total: 33,
			status: '已送达', createdAt: now - 26 * hour, deliverType: '尽快送达', tableware: '无需餐具', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '李师傅', riderPhone: '13900002222', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S10', shopId: 'jiaozi', shopName: '老城饺子馆',
			items: [orderLine('jz-three', '三鲜水饺', 26, 1), orderLine('jz-cucumber', '拍黄瓜', 10, 1)],
			address: work, contact: who, remark: '',
			goodsAmount: 36, discount: 0, deliveryFee: 3, couponId: '', couponCut: 0, total: 39,
			status: '已送达', createdAt: now - 30 * hour, deliverType: '尽快送达', tableware: '2 份', payMethod: '支付宝',
			reviewId: '', cancelReason: '', riderName: '赵师傅', riderPhone: '13900003333', invoice: '饭途科技', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S11', shopId: 'bbq', shopName: '半夜烧烤',
			items: [orderLine('bbq-wing', '烤鸡翅', 8, 2), orderLine('bbq-noodle', '烤冷面', 14, 1)],
			address: home, contact: who, remark: '',
			goodsAmount: 30, discount: 0, deliveryFee: 5, couponId: '', couponCut: 0, total: 35,
			status: '已送达', createdAt: now - 50 * hour, deliverType: '尽快送达', tableware: '无需餐具', payMethod: '微信支付',
			reviewId: 'rv-seed-1', cancelReason: '', riderName: '陈师傅', riderPhone: '13900004444', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S12', shopId: 'chuan', shopName: '川味小馆',
			items: [orderLine('chuan-gongbao', '宫保鸡丁', 26, 1), orderLine('chuan-yuxiang', '鱼香肉丝', 24, 1)],
			address: work, contact: who, remark: '不要花生',
			goodsAmount: 50, discount: 7, deliveryFee: 4, couponId: '', couponCut: 0, total: 47,
			status: '已送达', createdAt: now - 72 * hour, deliverType: '尽快送达', tableware: '1 份', payMethod: '微信支付',
			reviewId: 'rv-seed-2', cancelReason: '', riderName: '周师傅', riderPhone: '13900005555', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S13', shopId: 'lamian', shopName: '阿强兰州拉面',
			items: [orderLine('lamian-lamb', '羊肉拉面', 22, 1)],
			address: home, contact: who, remark: '',
			goodsAmount: 22, discount: 0, deliveryFee: 2, couponId: '', couponCut: 0, total: 24,
			status: '已取消', createdAt: now - 10 * hour, deliverType: '尽快送达', tableware: '无需餐具', payMethod: '微信支付',
			reviewId: '', cancelReason: '不想要了', riderName: '王师傅', riderPhone: '13900001111', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S14', shopId: 'hmj', shopName: '巷口黄焖鸡',
			items: [orderLine('hmj-rib', '黄焖排骨', 30, 1)],
			address: work, contact: who, remark: '',
			goodsAmount: 30, discount: 6, deliveryFee: 3, couponId: '', couponCut: 0, total: 27,
			status: '已取消', createdAt: now - 12 * hour, deliverType: '尽快送达', tableware: '1 份', payMethod: '支付宝',
			reviewId: '', cancelReason: '地址选错了', riderName: '王师傅', riderPhone: '13900001111', invoice: '', refundStatus: '', refundReason: ''
		},
		{
			id: 'FT-S15', shopId: 'jiaozi', shopName: '老城饺子馆',
			items: [orderLine('jz-beef', '牛肉胡萝卜水饺', 28, 1)],
			address: home, contact: who, remark: '',
			goodsAmount: 28, discount: 0, deliveryFee: 3, couponId: '', couponCut: 0, total: 31,
			status: '配送中', createdAt: now - 9 * hour, deliverType: '尽快送达', tableware: '1 份', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '赵师傅', riderPhone: '13900003333', invoice: '', refundStatus: '退款中', refundReason: '送太慢'
		},
		{
			id: 'FT-S16', shopId: 'tea', shopName: '山茶花奶茶',
			items: [orderLine('tea-roast', '烤奶', 15, 2)],
			address: work, contact: who, remark: '',
			goodsAmount: 30, discount: 4, deliveryFee: 4, couponId: '', couponCut: 0, total: 30,
			status: '已接单', createdAt: now - 11 * hour, deliverType: '尽快送达', tableware: '无需餐具', payMethod: '微信支付',
			reviewId: '', cancelReason: '', riderName: '李师傅', riderPhone: '13900002222', invoice: '', refundStatus: '退款中', refundReason: '买错了'
		},
		{
			id: 'FT-S17', shopId: 'chuan', shopName: '川味小馆',
			items: [orderLine('chuan-potato', '酸辣土豆丝', 14, 1), orderLine('chuan-rice', '米饭', 2, 1)],
			address: home, contact: who, remark: '',
			goodsAmount: 16, discount: 0, deliveryFee: 4, couponId: '', couponCut: 0, total: 20,
			status: '已送达', createdAt: now - 80 * hour, deliverType: '尽快送达', tableware: '无需餐具', payMethod: '微信支付',
			reviewId: 'seed-refund-1', cancelReason: '', riderName: '周师傅', riderPhone: '13900005555', invoice: '', refundStatus: '已退款', refundReason: '餐品问题'
		},
		{
			id: 'FT-S18', shopId: 'bbq', shopName: '半夜烧烤',
			items: [orderLine('bbq-leek', '烤韭菜', 10, 1), orderLine('bbq-eggplant', '烤茄子', 14, 1)],
			address: work, contact: who, remark: '',
			goodsAmount: 24, discount: 0, deliveryFee: 5, couponId: '', couponCut: 0, total: 29,
			status: '已送达', createdAt: now - 96 * hour, deliverType: '到店自取', tableware: '无需餐具', payMethod: '支付宝',
			reviewId: 'seed-refund-2', cancelReason: '', riderName: '陈师傅', riderPhone: '13900004444', invoice: '', refundStatus: '已退款', refundReason: '计划有变'
		}
	]
	return rows
}

function seedReviews(): Review[] {
	const now = Date.now()
	return [
		{
			id: 'rv-seed-1', shopId: 'bbq', orderId: 'FT-S11', user: '饭途用户', stars: 5,
			text: '鸡翅焦香，冷面也热乎。', tags: ['味道好', '送达快'], createdAt: now - 48 * 60 * 60 * 1000, dish: '烤鸡翅'
		},
		{
			id: 'rv-seed-2', shopId: 'chuan', orderId: 'FT-S12', user: '饭途用户', stars: 4,
			text: '宫保鸡丁花生很脆，稍咸。', tags: ['味道好', '分量足'], createdAt: now - 70 * 60 * 60 * 1000, dish: '宫保鸡丁'
		}
	]
}

function ensureOrderSeeds(): void {
	if (readStorage(SEED_KEY) === true) return
	const seeds = seedOrders()
	for (let i = 0; i < seeds.length; i++) {
		if (findOrder(seeds[i].id) == null) orders.list.push(seeds[i])
	}
	orders.list.sort((a, b) => b.createdAt - a.createdAt)
	saveOrders()
	const reviews = seedReviews()
	for (let i = 0; i < reviews.length; i++) {
		let found = false
		for (let j = 0; j < userReviews.list.length; j++) {
			if (userReviews.list[j].id === reviews[i].id) found = true
		}
		if (!found) userReviews.list.push(reviews[i])
	}
	saveReviews()
	writeStorage(SEED_KEY, true)
}

function saveCart(): void {
	writeStorage(CART_KEY, { shopId: cart.shopId, lines: cart.lines })
}

function saveOrders(): void {
	writeStorage(ORDER_KEY, orders.list)
}

function saveBook(): void {
	writeStorage(ADDR_KEY, { list: book.list, currentId: book.currentId })
}

function saveCoupons(): void {
	writeStorage(COUPON_KEY, coupons.list)
}

function saveFavorites(): void {
	writeStorage(FAV_KEY, favorites.ids)
}

function saveHistory(): void {
	writeStorage(HISTORY_KEY, searchHistory.words)
}

function saveReviews(): void {
	writeStorage(REVIEW_KEY, userReviews.list)
}

function saveProfileStorage(): void {
	writeStorage(PROFILE_KEY, { name: profile.name, phone: profile.phone, loggedIn: profile.loggedIn })
}

export function loginAccount(phone: string): void {
	profile.phone = phone.trim()
	profile.loggedIn = true
	saveProfileStorage()
}

export function logoutAccount(): void {
	profile.loggedIn = false
	saveProfileStorage()
}

export function saveProfile(next: Profile): void {
	profile.name = next.name.trim()
	profile.phone = next.phone.trim()
	saveProfileStorage()
}

export function currentAddress(): Address | null {
	for (let i = 0; i < book.list.length; i++) {
		if (book.list[i].id === book.currentId) return book.list[i]
	}
	for (let i = 0; i < book.list.length; i++) {
		if (book.list[i].isDefault) return book.list[i]
	}
	return book.list.length > 0 ? book.list[0] : null
}

export function addressLine(addr: Address | null): string {
	if (addr == null) return '请选择收货地址'
	if (addr.door === '') return addr.area
	return addr.area + ' ' + addr.door
}

export function setCurrentAddress(id: string): void {
	book.currentId = id
	saveBook()
}

export function setRegion(name: string): void {
	region.name = name
	writeStorage(CITY_KEY, { name: name })
}

export function stageAddressPick(area: string, door: string, latitude: number, longitude: number): void {
	addressPick.area = area
	addressPick.door = door
	addressPick.latitude = latitude
	addressPick.longitude = longitude
	addressPick.token += 1
}

export function saveAddress(next: Address): void {
	if (next.isDefault) {
		for (let i = 0; i < book.list.length; i++) book.list[i].isDefault = false
	}
	const index = book.list.findIndex((item) => item.id === next.id)
	if (index >= 0) book.list[index] = next
	else book.list.push(next)
	if (book.list.length === 1) {
		book.list[0].isDefault = true
		book.currentId = book.list[0].id
	} else if (next.isDefault || book.currentId === '') {
		book.currentId = next.id
	}
	saveBook()
}

export function removeAddress(id: string): void {
	const index = book.list.findIndex((item) => item.id === id)
	if (index < 0) return
	const removed = book.list[index]
	book.list.splice(index, 1)
	if (book.currentId === id) {
		book.currentId = book.list.length > 0 ? book.list[0].id : ''
	}
	if (removed.isDefault && book.list.length > 0) book.list[0].isDefault = true
	saveBook()
}

export function findCoupon(id: string): Coupon | null {
	for (let i = 0; i < coupons.list.length; i++) {
		if (coupons.list[i].id === id) return coupons.list[i]
	}
	return null
}

export function couponValue(coupon: Coupon | null, goodsAmount: number, shopId: string): number {
	if (coupon == null || coupon.used) return 0
	if (coupon.shopId !== '' && coupon.shopId !== shopId) return 0
	if (goodsAmount < coupon.min) return 0
	return coupon.cut
}

function round2(n: number): number {
	return Math.round(n * 100) / 100
}

function todayKey(): string {
	const now = new Date()
	const month = now.getMonth() + 1
	const date = now.getDate()
	const m = month < 10 ? '0' + month : String(month)
	const d = date < 10 ? '0' + date : String(date)
	return now.getFullYear() + '-' + m + '-' + d
}

function todayShort(): string {
	const now = new Date()
	return (now.getMonth() + 1) + '-' + now.getDate()
}

export function isVip(): boolean {
	return wallet.vipUntil >= todayKey()
}

function firstCard(): FoodCard | null {
	for (let i = 0; i < wallet.cards.length; i++) {
		if (wallet.cards[i].left > 0) return wallet.cards[i]
	}
	return null
}

function findCard(id: string): FoodCard | null {
	for (let i = 0; i < wallet.cards.length; i++) {
		if (wallet.cards[i].id === id) return wallet.cards[i]
	}
	return null
}

function defaultNotices(): AppMessage[] {
	const list: AppMessage[] = []
	for (let i = 0; i < messages.length; i++) {
		const item = messages[i]
		list.push({ id: item.id, title: item.title, body: item.body, time: item.time, image: item.image })
	}
	return list
}

function saveNotices(): void {
	writeStorage(NOTICE_KEY, inbox.notes)
}

export function pushNotice(title: string, body: string, image: string): void {
	const now = new Date()
	const hour = now.getHours()
	const minute = now.getMinutes()
	const hh = hour < 10 ? '0' + hour : String(hour)
	const mm = minute < 10 ? '0' + minute : String(minute)
	inbox.notes.unshift({
		id: 'n' + String(Date.now()),
		title,
		body,
		time: (now.getMonth() + 1) + '-' + now.getDate() + ' ' + hh + ':' + mm,
		image
	})
	saveNotices()
}

export function findMessage(id: string): AppMessage | null {
	for (let i = 0; i < inbox.notes.length; i++) {
		if (inbox.notes[i].id === id) return inbox.notes[i]
	}
	return null
}

function applyAssets(order: Order): void {
	if (order.assetsApplied === true) return
	const beanCut = order.beanCut != null ? order.beanCut : 0
	const giftCut = order.giftCut != null ? order.giftCut : 0
	const balanceCut = order.balanceCut != null ? order.balanceCut : 0
	const cardCut = order.cardCut != null ? order.cardCut : 0
	if (beanCut > 0) {
		wallet.beans -= beanCut * 100
		if (wallet.beans < 0) wallet.beans = 0
		wallet.logs.unshift({ id: 'bean-pay-' + order.id, title: '结算抵扣', delta: -(beanCut * 100), time: todayShort() })
	}
	if (giftCut > 0 && order.giftId != null && order.giftId !== '') {
		for (let i = 0; i < wallet.gifts.length; i++) {
			if (wallet.gifts[i].id === order.giftId) wallet.gifts[i].used = true
		}
	}
	if (balanceCut > 0) {
		wallet.balance = round2(wallet.balance - balanceCut)
		if (wallet.balance < 0) wallet.balance = 0
	}
	if (cardCut > 0 && order.cardId != null && order.cardId !== '') {
		const card = findCard(order.cardId)
		if (card != null && card.left > 0) card.left -= 1
	}
	order.assetsApplied = true
	saveWallet()
}

function restoreAssets(order: Order): void {
	if (order.assetsApplied !== true) return
	const beanCut = order.beanCut != null ? order.beanCut : 0
	const giftCut = order.giftCut != null ? order.giftCut : 0
	const balanceCut = order.balanceCut != null ? order.balanceCut : 0
	const cardCut = order.cardCut != null ? order.cardCut : 0
	if (beanCut > 0) {
		wallet.beans += beanCut * 100
		wallet.logs.unshift({ id: 'bean-back-' + order.id, title: '抵扣退回', delta: beanCut * 100, time: todayShort() })
	}
	if (giftCut > 0 && order.giftId != null && order.giftId !== '') {
		for (let i = 0; i < wallet.gifts.length; i++) {
			if (wallet.gifts[i].id === order.giftId) wallet.gifts[i].used = false
		}
	}
	if (balanceCut > 0) wallet.balance = round2(wallet.balance + balanceCut)
	if (cardCut > 0 && order.cardId != null && order.cardId !== '') {
		const card = findCard(order.cardId)
		if (card != null) card.left += 1
	}
	order.assetsApplied = false
	saveWallet()
}

function grantBeans(order: Order): void {
	if (order.beansGranted === true) return
	let gain = Math.round(order.total)
	if (gain < 1) gain = 1
	if (isVip()) gain = gain * 2
	wallet.beans += gain
	wallet.logs.unshift({
		id: 'bean-order-' + order.id,
		title: isVip() ? '订单奖励·会员加倍' : '订单奖励',
		delta: gain,
		time: todayShort()
	})
	order.beansGranted = true
	saveWallet()
	pushNotice('吃货豆到账', order.shopName + ' 订单完成，+' + String(gain) + ' 吃货豆', '/static/mine/bean.jpg')
}

export function buyFoodCard(id: string, title: string, count: number, cut: number, expire: string): boolean {
	if (findCard(id) != null) return false
	wallet.cards.unshift({ id, title, left: count, cut, expire })
	saveWallet()
	pushNotice('超级吃货卡', title + ' 已放入卡包，结算每单减' + String(cut) + '元', '/static/mine/card.jpg')
	return true
}

export function quote(couponId: string = ''): Quote {
	const shop = cart.shopId === '' ? null : findShop(cart.shopId)
	let goodsAmount = 0
	let count = 0
	for (let i = 0; i < cart.lines.length; i++) {
		goodsAmount += cart.lines[i].price * cart.lines[i].count
		count += cart.lines[i].count
	}
	let discount = 0
	if (shop != null && shop.promo != null && goodsAmount >= shop.promo.full) {
		discount = shop.promo.cut
	}
	let deliveryFee = shop != null ? shop.deliveryFee : 0
	if (shop != null && shop.freeDeliveryAt > 0 && goodsAmount - discount >= shop.freeDeliveryAt) {
		deliveryFee = 0
	}
	if (checkout.deliverType === '到店自取') deliveryFee = 0
	const shopId = shop != null ? shop.id : ''
	const couponCut = couponValue(findCoupon(couponId), goodsAmount, shopId)
	const lack = shop != null ? Math.max(0, shop.minPrice - goodsAmount) : 0
	let payable = goodsAmount - discount - couponCut + deliveryFee
	if (payable < 0) payable = 0
	let memberCut = 0
	if (isVip() && count > 0) {
		memberCut = Math.min(count, Math.floor(payable))
		payable -= memberCut
	}
	let cardCut = 0
	let cardId = ''
	if (checkout.useCard) {
		const card = firstCard()
		if (card != null) {
			cardCut = Math.min(card.cut, Math.floor(payable))
			if (cardCut > 0) {
				cardId = card.id
				payable -= cardCut
			}
		}
	}
	let beanCut = 0
	if (checkout.useBeans) {
		const yuan = Math.floor(wallet.beans / 100)
		beanCut = Math.min(yuan, Math.floor(payable))
		payable -= beanCut
	}
	let giftCut = 0
	let giftId = ''
	if (checkout.giftId !== '') {
		for (let i = 0; i < wallet.gifts.length; i++) {
			const gift = wallet.gifts[i]
			if (gift.id === checkout.giftId && !gift.used) {
				giftCut = Math.min(gift.amount, Math.floor(payable))
				if (giftCut > 0) {
					giftId = gift.id
					payable -= giftCut
				}
			}
		}
	}
	let balanceCut = 0
	if (checkout.useBalance && wallet.balance > 0) {
		balanceCut = round2(Math.min(wallet.balance, payable))
		payable -= balanceCut
	}
	const total = Math.max(0, round2(payable))
	return {
		shop,
		goodsAmount,
		discount,
		couponCut,
		deliveryFee,
		memberCut,
		cardCut,
		cardId,
		beanCut,
		giftId,
		giftCut,
		balanceCut,
		total,
		lack,
		count
	}
}

export function lineKey(dishId: string, spec: string): string {
	return dishId + '|' + spec
}

export function addDish(shop: Shop, dish: Dish, specName: string = ''): 'ok' | 'other-shop' {
	if (cart.shopId !== '' && cart.shopId !== shop.id && cart.lines.length > 0) return 'other-shop'
	cart.shopId = shop.id
	let price = dish.price
	if (dish.specs != null) {
		for (let i = 0; i < dish.specs.length; i++) {
			if (dish.specs[i].name === specName) price = dish.specs[i].price
		}
	}
	const display = specName === '' ? dish.name : dish.name + '（' + specName + '）'
	const found = cart.lines.find((line) => line.dishId === dish.id && line.spec === specName)
	if (found != null) found.count += 1
	else cart.lines.push({ dishId: dish.id, name: display, price, count: 1, spec: specName })
	saveCart()
	return 'ok'
}

export function replaceCart(shop: Shop, dish: Dish): void {
	cart.shopId = shop.id
	cart.lines = [{ dishId: dish.id, name: dish.name, price: dish.price, count: 1, spec: '' }]
	saveCart()
}

export function setCount(key: string, count: number): void {
	const index = cart.lines.findIndex((line) => lineKey(line.dishId, line.spec) === key)
	if (index < 0) return
	if (count <= 0) cart.lines.splice(index, 1)
	else cart.lines[index].count = count
	if (cart.lines.length === 0) cart.shopId = ''
	saveCart()
}

export function clearCart(): void {
	cart.shopId = ''
	cart.lines = []
	saveCart()
}

export function placeOrder(remark: string): Order {
	const addr = currentAddress()
	const bill = quote(checkout.couponId)
	const shop = bill.shop
	if (addr == null) throw new Error('没有收货地址')
	if (shop == null || cart.lines.length === 0) throw new Error('购物车是空的')
	const items: CartLine[] = []
	for (let i = 0; i < cart.lines.length; i++) {
		const line = cart.lines[i]
		items.push({ dishId: line.dishId, name: line.name, price: line.price, count: line.count, spec: line.spec })
	}
	const order: Order = {
		id: 'FT' + String(Date.now()).slice(-8),
		shopId: shop.id,
		shopName: shop.name,
		items,
		address: addressLine(addr),
		contact: addr.contact + '  ' + addr.phone,
		remark,
		goodsAmount: bill.goodsAmount,
		discount: bill.discount,
		deliveryFee: bill.deliveryFee,
		couponId: bill.couponCut > 0 ? checkout.couponId : '',
		couponCut: bill.couponCut,
		total: bill.total,
		memberCut: bill.memberCut,
		cardCut: bill.cardCut,
		cardId: bill.cardId,
		beanCut: bill.beanCut,
		giftId: bill.giftId,
		giftCut: bill.giftCut,
		balanceCut: bill.balanceCut,
		assetsApplied: false,
		beansGranted: false,
		status: '待支付',
		createdAt: Date.now(),
		deliverType: checkout.deliverType,
		tableware: checkout.tableware,
		payMethod: checkout.payMethod,
		reviewId: '',
		cancelReason: '',
		riderName: '王师傅',
		riderPhone: '13900001111',
		invoice: checkout.needInvoice ? invoice.title : '',
		refundStatus: '',
		refundReason: ''
	}
	orders.list.unshift(order)
	checkout.couponId = ''
	checkout.useBeans = false
	checkout.useBalance = false
	checkout.useCard = false
	checkout.giftId = ''
	clearCart()
	saveOrders()
	return order
}

export function payOrder(id: string): boolean {
	const order = findOrder(id)
	if (order == null || order.status !== '待支付') return false
	order.status = '已接单'
	if (order.couponId !== '') {
		const coupon = findCoupon(order.couponId)
		if (coupon != null) coupon.used = true
		saveCoupons()
	}
	applyAssets(order)
	saveOrders()
	pushNotice('订单已接单', order.shopName + ' 已接单，骑手准备取餐', '/static/mine/going.jpg')
	return true
}

export function findOrder(id: string): Order | null {
	for (let i = 0; i < orders.list.length; i++) {
		if (orders.list[i].id === id) return orders.list[i]
	}
	return null
}

export function advanceOrder(id: string): void {
	const order = findOrder(id)
	if (order == null) return
	const flow: OrderStatus[] = ['已接单', '骑手取餐', '配送中', '已送达']
	const index = flow.indexOf(order.status)
	if (index < 0 || index >= flow.length - 1) return
	order.status = flow[index + 1]
	if (order.status === '已送达') grantBeans(order)
	else pushNotice('配送更新', order.shopName + ' ' + order.status, '/static/mine/going.jpg')
	saveOrders()
}

export function cancelOrder(id: string, reason: string = ''): boolean {
	const order = findOrder(id)
	if (order == null) return false
	if (order.status !== '待支付' && order.status !== '已接单') return false
	if (order.status === '已接单') {
		if (order.couponId !== '') {
			const coupon = findCoupon(order.couponId)
			if (coupon != null) coupon.used = false
			saveCoupons()
		}
		restoreAssets(order)
	}
	order.status = '已取消'
	order.cancelReason = reason
	saveOrders()
	pushNotice('订单已取消', order.shopName + (reason === '' ? ' 订单已取消' : ' ' + reason), '/static/mine/refund.jpg')
	return true
}

export function reorder(order: Order): boolean {
	const shop = findShop(order.shopId)
	if (shop == null) return false
	const lines: CartLine[] = []
	for (let i = 0; i < order.items.length; i++) {
		const item = order.items[i]
		const dish = shop.dishes.find((entry) => entry.id === item.dishId)
		if (dish == null) continue
		lines.push({
			dishId: dish.id,
			name: item.name,
			price: item.price,
			count: item.count,
			spec: item.spec != null ? item.spec : ''
		})
	}
	if (lines.length === 0) return false
	cart.shopId = shop.id
	cart.lines = lines
	saveCart()
	return true
}

export function isFavorite(shopId: string): boolean {
	return favorites.ids.indexOf(shopId) >= 0
}

export function toggleFavorite(shopId: string): boolean {
	const index = favorites.ids.indexOf(shopId)
	if (index >= 0) favorites.ids.splice(index, 1)
	else favorites.ids.unshift(shopId)
	saveFavorites()
	return favorites.ids.indexOf(shopId) >= 0
}

export function rememberSearch(word: string): void {
	const text = word.trim()
	if (text === '') return
	const next: string[] = [text]
	for (let i = 0; i < searchHistory.words.length; i++) {
		if (searchHistory.words[i] !== text) next.push(searchHistory.words[i])
	}
	searchHistory.words = next.slice(0, 8)
	saveHistory()
}

export function clearSearchHistory(): void {
	searchHistory.words = []
	saveHistory()
}

export function reviewsOf(shopId: string): Review[] {
	const list: Review[] = []
	for (let i = 0; i < userReviews.list.length; i++) {
		if (userReviews.list[i].shopId === shopId) list.push(userReviews.list[i])
	}
	for (let i = 0; i < seedReviews.length; i++) {
		if (seedReviews[i].shopId === shopId) list.push(seedReviews[i])
	}
	list.sort((a, b) => b.createdAt - a.createdAt)
	return list
}

export function addFeedback(text: string): void {
	const now = new Date()
	const time = (now.getMonth() + 1) + '-' + now.getDate()
	notes.list.unshift({ id: 'fb' + String(Date.now()).slice(-8), text: text.trim(), time: time })
	writeStorage(NOTE_KEY, notes.list)
}

export function submitReview(orderId: string, stars: number, text: string, tags: string[]): boolean {
	const order = findOrder(orderId)
	if (order == null || order.status !== '已送达' || order.reviewId !== '') return false
	const review: Review = {
		id: 'rv' + String(Date.now()).slice(-8),
		shopId: order.shopId,
		orderId: order.id,
		user: profile.name,
		stars,
		text,
		tags,
		createdAt: Date.now(),
		dish: order.items.length > 0 ? order.items[0].name : ''
	}
	userReviews.list.unshift(review)
	order.reviewId = review.id
	saveReviews()
	saveOrders()
	return true
}

export function clearLocal(): void {
	clearCart()
	orders.list = seedOrders()
	saveOrders()
	userReviews.list = seedReviews()
	saveReviews()
	writeStorage(SEED_KEY, true)
	profile.name = defaultProfile.name
	profile.phone = defaultProfile.phone
	profile.loggedIn = true
	saveProfileStorage()
	book.list = defaultAddresses()
	book.currentId = 'addr-home'
	saveBook()
	coupons.list = defaultCoupons()
	saveCoupons()
	favorites.ids = []
	saveFavorites()
	searchHistory.words = []
	saveHistory()
	notes.list = []
	writeStorage(NOTE_KEY, notes.list)
	checkout.couponId = ''
	checkout.deliverType = '尽快送达'
	checkout.tableware = '无需餐具'
	checkout.payMethod = '微信支付'
	checkout.remark = ''
	checkout.needInvoice = false
	checkout.useBeans = false
	checkout.useBalance = false
	checkout.useCard = false
	checkout.giftId = ''
	footprints.list = []
	writeStorage(FOOT_KEY, footprints.list)
	inbox.readIds = []
	writeStorage(READ_KEY, inbox.readIds)
	inbox.notes = defaultNotices()
	saveNotices()
	invoice.title = ''
	invoice.taxNo = ''
	invoice.email = ''
	writeStorage(INVOICE_KEY, { title: '', taxNo: '', email: '' })
	wallet.beans = 86
	wallet.balance = 12.6
	wallet.vipUntil = '2026-12-31'
	wallet.gifts = defaultGifts()
	wallet.logs = defaultBeanLogs()
	wallet.lastBeanDay = ''
	wallet.cards = []
	saveWallet()
}

function saveWallet(): void {
	writeStorage(WALLET_KEY, {
		beans: wallet.beans,
		balance: wallet.balance,
		vipUntil: wallet.vipUntil,
		gifts: wallet.gifts,
		logs: wallet.logs,
		lastBeanDay: wallet.lastBeanDay,
		cards: wallet.cards
	})
}

export function claimDailyBeans(): boolean {
	const now = new Date()
	const day = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate()
	if (wallet.lastBeanDay === day) return false
	const month = now.getMonth() + 1
	const date = now.getDate()
	wallet.lastBeanDay = day
	wallet.beans += 5
	wallet.logs.unshift({ id: 'bean-' + day, title: '每日领取', delta: 5, time: month + '-' + date })
	saveWallet()
	return true
}

export function recordFootprint(shopId: string): void {
	const next: Footprint[] = [{ shopId, at: Date.now() }]
	for (let i = 0; i < footprints.list.length; i++) {
		if (footprints.list[i].shopId !== shopId) next.push(footprints.list[i])
	}
	footprints.list = next.slice(0, 20)
	writeStorage(FOOT_KEY, footprints.list)
}

export function grantCoupon(source: Coupon): boolean {
	if (findCoupon(source.id) != null) return false
	coupons.list.unshift({
		id: source.id,
		title: source.title,
		cut: source.cut,
		min: source.min,
		shopId: source.shopId,
		expire: source.expire,
		used: false
	})
	saveCoupons()
	return true
}

export function claimCoupon(id: string): boolean {
	if (findCoupon(id) != null) return false
	for (let i = 0; i < claimableCoupons.length; i++) {
		if (claimableCoupons[i].id !== id) continue
		const source = claimableCoupons[i]
		coupons.list.unshift({
			id: source.id,
			title: source.title,
			cut: source.cut,
			min: source.min,
			shopId: source.shopId,
			expire: source.expire,
			used: false
		})
		saveCoupons()
		return true
	}
	return false
}

export function saveInvoice(title: string, taxNo: string, email: string): void {
	invoice.title = title.trim()
	invoice.taxNo = taxNo.trim()
	invoice.email = email.trim()
	writeStorage(INVOICE_KEY, { title: invoice.title, taxNo: invoice.taxNo, email: invoice.email })
}

export function requestRefund(id: string, reason: string): boolean {
	const order = findOrder(id)
	if (order == null) return false
	if (order.status === '待支付' || order.status === '已取消') return false
	if (order.refundStatus === '已退款') return false
	order.refundStatus = '退款中'
	order.refundReason = reason
	saveOrders()
	pushNotice('退款申请', order.shopName + ' ' + reason, '/static/mine/refund.jpg')
	return true
}

export function finishRefund(id: string): boolean {
	const order = findOrder(id)
	if (order == null || order.refundStatus !== '退款中') return false
	order.refundStatus = '已退款'
	if (order.couponId !== '') {
		const coupon = findCoupon(order.couponId)
		if (coupon != null) coupon.used = false
		saveCoupons()
	}
	restoreAssets(order)
	saveOrders()
	pushNotice('退款完成', order.shopName + ' 已退回本机支付', '/static/mine/ok.jpg')
	return true
}

export function markMessageRead(id: string): void {
	if (inbox.readIds.indexOf(id) >= 0) return
	inbox.readIds.push(id)
	writeStorage(READ_KEY, inbox.readIds)
}
