import { defaultLocale } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { localized, resolveLocalizedValue } from "../i18n/localize";

export type DonationMedia = {
  images?: string[];
  videoUrl?: string;
};

export type DonationRecord = {
  donorName: string;
  amount: number;
  message?: string;
  donatedAt: string;
};

export type DonationProject = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  fundUsage: string;
  description: string;
  progress: {
    raised: number;
    goal: number;
    lastUpdated: string;
  };
  media: DonationMedia;
  recentDonations: DonationRecord[];
};

type DonationRecordBase = {
  donorName: ReturnType<typeof localized>;
  amount: number;
  message?: ReturnType<typeof localized>;
  donatedAt: string;
};

type DonationProjectBase = {
  id: string;
  slug: string;
  name: ReturnType<typeof localized>;
  summary: ReturnType<typeof localized>;
  fundUsage: ReturnType<typeof localized>;
  description: ReturnType<typeof localized>;
  progress: DonationProject["progress"];
  media: DonationMedia;
  recentDonations: DonationRecordBase[];
};

const donationProjectsData: readonly DonationProjectBase[] = [
  {
    id: "donation-riverlight-classroom",
    slug: "riverlight-classroom",
    name: localized("苏州河公益课堂 ·“河流守护者”计划", "Suzhou Creek Classroom · River Guardians"),
    summary: localized(
      "为沿岸学校搭建水质实验课堂，让孩子们以艺术和科学认识城市水系。",
      "Builds water-quality labs with riverside schools so students explore urban waterways through art and science.",
    ),
    fundUsage: localized(
      "采购水质检测设备、课堂艺术材料、资助流域生态讲师与艺术家驻校。",
      "Funds water-testing kits, classroom art supplies, and residencies for watershed educators and artists.",
    ),
    description: localized(
      "项目将艺术创作与科学实验结合，邀请艺术家与环保专家为青少年开设“河流守护者”课程。课程成果将于年度艺术节展示，唤起公众对水环境的关注。",
      "Combines art-making with science labs—artists and ecologists lead “River Guardian” sessions whose results showcase at the annual festival, inspiring public care for waterways.",
    ),
    progress: {
      raised: 186000,
      goal: 250000,
      lastUpdated: "2024-12-10",
    },
    media: {
      images: ["/donations/riverlight/river-lesson.png"],
    },
    recentDonations: [
      {
        donorName: localized("匿名", "Anonymous"),
        amount: 3000,
        message: localized("期待孩子们成为真正的守护者。", "Hoping the students become true guardians."),
        donatedAt: "2024-12-09T14:20:00+08:00",
      },
      {
        donorName: localized("江岸企业志愿团", "Riverfront Corporate Volunteers"),
        amount: 10000,
        donatedAt: "2024-12-08T10:15:00+08:00",
      },
      {
        donorName: localized("王女士", "Ms. Wang"),
        amount: 520,
        message: localized("向河光课堂加油。", "Cheering on the Riverlight Classroom."),
        donatedAt: "2024-12-07T22:05:00+08:00",
      },
      {
        donorName: localized("匿名", "Anonymous"),
        amount: 200,
        donatedAt: "2024-12-07T18:40:00+08:00",
      },
      {
        donorName: localized("Lin Studio", "Lin Studio"),
        amount: 5000,
        message: localized("持续支持河流教育。", "Continuing to back river education."),
        donatedAt: "2024-12-06T09:30:00+08:00",
      },
    ],
  },
  {
    id: "donation-harmony-family",
    slug: "harmony-family",
    name: localized("和鸣家园 · 家庭艺术疗愈基金", "Harmony Home · Family Art Therapy Fund"),
    summary: localized(
      "为城市弱势家庭提供持续的艺术疗愈课程及心理支持，建设情绪休憩空间。",
      "Provides ongoing art-therapy and psychological support for vulnerable urban families while creating emotional respite spaces.",
    ),
    fundUsage: localized(
      "聘请专业心理师与艺术导师，维护疗愈空间，制作共创展览与故事手册。",
      "Covers professional therapists and art mentors, space upkeep, and co-created exhibitions and story booklets.",
    ),
    description: localized(
      "通过“心光艺术课堂”与“家庭共创展”，陪伴流动儿童、失独家庭与照护者。课程成果将在社区巡展，让更多市民理解与参与支持网络。",
      "Through Heartlight classes and family co-create shows, the project accompanies migrant children, bereaved families, and caregivers—touring works in communities to expand understanding and support.",
    ),
    progress: {
      raised: 94000,
      goal: 150000,
      lastUpdated: "2024-12-11",
    },
    media: {
      images: ["/donations/harmony/harmony-class.png"],
    },
    recentDonations: [
      {
        donorName: localized("心语合唱团", "Heartvoice Choir"),
        amount: 8000,
        donatedAt: "2024-12-10T17:10:00+08:00",
      },
      {
        donorName: localized("匿名", "Anonymous"),
        amount: 2000,
        message: localized("愿每个家庭都被温柔以待。", "May every family be met with gentleness."),
        donatedAt: "2024-12-09T20:55:00+08:00",
      },
      {
        donorName: localized("张同学", "Student Zhang"),
        amount: 188,
        donatedAt: "2024-12-09T11:05:00+08:00",
      },
      {
        donorName: localized("添翼基金", "WingPlus Foundation"),
        amount: 20000,
        donatedAt: "2024-12-08T15:25:00+08:00",
      },
      {
        donorName: localized("匿名", "Anonymous"),
        amount: 520,
        message: localized("守护家庭。", "Standing by every family."),
        donatedAt: "2024-12-08T07:18:00+08:00",
      },
    ],
  },
  {
    id: "donation-oceanlink",
    slug: "oceanlink",
    name: localized("海洋连线联盟 · 珊瑚修复与艺术义卖", "Oceanlink Alliance · Coral Revival & Art Sale"),
    summary: localized(
      "筹集海龟监测设备与珊瑚苗培育经费，结合艺术义卖提升公众认知。",
      "Raises funds for turtle monitoring gear and coral nurseries while using art sales to elevate public awareness.",
    ),
    fundUsage: localized(
      "采购潜水监测设备、运营海岛志愿者中心、举办海洋艺术义卖及教育活动。",
      "Supports dive monitoring kits, volunteer hubs on islands, and marine art sales plus education events.",
    ),
    description: localized(
      "项目在海南与香港两地设置“蓝色灯塔”装置，通过艺术作品记录海洋故事，所有收益定向用于珊瑚修复与巡护员培训。",
      "Installs “Blue Lighthouse” artworks in Hainan and Hong Kong, chronicling marine stories and directing proceeds to coral restoration and ranger training.",
    ),
    progress: {
      raised: 312000,
      goal: 400000,
      lastUpdated: "2024-12-05",
    },
    media: {
      images: ["/donations/ocean/ocean-dive.png"],
    },
    recentDonations: [
      {
        donorName: localized("湾区青年志愿队", "Greater Bay Youth Volunteers"),
        amount: 12000,
        donatedAt: "2024-12-10T12:35:00+08:00",
      },
      {
        donorName: localized("匿名", "Anonymous"),
        amount: 500,
        message: localized("守护珊瑚。", "Protect the coral."),
        donatedAt: "2024-12-09T19:55:00+08:00",
      },
      {
        donorName: localized("ColorWave Studio", "ColorWave Studio"),
        amount: 8800,
        donatedAt: "2024-12-09T14:05:00+08:00",
      },
      {
        donorName: localized("匿名", "Anonymous"),
        amount: 300,
        donatedAt: "2024-12-08T16:18:00+08:00",
      },
      {
        donorName: localized("海岸小学 Parent Club", "Coastal Primary Parent Club"),
        amount: 3600,
        donatedAt: "2024-12-08T09:42:00+08:00",
      },
    ],
  },
];

export function listDonationProjects(locale: Locale = defaultLocale): DonationProject[] {
  return donationProjectsData.map((item) => resolveLocalizedValue(item, locale) as DonationProject);
}

export function listDonationProjectSlugs(): string[] {
  return donationProjectsData.map((project) => project.slug);
}

export function getDonationProjectBySlug(
  slug: string,
  locale: Locale = defaultLocale,
): DonationProject | undefined {
  const record = donationProjectsData.find((project) => project.slug === slug);
  if (!record) {
    return undefined;
  }
  return resolveLocalizedValue(record, locale) as DonationProject;
}
