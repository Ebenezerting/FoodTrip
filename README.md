# 饭途

饭途是一个放在本机里的外卖演示。商家、地址、红包、吃货豆、零钱和订单都写在这台设备上。支付、骑手、退款和发票只走模拟流程，不会产生真实交易。

底部只有三个入口：首页、订单、我的。登录验证码固定是 `1234`，默认已经登录。用 HBuilderX 打开项目，运行到浏览器即可查看。

## 首页

首页按当前地址列出附近商家。可以搜索、按品类进入、切换排序，也能按配送费、时间和满减筛选。底部购物条会带上当前这家店的件数和金额。

![首页](docs/screenshots/01-home.png)

搜索页保留热门词，输入后同时找店和菜。

![搜索](docs/screenshots/02-search.png)

从频道进来会看到这一类正在营业的店。

![分类](docs/screenshots/03-category.png)

## 点餐

店铺页可以领券、看会员价、选规格，并在点餐、评价、商家之间切换。会员有效期内，标价高于 1 元的菜每件减 1 元。

![店铺](docs/screenshots/04-shop.png)

菜品页展示月售、规格和会员价，确认后加入当前这家店的购物车。

![商品](docs/screenshots/05-dish.png)

购物车一次只留一家店。金额会先扣店铺满减和会员优惠，再加配送费。

![购物车](docs/screenshots/06-cart.png)

## 结算与支付

确认订单时可以选择外卖或到店自取、送达时间、餐具、备注和发票。红包、吃货卡、吃货豆、礼品卡和零钱都在这里选用，支付成功后才真正扣掉。

![确认订单](docs/screenshots/07-confirm.png)

支付页只做模拟确认，不会产生真实扣款。

![支付](docs/screenshots/08-pay.png)

## 订单

订单按全部、待支付、进行中、待评价、退款、已取消分开。列表里能去支付、评价，或再来一单。

![订单](docs/screenshots/09-orders.png)

订单详情里有配送进度、地图、骑手电话和费用明细。进行中的订单可以催单；已接单之前可以取消，红包和已扣的本机资产会退回。

![订单详情](docs/screenshots/10-detail.png)

退款只记录在本机。选一个原因提交后，订单进入退款中，完成退款时把红包和已扣资产退回。

![申请退款](docs/screenshots/11-refund.png)

## 我的

我的页集中了会员、吃货卡、吃货豆、红包、订单入口和钱包。借钱固定显示「暂无」，本地版不提供借贷，也不会收集资料。

![我的](docs/screenshots/12-mine.png)

会员在有效期内享受每件减 1 元、送达后吃货豆加倍，也可以领一张免配送券。

![会员特权](docs/screenshots/13-vip.png)

超级吃货卡按张放进卡包。领取 20 张、12 张或 9 张后，结算时每单可以用 1 张，减 5 元。领取只记在本机，不扣款。

![超级吃货卡](docs/screenshots/14-card.png)

吃货豆每天可以领 5 个。满 100 个在结算时抵 1 元。订单变成已送达后，按实付金额记豆，会员双倍。

![吃货豆](docs/screenshots/15-beans.png)

钱包里的零钱和礼品卡都能在结算时抵扣，不能提现。

![我的钱包](docs/screenshots/16-wallet.png)

## 消息、客服和发票

消息列表里有红包、配送和食安提醒。支付、配送、取消和退款也会各写一条本机通知，点进去可以看全文。

![消息](docs/screenshots/17-message.png)

客服页在会员有效期内标出会员专属。可以按某一单把问题记到本机意见反馈。页面上的电话是演示号码，不会真正接通。

![客服与帮助](docs/screenshots/18-service.png)

发票抬头保存在本机。需要发票的订单会出现在开票记录里，这里不会真的开票。

![发票抬头](docs/screenshots/19-invoice.png)

## 商家、地址和账户

商家信息页有地址、电话、营业时间和店内图片。这是演示档案，不展示真实许可证编号。

![商家信息](docs/screenshots/20-license.png)

红包卡券列出未使用的券，也可以用兑换码。`饭途5` 是满 20 减 5，`饭途8` 是满 30 减 8，每个码只能用一次。

![红包卡券](docs/screenshots/21-coupon.png)

![兑换红包](docs/screenshots/27-redeem.png)

地址按当前城市管理。默认有家和公司两个地址，也可以新增、改默认和重新定位。

![选择收货地址](docs/screenshots/22-address.png)

设置里可以改昵称和手机号，进入意见反馈、关于饭途，或清空本机数据。

![设置](docs/screenshots/23-settings.png)

![意见反馈](docs/screenshots/26-feedback.png)

![关于饭途](docs/screenshots/24-about.png)

退出后可以用手机号重新登录，验证码是 `1234`。

![登录](docs/screenshots/25-login.png)

收藏和评价从店铺、订单里累积。还没收藏时会看到空状态。

![我的收藏](docs/screenshots/28-favorite.png)

![我的评价](docs/screenshots/29-reviews.png)
