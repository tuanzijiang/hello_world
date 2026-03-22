import { useState } from 'react'

// 模拟商品数据
const mockCategories = [
  { id: 1, name: '水果鲜花', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=fresh%20fruits%20and%20flowers%20icon&image_size=square' },
  { id: 2, name: '蔬菜豆制品', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=fresh%20vegetables%20and%20tofu%20icon&image_size=square' },
  { id: 3, name: '肉禽蛋品', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=meat%20poultry%20and%20eggs%20icon&image_size=square' },
  { id: 4, name: '海鲜水产', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=seafood%20and%20aquatic%20products%20icon&image_size=square' },
  { id: 5, name: '乳品烘焙', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=dairy%20and%20baked%20goods%20icon&image_size=square' },
  { id: 6, name: '餐饮熟食', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=prepared%20food%20and%20cooked%20meals%20icon&image_size=square' },
  { id: 7, name: '快手菜面点', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=quick%20cooking%20dishes%20and%20pastries%20icon&image_size=square' },
  { id: 8, name: '酒水饮料', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=alcoholic%20drinks%20and%20beverages%20icon&image_size=square' },
  { id: 9, name: '零食冰淇淋', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=snacks%20and%20ice%20cream%20icon&image_size=square' },
  { id: 10, name: '粮油调味', icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=cooking%20oil%20and%20seasoning%20icon&image_size=square' },
]

const mockPromotions = [
  {
    id: 1,
    title: '新人专享券',
    subtitle: '55元券包',
    coupons: [
      { id: 1, value: '¥10', status: '待解锁', label: '新人专享' },
      { id: 2, value: '¥15', status: '待解锁', label: '新人专享' },
      { id: 3, value: '¥10', status: '待解锁', label: '新人专享' },
      { id: 4, value: '¥20', status: '待解锁', label: '新人专享' },
    ]
  },
  {
    id: 2,
    title: '疯狂周末',
    subtitle: '满199减100元',
    image: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=grocery%20promotion%20banner%20with%20food%20items&image_size=landscape_16_9'
  }
]

const mockProducts = [
  {
    id: 1,
    name: '尝鲜群',
    icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=group%20buy%20fresh%20produce%20icon&image_size=square'
  },
  {
    id: 2,
    name: '烧烤露营',
    icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=barbecue%20and%20camping%20supplies%20icon&image_size=square'
  },
  {
    id: 3,
    name: '自有品牌',
    icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=private%20label%20grocery%20brand%20icon&image_size=square'
  },
  {
    id: 4,
    name: '厨卫百货',
    icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=kitchen%20and%20bathroom%20supplies%20icon&image_size=square'
  },
  {
    id: 5,
    name: '生活服务',
    icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=life%20services%20icon&image_size=square'
  },
  {
    id: 6,
    name: '美妆',
    icon: 'https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=beauty%20and%20cosmetics%20icon&image_size=square'
  }
]

const ProductPage = () => {
  const [activeTab, setActiveTab] = useState('分类')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航栏 */}
      <header className="bg-red-500 text-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">万科城花新园</span>
            </div>
            <div className="text-sm">天空万科广场店起送路</div>
          </div>
          <div className="flex items-center space-x-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7l5 5 5-5M8 12l5 5 5-5M8 17l5 5 5-5" />
            </svg>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
        
        {/* 搜索栏 */}
        <div className="container mx-auto px-4 pb-3">
          <div className="bg-white rounded-full flex items-center px-4 py-2">
            <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="初轻春距近-踏青好物满49减10"
              className="flex-1 text-sm text-gray-600 focus:outline-none"
            />
            <button className="bg-red-500 text-white px-4 py-1 rounded-full text-sm">
              搜索
            </button>
          </div>
        </div>
        
        {/* 配送信息 */}
        <div className="container mx-auto px-4 pb-2 flex items-center text-xs">
          <div className="flex items-center mr-4">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            最快30分钟达
          </div>
          <div className="flex items-center mr-4">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5z" clipRule="evenodd" />
            </svg>
            盒马自营
          </div>
          <div className="flex items-center">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v11a3 3 0 106 0V6a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-15a2 2 0 012-2h1a2 2 0 110 4h-1a2 2 0 01-2-2zM3 7a1 1 0 011-1h1a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            前三单免运费
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="container mx-auto px-4 py-4">
        {/* 新人专享券 */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-gray-900">{mockPromotions[0].title}</h2>
            <span className="text-sm text-gray-500">{mockPromotions[0].subtitle}</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {mockPromotions[0].coupons.map(coupon => (
              <div key={coupon.id} className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="text-red-500 font-bold text-lg mb-1">{coupon.value}</div>
                <div className="text-xs text-gray-500 mb-1">{coupon.status}</div>
                <div className="text-xs text-white bg-red-500 rounded-full py-0.5">{coupon.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <button className="w-full bg-red-500 text-white py-2 rounded-lg font-medium">
              立即领取
            </button>
          </div>
        </div>

        {/* 分类导航 */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          {mockCategories.map(category => (
            <div key={category.id} className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-1 overflow-hidden">
                <img src={category.icon} alt={category.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs text-gray-700">{category.name}</span>
            </div>
          ))}
        </div>

        {/* 商品推荐 */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {mockProducts.map(product => (
            <div key={product.id} className="flex flex-col items-center">
              <div className="w-full aspect-square rounded-lg bg-gray-100 flex items-center justify-center mb-1 overflow-hidden">
                <img src={product.icon} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs text-gray-700">{product.name}</span>
            </div>
          ))}
        </div>

        {/* 促销活动 */}
        <div className="mb-6">
          <div className="relative rounded-lg overflow-hidden">
            <img 
              src={mockPromotions[1].image} 
              alt={mockPromotions[1].title} 
              className="w-full h-40 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex flex-col justify-center px-6">
              <h3 className="text-white text-xl font-bold mb-1">{mockPromotions[1].title}</h3>
              <p className="text-white text-sm mb-3">{mockPromotions[1].subtitle}</p>
              <button className="w-16 bg-yellow-400 text-white py-1 rounded-full text-sm font-medium flex items-center justify-center">
                GO
              </button>
            </div>
          </div>
        </div>

        {/* 底部推荐 */}
        <div className="grid grid-cols-3 gap-4 mb-20">
          <div className="bg-orange-50 rounded-lg p-3 text-center">
            <h4 className="text-sm font-medium text-orange-500 mb-1">晚间清仓</h4>
            <p className="text-xs text-gray-500">低至5折</p>
            <p className="text-xs text-gray-400">限时限量 每晚捡漏</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <h4 className="text-sm font-medium text-green-500 mb-1">尝新盒子</h4>
            <p className="text-xs text-gray-500">又上新啦！</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <h4 className="text-sm font-medium text-blue-500 mb-1">健康之选</h4>
            <p className="text-xs text-gray-500">安心之选</p>
          </div>
        </div>
      </main>

      {/* 底部导航栏 */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10">
        <div className="grid grid-cols-5 gap-1">
          {['分类', '盒马小镇', '购物车', '我的'].map((item, index) => (
            <button
              key={index}
              className={`flex flex-col items-center py-2 ${activeTab === item ? 'text-red-500' : 'text-gray-500'}`}
              onClick={() => setActiveTab(item)}
            >
              <svg className="w-5 h-5 mb-1" fill="currentColor" viewBox="0 0 20 20">
                {index === 0 && (
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
                )}
                {index === 1 && (
                  <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5.75a.75.75 0 01-.75.75h-3.5a.75.75 0 010-1.5h3.5a.75.75 0 01.75.75zM8 10a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5A.75.75 0 018 10zm0 2.5a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75z" clipRule="evenodd" />
                )}
                {index === 2 && (
                  <path d="M7 1a1 1 0 000 2h6a1 1 0 100-2H7zM4 4a1 1 0 011-1h10a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V4zm2 6a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H7a1 1 0 01-1-1v-6zM10 11a2 2 0 100 4 2 2 0 000-4z" />
                )}
                {index === 3 && (
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                )}
              </svg>
              <span className="text-xs">{item}</span>
            </button>
          ))}
        </div>
      </footer>
    </div>
  )
}

export default ProductPage