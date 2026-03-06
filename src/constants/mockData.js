
export const MOCK_USERS = {
  buyers: [
    {
      id: 1, name: "Nguyễn Thị Thu Hương", email: "huong.nguyen@email.com", phone: "0901234567",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=300&auto=compress",
      role: "buyer",
      address: { street: "123 Nguyễn Văn Cừ", ward: "Phường 2", district: "Quận 5", city: "TP.HCM" },
      birthday: "1998-03-15", gender: "female"
    },
    {
      id: 2, name: "Ngô Hằng", email: "hang.ngo@email.com", phone: "0907654321",
      avatar: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?w=300&auto=compress",
      role: "buyer",
      address: { street: "45 Lê Duẩn", ward: "Phường Hải Châu", district: "Quận Hải Châu", city: "Đà Nẵng" },
      birthday: "2002-07-22", gender: "female"
    }
  ],
  sellers: [
    {
      id: 101, shopName: "Minh Anh Style", ownerName: "Bích Nhân",
      email: "minhanh.style@email.com", phone: "0912345678",
      avatar: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?w=300&auto=compress",
      coverImage: "https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg?w=1200&auto=compress",
      description: "Chuyên cho thuê váy dạ hội, áo dài cao cấp tại Hà Nội",
      address: { street: "78 Nguyễn Khang", ward: "Phường Yên Hòa", district: "Quận Cầu Giấy", city: "Hà Nội" },
      rating: 4.8, totalReviews: 123, joinedDate: "2023-01-15", status: "active"
    },
    {
      id: 102, shopName: "Cosplay Factory", ownerName: "Trần Văn Nam",
      email: "cosplay.factory@email.com", phone: "0923456789",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=300&auto=compress",
      coverImage: "https://images.pexels.com/photos/2395257/pexels-photo-2395257.jpeg?w=1200&auto=compress",
      description: "Cho thuê cosplay các nhân vật anime, game nổi tiếng",
      address: { street: "123 Bạch Đằng", ward: "Phường 15", district: "Quận Bình Thạnh", city: "TP.HCM" },
      rating: 4.9, totalReviews: 89, joinedDate: "2023-06-20", status: "active"
    }
  ],
  admins: [{ id: 1001, name: "Admin System", email: "admin@thuetrangphuc.com", role: "super_admin" }]
};

export const MOCK_PRODUCTS = {
  dresses: [
    {
      id: "P001", name: "Đầm dạ hội đỏ sang trọng",
      shopId: 101, shopName: "Minh Anh Style",
      category: "dress", subCategory: "evening", gender: "female",
      description: "Đầm dạ hội màu đỏ quyến rũ, chất liệu lụa cao cấp, phù hợp cho các buổi tiệc tất niên, đám cưới",
      price: 500000, deposit: 30, cleaningFee: 50000,
      images: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDsoxcPZmzqIUsBqmpZC9kIGCaX5EXJeuy_0wDWLvtGui2rs58nYyS_rz_sJirtODi1eWElMk7q9kkn91ull5m2tHVoHWW85Vvbs3bLTxRiUhlk18N17jCfuU8PtD5LolSrt8I9Z-cRVeQsbG7RVX55CRRYgclE60FtR3Fu7UM4JZiNAXvdRQ8qJ-pnoSqgbrz7-L7YpOlRdlhebWdJu1VXzG2_x5jcyE-EfgN8RLW4tFHH0ytJR0lwusAq4kBu_aVwEGky8zfA",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDJDehXFkhhIQqKle0yjeffN3CSbkig_pAMNpl6Ov_iAyCvrayGxFJx6XFhARpGsiJo0LvPWLpf9c0Y3LgyZXmqZDdvcbe0AmY0lUbKlbMd37wwHhwnB2Hn0W0I3nMMitCuO_HJivk3ySyrk05aMid28MGPPm85ywdoJSxJeq6pfzUbr2RY2dWcjHGG6yGJK77ioNix9DMYo6NkjJZwqt3MkI2Le0N27rAxPbW9H_CI-6numbr8IxeL8lYR7A68uEC-mri1Sw1O"
      ],
      sizes: [
        { size: "S", available: true }, { size: "M", available: true },
        { size: "L", available: true }, { size: "XL", available: false }
      ],
      colors: ["đỏ", "đen", "trắng"], material: "lụa", style: "sang trọng",
      occasion: ["tất niên", "đám cưới", "dạ tiệc"],
      accessories: [
        { name: "Bộ trang sức bạc Ý", price: 50000, included: false },
        { name: "Giày cao gót ánh bạc", price: 100000, included: false }
      ],
      rating: 4.8, totalReviews: 45, views: 1234, available: true, isHot: true, isNew: false,
      createdAt: "2024-01-10"
    },
    {
      id: "P002", name: "Váy đen cổ điển thanh lịch",
      shopId: 101, shopName: "Minh Anh Style",
      category: "dress", subCategory: "classic", gender: "female",
      description: "Váy đen cổ điển, thiết kế tối giản nhưng sang trọng, phù hợp cho nhiều sự kiện",
      price: 450000, deposit: 30, cleaningFee: 50000,
      images: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDxPKqLNFg5wjxwE54X78Bg42tA6-rBsYUdlGj8abAK6kVUHPdmb85nAYNzx6aj_xryTn8842FJs8kx29_AgexfNLVnPQi3Skhij8Rf9hic7LF3si97iK4IC5hpllXCVl8d3NRj03NAN0hX8HqZE2-ZM_8I6HoPYH4uRSdybwoy1hoZhvsZ0Ce_zJ9UWYlvDWQrodRzvoNgFZlABHcuT-9yB3YCJaeQTRpmr4AEYfgYSXcTaC8W4MSu0yaUGfYhB5YKZi1Tdwqd",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCVssaD-FZMXotzrc6tkZEYpCZqLcZDyALSowmryoLryowRNrcHCuzGCyjTUIO7o3Yqci0v3pv5THXxQFGzxwiRdoCSuCXGo6fwBeXFHTtFrxg0D2BwaJIzhj_M7gU7apMAkGoBSn4W6pQ2thRxWTUdp26LHl9Xv5jvKvUqAbQMEHo7Xu1n6rytw2ViW7xuYwj6GJcyN1Hhl9cY3s--5qTP3Tm00nL4ZrCi-E0r5fIYqZcREI7vAXer0lz3NapDZRXvfPxfhPlB"
      ],
      sizes: [
        { size: "S", available: true }, { size: "M", available: true },
        { size: "L", available: true }, { size: "XL", available: true }
      ],
      colors: ["đen"], material: "cotton, lụa cao cấp", style: "thanh lịch",
      occasion: ["công sở", "họp lớp", "phỏng vấn", "tiệc tối"],
      accessories: [
        { name: "Dây chuyền ngọc trai", price: 50000, included: false },
        { name: "Túi xách Clutch bạc", price: 80000, included: false }
      ],
      rating: 4.7, totalReviews: 48, views: 890, available: true, isHot: false, isNew: false,
      createdAt: "2024-01-15"
    },
    {
      id: "P003", name: "Áo dài lụa trắng dự tiệc",
      shopId: 101, shopName: "Minh Anh Style",
      category: "dress", subCategory: "aodai", gender: "female",
      description: "Áo dài lụa trắng tinh khôi hiện đại, phù hợp tiệc tốt nghiệp, chụp ảnh kỷ yếu",
      price: 550000, deposit: 30, cleaningFee: 50000,
      images: [
        "https://bizweb.dktcdn.net/100/236/196/products/b5ee05146bccbf92e6dd-1.jpg?v=1696475904633",
        "https://felywedding.com/wp-content/uploads/2025/05/ao-dai-lua-diem-buom-hoa-an-sac.jpg"
      ],
      sizes: [{ size: "S", available: true }, { size: "M", available: true }, { size: "L", available: false }],
      colors: ["trắng"], material: "lụa", style: "lãng mạn",
      occasion: ["tốt nghiệp", "chụp ảnh", "tiệc"],
      accessories: [],
      rating: 4.9, totalReviews: 28, views: 756, available: true, isHot: false, isNew: true,
      createdAt: "2024-01-20"
    },
    {
      id: "P004", name: "Đầm xanh emerald dạ hội",
      shopId: 101, shopName: "Minh Anh Style",
      category: "dress", subCategory: "evening", gender: "female",
      description: "Đầm lụa xanh emerald quyến rũ, cắt xẻ vai tinh tế, phù hợp tiệc gala, sự kiện sang trọng",
      price: 620000, deposit: 30, cleaningFee: 60000,
      images: [
        "https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg?w=600&auto=compress",
        "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?w=600&auto=compress"
      ],
      sizes: [
        { size: "S", available: true }, { size: "M", available: true },
        { size: "L", available: true }, { size: "XL", available: false }
      ],
      colors: ["xanh emerald"], material: "lụa satin", style: "quyến rũ",
      occasion: ["gala dinner", "dạ tiệc", "sự kiện"],
      accessories: [{ name: "Vòng tay vàng", price: 60000, included: false }],
      rating: 4.9, totalReviews: 34, views: 1102, available: true, isHot: true, isNew: false,
      createdAt: "2024-02-01"
    },
    {
      id: "P005", name: "Đầm sequin bạc dạ tiệc",
      shopId: 101, shopName: "Minh Anh Style",
      category: "dress", subCategory: "evening", gender: "female",
      description: "Đầm sequin kim tuyến bạc lấp lánh, thiết kế ôm dáng tôn đường cong",
      price: 700000, deposit: 30, cleaningFee: 70000,
      images: [
        "https://lh6.googleusercontent.com/proxy/WfGT_n9LBJa3vlVLMi4V65jaK0XPlThVRCuxtTE2xe4UXQ1KDe7JuFcRfDkrBDpwqZsYRXd7lBxGH0Ry4CeBK0Bcfky0IXW9y0uzuOjQvv1MzdPszpdrIO9ExXFnKS1kGiwUgLiWC0A",
        "https://vi.lunss.com/uploads/product/1/Y/1Y460/luxury-metallic-silver-sequin-prom-or-pageant-ball-gown-3.webp"
      ],
      sizes: [
        { size: "XS", available: true }, { size: "S", available: true },
        { size: "M", available: true }, { size: "L", available: false }
      ],
      colors: ["bạc", "vàng"], material: "sequin", style: "lấp lánh",
      occasion: ["prom night", "gala dinner", "sinh nhật"],
      accessories: [],
      rating: 4.6, totalReviews: 19, views: 643, available: true, isHot: false, isNew: true,
      createdAt: "2024-02-10"
    },
    {
      id: "P006", name: "Đầm hoa nhí xòe dự tiệc",
      shopId: 101, shopName: "Minh Anh Style",
      category: "dress", subCategory: "party", gender: "female",
      description: "Đầm hoa nhí xòe nhẹ nhàng, chân váy tutu nhiều lớp, phong cách cổ điển Pháp",
      price: 420000, deposit: 30, cleaningFee: 45000,
      images: [
        "https://cdn.kkfashion.vn/26534-large_default/dam-hoa-nhi-dang-xoe-nhe-phoi-dang-ten-kk163-10.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL2gR-o0dtQTyAejlky-U1zQWeSOMJpSRN8Q&s"
      ],
      sizes: [{ size: "S", available: true }, { size: "M", available: true }, { size: "L", available: true }],
      colors: ["hồng pastel", "trắng"], material: "chiffon", style: "ngọt ngào",
      occasion: ["sinh nhật", "hẹn hò", "cocktail party"],
      accessories: [],
      rating: 4.5, totalReviews: 22, views: 510, available: true, isHot: false, isNew: false,
      createdAt: "2024-02-15"
    },
    {
      id: "P007", name: "Đầm cúp ngực đỏ rượu prom",
      shopId: 101, shopName: "Minh Anh Style",
      category: "dress", subCategory: "evening", gender: "female",
      description: "Đầm cúp ngực màu đỏ rượu đuôi cá sang trọng, thiết kế dành riêng cho prom night",
      price: 750000, deposit: 35, cleaningFee: 75000,
      images: [
        "https://images.pexels.com/photos/3756345/pexels-photo-3756345.jpeg?w=600&auto=compress",
        "https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?w=600&auto=compress"
      ],
      sizes: [{ size: "S", available: true }, { size: "M", available: true }, { size: "L", available: false }],
      colors: ["đỏ rượu", "đen"], material: "velvet", style: "sang trọng",
      occasion: ["prom night", "gala dinner", "dạ tiệc"],
      accessories: [{ name: "Găng tay dài", price: 80000, included: false }],
      rating: 5.0, totalReviews: 15, views: 987, available: true, isHot: true, isNew: false,
      createdAt: "2024-03-01"
    },
    {
      id: "P008", name: "Váy midi ren trắng thanh lịch",
      shopId: 101, shopName: "Minh Anh Style",
      category: "dress", subCategory: "classic", gender: "female",
      description: "Váy midi ren trắng cổ V tay bồng nhẹ, thanh lịch phù hợp nhiều dịp",
      price: 480000, deposit: 30, cleaningFee: 50000,
      images: [
        "https://cdn.kkfashion.vn/33533-large_default/chan-vay-ren-trang-xep-ly-dang-dai-cv09-03.jpg",
        "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lw5kz4ebto7tc7"
      ],
      sizes: [
        { size: "S", available: true }, { size: "M", available: true },
        { size: "L", available: true }, { size: "XL", available: true }
      ],
      colors: ["trắng", "kem"], material: "ren cao cấp", style: "thanh lịch",
      occasion: ["tiệc cưới", "họp lớp", "chụp ảnh"],
      accessories: [],
      rating: 4.8, totalReviews: 37, views: 820, available: true, isHot: false, isNew: false,
      createdAt: "2024-02-20"
    }
  ],
  cosplay: [
    {
      id: "C001", name: "Đồ lolita maid đen",
      shopId: 102, shopName: "Cosplay Factory",
      category: "cosplay", subCategory: "lolita",
      character: "Maid Lolita", series: "Original", gender: "female",
      description: "Bộ Đồ Nàng Hầu Maid Đen Tạp Dề Trắng Kèm Nhiều Nơ, phong cách lolita Nhật Bản",
      price: 800000, deposit: 40, cleaningFee: 100000,
      images: [
        "https://i.bbcosplay.com/17973/lolita-den-chan-meo-5.jpg.webp",
        "https://i.bbcosplay.com/17972/maid-no-40.jpg.webp",
        "https://i.bbcosplay.com/17968/hau-gai-kieu-trung-hoa-51.jpg.webp"
      ],
      sizes: [
        { size: "S", available: true, height: "1m50-1m55", weight: "40-45kg" },
        { size: "M", available: true, height: "1m55-1m60", weight: "45-50kg" },
        { size: "L", available: true, height: "1m60-1m65", weight: "50-55kg" }
      ],
      accessories: [
        { name: "Tóc giả đen", included: true },
        { name: "Nơ headband", included: true },
        { name: "Tạp dề trắng", included: true },
        { name: "Giày mary jane", included: true }
      ],
      colors: ["đen trắng"], material: "polyester, cotton",
      occasion: ["cosplay festival", "sự kiện anime", "chụp ảnh"],
      rating: 4.9, totalReviews: 67, views: 2345, available: true, isHot: true, isNew: false,
      createdAt: "2024-01-05"
    },
    {
      id: "C002", name: "Tomioka Giyuu - Kimetsu No Yaiba",
      shopId: 102, shopName: "Cosplay Factory",
      category: "cosplay", subCategory: "anime",
      character: "Tomioka Giyuu", series: "Kimetsu No Yaiba", gender: "male",
      description: "Đồ Cosplay Tomioka Giyuu - Demon Slayer, haori đặc trưng và kiếm prop",
      price: 650000, deposit: 40, cleaningFee: 80000,
      images: [
        "https://i.bbcosplay.com/15733/giyu-cosplay.jpg_238x358.webp",
        "https://i.bbcosplay.com/15735/shinobu-11.jpg_238x358.webp"
      ],
      sizes: [
        { size: "M", available: true }, { size: "L", available: true }, { size: "XL", available: true }
      ],
      accessories: [
        { name: "Kiếm katana prop", included: true },
        { name: "Haori hai màu", included: true },
        { name: "Giày geta", included: true }
      ],
      colors: ["xanh đen"], material: "spandex, vải dệt",
      occasion: ["cosplay festival", "sự kiện anime"],
      rating: 4.7, totalReviews: 42, views: 1567, available: true, isHot: false, isNew: false,
      createdAt: "2024-01-12"
    },
    {
      id: "C003", name: "Sakura Kinomoto - Card Captor",
      shopId: 102, shopName: "Cosplay Factory",
      category: "cosplay", subCategory: "anime",
      character: "Sakura Kinomoto", series: "Card Captor Sakura", gender: "female",
      description: "Cosplay Sakura Kinomoto - Card Captor Sakura, đầm hồng phối trắng đặc trưng",
      price: 950000, deposit: 40, cleaningFee: 120000,
      images: [
        "https://i.bbcosplay.com/9010/Sakura-Clear-Card-1.jpg_238x358.webp",
        "https://i.bbcosplay.com/9010/Sakura-Clear-Card-2.jpg_97x130.webp",
        "https://i.bbcosplay.com/9010/Sakura-Clear-Card-3.jpg_97x130.webp"
      ],
      sizes: [{ size: "S", available: true }, { size: "M", available: true }, { size: "L", available: false }],
      accessories: [
        { name: "Tóc giả nâu ngắn", included: true },
        { name: "Gậy phép thuật", included: true },
        { name: "Mũ hoa", included: true },
        { name: "Giày trắng", included: true }
      ],
      colors: ["hồng", "trắng"], material: "lụa, cotton, nhựa cứng",
      occasion: ["cosplay festival", "sự kiện anime", "chụp ảnh"],
      rating: 5.0, totalReviews: 23, views: 1890, available: true, isHot: true, isNew: false,
      createdAt: "2024-01-18"
    },
    {
      id: "C004", name: "Nezuko Kamado - Demon Slayer",
      shopId: 102, shopName: "Cosplay Factory",
      category: "cosplay", subCategory: "anime",
      character: "Nezuko Kamado", series: "Kimetsu No Yaiba", gender: "female",
      description: "Cosplay Nezuko - kimono hồng đặc trưng từ anime Kimetsu No Yaiba, đầy đủ phụ kiện",
      price: 880000, deposit: 40, cleaningFee: 100000,
      images: [
        "https://cdn-i.vtcnews.vn/files/f1/2016/05/13/ngam-nhung-my-nu-cosplay-dep-nhat-nhat-ban-1.cache",
        "https://images.pexels.com/photos/20651765/pexels-photo-20651765/free-photo-of-dan-ba-d-ng-chan-dung-trang-ph-c.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
      ],
      sizes: [
        { size: "S", available: true }, { size: "M", available: true }, { size: "L", available: true }
      ],
      accessories: [
        { name: "Tóc giả đen buộc hai bên", included: true },
        { name: "Ống tre", included: true },
        { name: "Kimono hồng", included: true }
      ],
      colors: ["hồng nhạt", "đen"], material: "polyester, cotton",
      occasion: ["cosplay festival", "sự kiện anime", "chụp ảnh"],
      rating: 4.9, totalReviews: 55, views: 2100, available: true, isHot: false, isNew: true,
      createdAt: "2024-02-05"
    },
    {
      id: "C005", name: "Gakuran đồng phục nam sinh - Hu Tao Genshin Impact",
      shopId: 102, shopName: "Cosplay Factory",
      category: "cosplay", subCategory: "game",
      character: "Hu Tao", series: "Genshin Impact", gender: "female",
      description: "Cosplay Hu Tao - trang phục cổ trang Trung Quốc chi tiết tỉ mỉ từ Genshin Impact",
      price: 950000, deposit: 40, cleaningFee: 120000,
      images: [
        "https://admin.yuncosplay.vn/Assets/img/product_image/gakuran%20%C4%91%E1%BB%93ng%20ph%E1%BB%A5c%20nam%20sinh%20nh%E1%BA%ADt%20b%E1%BA%A3n%20(12)-min.jpg",
        "https://admin.yuncosplay.vn/Assets/img/product_image/gakuran%20%C4%91%E1%BB%93ng%20ph%E1%BB%A5c%20nam%20sinh%20nh%E1%BA%ADt%20b%E1%BA%A3n%20(13)-min.jpg"
      ],
      sizes: [{ size: "S", available: true }, { size: "M", available: true }, { size: "L", available: false }],
      accessories: [
        { name: "Tóc giả nâu dài", included: true },
        { name: "Mũ tang lễ", included: true },
        { name: "Cây dâu spirit", included: true },
        { name: "Giày thêu", included: true }
      ],
      colors: ["nâu đỏ", "đen"], material: "lụa, cotton, nhựa cứng",
      occasion: ["cosplay festival", "sự kiện game", "chụp ảnh"],
      rating: 5.0, totalReviews: 23, views: 1890, available: true, isHot: true, isNew: false,
      createdAt: "2024-01-18"
    },
    {
      id: "C006", name: "Mualani",
      shopId: 102, shopName: "Cosplay Factory",
      category: "cosplay", subCategory: "anime",
      character: "Goku", series: "Dragon Ball", gender: "male",
      description: "Bộ cosplay Goku Super Saiyan với tóc vàng đặc trưng và võ phục cam đầy đủ",
      price: 650000, deposit: 40, cleaningFee: 80000,
      images: [
        "https://bizweb.dktcdn.net/100/360/581/files/cosplay-la-gi-23.jpg?v=1723711508306",
        "https://gamek.mediacdn.vn/thumb_w/640/133514250583805952/2024/11/6/base64-1730866003365717604484.png"
      ],
      sizes: [{ size: "M", available: true }, { size: "L", available: true }, { size: "XL", available: true }],
      accessories: [
        { name: "Tóc giả vàng dựng", included: true },
        { name: "Băng quấn tay", included: true }
      ],
      colors: ["cam", "xanh"], material: "spandex",
      occasion: ["cosplay festival", "sự kiện anime"],
      rating: 4.7, totalReviews: 38, views: 1342, available: true, isHot: false, isNew: false,
      createdAt: "2024-02-12"
    }
  ],
  aodai: [
    {
      id: "A001", name: "Áo dài lụa đỏ truyền thống",
      shopId: 101, shopName: "Minh Anh Style",
      category: "aodai", gender: "female",
      description: "Áo dài đỏ truyền thống, chất liệu lụa Hà Đông cao cấp, phù hợp cho Tết và sự kiện",
      price: 350000, deposit: 30, cleaningFee: 40000,
      images: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZU7er95_wlAHuJ7hw7qVRfhx3gJuwaYFDbw&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMeWhwc3gHjtElMfE1Mvg8INLRw6pNTt82XQ&s"
      ],
      sizes: ["S", "M", "L", "XL"],
      colors: ["đỏ"], material: "lụa Hà Đông",
      occasion: ["Tết", "lễ hội", "chụp ảnh"],
      accessories: [],
      rating: 4.6, totalReviews: 56, views: 934, available: true, isHot: false, isNew: false,
      createdAt: "2023-12-01"
    },
    {
      id: "A002", name: "Áo dài gấm vàng cung đình",
      shopId: 101, shopName: "Minh Anh Style",
      category: "aodai", gender: "female",
      description: "Áo dài gấm vàng họa tiết hoa sen tinh tế, phong cách cung đình Huế",
      price: 480000, deposit: 30, cleaningFee: 50000,
      images: [
        "https://bizweb.dktcdn.net/100/236/196/products/4-ae47a3cd-30a8-4b74-bb9d-7ff86a8bb281.jpg?v=1762851983957",
        "https://bizweb.dktcdn.net/100/236/196/products/ao-dai-cuoi-58.jpg?v=1586851247123"
      ],
      sizes: ["S", "M", "L"],
      colors: ["vàng", "đồng"], material: "gấm",
      occasion: ["lễ hội", "sự kiện văn hóa", "chụp ảnh"],
      accessories: [{ name: "Nón lá thêu", included: true }],
      rating: 4.8, totalReviews: 31, views: 670, available: true, isHot: true, isNew: false,
      createdAt: "2024-01-05"
    },
    {
      id: "A003", name: "Áo dài hiện đại họa tiết trắng",
      shopId: 101, shopName: "Minh Anh Style",
      category: "aodai", gender: "female",
      description: "Áo dài hiện đại họa tiết in kỹ thuật số, dáng ôm nhẹ phù hợp nhiều dịp",
      price: 300000, deposit: 30, cleaningFee: 35000,
      images: [
        "https://bizweb.dktcdn.net/100/236/196/products/b5ee05146bccbf92e6dd-1.jpg?v=1696475904633",
        "https://felywedding.com/wp-content/uploads/2025/05/ao-dai-lua-diem-buom-hoa-an-sac.jpg"
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["trắng", "xanh nhạt"], material: "voan cao cấp",
      occasion: ["tốt nghiệp", "chụp kỷ yếu", "lễ khai giảng"],
      accessories: [],
      rating: 4.5, totalReviews: 44, views: 780, available: true, isHot: false, isNew: true,
      createdAt: "2024-02-01"
    }
  ]
};

export const MOCK_ORDERS = {
  pending: [{
    id: "ORD001", userId: 1, userName: "Nguyễn Thị Thu Hương",
    shopId: 101, shopName: "Minh Anh Style",
    products: [{
      productId: "P001", name: "Đầm dạ hội đỏ sang trọng",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsoxcPZmzqIUsBqmpZC9kIGCaX5EXJeuy_0wDWLvtGui2rs58nYyS_rz_sJirtODi1eWElMk7q9kkn91ull5m2tHVoHWW85Vvbs3bLTxRiUhlk18N17jCfuU8PtD5LolSrt8I9Z-cRVeQsbG7RVX55CRRYgclE60FtR3Fu7UM4JZiNAXvdRQ8qJ-pnoSqgbrz7-L7YpOlRdlhebWdJu1VXzG2_x5jcyE-EfgN8RLW4tFHH0ytJR0lwusAq4kBu_aVwEGky8zfA",
      size: "M", quantity: 1, price: 500000, days: 2, total: 1000000
    }],
    dates: { startDate: "2024-03-20", endDate: "2024-03-22", days: 2 },
    totals: { subtotal: 1000000, shippingFee: 30000, cleaningFee: 50000, deposit: 300000, total: 1080000 },
    status: "pending", paymentStatus: "deposit_paid", paymentMethod: "vnpay",
    shippingAddress: { name: "Nguyễn Thị Thu Hương", phone: "0901234567", address: "123 Nguyễn Văn Cừ, Phường 2, Quận 5, TP.HCM" },
    createdAt: "2024-03-15T10:30:00", updatedAt: "2024-03-15T10:35:00"
  }],
  confirmed: [{
    id: "ORD002", userId: 2, userName: "Ngô Hằng",
    shopId: 102, shopName: "Cosplay Factory",
    products: [{
      productId: "C001", name: "Đồ lolita maid đen",
      image: "https://i.bbcosplay.com/17973/lolita-den-chan-meo-5.jpg.webp",
      size: "M", quantity: 1, price: 800000, days: 3, total: 2400000
    }],
    dates: { startDate: "2024-03-25", endDate: "2024-03-28", days: 3 },
    totals: { subtotal: 2400000, shippingFee: 40000, cleaningFee: 100000, deposit: 960000, total: 2540000 },
    status: "confirmed", paymentStatus: "deposit_paid", paymentMethod: "momo",
    shippingAddress: { name: "Ngô Hằng", phone: "0907654321", address: "45 Lê Duẩn, Phường Hải Châu, Quận Hải Châu, Đà Nẵng" },
    createdAt: "2024-03-10T15:20:00", updatedAt: "2024-03-10T16:00:00"
  }],
  renting: [{
    id: "ORD003", userId: 1, userName: "Nguyễn Thị Thu Hương",
    shopId: 101, shopName: "Minh Anh Style",
    products: [{
      productId: "P002", name: "Váy đen cổ điển thanh lịch",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxPKqLNFg5wjxwE54X78Bg42tA6-rBsYUdlGj8abAK6kVUHPdmb85nAYNzx6aj_xryTn8842FJs8kx29_AgexfNLVnPQi3Skhij8Rf9hic7LF3si97iK4IC5hpllXCVl8d3NRj03NAN0hX8HqZE2-ZM_8I6HoPYH4uRSdybwoy1hoZhvsZ0Ce_zJ9UWYlvDWQrodRzvoNgFZlABHcuT-9yB3YCJaeQTRpmr4AEYfgYSXcTaC8W4MSu0yaUGfYhB5YKZi1Tdwqd",
      size: "L", quantity: 1, price: 450000, days: 2, total: 900000
    }],
    dates: { startDate: "2024-03-10", endDate: "2024-03-12", days: 2 },
    totals: { subtotal: 900000, shippingFee: 30000, cleaningFee: 50000, deposit: 270000, total: 980000 },
    status: "renting", paymentStatus: "paid", paymentMethod: "bank_transfer",
    shippingAddress: { name: "Nguyễn Thị Thu Hương", phone: "0901234567", address: "123 Nguyễn Văn Cừ, Phường 2, Quận 5, TP.HCM" },
    receivedDate: "2024-03-10T14:30:00", expectedReturnDate: "2024-03-12T18:00:00",
    createdAt: "2024-03-05T09:15:00", updatedAt: "2024-03-10T14:35:00"
  }],
  returned: [{
    id: "ORD004", userId: 2, userName: "Ngô Hằng",
    shopId: 102, shopName: "Cosplay Factory",
    products: [{
      productId: "C002", name: "Tomioka Giyuu - Kimetsu No Yaiba",
      image: "https://i.bbcosplay.com/15733/giyu-cosplay.jpg_238x358.webp",
      size: "L", quantity: 1, price: 650000, days: 2, total: 1300000
    }],
    dates: { startDate: "2024-03-01", endDate: "2024-03-03", days: 2 },
    totals: { subtotal: 1300000, shippingFee: 40000, cleaningFee: 80000, deposit: 520000, total: 1420000 },
    status: "returned", paymentStatus: "paid", paymentMethod: "vnpay",
    shippingAddress: { name: "Ngô Hằng", phone: "0907654321", address: "45 Lê Duẩn, Phường Hải Châu, Quận Hải Châu, Đà Nẵng" },
    receivedDate: "2024-03-01T10:00:00", returnDate: "2024-03-03T16:30:00",
    review: { rating: 5, comment: "Đồ đẹp, chất lượng tốt, shop nhiệt tình", createdAt: "2024-03-04T10:00:00" },
    createdAt: "2024-02-25T11:20:00", updatedAt: "2024-03-03T16:35:00"
  }],
  cancelled: [{
    id: "ORD005", userId: 1, userName: "Nguyễn Thị Thu Hương",
    shopId: 101, shopName: "Minh Anh Style",
    products: [{
      productId: "P003", name: "Áo dài lụa trắng dự tiệc",
      image: "https://bizweb.dktcdn.net/100/236/196/products/b5ee05146bccbf92e6dd-1.jpg?v=1696475904633",
      size: "S", quantity: 1, price: 550000, days: 1, total: 550000
    }],
    dates: { startDate: "2024-03-05", endDate: "2024-03-06", days: 1 },
    totals: { subtotal: 550000, shippingFee: 30000, cleaningFee: 50000, deposit: 165000, total: 630000 },
    status: "cancelled", paymentStatus: "refunded", paymentMethod: "bank_transfer",
    cancelReason: "Thay đổi kế hoạch",
    shippingAddress: { name: "Nguyễn Thị Thu Hương", phone: "0901234567", address: "123 Nguyễn Văn Cừ, Phường 2, Quận 5, TP.HCM" },
    createdAt: "2024-03-02T14:30:00", updatedAt: "2024-03-04T09:00:00"
  }]
};

export const MOCK_REVIEWS = [
  {
    id: "R001", productId: "P001", productName: "Đầm dạ hội đỏ sang trọng",
    userId: 2, userName: "Ngô Hằng",
    userAvatar: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?w=100&auto=compress",
    rating: 5, comment: "Váy rất đẹp, chất vải sang, mặc lên cực kỳ ưng. Shop giao hàng nhanh, đồ sạch sẽ!",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDsoxcPZmzqIUsBqmpZC9kIGCaX5EXJeuy_0wDWLvtGui2rs58nYyS_rz_sJirtODi1eWElMk7q9kkn91ull5m2tHVoHWW85Vvbs3bLTxRiUhlk18N17jCfuU8PtD5LolSrt8I9Z-cRVeQsbG7RVX55CRRYgclE60FtR3Fu7UM4JZiNAXvdRQ8qJ-pnoSqgbrz7-L7YpOlRdlhebWdJu1VXzG2_x5jcyE-EfgN8RLW4tFHH0ytJR0lwusAq4kBu_aVwEGky8zfA"],
    createdAt: "2024-03-01T15:30:00",
    shopResponse: { comment: "Cảm ơn bạn đã yêu thích sản phẩm!", createdAt: "2024-03-01T17:00:00" }
  },
  {
    id: "R002", productId: "C001", productName: "Đồ lolita maid đen",
    userId: 1, userName: "Nguyễn Thị Thu Hương",
    userAvatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&auto=compress",
    rating: 5, comment: "Lần đầu cosplay nhưng shop tư vấn nhiệt tình. Đồ nhận được chuẩn từng chi tiết!",
    images: ["https://i.bbcosplay.com/17972/maid-no-40.jpg.webp"],
    createdAt: "2024-02-28T20:15:00", shopResponse: null
  }
];

export const MOCK_CART = {
  userId: 1,
  items: [
    {
      id: "cart1", shopId: 101, shopName: "Minh Anh Style",
      products: [
        {
          productId: "P001", name: "Đầm dạ hội đỏ sang trọng",
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsoxcPZmzqIUsBqmpZC9kIGCaX5EXJeuy_0wDWLvtGui2rs58nYyS_rz_sJirtODi1eWElMk7q9kkn91ull5m2tHVoHWW85Vvbs3bLTxRiUhlk18N17jCfuU8PtD5LolSrt8I9Z-cRVeQsbG7RVX55CRRYgclE60FtR3Fu7UM4JZiNAXvdRQ8qJ-pnoSqgbrz7-L7YpOlRdlhebWdJu1VXzG2_x5jcyE-EfgN8RLW4tFHH0ytJR0lwusAq4kBu_aVwEGky8zfA",
          price: 500000, size: "M", quantity: 1, startDate: "2024-03-20", endDate: "2024-03-22", days: 2, total: 1000000
        }
      ]
    },
    {
      id: "cart2", shopId: 102, shopName: "Cosplay Factory",
      products: [{
        productId: "C001", name: "Đồ lolita maid đen",
        image: "https://i.bbcosplay.com/17973/lolita-den-chan-meo-5.jpg.webp",
        price: 800000, size: "M", quantity: 1, startDate: "2024-04-01", endDate: "2024-04-03", days: 2, total: 1600000
      }]
    }
  ],
  totals: { subtotal: 2600000, shippingFee: 0, cleaningFee: 0, deposit: 780000, total: 2600000 }
};

export const MOCK_WISHLIST = [
  {
    id: "w1", productId: "C005", name: "Hu Tao - Genshin Impact", shopName: "Cosplay Factory",
    image: "https://images.pexels.com/photos/7740150/pexels-photo-7740150.jpeg?w=200&auto=compress",
    price: 950000, rating: 5, totalReviews: 23, addedAt: "2024-03-14T10:30:00"
  },
  {
    id: "w2", productId: "P004", name: "Đầm xanh emerald dạ hội", shopName: "Minh Anh Style",
    image: "https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg?w=200&auto=compress",
    price: 620000, rating: 4.9, totalReviews: 34, addedAt: "2024-03-13T15:20:00"
  }
];

export const MOCK_NOTIFICATIONS = [
  {
    id: "n1", userId: 1, type: "order_confirmed",
    title: "Đơn hàng đã được xác nhận",
    message: "Shop Minh Anh Style đã xác nhận đơn hàng #ORD001 của bạn",
    data: { orderId: "ORD001" }, read: false, createdAt: "2024-03-15T10:35:00"
  },
  {
    id: "n2", userId: 1, type: "payment_success",
    title: "Thanh toán thành công",
    message: "Bạn đã thanh toán cọc 300.000đ cho đơn hàng #ORD001",
    data: { orderId: "ORD001", amount: 300000 }, read: true, createdAt: "2024-03-15T10:32:00"
  },
  {
    id: "n3", userId: 1, type: "reminder",
    title: "Sắp đến ngày trả đồ",
    message: "Đơn hàng #ORD003 sẽ đến hạn trả vào ngày mai (12/03/2024)",
    data: { orderId: "ORD003", returnDate: "2024-03-12" }, read: false, createdAt: "2024-03-11T08:00:00"
  }
];

export const MOCK_EVENTS = [
  {
    id: "e1", name: "Vietnam Cosplay Festival 2024",
    startDate: "2024-07-15", endDate: "2024-07-17",
    location: "Nhà thi đấu Phú Thọ, TP.HCM",
    categories: ["cosplay"], description: "Lễ hội cosplay lớn nhất năm",
    image: "https://images.pexels.com/photos/2395257/pexels-photo-2395257.jpeg?w=800&auto=compress"
  },
  {
    id: "e2", name: "Tết Nguyên Đán 2024",
    startDate: "2024-02-08", endDate: "2024-02-14",
    categories: ["aodai"], description: "Mùa Tết truyền thống",
    image: "https://images.pexels.com/photos/5686445/pexels-photo-5686445.jpeg?w=800&auto=compress"
  },
  {
    id: "e3", name: "Mùa cưới 2024",
    startDate: "2024-05-01", endDate: "2024-06-30",
    categories: ["dress"], description: "Mùa cưới cao điểm",
    image: "https://images.pexels.com/photos/265856/pexels-photo-265856.jpeg?w=800&auto=compress"
  }
];

export const MOCK_CALENDAR = {
  "P001": [
    { date: "2024-03-15", status: "booked", orderId: "ORD005" },
    { date: "2024-03-20", status: "booked", orderId: "ORD001" },
    { date: "2024-03-25", status: "maintenance" }
  ],
  "C001": [
    { date: "2024-03-25", status: "booked", orderId: "ORD002" },
    { date: "2024-03-26", status: "booked", orderId: "ORD002" }
  ]
};

export const MOCK_SELLER_STATS = {
  shopId: 101,
  today: { revenue: 1080000, orders: 2, views: 156 },
  week: { revenue: 4560000, orders: 8, views: 1234 },
  month: { revenue: 18750000, orders: 32, views: 5678 },
  year: { revenue: 245000000, orders: 412, views: 45321 },
  topProducts: [
    { productId: "P001", name: "Đầm dạ hội đỏ", revenue: 12500000, orders: 25 },
    { productId: "P002", name: "Váy đen cổ điển", revenue: 9450000, orders: 21 },
    { productId: "P004", name: "Đầm xanh emerald", revenue: 8250000, orders: 15 }
  ],
  recentOrders: MOCK_ORDERS.renting.slice(0, 5)
};