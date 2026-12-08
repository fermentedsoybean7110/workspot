export type Amenity = string;
export type PriceType = "無料" | "時間制" | "日額" | "月額";

export type Facility = {
  id: string;
  slug: string;
  name: string;
  area: string;
  category: string;
  summary: string;
  description: string;
  descriptionHtml?: string;
  imageUrl?: string;
  galleryImageUrls?: string[];
  amenities: Amenity[];
  price: string;
  priceType: PriceType | null;
  priceFrom: number | null;
  address: string;
  access: string;
  businessHours: string;
  updatedAt: string;
  website?: string;
  featured?: boolean;
};

export const mockFacilities: Facility[] = [
  {
    id: "facility-001",
    slug: "shibuya-forest-work",
    name: "SHIBUYA FOREST WORK",
    area: "渋谷区",
    category: "コワーキングスペース",
    summary: "自然光が入る開放的なワークラウンジ。短時間利用から集中したい一日まで対応。",
    description:
      "渋谷駅から徒歩6分。大きな窓と緑を取り入れたラウンジで、オンライン会議にも対応できる半個室ブースを備えています。ドロップイン利用ができ、短時間の作業から一日利用まで選べます。",
    amenities: ["Wi-Fi", "電源", "会議室", "ドリンク"],
    price: "1時間 1,100円〜",
    priceType: "時間制",
    priceFrom: 1100,
    address: "東京都渋谷区渋谷1-1-1",
    access: "JR渋谷駅 徒歩6分",
    businessHours: "平日 8:00〜22:00 / 土日祝 9:00〜20:00",
    updatedAt: "2026年12月1日",
    website: "https://example.com",
    featured: true,
  },
  {
    id: "facility-002",
    slug: "kanda-blue-lounge",
    name: "KANDA BLUE LOUNGE",
    area: "千代田区",
    category: "シェアオフィス",
    summary: "駅近で静かな作業空間。オンライン会議や少人数ミーティングにも使いやすい。",
    description:
      "神田駅周辺の静かなシェアオフィスです。防音ブースと2〜4名向けの会議室を備え、来客時も使い分けしやすい構成になっています。",
    amenities: ["Wi-Fi", "電源", "会議室", "防音室"],
    price: "1日 2,200円〜",
    priceType: "日額",
    priceFrom: 2200,
    address: "東京都千代田区神田3-1-2",
    access: "JR神田駅 徒歩3分",
    businessHours: "平日 9:00〜21:00 / 土日 10:00〜18:00",
    updatedAt: "2026年11月28日",
    website: "https://example.com",
  },
  {
    id: "facility-003",
    slug: "shinjuku-focus-base",
    name: "SHINJUKU FOCUS BASE",
    area: "新宿区",
    category: "コワーキングスペース",
    summary: "24時間利用できる集中ブース中心のコワーキング。早朝や夜間の作業に。",
    description:
      "新宿三丁目エリアにある集中ブース中心のワークスペースです。24時間利用に対応し、会員登録不要のドロップイン枠も用意しています。",
    amenities: ["Wi-Fi", "電源", "防音室", "24時間"],
    price: "1時間 880円〜",
    priceType: "時間制",
    priceFrom: 880,
    address: "東京都新宿区新宿3-2-4",
    access: "東京メトロ新宿三丁目駅 徒歩2分",
    businessHours: "24時間 / 受付は平日 9:00〜18:00",
    updatedAt: "2026年11月30日",
    website: "https://example.com",
  },
  {
    id: "facility-004",
    slug: "aoyama-quiet-desk",
    name: "AOYAMA QUIET DESK",
    area: "港区",
    category: "コワーキングスペース",
    summary: "青山の静かなラウンジ。飲み物を片手に落ち着いて作業したい人向け。",
    description:
      "会話を控えめにした静かなゾーンと、少人数の打ち合わせに使えるエリアを分けた小規模ラウンジです。窓際席は明るい自然光が特徴です。",
    amenities: ["Wi-Fi", "電源", "ドリンク"],
    price: "1時間 1,200円〜",
    priceType: "時間制",
    priceFrom: 1200,
    address: "東京都港区南青山4-3-2",
    access: "東京メトロ表参道駅 徒歩5分",
    businessHours: "平日 9:00〜20:00 / 土日祝 10:00〜18:00",
    updatedAt: "2026年11月25日",
    website: "https://example.com",
  },
  {
    id: "facility-005",
    slug: "ikebukuro-community-desk",
    name: "IKEBUKURO COMMUNITY DESK",
    area: "豊島区",
    category: "公共施設",
    summary: "市民向けラウンジを日中利用。明るいオープン席と低価格な料金が魅力。",
    description:
      "地域利用を目的としたオープンスペースです。簡単な登録後に利用でき、短時間の集中作業やオンライン申請などに向いています。",
    amenities: ["Wi-Fi", "電源"],
    price: "無料",
    priceType: "無料",
    priceFrom: 0,
    address: "東京都豊島区池袋2-4-1",
    access: "JR池袋駅 徒歩8分",
    businessHours: "火〜日 9:00〜19:00 / 月曜・祝日休館",
    updatedAt: "2026年11月20日",
    website: "https://example.com",
  },
  {
    id: "facility-006",
    slug: "ebisu-studio-table",
    name: "EBISU STUDIO TABLE",
    area: "渋谷区",
    category: "カフェ",
    summary: "昼はカフェ、平日は仕事場。広いテーブルで資料を広げて作業できる。",
    description:
      "目黒川方面から歩いてアクセスできるカフェです。平日の日中は比較的静かで、ノートPC作業に使いやすい広めのテーブルを配置しています。",
    amenities: ["Wi-Fi", "電源", "ドリンク"],
    price: "1ドリンク 600円〜",
    priceType: null,
    priceFrom: 600,
    address: "東京都渋谷区恵比寿2-7-3",
    access: "JR恵比寿駅 徒歩9分",
    businessHours: "月〜金 10:00〜19:00 / 土日祝 11:00〜18:00",
    updatedAt: "2026年11月22日",
    website: "https://example.com",
  },
];

export const areas = ["渋谷区", "新宿区", "千代田区", "港区", "豊島区"];

export const amenities: Amenity[] = ["Wi-Fi", "電源", "会議室", "防音室", "ドリンク", "24時間"];
