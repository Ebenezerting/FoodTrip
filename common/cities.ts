export type CityItem = {
	name: string
	py: string
	letter: string
}

export type CityGroup = {
	letter: string
	cities: CityItem[]
}

const seeds: Array<{ name: string, py: string }> = [
	{ name: '阿坝县', py: 'aba ab' },
	{ name: '阿克苏市', py: 'akesu aks' },
	{ name: '阿拉善盟', py: 'alashan als' },
	{ name: '安庆市', py: 'anqing aq' },
	{ name: '安阳市', py: 'anyang ay' },
	{ name: '鞍山市', py: 'anshan as' },
	{ name: '澳门', py: 'aomen am' },
	{ name: '北京市', py: 'beijing bj' },
	{ name: '保定市', py: 'baoding bd' },
	{ name: '包头市', py: 'baotou bt' },
	{ name: '蚌埠市', py: 'bengbu bb' },
	{ name: '北海市', py: 'beihai bh' },
	{ name: '成都市', py: 'chengdu cd' },
	{ name: '重庆市', py: 'chongqing cq' },
	{ name: '长沙市', py: 'changsha cs' },
	{ name: '长春市', py: 'changchun cc' },
	{ name: '常州市', py: 'changzhou cz' },
	{ name: '沧州市', py: 'cangzhou caz' },
	{ name: '大连市', py: 'dalian dl' },
	{ name: '东莞市', py: 'dongguan dg' },
	{ name: '大同市', py: 'datong dt' },
	{ name: '德州市', py: 'dezhou dz' },
	{ name: '鄂尔多斯市', py: 'eerduosi eeds' },
	{ name: '恩施市', py: 'enshi es' },
	{ name: '福州市', py: 'fuzhou fz' },
	{ name: '佛山市', py: 'foshan fs' },
	{ name: '抚顺市', py: 'fushun fsh' },
	{ name: '阜阳市', py: 'fuyang fy' },
	{ name: '广州市', py: 'guangzhou gz' },
	{ name: '贵阳市', py: 'guiyang gy' },
	{ name: '桂林市', py: 'guilin gl' },
	{ name: '赣州市', py: 'ganzhou ganz' },
	{ name: '杭州市', py: 'hangzhou hz' },
	{ name: '哈尔滨市', py: 'haerbin heb' },
	{ name: '合肥市', py: 'hefei hf' },
	{ name: '海口市', py: 'haikou hk' },
	{ name: '呼和浩特市', py: 'huhehaote hhht' },
	{ name: '惠州市', py: 'huizhou huiz' },
	{ name: '邯郸市', py: 'handan hd' },
	{ name: '济南市', py: 'jinan jn' },
	{ name: '嘉兴市', py: 'jiaxing jx' },
	{ name: '金华市', py: 'jinhua jh' },
	{ name: '吉林市', py: 'jilin jl' },
	{ name: '九江市', py: 'jiujiang jj' },
	{ name: '昆明市', py: 'kunming km' },
	{ name: '开封市', py: 'kaifeng kf' },
	{ name: '喀什市', py: 'kashi ks' },
	{ name: '兰州市', py: 'lanzhou lz' },
	{ name: '拉萨市', py: 'lasa ls' },
	{ name: '洛阳市', py: 'luoyang ly' },
	{ name: '廊坊市', py: 'langfang lf' },
	{ name: '柳州市', py: 'liuzhou liuz' },
	{ name: '绵阳市', py: 'mianyang my' },
	{ name: '牡丹江市', py: 'mudanjiang mdj' },
	{ name: '马鞍山市', py: 'maanshan mas' },
	{ name: '南京市', py: 'nanjing nj' },
	{ name: '宁波市', py: 'ningbo nb' },
	{ name: '南宁市', py: 'nanning nn' },
	{ name: '南昌市', py: 'nanchang nc' },
	{ name: '南通市', py: 'nantong nt' },
	{ name: '平顶山市', py: 'pingdingshan pds' },
	{ name: '莆田市', py: 'putian pt' },
	{ name: '青岛市', py: 'qingdao qd' },
	{ name: '泉州市', py: 'quanzhou qz' },
	{ name: '秦皇岛市', py: 'qinhuangdao qhd' },
	{ name: '日照市', py: 'rizhao rz' },
	{ name: '上海市', py: 'shanghai sh' },
	{ name: '深圳市', py: 'shenzhen sz' },
	{ name: '苏州市', py: 'suzhou suz' },
	{ name: '沈阳市', py: 'shenyang sy' },
	{ name: '石家庄市', py: 'shijiazhuang sjz' },
	{ name: '三亚市', py: 'sanya sya' },
	{ name: '绍兴市', py: 'shaoxing sx' },
	{ name: '天津市', py: 'tianjin tj' },
	{ name: '太原市', py: 'taiyuan ty' },
	{ name: '唐山市', py: 'tangshan ts' },
	{ name: '台州市', py: 'taizhou taz' },
	{ name: '武汉市', py: 'wuhan wh' },
	{ name: '无锡市', py: 'wuxi wx' },
	{ name: '温州市', py: 'wenzhou wz' },
	{ name: '乌鲁木齐市', py: 'wulumuqi wlmq' },
	{ name: '威海市', py: 'weihai weh' },
	{ name: '西安市', py: 'xian xa' },
	{ name: '厦门市', py: 'xiamen xm' },
	{ name: '西宁市', py: 'xining xn' },
	{ name: '徐州市', py: 'xuzhou xz' },
	{ name: '烟台市', py: 'yantai yt' },
	{ name: '银川市', py: 'yinchuan yc' },
	{ name: '扬州市', py: 'yangzhou yz' },
	{ name: '宜昌市', py: 'yichang yich' },
	{ name: '义乌市', py: 'yiwu yw' },
	{ name: '郑州市', py: 'zhengzhou zz' },
	{ name: '珠海市', py: 'zhuhai zh' },
	{ name: '中山市', py: 'zhongshan zs' },
	{ name: '镇江市', py: 'zhenjiang zj' },
	{ name: '张家界市', py: 'zhangjiajie zjj' }
]

export const hotCities: string[] = ['上海市', '杭州市', '北京市', '常州市', '天津市', '南京市', '武汉市', '苏州市', '福州市']

export const indexLetters: string[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'W', 'X', 'Y', 'Z']

export const cityGroups: CityGroup[] = buildGroups()

function buildGroups(): CityGroup[] {
	const groups: CityGroup[] = []
	for (let i = 0; i < seeds.length; i++) {
		const seed = seeds[i]
		const letter = seed.py.charAt(0).toUpperCase()
		const item: CityItem = { name: seed.name, py: seed.py, letter: letter }
		let group: CityGroup | null = null
		for (let j = 0; j < groups.length; j++) {
			if (groups[j].letter === letter) group = groups[j]
		}
		if (group == null) {
			group = { letter: letter, cities: [] }
			groups.push(group)
		}
		group.cities.push(item)
	}
	groups.sort((a, b) => (a.letter < b.letter ? -1 : 1))
	return groups
}

export function cityLabel(name: string): string {
	if (name.endsWith('市')) return name.slice(0, name.length - 1)
	return name
}
