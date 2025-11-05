import { defaultLocale } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { localized, resolveLocalizedValue } from "../i18n/localize";

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  author: string;
  publishedAt: string;
  coverImage?: string;
  content: string;
  tags: string[];
};

type NewsItemBase = {
  id: string;
  slug: string;
  title: ReturnType<typeof localized>;
  summary: ReturnType<typeof localized>;
  author: ReturnType<typeof localized>;
  publishedAt: string;
  coverImage?: string;
  content: ReturnType<typeof localized>;
  tags: Array<ReturnType<typeof localized>>;
};

const newsData: readonly NewsItemBase[] = [
  {
    id: "news-2024-paris-dialogue",
    slug: "paris-dialogue",
    title: localized(
      "巴黎文化对话启动：青年艺术家联合公益计划",
      "Paris Cultural Dialogue Launches: Young Artists Join Philanthropic Residency",
    ),
    summary: localized(
      "协会携手法国三家文化机构，推出为期三个月的跨文化对话项目，聚焦青年艺术家的公益实践。",
      "In partnership with three French institutions, the Association is launching a three-month cross-cultural dialogue focused on young artists' philanthropic practice.",
    ),
    author: localized("协会秘书处", "Association Secretariat"),
    publishedAt: "2024-11-22T09:00:00+08:00",
    coverImage: "/artworks/city-light.svg",
    content: localized(
      `![巴黎文化对话开幕式](/news/paris-dialogue.png)

### 合作亮点
- **跨文化工作坊**：邀请巴黎策展人、公益人，与中国青年艺术家开展线上线下交流。
- **公益联动**：项目筹集的善款将用于支持四川凉山的 “山地课堂” 艺术教育计划。

### 参与方式
报名表将于 12 月 5 日上线，可通过协会官网报名。更多资讯请关注我们的微信公众号。`,
      `![Opening of the Paris Cultural Dialogue](/news/paris-dialogue.png)

### Highlights
- **Cross-cultural workshops**: Curators and nonprofit leaders in Paris will collaborate with emerging Chinese artists through hybrid studio sessions.
- **Philanthropic impact**: Funds raised will support the Mountain Classroom arts education program in Liangshan, Sichuan.

### How to join
Applications open on 5 December via the Association website. Follow our WeChat account for updates.`,
    ),
    tags: [
      localized("国际合作", "International Collaboration"),
      localized("青年艺术家", "Young Artists"),
      localized("公益", "Philanthropy"),
    ],
  },
  {
    id: "news-2024-exhibition-results",
    slug: "exhibition-results",
    title: localized("2024 上海青年艺术巡展圆满落幕", "2024 Shanghai Youth Art Tour Concludes"),
    summary: localized(
      "历时 21 天的巡展吸引了超过 12,000 名观众，并现场筹集公益善款 96 万元。",
      "The 21-day tour welcomed over 12,000 visitors and raised 960,000 RMB in charitable contributions.",
    ),
    author: localized("公共关系部", "Public Relations Team"),
    publishedAt: "2024-09-06T10:30:00+08:00",
    coverImage: "/artworks/ink-river.svg",
    content: localized(
      `![上海青年艺术巡展现场](/news/shanghai-tour.png)

### 巡展回顾
- 32 位艺术家带来超过 80 件作品，涵盖绘画、装置、影像等多种媒介。
- 展览现场设置「公益能量站」，观众可了解善款流向与即将启动的公益项目。

### 下一步
巡展将于 2025 年春季登陆成都与广州站，欢迎全国伙伴继续关注并参与。`,
      `![Shanghai Youth Art Tour Exhibition](/news/shanghai-tour.png)

### Highlights
- 32 artists presented more than 80 works across painting, installation, and moving image.
- A “Giving Energy Hub” on site helped visitors learn where donations flow and which initiatives launch next.

### What’s next
The tour travels to Chengdu and Guangzhou in spring 2025—partners nationwide are invited to stay engaged.`,
    ),
    tags: [
      localized("展览回顾", "Exhibition Recap"),
      localized("巡展", "Tour"),
    ],
  },
  {
    id: "news-2024-charity-auction",
    slug: "charity-auction",
    title: localized("年度慈善义卖发布：艺术成为公益的能量桥梁", "Annual Charity Auction Announced: Art as a Bridge for Giving"),
    summary: localized(
      "协会宣布 2024 年度慈善义卖作品名单，所得将用于支持海洋公益与乡村儿童艺术教育。",
      "The Association unveiled the 2024 charity auction lineup, with proceeds supporting marine projects and rural arts education.",
    ),
    author: localized("策展团队", "Curatorial Team"),
    publishedAt: "2024-08-18T08:00:00+08:00",
    coverImage: "/artworks/ocean-whisper.svg",
    content: localized(
      `![慈善义卖聚光灯](/news/charity-auction.png)

### 重点作品
- 《海语微澜》—— 将全部收益捐赠给海南珊瑚保护计划。
- 《城市织锦》—— 支持深圳与香港之间的青年公益合作项目。

### 义卖时间
线上平台将于 9 月 1 日上线预约，线下预展将同时在上海与深圳进行。`,
      `![Spotlight on the charity auction](/news/charity-auction.png)

### Featured works
- “Sea Whisper” — All proceeds fund coral protection efforts in Hainan.
- “City of Woven Light” — Supports youth-driven philanthropic collaboration between Shenzhen and Hong Kong.

### Auction timeline
Online reservations open 1 September, with preview exhibitions in both Shanghai and Shenzhen.`,
    ),
    tags: [
      localized("慈善义卖", "Charity Auction"),
      localized("募资项目", "Fundraising"),
    ],
  },
];

export function listNews(locale: Locale = defaultLocale): NewsItem[] {
  return [...newsData]
    .map((item) => resolveLocalizedValue(item, locale) as NewsItem)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}

export function getNewsBySlug(slug: string, locale: Locale = defaultLocale) {
  const record = newsData.find((item) => item.slug === slug);
  if (!record) {
    return undefined;
  }
  return resolveLocalizedValue(record, locale) as NewsItem;
}
