import type { AppMessage, Coupon, Review, Shop } from './types'

export const hotWords: string[] = ['牛肉拉面', '黄焖鸡', '奶茶', '烧烤', '饺子', '麻婆豆腐']

export const claimableCoupons: Coupon[] = [
	{ id: 'cp-shop-hmj', title: '黄焖鸡店铺券', cut: 6, min: 30, shopId: 'hmj', expire: '2026-12-31', used: false },
	{ id: 'cp-ship', title: '配送费红包', cut: 2, min: 15, shopId: '', expire: '2026-12-31', used: false },
	{ id: 'cp-vip-ship', title: '会员免配送券', cut: 3, min: 0, shopId: '', expire: '2026-12-31', used: false },
	{ id: 'cp-card-5', title: '吃货卡满减', cut: 5, min: 30, shopId: '', expire: '2026-12-31', used: false }
]

export const messages: AppMessage[] = [
	{ id: 'm1', title: '红包到账', body: '全场红包、新客红包和奶茶券已经放进卡包。', time: '今天 09:20', image: '/static/mine/coupon.jpg' },
	{ id: 'm2', title: '配送提醒', body: '支付完成后，可在订单详情里查看骑手进度。', time: '昨天 18:02', image: '/static/mine/going.jpg' },
	{ id: 'm3', title: '食安提示', body: '请当面核对餐品、封签和餐具数量。', time: '12-01', image: '/static/mine/shield.jpg' }
]

export const channels: { name: string, category: string, color: string, mark: string, image: string }[] = [
	{ name: '美食', category: '全部', color: '#FF7A45', mark: '餐', image: '/static/food/ch-food.jpg' },
	{ name: '快餐', category: '快餐', color: '#FF9F1C', mark: '饭', image: '/static/food/ch-fast.jpg' },
	{ name: '面食', category: '面食', color: '#E25B2A', mark: '面', image: '/static/food/ch-noodle.jpg' },
	{ name: '奶茶', category: '奶茶', color: '#2F6B4F', mark: '茶', image: '/static/food/ch-tea.jpg' },
	{ name: '烧烤', category: '烧烤', color: '#8C3A2F', mark: '烤', image: '/static/food/ch-bbq.jpg' },
	{ name: '饺子', category: '饺子', color: '#3D5A80', mark: '饺', image: '/static/food/ch-dumpling.jpg' },
	{ name: '川菜', category: '川菜', color: '#B42318', mark: '川', image: '/static/food/ch-sichuan.jpg' },
	{ name: '红包', category: '红包', color: '#0097FF', mark: '券', image: '/static/food/ch-coupon.jpg' }
]

export const categories: string[] = ['全部', '快餐', '面食', '奶茶', '烧烤', '饺子', '川菜']

export const shops: Shop[] = [
	{
		id: 'lamian',
		name: '阿强兰州拉面',
		category: '面食',
		rating: 4.7,
		monthSales: 980,
		minutes: 25,
		distance: '800m',
		deliveryFee: 2,
		minPrice: 15,
		freeDeliveryAt: 36,
		hours: '10:00-21:30',
		notice: '汤面现拉，汤底每天一锅。辣子和蒜可以备注。',
		phone: '13800001001',
		location: '科技园一路 12 号',
		latitude: 22.5438,
		longitude: 113.9465,
		coverText: '拉面',
		coverColor: '#C4491D',
		coverImage: '/static/food/shop-lamian.jpg',
		tags: ['现拉', '热汤'],
		promo: { full: 30, cut: 3 },
		dishes: [
			{ id: 'lamian-beef', image: '/static/food/lamian-beef.jpg', name: '牛肉拉面', price: 18, desc: '清汤，牛肉三片，萝卜一片', monthSales: 620, group: '招牌', specs: [{ name: '小份', price: 18 }, { name: '大份', price: 22 }] },
			{ id: 'lamian-lamb', image: '/static/food/lamian-lamb.jpg', name: '羊肉拉面', price: 22, desc: '汤色更浓，适合晚饭', monthSales: 240, group: '招牌' },
			{ id: 'lamian-mix', image: '/static/food/lamian-mix.jpg', name: '牛杂面', price: 20, desc: '肚、肝、肉都有一点', monthSales: 188, group: '招牌' },
			{ id: 'lamian-extra', image: '/static/food/lamian-extra.jpg', name: '加一份肉', price: 8, desc: '和面分开装', monthSales: 96, group: '加料' },
			{ id: 'lamian-egg', image: '/static/food/egg.jpg', name: '卤蛋', price: 2, desc: '对半切开', monthSales: 310, group: '加料' },
			{ id: 'lamian-liangpi', image: '/static/food/lamian-liangpi.jpg', name: '凉皮', price: 12, desc: '面筋另给，辣椒油在上面', monthSales: 150, group: '小食' },
			{ id: 'lamian-drink', image: '/static/food/lamian-drink.jpg', name: '冰峰', price: 4, desc: '罐装', monthSales: 80, group: '饮品' }
		]
	},
	{
		id: 'hmj',
		name: '巷口黄焖鸡',
		category: '快餐',
		rating: 4.8,
		monthSales: 1862,
		minutes: 32,
		distance: '1.4km',
		deliveryFee: 3,
		minPrice: 20,
		freeDeliveryAt: 45,
		hours: '10:30-21:00',
		notice: '米饭管饱。不吃香菜、不要土豆，下单时写备注。',
		phone: '13800001002',
		location: '科技园二路 6 号',
		latitude: 22.5384,
		longitude: 113.9532,
		coverText: '黄焖',
		coverColor: '#E85D04',
		coverImage: '/static/food/shop-hmj.jpg',
		tags: ['米饭管饱', '准时达'],
		promo: { full: 30, cut: 6 },
		dishes: [
			{ id: 'hmj-small', image: '/static/food/hmj-small.jpg', name: '黄焖鸡小份', price: 22, desc: '鸡腿肉、土豆、香菇，配米饭', monthSales: 860, group: '招牌', specs: [{ name: '微辣', price: 22 }, { name: '中辣', price: 22 }, { name: '不辣', price: 22 }] },
			{ id: 'hmj-big', image: '/static/food/hmj-big.jpg', name: '黄焖鸡大份', price: 28, desc: '比小份多两块鸡', monthSales: 540, group: '招牌' },
			{ id: 'hmj-rib', image: '/static/food/hmj-rib.jpg', name: '黄焖排骨', price: 30, desc: '排骨切小块，汤汁拌饭', monthSales: 266, group: '招牌' },
			{ id: 'hmj-rice', image: '/static/food/rice.jpg', name: '加米饭', price: 2, desc: '一碗', monthSales: 400, group: '主食' },
			{ id: 'hmj-egg', image: '/static/food/egg.jpg', name: '卤蛋', price: 3, desc: '整颗', monthSales: 210, group: '小食' },
			{ id: 'hmj-mushroom', image: '/static/food/hmj-mushroom.jpg', name: '金针菇', price: 6, desc: '吸满汤', monthSales: 175, group: '小食' },
			{ id: 'hmj-potato', image: '/static/food/hmj-potato.jpg', name: '土豆片', price: 5, desc: '加一份', monthSales: 133, group: '小食' },
			{ id: 'hmj-cola', image: '/static/food/hmj-cola.jpg', name: '冰可乐', price: 4, desc: '听装', monthSales: 98, group: '饮品' }
		]
	},
	{
		id: 'tea',
		name: '山茶花奶茶',
		category: '奶茶',
		rating: 4.9,
		monthSales: 3201,
		minutes: 20,
		distance: '1.1km',
		deliveryFee: 4,
		minPrice: 15,
		freeDeliveryAt: 32,
		hours: '11:00-22:30',
		notice: '默认少冰、半糖。要热饮或去糖请写备注。',
		phone: '13800001003',
		location: '创新大街 88 号',
		latitude: 22.5469,
		longitude: 113.9568,
		coverText: '奶茶',
		coverColor: '#2F6B4F',
		coverImage: '/static/food/shop-tea.jpg',
		tags: ['少冰半糖', '可去糖'],
		promo: { full: 25, cut: 4 },
		dishes: [
			{ id: 'tea-oolong', image: '/static/food/tea-oolong.jpg', name: '山茶乌龙', price: 16, desc: '茶味更重，奶不多', monthSales: 980, group: '招牌', specs: [{ name: '中杯', price: 16 }, { name: '大杯', price: 19 }] },
			{ id: 'tea-roast', image: '/static/food/tea-roast.jpg', name: '烤奶', price: 15, desc: '有一点焦香', monthSales: 640, group: '招牌' },
			{ id: 'tea-mango', image: '/static/food/tea-mango.jpg', name: '杨枝甘露', price: 18, desc: '芒果粒在杯底', monthSales: 720, group: '招牌' },
			{ id: 'tea-pearl', image: '/static/food/tea-pearl.jpg', name: '珍珠', price: 2, desc: '加料', monthSales: 510, group: '加料' },
			{ id: 'tea-taro', image: '/static/food/tea-taro.jpg', name: '芋圆', price: 3, desc: '三颗', monthSales: 260, group: '加料' },
			{ id: 'tea-fries', image: '/static/food/tea-fries.jpg', name: '薯条', price: 9, desc: '配奶茶的咸口', monthSales: 140, group: '小食' }
		]
	},
	{
		id: 'bbq',
		name: '半夜烧烤',
		category: '烧烤',
		rating: 4.6,
		monthSales: 756,
		minutes: 40,
		distance: '2.3km',
		deliveryFee: 5,
		minPrice: 30,
		freeDeliveryAt: 68,
		hours: '16:00-02:00',
		notice: '串按串计价。默认微辣，不要辣或要特辣请备注。',
		phone: '13800001004',
		location: '夜市步行街 3 号',
		latitude: 22.5336,
		longitude: 113.9614,
		coverText: '烧烤',
		coverColor: '#8C3A2F',
		coverImage: '/static/food/shop-bbq.jpg',
		tags: ['夜宵', '微辣'],
		promo: { full: 48, cut: 8 },
		dishes: [
			{ id: 'bbq-lamb', image: '/static/food/bbq-lamb.jpg', name: '羊肉串', price: 4, desc: '每串，肥瘦相间', monthSales: 2100, group: '串', specs: [{ name: '微辣', price: 4 }, { name: '特辣', price: 4 }] },
			{ id: 'bbq-beef', image: '/static/food/bbq-beef.jpg', name: '牛肉串', price: 5, desc: '每串', monthSales: 1660, group: '串' },
			{ id: 'bbq-wing', image: '/static/food/bbq-wing.jpg', name: '烤鸡翅', price: 8, desc: '一只', monthSales: 540, group: '串' },
			{ id: 'bbq-eggplant', image: '/static/food/bbq-eggplant.jpg', name: '烤茄子', price: 14, desc: '蒜蓉，一份', monthSales: 230, group: '烤菜' },
			{ id: 'bbq-leek', image: '/static/food/bbq-leek.jpg', name: '烤韭菜', price: 10, desc: '一份', monthSales: 120, group: '烤菜' },
			{ id: 'bbq-noodle', image: '/static/food/bbq-noodle.jpg', name: '烤冷面', price: 14, desc: '鸡蛋、肠、酱', monthSales: 188, group: '主食' },
			{ id: 'bbq-beer', image: '/static/food/bbq-beer.jpg', name: '冰啤酒', price: 8, desc: '一罐', monthSales: 300, group: '饮品' }
		]
	},
	{
		id: 'jiaozi',
		name: '老城饺子馆',
		category: '饺子',
		rating: 4.8,
		monthSales: 640,
		minutes: 30,
		distance: '1.6km',
		deliveryFee: 3,
		minPrice: 20,
		freeDeliveryAt: 46,
		hours: '10:30-20:30',
		notice: '水饺 12 只一份，醋和辣油默认都给。',
		phone: '13800001005',
		location: '老城北街 21 号',
		latitude: 22.5496,
		longitude: 113.9392,
		coverText: '饺子',
		coverColor: '#3D5A80',
		coverImage: '/static/food/shop-jiaozi.jpg',
		tags: ['现包', '醋包单给'],
		promo: { full: 40, cut: 8 },
		dishes: [
			{ id: 'jz-pork', image: '/static/food/jz-pork.jpg', name: '猪肉白菜水饺', price: 22, desc: '12 只', monthSales: 300, group: '水饺' },
			{ id: 'jz-three', image: '/static/food/jz-three.jpg', name: '三鲜水饺', price: 26, desc: '虾仁、蛋、韭菜，12 只', monthSales: 210, group: '水饺' },
			{ id: 'jz-beef', image: '/static/food/jz-beef.jpg', name: '牛肉胡萝卜水饺', price: 28, desc: '12 只', monthSales: 96, group: '水饺' },
			{ id: 'jz-soup', image: '/static/food/jz-soup.jpg', name: '酸辣汤', price: 8, desc: '一小碗', monthSales: 140, group: '汤' },
			{ id: 'jz-cucumber', image: '/static/food/jz-cucumber.jpg', name: '拍黄瓜', price: 10, desc: '蒜味重', monthSales: 88, group: '凉菜' }
		]
	},
	{
		id: 'chuan',
		name: '川味小馆',
		category: '川菜',
		rating: 4.7,
		monthSales: 1104,
		minutes: 35,
		distance: '1.9km',
		deliveryFee: 4,
		minPrice: 25,
		freeDeliveryAt: 52,
		hours: '11:00-21:00',
		notice: '默认中辣。不吃花椒或要微辣，请在备注里写。',
		phone: '13800001006',
		location: '花椒巷 9 号',
		latitude: 22.5358,
		longitude: 113.9486,
		coverText: '川菜',
		coverColor: '#B42318',
		coverImage: '/static/food/shop-chuan.jpg',
		tags: ['中辣', '下饭'],
		promo: { full: 35, cut: 7 },
		dishes: [
			{ id: 'chuan-mapo', image: '/static/food/chuan-mapo.jpg', name: '麻婆豆腐', price: 18, desc: '嫩豆腐，花椒另香', monthSales: 420, group: '热菜' },
			{ id: 'chuan-gongbao', image: '/static/food/chuan-gongbao.jpg', name: '宫保鸡丁', price: 26, desc: '花生脆，有点甜', monthSales: 260, group: '热菜' },
			{ id: 'chuan-yuxiang', image: '/static/food/chuan-yuxiang.jpg', name: '鱼香肉丝', price: 24, desc: '没有鱼，下饭', monthSales: 310, group: '热菜' },
			{ id: 'chuan-potato', image: '/static/food/chuan-potato.jpg', name: '酸辣土豆丝', price: 14, desc: '醋香，偏素', monthSales: 150, group: '热菜' },
			{ id: 'chuan-rice', image: '/static/food/rice.jpg', name: '米饭', price: 2, desc: '一碗', monthSales: 500, group: '主食' },
			{ id: 'chuan-jelly', image: '/static/food/chuan-jelly.jpg', name: '冰粉', price: 8, desc: '红糖、花生碎', monthSales: 90, group: '饮品' }
		]
	}
]

export const seedReviews: Review[] = [
	{ id: 'sr-lm-1', shopId: 'lamian', orderId: '', user: '周周', stars: 5, text: '汤很清，牛肉给了三片，面劲道。', tags: ['味道好', '分量足'], createdAt: 1762000000000, dish: '牛肉拉面' },
	{ id: 'sr-lm-2', shopId: 'lamian', orderId: '', user: '小林', stars: 4, text: '凉皮辣椒油有点咸，面没问题。', tags: ['送达快'], createdAt: 1761800000000, dish: '凉皮' },
	{ id: 'sr-hm-1', shopId: 'hmj', orderId: '', user: '阿北', stars: 5, text: '汤汁拌饭刚好，土豆给得多。', tags: ['味道好', '分量足'], createdAt: 1762100000000, dish: '黄焖鸡小份' },
	{ id: 'sr-hm-2', shopId: 'hmj', orderId: '', user: '苗苗', stars: 4, text: '大份确实多两块鸡，米饭够。', tags: ['包装好'], createdAt: 1761500000000, dish: '黄焖鸡大份' },
	{ id: 'sr-tea-1', shopId: 'tea', orderId: '', user: '小满', stars: 5, text: '按备注做成少冰半糖，茶味还在。', tags: ['味道好'], createdAt: 1762200000000, dish: '山茶乌龙' },
	{ id: 'sr-tea-2', shopId: 'tea', orderId: '', user: '陈晨', stars: 4, text: '杨枝甘露芒果是块状的，不是酱。', tags: ['分量足'], createdAt: 1761600000000, dish: '杨枝甘露' },
	{ id: 'sr-bbq-1', shopId: 'bbq', orderId: '', user: '老韩', stars: 4, text: '羊肉串不膻，送到还有一点热。', tags: ['味道好', '送达快'], createdAt: 1761900000000, dish: '羊肉串' },
	{ id: 'sr-jz-1', shopId: 'jiaozi', orderId: '', user: '苏苏', stars: 5, text: '皮薄，醋和辣油分开放了。', tags: ['味道好', '包装好'], createdAt: 1761700000000, dish: '猪肉白菜水饺' },
	{ id: 'sr-ch-1', shopId: 'chuan', orderId: '', user: '大刘', stars: 5, text: '麻婆豆腐下饭，花椒能吃出来。', tags: ['味道好'], createdAt: 1761400000000, dish: '麻婆豆腐' },
	{ id: 'sr-ch-2', shopId: 'chuan', orderId: '', user: '何何', stars: 3, text: '写了微辣还是有点麻，下次再备注一次。', tags: [], createdAt: 1761200000000, dish: '鱼香肉丝' }
]

export function dishImage(dishId: string): string {
	for (let i = 0; i < shops.length; i++) {
		const dishes = shops[i].dishes
		for (let j = 0; j < dishes.length; j++) {
			if (dishes[j].id === dishId) return dishes[j].image
		}
	}
	return ''
}

export function findShop(id: string): Shop | null {
	for (let i = 0; i < shops.length; i++) {
		if (shops[i].id === id) return shops[i]
	}
	return null
}
