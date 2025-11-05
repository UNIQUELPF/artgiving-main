import { defaultLocale } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { localized, resolveLocalizedValue } from "../i18n/localize";

export type HonorAward = {
  artworkTitle: string;
  artistName: string;
  artworkImage: string;
  trophyImage: string;
  category: string;
  description: string;
};

export type HonorCeremonyImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type HonorEvent = {
  id: string;
  slug: string;
  title: string;
  dateRange: string;
  location: string;
  summary: string;
  highlights: string[];
  awards: HonorAward[];
  ceremonyImages: HonorCeremonyImage[];
};

type HonorAwardBase = {
  artworkTitle: ReturnType<typeof localized>;
  artistName: ReturnType<typeof localized>;
  artworkImage: string;
  trophyImage: string;
  category: ReturnType<typeof localized>;
  description: ReturnType<typeof localized>;
};

type HonorCeremonyImageBase = {
  src: string;
  alt: ReturnType<typeof localized>;
  caption?: ReturnType<typeof localized>;
};

type HonorEventBase = {
  id: string;
  slug: string;
  title: ReturnType<typeof localized>;
  dateRange: ReturnType<typeof localized>;
  location: ReturnType<typeof localized>;
  summary: ReturnType<typeof localized>;
  highlights: Array<ReturnType<typeof localized>>;
  awards: HonorAwardBase[];
  ceremonyImages: HonorCeremonyImageBase[];
};

const honorEventsData: readonly HonorEventBase[] = [
  {
    id: "honor-2024-suzhou-river",
    slug: "2024-suzhou-river-innovation-awards",
    title: localized(
      "2024 苏州河公益艺术创新奖",
      "2024 Suzhou Creek Public Art Innovation Awards",
    ),
    dateRange: localized(
      "2024年9月18日 · 上海当代艺术博物馆",
      "18 Sept 2024 · Power Station of Art, Shanghai",
    ),
    location: localized("上海", "Shanghai"),
    summary: localized(
      "以“流动中的共创”为主题，评选水环境与公共艺术双向融合的代表作品，现场颁发三项大奖。",
      "Celebrated collaborative works where water stewardship and public art intersect, presenting three major awards under the theme “Co-creation in Motion.”",
    ),
    highlights: [
      localized(
        "联合河光公益基金会与国际评委团共同评审",
        "Co-judged with Riverlight Foundation and an international jury",
      ),
      localized(
        "首度将水质监测数据与艺术叙事结合，提出“数据可视化大奖”",
        "Introduced the Data Visualization Grand Prize, pairing water-monitoring data with artistic storytelling",
      ),
    ],
    awards: [
      {
        artworkTitle: localized("光脉织城", "City of Woven Light"),
        artistName: localized("陈然", "Chen Ran"),
        artworkImage: "/assets/artworks/urban-silk.png",
        trophyImage: "/assets/honors/trophy-gold.png",
        category: localized("社区共创特别奖", "Community Co-creation Special Award"),
        description: localized(
          "光纤织带记录跨城志愿者网络的协作轨迹，评审团认可其在社区互助中的持续影响力。",
          "Fiber-optic threads trace the collaboration routes of cross-city volunteers, earning recognition for sustained community impact.",
        ),
      },
      {
        artworkTitle: localized("青岚叠嶂", "Azure Peaks"),
        artistName: localized("周寅珏", "Zhou Yinjue"),
        artworkImage: "/assets/artworks/azure-peak.png",
        trophyImage: "/assets/honors/trophy-silver.png",
        category: localized("数据可视化大奖", "Data Visualization Grand Prize"),
        description: localized(
          "结合算法绘制高山水系变迁，将环保数据视觉化，助力科研团队与公众对话。",
          "Algorithmic imagery maps mountain watershed changes, visualizing conservation data for dialogue between scientists and the public.",
        ),
      },
    ],
    ceremonyImages: [
      {
        src: "/assets/honors/suzhou-stage.png",
        alt: localized("苏州河公益艺术创新奖颁奖现场舞台", "Stage at the Suzhou Creek Innovation Awards"),
        caption: localized(
          "舞台灯光与投影呈现苏州河的流动意象。",
          "Lighting and projections evoked the flowing imagery of Suzhou Creek.",
        ),
      },
      {
        src: "/assets/honors/suzhou-group.png",
        alt: localized("获奖艺术家与志愿者合影", "Group photo of awardees and volunteers"),
        caption: localized(
          "评审、艺术家与志愿团队在颁奖后合影留念。",
          "Judges, artists, and volunteers gathered for a commemorative photo.",
        ),
      },
    ],
  },
  {
    id: "honor-2023-harmony-awards",
    slug: "2023-harmony-awards",
    title: localized(
      "2023 艺术点亮公益·和鸣奖",
      "2023 Art Lights Philanthropy · Harmony Awards",
    ),
    dateRange: localized(
      "2023年11月12日 · 北京 798 艺术区",
      "12 Nov 2023 · 798 Art District, Beijing",
    ),
    location: localized("北京", "Beijing"),
    summary: localized(
      "表彰艺术推动心理疗愈、社区陪伴的项目，聚焦弱势家庭与儿童心理支持。",
      "Recognised projects where art powers psychological healing and community companionship, centring vulnerable families and children.",
    ),
    highlights: [
      localized(
        "与和鸣家园公益计划、心理学专家联合评选",
        "Jointly evaluated with Harmony Home Initiative and psychology experts",
      ),
      localized(
        "首次设立“年度陪伴行动奖”，鼓励长期志愿服务",
        "Launched the Companionship Initiative of the Year to celebrate long-term volunteerism",
      ),
    ],
    awards: [
      {
        artworkTitle: localized("凰火之梦", "Phoenix Dreamfire"),
        artistName: localized("赵安祺", "Zhao Anqi"),
        artworkImage: "/assets/artworks/phoenix-dream.jpg",
        trophyImage: "/assets/honors/trophy-heart.png",
        category: localized("年度疗愈绘画奖", "Healing Painting of the Year"),
        description: localized(
          "充满热度与希望的油画陪伴流动儿童心理课堂，被誉为最具共情力的作品。",
          "A vivid, hopeful painting that supported migrant children’s therapy sessions, praised for its empathy.",
        ),
      },
      {
        artworkTitle: localized("莲光微澜", "Lotus Radiance"),
        artistName: localized("王恬澜", "Wang Tianlan"),
        artworkImage: "/assets/artworks/lotus-light.png",
        trophyImage: "/assets/honors/trophy-certificate.png",
        category: localized("评审团灵感奖", "Jury Inspiration Award"),
        description: localized(
          "丝绢设色演绎水源守护故事，在公益展览与慈善义卖中引起广泛关注。",
          "Silk pigments retell a story of water guardianship, drawing wide attention during exhibitions and charity sales.",
        ),
      },
    ],
    ceremonyImages: [
      {
        src: "/assets/honors/harmony-stage.png",
        alt: localized("和鸣奖颁奖晚宴现场", "Harmony Awards gala"),
        caption: localized(
          "暖色灯光营造出家一般的颁奖晚宴氛围。",
          "Warm lighting created an intimate, home-like awards ambience.",
        ),
      },
      {
        src: "/assets/honors/harmony-award.png",
        alt: localized("颁奖嘉宾为艺术家授予奖杯", "Presenters awarding trophies to artists"),
        caption: localized(
          "嘉宾在台上为获奖艺术家颁发奖杯并致意。",
          "Presenters congratulated winners on stage with trophies in hand.",
        ),
      },
    ],
  },
];

export function listHonorEvents(locale: Locale = defaultLocale): HonorEvent[] {
  return honorEventsData.map((event) => resolveLocalizedValue(event, locale) as HonorEvent);
}

export function listHonorEventSlugs(): string[] {
  return honorEventsData.map((event) => event.slug);
}

export function getHonorEventBySlug(
  slug: string,
  locale: Locale = defaultLocale,
): HonorEvent | undefined {
  const record = honorEventsData.find((event) => event.slug === slug);
  if (!record) {
    return undefined;
  }
  return resolveLocalizedValue(record, locale) as HonorEvent;
}
