import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)
  await prisma.admin.upsert({
    where: { email: 'admin@tiburn.com' },
    update: {},
    create: {
      email: 'admin@tiburn.com',
      password: hashedPassword,
      name: 'Admin'
    }
  })
  console.log('✅ Admin user created: admin@tiburn.com / admin123')

  // Create Series
  const seriesData = [
    { 
      slug: 'tactical', 
      translations: [
        { locale: 'en', name: 'Tactical Series', description: 'Military-inspired power banks with authentic tactical design' },
        { locale: 'zh', name: '战术系列', description: '军事风格充电宝，真实战术设计' },
        { locale: 'ja', name: 'タクティカルシリーズ', description: 'ミリタリー inspired パワー bank' },
        { locale: 'ko', name: '택티컬 시리즈', description: '밀리터리 스타일 보조배터리' }
      ]
    },
    { 
      slug: 'edc', 
      translations: [
        { locale: 'en', name: 'EDC Series', description: 'Everyday carry essentials with sleek form factors' },
        { locale: 'zh', name: 'EDC系列', description: '日常携带精品，时尚便携' },
        { locale: 'ja', name: 'EDCシリーズ', description: '毎日の持ち運べる必需品' },
        { locale: 'ko', name: 'EDC 시리즈', description: '일상 필수 아이템' }
      ]
    },
    { 
      slug: 'cables', 
      translations: [
        { locale: 'en', name: 'Cable Series', description: 'High-performance charging and data transfer cables' },
        { locale: 'zh', name: '数据线系列', description: '高性能充电和数据传输线缆' },
        { locale: 'ja', name: 'ケーブルシリーズ', description: '高性能充電・数据传输ケーブル' },
        { locale: 'ko', name: '케이블 시리즈', description: '高性能 충전 및 데이터 전송 케이블' }
      ]
    },
    { 
      slug: 'ip', 
      translations: [
        { locale: 'en', name: 'IP Collection', description: 'Premium collaborations with Transformers & Marvel' },
        { locale: 'zh', name: 'IP联名系列', description: '变形金刚与漫威官方授权联名款' },
        { locale: 'ja', name: 'IPコレクション', description: 'トランスフォーマー & マーベル 公式ライセンス' },
        { locale: 'ko', name: 'IP 컬렉션', description: '트렌스포머 & 마블 공식 라이선스' }
      ]
    },
    { 
      slug: 'workstation', 
      translations: [
        { locale: 'en', name: 'Workstation Series', description: 'Premium desktop docking stations and expanders' },
        { locale: 'zh', name: '桌面工作站系列', description: '高端桌面扩展坞与工作站' },
        { locale: 'ja', name: 'ワークステーションシリーズ', description: 'プレミアムデスクトップドッキングステーション' },
        { locale: 'ko', name: '워크스테이션 시리즈', description: '프리미엄 데스크탑 도킹 스테이션' },
        { locale: 'es', name: 'Serie Workstation', description: 'Estaciones de acoplamiento y expansores premium' },
        { locale: 'fr', name: 'Série Workstation', description: 'Stations d\'accueil et expanseurs premium' },
        { locale: 'pt', name: 'Série Workstation', description: 'Docking stations e expansores premium' }
      ]
    }
  ]

  for (const series of seriesData) {
    const { translations, ...seriesFields } = series
    await prisma.series.upsert({
      where: { slug: series.slug },
      update: {},
      create: {
        ...seriesFields,
        translations: {
          create: translations
        }
      }
    })
  }
  console.log('✅ Series created')

  // Get series IDs
  const tactical = await prisma.series.findUnique({ where: { slug: 'tactical' } })
  const edc = await prisma.series.findUnique({ where: { slug: 'edc' } })
  const cables = await prisma.series.findUnique({ where: { slug: 'cables' } })
  const ip = await prisma.series.findUnique({ where: { slug: 'ip' } })
  const workstation = await prisma.series.findUnique({ where: { slug: 'workstation' } })

  // Create Products
  const products = [
    // Tactical Series
    {
      slug: 'tactical-power-bank-pistol',
      seriesId: tactical!.id,
      price: 89.99,
      featured: true,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/f97316?text=Pistol+Front',
        'https://placehold.co/600x600/1a1a1a/f97316?text=Pistol+Side'
      ]),
      specs: JSON.stringify({ 
        capacity: '5000mAh', 
        output: '5V=3A, 9V=2A, 12V=1.5A', 
        material: 'Aluminum Alloy + Zinc Alloy', 
        weight: '320g',
        features: ['6-in-1 Design', 'Built-in Flashlight', 'Safety Lock', 'Magazine Release']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-pistol', 
        jp: 'https://amazon.co.jp/dp/tiburn-pistol', 
        kr: 'https://amazon.co.kr/dp/tiburn-pistol' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'Tactical Power Bank - Pistol Style', tagline: '6-in-1 Power Bank with Authentic Pistol Design', description: 'Authentic tactical design with functional safety lock, magazine release switch, and built-in flashlight. Stackable design for extended power capacity.' },
        { locale: 'zh', name: '战术充电宝 - 手枪款', tagline: '6合1充电宝，手枪造型', description: '真实战术设计，带功能保险锁、弹匣释放开关和内置手电筒。可叠加设计，扩展电量。' },
        { locale: 'ja', name: 'タクティカルモバイルバッテリー - 拳銃スタイル', tagline: '6-in-1 拳銃型デザイン', description: '本格的なタクティカルデザイン、機能的なセーフティロック、マガジンリリーススイッチ、内蔵フラッシュライト。積み重ね可能。' },
        { locale: 'ko', name: '택티컬 보조배터리 - 피스톨 스타일', tagline: '6-in-1 피스톨 디자인', description: '진짜 택티컬 디자인, 기능성 세이프티 록, 매거진 릴리즈 스위치, 내장 손전등. 스택 가능 설계.' }
      ]
    },
    {
      slug: 'tactical-power-bank-grenade',
      seriesId: tactical!.id,
      price: 79.99,
      featured: true,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/f97316?text=Grenade+Front',
        'https://placehold.co/600x600/1a1a1a/f97316?text=Grenade+Top'
      ]),
      specs: JSON.stringify({ 
        capacity: '5000mAh', 
        output: 'PD 20W',
        material: 'CNC Aluminum Alloy', 
        weight: '320g',
        battery: '21700 Replaceable',
        features: ['"Reload" Battery Swap', 'Grenade Design', 'Tactical Texture']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-grenade', 
        jp: 'https://amazon.co.jp/dp/tiburn-grenade', 
        kr: 'https://amazon.co.kr/dp/tiburn-grenade' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'Tactical Power Bank - Grenade Style', tagline: 'Reload-Style Battery Swap Power Bank', description: 'Grenade-inspired design with innovative "reload" battery swap mechanism. 21700 replaceable battery for extended runtime.' },
        { locale: 'zh', name: '战术充电宝 - 手雷款', tagline: '换弹式电池替换充电宝', description: '手雷造型设计，创新"换弹"电池更换机制。21700可替换电池，续航更持久。' },
        { locale: 'ja', name: 'タクティカルモバイルバッテリー - 手榴弾スタイル', tagline: 'リロード式バッテリー交換', description: '手榴弾-inspiredデザイン、革新的な「 reload 」バッテリー交換機構。21700交換可能バッテリー。' },
        { locale: 'ko', name: '택티컬 보조배터리 - 유탄 스타일', tagline: '리로드식 배터리 교체', description: '유탄 inspired 디자인, 혁신적인 "리로드" 배터리 교체 메커니즘. 21700 교체 가능 배터리.' }
      ]
    },
    {
      slug: 'tactical-hard-drive-enclosure',
      seriesId: tactical!.id,
      price: 69.99,
      featured: false,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/f97316?text=HDD+Front',
        'https://placehold.co/600x600/1a1a1a/f97316?text=HDD+Open'
      ]),
      specs: JSON.stringify({ 
        interface: 'USB4',
        speed: '1000MB/s',
        material: 'CNC Aluminum',
        compatibility: 'NVMe SSD',
        features: ['Quick Release', 'Tool-free Installation', 'Heat Dissipation']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-hdd', 
        jp: 'https://amazon.co.jp/dp/tiburn-hdd', 
        kr: 'https://amazon.co.kr/dp/tiburn-hdd' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'Tactical External Hard Drive Enclosure', tagline: 'USB4 Grenade-Style SSD Enclosure', description: 'Military-inspired grenade design with USB4 interface. Quick release mechanism for tool-free SSD installation.' },
        { locale: 'zh', name: '战术外接硬盘盒', tagline: 'USB4手雷式SSD硬盘盒', description: '军事风格手雷设计，USB4接口。快拆设计，无需工具即可安装SSD。' },
        { locale: 'ja', name: 'タクティカル外付けHDDケース', tagline: 'USB4 手榴弾型 SSD エンクロージャー', description: 'ミリタリー inspired 手榴弾デザイン、USB4 インターフェース。クイックリリース機構。' },
        { locale: 'ko', name: '택티컬 외장 HDD 인클로저', tagline: 'USB4 유탄 스타일 SSD 인클로저', description: '밀리터리 유탄 디자인, USB4 인터페이스. 퀵 릴리즈 매커니즘.' }
      ]
    },
    {
      slug: 'tactical-water-bottle',
      seriesId: tactical!.id,
      price: 49.99,
      featured: false,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/f97316?text=Bottle+Front',
        'https://placehold.co/600x600/1a1a1a/f97316?text=Bottle+Cap'
      ]),
      specs: JSON.stringify({ 
        capacity: '250-300ml',
        material: '316L Stainless Steel Inner',
        insulation: '42°C/6h',
        features: ['Grenade Cap Design', 'Portable Size', 'Leak-proof']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-bottle', 
        jp: 'https://amazon.co.jp/dp/tiburn-bottle', 
        kr: 'https://amazon.co.kr/dp/tiburn-bottle' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'Tactical Water Bottle - Grenade Style', tagline: 'Military-Inspired Insulated Bottle', description: 'Grenade-style water bottle with 316L stainless steel inner. Keeps drinks hot for 6 hours at 42°C.' },
        { locale: 'zh', name: '战术保温杯 - 手雷款', tagline: '军事风格保温杯', description: '手雷造型保温杯，316L不锈钢内胆。42°C保温6小时。' },
        { locale: 'ja', name: 'タクティカル水筒 - 手榴弾スタイル', tagline: 'ミリタリー inspired 保溫ボトル', description: '手榴弾型水筒、316L 内蔵。42°C/6h保温。' },
        { locale: 'ko', name: '택티컬 보온병 - 유탄 스타일', tagline: '밀리터리 인스파이어드 보온병', description: '유탄 스타일 보온병, 316L 스테인리스 스틸 내장. 42°C/6h保温.' }
      ]
    },
    // EDC Series
    {
      slug: 'edc-power-bank-magsafe',
      seriesId: edc!.id,
      price: 59.99,
      featured: true,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/22c55e?text=EDC+Front',
        'https://placehold.co/600x600/1a1a1a/22c55e?text=EDC+Side'
      ]),
      specs: JSON.stringify({ 
        capacity: '5000mAh',
        cable: '70cm Retractable',
        wireless: 'N52 Magnetic',
        output: 'MagSafe Compatible',
        features: ['Retractable Cable', 'Magnetic Wireless', 'Compact Design']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-edc-magsafe', 
        jp: 'https://amazon.co.jp/dp/tiburn-edc-magsafe', 
        kr: 'https://amazon.co.kr/dp/tiburn-edc-magsafe' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'Power Bank - EDC Style 1', tagline: '70cm Retractable Cable with MagSafe Wireless', description: 'Everyday carry power bank with 70cm retractable cable and N52 magnetic wireless charging. MagSafe compatible.' },
        { locale: 'zh', name: '充电宝 - EDC款 1', tagline: '70cm伸缩线+MagSafe磁吸无线充', description: '日常携带充电宝，70cm伸缩线+N52磁吸无线充电。支持MagSafe。' },
        { locale: 'ja', name: 'モバイルバッテリー - EDC スタイル 1', tagline: '70cm  retraction ケーブル + MagSafe', description: '毎日の持ち運べるモバイルバッテリー、70cm retraction ケーブル + N52 マグネット wireless 充電。MagSafe 対応。' },
        { locale: 'ko', name: '보조배터리 - EDC 스타일 1', tagline: '70cm retraction 케이블 + MagSafe', description: '일상 필수 보조배터리, 70cm retraction 케이블 + N52 마그넷 wireless 충전. MagSafe 호환.' }
      ]
    },
    {
      slug: 'edc-power-bank-display',
      seriesId: edc!.id,
      price: 69.99,
      featured: false,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/22c55e?text=EDC+Display',
        'https://placehold.co/600x600/1a1a1a/22c55e?text=EDC+Light'
      ]),
      specs: JSON.stringify({ 
        capacity: '10000mAh',
        display: 'LED Screen',
        features: ['LED Screen', 'Built-in Flashlight', 'Dual Output']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-edc-display', 
        jp: 'https://amazon.co.jp/dp/tiburn-edc-display', 
        kr: 'https://amazon.co.kr/dp/tiburn-edc-display' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'Power Bank - EDC Style 2', tagline: 'LED Display with Built-in Flashlight', description: 'EDC power bank with LED screen showing battery level and built-in flashlight for everyday use.' },
        { locale: 'zh', name: '充电宝 - EDC款 2', tagline: 'LED显示屏+照明功能', description: 'LED显示屏显示电量，内置手电筒，日常使用更方便。' },
        { locale: 'ja', name: 'モバイルバッテリー - EDC スタイル 2', tagline: 'LED ディスプレイ + ライト機能', description: 'LED スクリーン表示电量、内蔵フラッシュライト。' },
        { locale: 'ko', name: '보조배터리 - EDC 스타일 2', tagline: 'LED 디스플레이 + 조명 기능', description: 'LED 디스플레이로 배터리 표시, 내장 손전등.' }
      ]
    },
    // Cable Series
    {
      slug: '240w-usb4-cable',
      seriesId: cables!.id,
      price: 59.99,
      featured: true,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/a855f7?text=Cable+Kit',
        'https://placehold.co/600x600/1a1a1a/a855f7?text=Cable+Detail'
      ]),
      specs: JSON.stringify({ 
        power: 'PD 3.1 240W',
        data: '40Gbps',
        video: '8K',
        features: ['All-in-One', 'USB-C to USB-C', 'Premium Braid']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-cable-240w', 
        jp: 'https://amazon.co.jp/dp/tiburn-cable-240w', 
        kr: 'https://amazon.co.kr/dp/tiburn-cable-240w' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: '240W USB4 All-Function Combo Cable Kit', tagline: 'Power + Data + Video in One Cable', description: 'All-in-one cable supporting PD 3.1 240W power delivery, 40Gbps data transfer, and 8K video output.' },
        { locale: 'zh', name: '240W USB4 全能数据线套装', tagline: '充电+数据传输+视频一线搞定', description: '全能数据线，支持PD 3.1 240W快充、40Gbps数据传输、8K视频输出。' },
        { locale: 'ja', name: '240W USB4 オールイン“One”ケーブルキット', tagline: '充電 + データ + 映像 One Cable', description: 'PD 3.1 240W、40Gbps、8K 映像出力対応オールイン"One"ケーブル。' },
        { locale: 'ko', name: '240W USB4 올인원 케이블 키트', tagline: '충전 + 데이터 + 영상 원 케이블', description: 'PD 3.1 240W, 40Gbps, 8K 영상 출력 지원 올인원 케이블.' }
      ]
    },
    // IP Collection (hidden for overseas - Greater China only)
    {
      slug: 'bumblebee-tws',
      seriesId: ip!.id,
      price: 129.99,
      featured: false,
      published: false, // IP restricted - not available overseas
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/f59e0b?text=Bumblebee',
        'https://placehold.co/600x600/1a1a1a/f59e0b?text=Bumblebee+Case'
      ]),
      specs: JSON.stringify({ 
        speaker: '10mm Custom Driver',
        bluetooth: '5.1',
        battery: '200mAh (case)',
        noiseCancellation: 'ANC',
        features: ['Official License', 'LED Eyes', 'ANC Active Noise Cancellation']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-bumblebee', 
        jp: 'https://amazon.co.jp/dp/tiburn-bumblebee', 
        kr: 'https://amazon.co.kr/dp/tiburn-bumblebee' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'Transformers Bumblebee TWS', tagline: 'Official Transformers Licensed TWS Earbuds', description: 'Official Transformers license featuring iconic Bumblebee styling, LED eyes, and premium ANC sound quality.' },
        { locale: 'zh', name: '大黄蜂 TWS 真无线耳机', tagline: '官方变形金刚授权TWS耳机', description: '官方变形金刚授权，标志性大黄蜂造型，LED眼睛设计，ANC主动降噪。' },
        { locale: 'ja', name: 'トランスフォーマー バンブルビー TWS', tagline: '公式トランスフォーマー ライセンス TWS', description: '公式トランスフォーマー ライセンス、象徴的なバンブルビー スタイル、LED 眼眸、プレミアム ANC サウンド。' },
        { locale: 'ko', name: '트랜스포머 범블비 TWS', tagline: '공식 트랜스포머 라이선스 TWS', description: '공식 트랜스포머 라이선스, 상징적 범블비 스타일, LED眼眸, 프리미엄 ANC 사운드.' }
      ]
    },
    {
      slug: 'iron-man-tws',
      seriesId: ip!.id,
      price: 149.99,
      featured: false,
      published: false, // IP restricted - not available overseas
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/dc2626?text=IronMan',
        'https://placehold.co/600x600/1a1a1a/dc2626?text=IronMan+Case'
      ]),
      specs: JSON.stringify({ 
        speaker: '12mm Custom Driver',
        bluetooth: '5.1',
        battery: '250mAh (case)',
        noiseCancellation: 'ANC + ENC',
        voiceControl: 'AI Voice Assistant',
        features: ['Official License', 'Arc Reactor LED', 'Voice Control']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-ironman', 
        jp: 'https://amazon.co.jp/dp/tiburn-ironman', 
        kr: 'https://amazon.co.kr/dp/tiburn-ironman' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'Marvel Iron Man TWS', tagline: 'Official Marvel Licensed TWS with Voice Control', description: 'Official Marvel Iron Man license featuring iconic Arc Reactor LED, ANC+ENC noise cancellation, and built-in AI voice control.' },
        { locale: 'zh', name: '钢铁侠 TWS 真无线耳机', tagline: '官方漫威授权+语音控制TWS', description: '官方漫威钢铁侠授权，标志性方舟反应堆LED，ANC+ENC双重降噪，内置AI语音控制。' },
        { locale: 'ja', name: 'マーベル アイアンマン TWS', tagline: '公式マーベル ライセンス + 音声制御', description: '公式マーベル アイアンマン ライセンス、アークリアクター LED、ANC+ENC、 内蔵 AI 音声制御。' },
        { locale: 'ko', name: '마블 아이언맨 TWS', tagline: '공식 마블 라이선스 + 음성 제어', description: '공식 마블 아이언맨 라이선스, 아크 리액터 LED, ANC+ENC, 내장 AI 음성 제어.' }
      ]
    },
    // Workstation Series - Non-IP
    {
      slug: 'tiboplus-titan-workstation',
      seriesId: workstation!.id,
      price: 99.99,
      featured: true,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/38bdf8?text=Titan+Front',
        'https://placehold.co/600x600/1a1a1a/38bdf8?text=Titan+Side'
      ]),
      specs: JSON.stringify({ 
        ports: 'USB-A×4, USB-C×2, Thunderbolt×1, HDMI×2, DP×1, SD×1',
        powerDelivery: '140W PD',
        loadCapacity: '500kg',
        material: 'All-Metal Heavy Duty',
        features: ['500kg Load Capacity', '140W PD', 'Thunderbolt 4', 'RGB Lighting', '8 Devices Simultaneous']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-titan', 
        jp: '', 
        kr: '' 
      }),
      tiktokLink: 'https://tiktok.com/@tiburn',
      translations: [
        { locale: 'en', name: 'TiboPlus Titan Desktop Workstation', tagline: 'Heavy-Duty Dock with 500kg Load Capacity', description: 'All-metal desktop workstation featuring 500kg load capacity, 140W PD, Thunderbolt 4, and multi-interface expansion. Powers up to 8 devices simultaneously.' },
        { locale: 'zh', name: 'TiboPlus Titan 桌面工作站', tagline: '重型扩展坞，500kg承重', description: '全金属桌面工作站，500kg承重、140W PD快充、Thunderbolt 4、多接口扩展，同时驱动8台设备。' },
        { locale: 'ja', name: 'TiboPlus Titan デスクトップワークステーション', tagline: '耐荷重500kgのヘビーデューティードック', description: 'オールメタルデスクトップワークステーション、500kg耐荷重、140W PD、Thunderbolt 4、マルチインターフェース拡張。最大8台同時駆動。' },
        { locale: 'ko', name: 'TiboPlus Titan 데스크탑 워크스테이션', tagline: '500kg 하중 용량의 헤비듀티 독', description: '올메탈 데스크탑 워크스테이션, 500kg 하중, 140W PD, Thunderbolt 4, 멀티인터페이스 확장. 최대 8대 동시 구동.' },
        { locale: 'es', name: 'TiboPlus Titan Estación de Trabajo', tagline: 'Dock Resistente con Capacidad de 500kg', description: 'Estación de trabajo totalmente metálica con capacidad de 500kg, 140W PD, Thunderbolt 4 y expansión multi-interfaz. Alimenta hasta 8 dispositivos.' },
        { locale: 'fr', name: 'Station de Travail TiboPlus Titan', tagline: 'Station d\'accueil robuste 500kg', description: 'Station de travail tout métal avec capacité de charge de 500kg, 140W PD, Thunderbolt 4 et extension multi-interface. Alimente jusqu\'à 8 appareils.' },
        { locale: 'pt', name: 'Estação de Trabalho TiboPlus Titan', tagline: 'Dock Pesado com Capacidade de 500kg', description: 'Estação de trabalho totalmente em metal com capacidade de 500kg, 140W PD, Thunderbolt 4 e expansão multi-interface. Alimenta até 8 dispositivos.' }
      ]
    },
    // Cable Series - Additional SKUs
    {
      slug: 'usb-c-to-lightning-braid',
      seriesId: cables!.id,
      price: 29.99,
      featured: false,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/a855f7?text=Lightning+Braid',
        'https://placehold.co/600x600/1a1a1a/a855f7?text=Lightning+Detail'
      ]),
      specs: JSON.stringify({ 
        type: 'USB-C to Lightning',
        length: '1.2m / 2m',
        charging: 'PD 30W',
        material: 'Premium Braided Nylon',
        features: ['MFi Certified', 'Fast Charge', 'Tangle-Free Braid']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-lightning-braid', 
        jp: '', 
        kr: '' 
      }),
      tiktokLink: '',
      translations: [
        { locale: 'en', name: 'USB-C to Lightning Braided Cable', tagline: 'MFi Certified Fast Charge Cable', description: 'Premium braided nylon USB-C to Lightning cable. MFi certified for reliable fast charging up to 30W.' },
        { locale: 'zh', name: 'USB-C to Lightning 编织数据线', tagline: 'MFi认证快充线', description: '优质编织尼龙USB-C to Lightning数据线。MFi认证，支持30W快充。' },
        { locale: 'ja', name: 'USB-C to Lightning 編組ケーブル', tagline: 'MFi認証 急速充電ケーブル', description: 'プレミアム編組ナイロンUSB-C to Lightningケーブル。MFi認証、最大30W急速充電対応。' },
        { locale: 'ko', name: 'USB-C to Lightning 브레이디드 케이블', tagline: 'MFi 인증 고속 충전 케이블', description: '프리미엄 브레이디드 나일론 USB-C to Lightning 케이블. MFi 인증, 최대 30W 고속 충전.' }
      ]
    },
    {
      slug: 'usb-c-to-usb-c-100w',
      seriesId: cables!.id,
      price: 19.99,
      featured: false,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/a855f7?text=USB-C+100W',
        'https://placehold.co/600x600/1a1a1a/a855f7?text=Cable+Coil'
      ]),
      specs: JSON.stringify({ 
        type: 'USB-C to USB-C',
        length: '1m / 1.8m / 3m',
        charging: 'PD 100W',
        data: 'USB 3.2 Gen2 10Gbps',
        material: 'Premium Braided Nylon',
        features: ['100W Fast Charge', '10Gbps Data', '4K Video', 'Tangle-Free']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-usbc-100w', 
        jp: '', 
        kr: '' 
      }),
      tiktokLink: '',
      translations: [
        { locale: 'en', name: 'USB-C to USB-C 100W Cable', tagline: '100W Fast Charge + 10Gbps Data', description: 'High-performance USB-C cable supporting PD 100W charging, 10Gbps data transfer, and 4K video output.' },
        { locale: 'zh', name: 'USB-C to USB-C 100W数据线', tagline: '100W快充+10Gbps数据传输', description: '高性能USB-C数据线，支持PD 100W充电、10Gbps数据传输、4K视频输出。' },
        { locale: 'ja', name: 'USB-C to USB-C 100Wケーブル', tagline: '100W急速充電+10Gbpsデータ転送', description: 'PD 100W充電、10Gbpsデータ転送、4K映像出力対応の高性能USB-Cケーブル。' },
        { locale: 'ko', name: 'USB-C to USB-C 100W 케이블', tagline: '100W 고속 충전+10Gbps 데이터 전송', description: 'PD 100W 충전, 10Gbps 데이터 전송, 4K 영상 출력 지원 고성능 USB-C 케이블.' }
      ]
    },
    {
      slug: 'multi-cable-kit-pro',
      seriesId: cables!.id,
      price: 39.99,
      featured: false,
      published: true,
      images: JSON.stringify([
        'https://placehold.co/600x600/1a1a1a/a855f7?text=Multi+Kit',
        'https://placehold.co/600x600/1a1a1a/a855f7?text=Kit+Pouch'
      ]),
      specs: JSON.stringify({ 
        includes: 'USB-C×2, Lightning×1, USB-A to C×1',
        lengths: '1m / 1.8m',
        charging: 'PD 100W',
        case: 'Premium EVA Carry Case',
        features: ['All-in-One Kit', 'Travel Case', 'Tangle-Free', 'Universal Compatibility']
      }),
      amazonLinks: JSON.stringify({ 
        us: 'https://amazon.com/dp/tiburn-multi-kit', 
        jp: '', 
        kr: '' 
      }),
      tiktokLink: '',
      translations: [
        { locale: 'en', name: 'Multi-Cable Pro Kit', tagline: '4 Cables + Premium Travel Case', description: 'Complete cable kit with 4 premium braided cables and EVA carry case. USB-C, Lightning, and USB-A all covered.' },
        { locale: 'zh', name: '多功能数据线Pro套装', tagline: '4根数据线+旅行收纳包', description: '含4根优质编织数据线和EVA收纳包。USB-C、Lightning、USB-A全涵盖。' },
        { locale: 'ja', name: 'マルチケーブルProキット', tagline: '4本のケーブル+プレミアムケース', description: '4本のプレミアム編組ケーブルとEVAケース入り。USB-C、Lightning、USB-A対応。' },
        { locale: 'ko', name: '멀티 케이블 Pro 키트', tagline: '4개 케이블+프리미엄 케이스', description: '4개의 프리미엄 브레이디드 케이블과 EVA 케이스 포함. USB-C, Lightning, USB-A 모두 지원.' }
      ]
    }
  ]

  for (const product of products) {
    const { translations, ...productFields } = product
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        ...productFields,
        translations: {
          create: translations
        }
      }
    })
  }
  console.log('✅ Products created:', products.length)

  // Seed Orders
  const ordersData = [
    {
      orderNumber: 'TB-M4K8X2-001',
      status: 'pending',
      total: 179.98,
      items: JSON.stringify([
        { productId: 'tactical-power-bank-pistol', name: 'Tactical Power Bank - Pistol Style', quantity: 1, price: 89.99 },
        { productId: '240w-usb4-cable', name: '240W USB4 Cable Kit', quantity: 1, price: 59.99 }
      ]),
      customerInfo: JSON.stringify({ name: 'John Doe', email: 'john@example.com', address: '123 Main St, New York, NY 10001', phone: '+1-555-0123' }),
      paymentIntent: 'pi_test_001'
    },
    {
      orderNumber: 'TB-N3P7Y9-002',
      status: 'shipped',
      total: 129.99,
      items: JSON.stringify([
        { productId: 'bumblebee-tws', name: 'Transformers Bumblebee TWS', quantity: 1, price: 129.99 }
      ]),
      customerInfo: JSON.stringify({ name: 'Sarah Miller', email: 'sarah@company.com', address: '456 Oak Ave, Los Angeles, CA 90001', phone: '+1-555-0456' }),
      paymentIntent: 'pi_test_002'
    },
    {
      orderNumber: 'TB-K2M5Z1-003',
      status: 'completed',
      total: 209.97,
      items: JSON.stringify([
        { productId: 'tactical-power-bank-grenade', name: 'Tactical Power Bank - Grenade Style', quantity: 1, price: 79.99 },
        { productId: 'edc-power-bank-magsafe', name: 'Power Bank - EDC Style 1', quantity: 1, price: 59.99 },
        { productId: 'tactical-water-bottle', name: 'Tactical Water Bottle', quantity: 1, price: 49.99 }
      ]),
      customerInfo: JSON.stringify({ name: 'Mike Thompson', email: 'mike.t@mail.com', address: '789 Pine Rd, Chicago, IL 60601', phone: '+1-555-0789' }),
      paymentIntent: 'pi_test_003'
    },
    {
      orderNumber: 'TB-L8N2W4-004',
      status: 'pending',
      total: 149.99,
      items: JSON.stringify([
        { productId: 'iron-man-tws', name: 'Marvel Iron Man TWS', quantity: 1, price: 149.99 }
      ]),
      customerInfo: JSON.stringify({ name: 'Emily Rodriguez', email: 'emily.r@outlook.com', address: '321 Elm St, Miami, FL 33101', phone: '+1-555-0321' }),
      paymentIntent: 'pi_test_004'
    },
    {
      orderNumber: 'TB-P9Q6V3-005',
      status: 'cancelled',
      total: 139.98,
      items: JSON.stringify([
        { productId: 'edc-power-bank-display', name: 'Power Bank - EDC Style 2', quantity: 2, price: 69.99 }
      ]),
      customerInfo: JSON.stringify({ name: 'David Chen', email: 'dchen@tech.io', address: '654 Maple Dr, Seattle, WA 98101', phone: '+1-555-0654' }),
      paymentIntent: 'pi_test_005'
    }
  ]

  for (const order of ordersData) {
    await prisma.order.upsert({
      where: { orderNumber: order.orderNumber },
      update: {},
      create: order
    })
  }
  console.log('✅ Orders created:', ordersData.length)

  // Seed ContentBlocks
  const locales = ['en', 'zh', 'ja', 'ko', 'es', 'fr', 'pt']
  const contentBlocks = [
    { key: 'home-hero-title', defaultContent: { en: 'TIBURN', zh: '钛搏', ja: 'ティーバン', ko: '티번', es: 'TIBURN', fr: 'TIBURN', pt: 'TIBURN' } },
    { key: 'home-hero-subtitle', defaultContent: { en: 'Tactical Tech × Esports Peripherals × Desktop Solutions', zh: '战术科技 × 竞技周边 × 桌面工作站', ja: 'タクティカルテック × eスポーツ周辺機器 × デスクトップソリューション', ko: '택티컬 테크 × e스포츠 주변기기 × 데스크탑 솔루션', es: 'Tecnología Táctica × Periféricos de Esports × Soluciones de Escritorio', fr: 'Tech Tactique × Périphériques Esports × Solutions de Bureau', pt: 'Tech Tática × Periféricos de Esports × Soluções de Desktop' } },
    { key: 'home-hero-tagline', defaultContent: { en: 'Premium design. Tactical performance. Global brand.', zh: '精工设计 · 战术性能 · 全球品牌', ja: 'プレミアムデザイン · タクティカルパフォーマンス · グローバルブランド', ko: '프리미엄 디자인 · 택티컬 퍼포먼스 · 글로벌 브랜드', es: 'Diseño premium. Rendimiento táctico. Marca global.', fr: 'Design premium. Performance tactique. Marque globale.', pt: 'Design premium. Performance tática. Marca global.' } },
    { key: 'home-brand-story', defaultContent: { en: 'TIBURN (钛搏 TIBODO) is an innovative company specializing in tactical tech, esports peripherals, and desktop solutions. Our products combine authentic military-inspired design with cutting-edge technology — from power banks with real safety locks to heavy-duty desktop workstations with Thunderbolt 4.', zh: 'TIBURN（钛搏 TIBODO）是一家专注于战术科技、竞技周边和桌面工作站的创新公司。我们的产品将真实的军事风格设计与前沿科技结合——从带功能保险栓的充电宝到Thunderbolt 4重型桌面工作站。', ja: 'TIBURN（钛搏）は、タクティカルテック、eスポーツ周辺機器、デスクトップソリューションに特化したイノベーション企業です。本格的なミリタリーデザインと最先端テクノロジーを融合した製品を生み出しています。', ko: 'TIBURN(钛搏)은 택티컬 테크, e스포츠 주변기기, 데스크탑 솔루션을 전문으로 하는 이노베이션 기업입니다. 진정한 밀리터리 디자인과 최첨단 기술을 결합한 제품을 만들고 있습니다.', es: 'TIBURN (钛搏 TIBODO) es una empresa innovadora especializada en tecnología táctica, periféricos de esports y soluciones de escritorio. Nuestros productos combinan auténtico diseño militar con tecnología de punta.', fr: "TIBURN (钛搏 TIBODO) est une entreprise innovante spécialisée dans la tech tactique, les périphériques esports et les solutions de bureau. Nos produits allient un design militaire authentique à une technologie de pointe.", pt: 'A TIBURN (钛搏 TIBODO) é uma empresa inovadora especializada em tecnologia tática, periféricos de esports e soluções de desktop. Nossos produtos combinam design militar autêntico com tecnologia de ponta.' } },
    { key: 'contact-email', defaultContent: { en: 'business@tiburn.com', zh: 'business@tiburn.com', ja: 'business@tiburn.com', ko: 'business@tiburn.com' } },
    { key: 'about-intro', defaultContent: { en: 'Founded in 2020, TIBURN is headquartered in Shenzhen, China. We create premium tactical-inspired tech products — from power banks and cables to desktop workstations — designed for enthusiasts who demand both style and performance.', zh: 'TIBURN成立于2020年，总部位于中国深圳。我们创造以战术风格为灵感的优质科技产品——从充电宝、数据线到桌面工作站——为追求风格与性能兼备的玩家而生。', ja: 'TIBURNは2020年に設立され、本社は中国深センにあります。充電宝、ケーブルからデスクトップワークステーションまで、スタイルと性能を両立したプレミアムタクティカルテック製品を創造しています。', ko: 'TIBURN은 2020년에 설립되었으며 본부는 중국 선전에 있습니다. 보조배터리, 케이블부터 데스크탑 워크스테이션까지 스타일과 성능을 겸비한 프리미엄 택티컬 테크 제품을 만듭니다.', es: 'Fundada en 2020, TIBURN tiene su sede en Shenzhen, China. Creamos productos tecnológicos premium de inspiración táctica, desde power banks y cables hasta estaciones de trabajo de escritorio.', fr: 'Fondée en 2020, TIBURN est basée à Shenzhen, Chine. Nous créons des produits tech premium d\'inspiration tactique, des power banks aux câbles en passant par les stations de travail.', pt: 'Fundada em 2020, a TIBURN tem sede em Shenzhen, China. Criamos produtos tech premium com inspiração tática, de power banks e cabos a estações de trabalho de desktop.' } },
    { key: 'footer-copyright', defaultContent: { en: '© 2026 TIBURN (TIBODO). All rights reserved.', zh: '© 2026 钛搏 TIBURN. 保留所有权利。', ja: '© 2026 TIBURN (TIBODO). All rights reserved.', ko: '© 2026 TIBURN (TIBODO). All rights reserved.' } },
  ]

  for (const block of contentBlocks) {
    for (const locale of locales) {
      await prisma.contentBlock.upsert({
        where: { key_locale: { key: block.key, locale } },
        update: {},
        create: { key: block.key, locale, content: block.defaultContent[locale as keyof typeof block.defaultContent] || block.defaultContent.en }
      })
    }
  }
  console.log('✅ ContentBlocks created:', contentBlocks.length * locales.length)

  // Seed Banners
  const bannersData = [
    { key: 'home-hero', imageUrl: 'https://placehold.co/1920x800/1a1a1a/f97316?text=TIBURN+Hero+Banner', linkUrl: '/products', locale: 'en', order: 1, active: true },
    { key: 'home-hero', imageUrl: 'https://placehold.co/1920x800/1a1a1a/f97316?text=TIBURN+主页横幅', linkUrl: '/products', locale: 'zh', order: 1, active: true },
    { key: 'promo-tactical', imageUrl: 'https://placehold.co/1920x600/1a1a1a/f97316?text=Tactical+Series', linkUrl: '/products?tactical', locale: 'en', order: 2, active: true },
    { key: 'promo-titan', imageUrl: 'https://placehold.co/1920x600/1a1a1a/38bdf8?text=TiboPlus+Titan+Workstation', linkUrl: '/products/tiboplus-titan-workstation', locale: 'en', order: 3, active: true },
  ]

  for (const banner of bannersData) {
    await prisma.banner.create({
      data: banner
    }).catch(() => { /* skip duplicates */ })
  }
  console.log('✅ Banners created:', bannersData.length)

  console.log('🎉 Database seeding completed!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
