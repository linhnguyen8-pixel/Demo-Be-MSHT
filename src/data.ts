/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, ToppingOption, PromoCode } from './types';

export const TOPPING_OPTIONS: ToppingOption[] = [
  { id: 't1', name: 'Trân châu trắng', price: 10000 },
  { id: 't2', name: 'Thạch đào giòn', price: 10000 },
  { id: 't3', name: 'Đào miếng (3 lát)', price: 15000 },
  { id: 't4', name: 'Hạt sen thơm', price: 15000 },
  { id: 't5', name: 'Kem phô mai (Cheese Foam)', price: 15000 },
];

export const PRODUCTS: Product[] = [
  // Cà phê
  {
    id: 'p1',
    name: 'Cà Phê Sữa Đá Kim Cương',
    description: 'Cà phê Espresso Robusta hảo hạng đậm vị pha phin truyền thống kết hợp sữa đặc béo ngậy.',
    price: 39000,
    originalPrice: 45000,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
    categoryLabel: 'Cà phê',
    rating: 4.8,
    popular: true,
    toppings: [TOPPING_OPTIONS[0], TOPPING_OPTIONS[4]],
    shopName: 'The Coffee House - Trần Quang Khải',
    shopLogo: '🍊'
  },
  {
    id: 'p2',
    name: 'Đường Đen Marble Latte',
    description: 'Sự hòa quyện tuyệt vời giữa vị đắng của Espresso và sữa tươi trân châu đường đen ngọt thanh.',
    price: 49000,
    image: 'https://images.unsplash.com/photo-1595434066389-010d8a9e144d?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
    categoryLabel: 'Cà phê',
    rating: 4.6,
    popular: false,
    toppings: [TOPPING_OPTIONS[0]],
    shopName: 'The Coffee House - Trần Quang Khải',
    shopLogo: '🍊'
  },
  {
    id: 'p6',
    name: 'Freeze Trà Xanh Highlands',
    description: 'Trà xanh thượng hạng từ cao nguyên Việt Nam kết hợp thạch trà xanh giòn dai, đá xay mát lạnh phủ kem béo.',
    price: 59000,
    originalPrice: 65000,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop',
    category: 'coffee',
    categoryLabel: 'Cà phê',
    rating: 4.8,
    popular: true,
    toppings: [TOPPING_OPTIONS[0], TOPPING_OPTIONS[4]],
    shopName: 'Highlands Coffee - Hàm Nghi',
    shopLogo: '☕'
  },

  // Trà sữa
  {
    id: 'p3',
    name: 'Trà Sữa Phúc Long',
    description: 'Trà ô long thượng hạng ủ lạnh, kết hợp sữa béo ngậy chuẩn vị Phúc Long nức tiếng Sài Gòn.',
    price: 50000,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop',
    category: 'milktea',
    categoryLabel: 'Trà sữa',
    rating: 4.9,
    popular: true,
    toppings: [TOPPING_OPTIONS[0]],
    shopName: 'Phúc Long Coffee & Tea',
    shopLogo: '🍃'
  },
  {
    id: 'p8',
    name: 'Trà Sữa Chôm Chôm Katinat',
    description: 'Trà sữa đậm đà ngậy béo hương nhài thanh tao, kết hợp cùng topping chôm chôm tươi giòn ngọt lịm ngọt thanh.',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop',
    category: 'milktea',
    categoryLabel: 'Trà sữa',
    rating: 4.8,
    popular: true,
    toppings: [TOPPING_OPTIONS[0]],
    shopName: 'Katinat Saigon Kafe - Lý Tự Trọng',
    shopLogo: '🏺'
  },

  // Trà Trái Cây
  {
    id: 'p4',
    name: 'Trà Đào Cam Sả Signature',
    description: 'Vị trà đào thanh ngọt đậm đà, kết hợp với vị chua dịu của cam tươi và hương thơm nồng nàn đặc trưng của sả.',
    price: 49000,
    originalPrice: 55000,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=600&auto=format&fit=crop',
    category: 'tea',
    categoryLabel: 'Trà trái cây',
    rating: 4.9,
    popular: true,
    toppings: [TOPPING_OPTIONS[1], TOPPING_OPTIONS[2]],
    shopName: 'The Coffee House - Trần Quang Khải',
    shopLogo: '🍊'
  },
  {
    id: 'p5',
    name: 'Trà Thiết Quan Âm Đào Tây Bắc',
    description: 'Nền trà Oolong thơm ngát kết hợp cùng những miếng đào chín mọng giòn sần sật béo thanh ngọt mát.',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=600&auto=format&fit=crop',
    category: 'tea',
    categoryLabel: 'Trà trái cây',
    rating: 4.7,
    popular: true,
    toppings: [TOPPING_OPTIONS[1], TOPPING_OPTIONS[2], TOPPING_OPTIONS[4]],
    shopName: 'Phúc Long Coffee & Tea',
    shopLogo: '🍃'
  },
  {
    id: 'p7',
    name: 'Trà Sen Vàng Highlands',
    description: 'Trà Oolong thanh tao kết hợp hạt sen tươi thơm bùi, củ năng giòn rụm và lớp kem sữa béo ngậy.',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=600&auto=format&fit=crop',
    category: 'tea',
    categoryLabel: 'Trà trái cây',
    rating: 4.9,
    popular: true,
    toppings: [TOPPING_OPTIONS[3]],
    shopName: 'Highlands Coffee - Hàm Nghi',
    shopLogo: '☕'
  },
  {
    id: 'p11',
    name: 'Trà Đào Hồng Đài Katinat',
    description: 'Hương vị trà đào chua ngọt mát lành từ hoa Atiso đỏ thanh mát phối hợp mứt đào giòn dai.',
    price: 59000,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=600&auto=format&fit=crop',
    category: 'tea',
    categoryLabel: 'Trà trái cây',
    rating: 4.7,
    popular: false,
    toppings: [TOPPING_OPTIONS[1]],
    shopName: 'Katinat Saigon Kafe - Lý Tự Trọng',
    shopLogo: '🏺'
  },

  // Cơm
  {
    id: 'p14',
    name: 'Cơm Tấm Sườn Bì Chả Đặc Biệt',
    description: 'Cơm tấm dẻo thơm nức, sườn cốt lết ướp mật ong nướng than hoa cháy cạnh cực đậm vị, kèm bì thính vàng óng và chả trứng chưng.',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop',
    category: 'rice',
    categoryLabel: 'Cơm',
    rating: 4.8,
    popular: true,
    toppings: [],
    shopName: 'Cơm Tấm Sài Gòn 1989',
    shopLogo: '🍛'
  },

  // Phở & Mì
  {
    id: 'p15',
    name: 'Phở Bò Tái Lăn Hà Nội',
    description: 'Nước dùng ninh xương bò trong 18 giờ béo ngậy ngọt lịm thơm mùi gừng hành nướng, bánh phở mỏng mềm dẻo cùng thịt bò xào tái lăn xèo xèo.',
    price: 60000,
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=600&auto=format&fit=crop',
    category: 'noodle',
    categoryLabel: 'Phở & Mì',
    rating: 4.9,
    popular: false,
    toppings: [],
    shopName: 'Phở Bò Gia Truyền Lý Quốc Sư',
    shopLogo: '🍜'
  },
  {
    id: 'p13',
    name: 'Bún Chả Đặc Biệt Hà Nội',
    description: 'Suất bún chả đầy đặn với chả băm nướng than hoa thơm lừng, thịt dải nướng vàng óng, nem rán giòn rụm và đu đủ giòn ngọt.',
    price: 65000,
    originalPrice: 75000,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=600&auto=format&fit=crop',
    category: 'noodle',
    categoryLabel: 'Phở & Mì',
    rating: 4.9,
    popular: true,
    toppings: [],
    shopName: 'Bún Chả Hà Nội Cô Giang',
    shopLogo: '🥢'
  },

  // Bánh mì
  {
    id: 'p9',
    name: 'Bánh Mì Chà Bông Phô Mai',
    description: 'Bánh mì nướng nóng hổi kẹp nhân phô mai chảy béo ngậy mằn mặn thơm lừng phủ đầy chà bông heo.',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop',
    category: 'bread',
    categoryLabel: 'Bánh mì',
    rating: 4.5,
    popular: false,
    toppings: [],
    shopName: 'The Coffee House - Trần Quang Khải',
    shopLogo: '🍊'
  },

  // Gà rán & Ăn vặt
  {
    id: 'p12',
    name: 'Combo Gà Rán Giòn Cay KFC',
    description: '2 miếng Gà giòn cay thơm nức mũi, kèm khoai tây chiên giòn rụm và sốt tương cà đậm vị Mỹ.',
    price: 79000,
    originalPrice: 99000,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=600&auto=format&fit=crop',
    category: 'chicken',
    categoryLabel: 'Gà rán & Ăn vặt',
    rating: 4.8,
    popular: true,
    toppings: [],
    shopName: 'KFC - Nguyễn Thái Học',
    shopLogo: '🍗'
  },
  {
    id: 'p10',
    name: 'Bánh Mì Phô Mai Tỏi Nướng',
    description: 'Bánh mì tỏi nướng phô mai béo ngậy thơm giòn rụm đậm vị tỏi tây phết bơ béo ngậy ngào ngạt.',
    price: 39000,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop',
    category: 'chicken',
    categoryLabel: 'Gà rán & Ăn vặt',
    rating: 4.6,
    popular: false,
    toppings: [],
    shopName: 'KFC - Nguyễn Thái Học',
    shopLogo: '🍗'
  }
];

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'TCH35',
    description: 'Giảm ngay 35,000đ cho đơn hàng từ 150,000đ trở lên.',
    discountValue: 35000,
    discountType: 'fixed',
    minOrderValue: 150000,
  },
  {
    code: 'FREEPLAY',
    description: 'Miễn phí giao hàng (giảm tối đa 20,000đ) cho đơn từ 60,000đ.',
    discountValue: 20000,
    discountType: 'fixed',
    minOrderValue: 60000,
  },
  {
    code: 'CHAOCTV',
    description: 'Giảm 10% tổng đơn cho khách hàng mua từ Link giới thiệu (Affiliate).',
    discountValue: 10,
    discountType: 'percentage',
    minOrderValue: 0,
  }
];

export const PROMO_BANNERS = [
  {
    id: 'b1',
    title: 'Hè Rực Rỡ - Mua 1 Tặng 1 Trà Đào',
    description: 'Nhập mã HETCH để được nhận thêm 1 ly trà đào cam sả size S.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop',
    tag: 'Đặc Quyền',
  },
  {
    id: 'b2',
    title: 'Chiến Thần Chia Sẻ - Nhận Hoa Hồng 10%',
    description: 'Chia sẻ link affiliate các đồ uống yêu thích của bạn, nhận hoa hồng ngay khi bạn bè mua thành công!',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
    tag: 'Kiếm Tiền',
  },
  {
    id: 'b3',
    title: 'Cà Phê Sữa Đá Giao Tốc Hành 15 Phút',
    description: 'Cam kết giao hàng đúng giờ, cà phê luôn lạnh và đá chưa tan.',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1200&auto=format&fit=crop',
    tag: 'Giao Nhanh',
  }
];

export const SIMULATED_STORES = [
  { id: 's1', name: 'Phúc Long Coffee & Tea - 180 Trần Quang Khải, Q.1, HCM', distance: '0.8 km' },
  { id: 's2', name: 'KFC - 12 Nguyễn Thái Học, Quận 1, HCM', distance: '1.2 km' },
  { id: 's3', name: 'Bún Chả Hà Nội Cô Giang - 15 Cô Giang, Q.1, HCM', distance: '1.5 km' },
  { id: 's4', name: 'Cơm Tấm Sài Gòn 1989 - 45 Nguyễn Huệ, Q.1, HCM', distance: '2.1 km' },
  { id: 's5', name: 'Phở Bò Gia Truyền Lý Quốc Sư - 12 Trần Hưng Đạo, Hoàn Kiếm, HN', distance: '3.0 km' },
];
