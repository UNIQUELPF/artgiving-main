import { defaultLocale } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { localized, resolveLocalizedValue } from "../i18n/localize";

export type Charity = {
  id: string;
  slug: string;
  name: string;
  logo: string;
  tagline: string;
  foundedYear: string;
  region: string;
  focusAreas: string[];
  summary: string;
  mission: string[];
  programs: {
    title: string;
    description: string;
    impact: string;
  }[];
  contactEmail?: string;
  website?: string;
};

type CharityBase = {
  id: string;
  slug: string;
  name: ReturnType<typeof localized>;
  logo: string;
  tagline: ReturnType<typeof localized>;
  foundedYear: string;
  region: ReturnType<typeof localized>;
  focusAreas: Array<ReturnType<typeof localized>>;
  summary: ReturnType<typeof localized>;
  mission: Array<ReturnType<typeof localized>>;
  programs: Array<{
    title: ReturnType<typeof localized>;
    description: ReturnType<typeof localized>;
    impact: ReturnType<typeof localized>;
  }>;
  contactEmail?: string;
  website?: string;
};

const charitiesData: readonly CharityBase[] = [
  {
    id: "charity-riverlight",
    slug: "riverlight-foundation",
    name: localized("河光公益基金会", "Riverlight Philanthropic Foundation"),
    logo: "/charities/riverlight.png",
    tagline: localized("守护城市水系与公共空间。", "Safeguarding urban waterways and shared public spaces."),
    foundedYear: "2011",
    region: localized("上海 / 长三角", "Shanghai / Yangtze River Delta"),
    focusAreas: [
      localized("水环境保护", "Water conservation"),
      localized("社区教育", "Community education"),
      localized("公共艺术", "Public art"),
    ],
    summary: localized(
      "专注城市河流生态与公共空间治理，倡导以艺术介入社区环保，以“水+艺术”唤起居民参与。",
      "Focuses on river ecology and public-space stewardship, using art-driven “water + art” programs to invite residents into environmental action.",
    ),
    mission: [
      localized(
        "通过艺术与科技手段记录城市河流生态，让公众直观感受水体变化。",
        "Document river ecosystems through art and technology so the public can sense changes first-hand.",
      ),
      localized(
        "支持青年艺术家开展流域驻地计划，将作品转化为环保行动。",
        "Support emerging artists in watershed residencies that translate artworks into environmental initiatives.",
      ),
      localized(
        "搭建居民志愿网络，组织河道巡护、环保课堂与艺术节。",
        "Build resident volunteer networks for river patrols, eco classes, and art festivals.",
      ),
    ],
    programs: [
      {
        title: localized("苏州河流动实验室", "Suzhou Creek Flow Lab"),
        description: localized(
          "邀请艺术家、科学家与学生共建河流观察站，收集水样、声景与影像素材。",
          "Artists, scientists, and students co-create river observatories, collecting water samples, soundscapes, and visual archives.",
        ),
        impact: localized("2023 年覆盖 6 所学校，参与青少年 480 人次。", "Engaged 480 students across six schools in 2023."),
      },
      {
        title: localized("河畔公共艺术节", "Riverside Public Art Festival"),
        description: localized(
          "每年与协会合作举办艺术节，通过装置、影像作品触发公众对水环境的关注与行动。",
          "Annual festival staged with the association where installations and media works spark public attention and action for waterways.",
        ),
        impact: localized(
          "累计吸引 5.2 万名市民参与，募集善款 260 万元。",
          "Has welcomed 52,000 attendees and raised 2.6 million RMB for river initiatives.",
        ),
      },
    ],
    website: "https://example.org/riverlight",
    contactEmail: "hello@riverlight.org",
  },
  {
    id: "charity-heron",
    slug: "heron-youth-art",
    name: localized("苍鹭青年艺术共创中心", "Heron Youth Co-creation Center"),
    logo: "/charities/heron.png",
    tagline: localized("让山区青年以艺术记录家乡故事。", "Empowering mountain youth to archive their hometown stories through art."),
    foundedYear: "2015",
    region: localized("贵州 / 云南", "Guizhou / Yunnan"),
    focusAreas: [
      localized("青年教育", "Youth education"),
      localized("乡村振兴", "Rural revitalization"),
      localized("数字艺术", "Digital art"),
    ],
    summary: localized(
      "扎根西南山区，扶持青年利用影像、数字艺术讲述乡村故事，推动教育公平与文化传承。",
      "Rooted in Southwest mountain regions, supporting youth who use film and digital art to tell rural stories and advance education equity.",
    ),
    mission: [
      localized(
        "提供长期奖学金与硬件支持，帮助山区青年掌握影像、数字绘画技能。",
        "Provide scholarships and equipment so mountain youth can master filmmaking and digital painting skills.",
      ),
      localized(
        "与协会合作，搭建国际交流平台，让青年作品走向海外展览。",
        "Partner with the association to build international exchange platforms that bring youth works to global exhibitions.",
      ),
      localized(
        "推动乡村文化记录工程，建立可持续的数字档案库。",
        "Advance cultural archiving initiatives and maintain sustainable digital repositories for rural communities.",
      ),
    ],
    programs: [
      {
        title: localized("山地课堂", "Mountain Classroom"),
        description: localized(
          "与协会共建数字绘画工作坊，邀请艺术家授课并带领青年记录家乡风貌。",
          "Co-runs digital art workshops with the association, inviting artists to teach and guide youth in documenting their hometowns.",
        ),
        impact: localized("三年培训 320 名学员，产出 1,200 余幅作品。", "Trained 320 students over three years, producing more than 1,200 artworks."),
      },
      {
        title: localized("云上展厅", "Cloud Gallery"),
        description: localized(
          "打造线上沉浸式展览平台，展示乡村故事并链接教育资源、公益捐赠。",
          "Created an immersive online gallery showcasing rural narratives while linking education resources and donations.",
        ),
        impact: localized(
          "累计吸引 80 万人次浏览，促成 48 个公益项目对接。",
          "Attracted 800,000 visits and brokered 48 philanthropic collaborations.",
        ),
      },
    ],
    website: "https://example.org/heron",
  },
  {
    id: "charity-oceanlink",
    slug: "oceanlink-alliance",
    name: localized("海洋连线公益联盟", "Oceanlink Alliance"),
    logo: "/charities/oceanlink.png",
    tagline: localized(
      "守护海洋生物多样性，让艺术成为蓝色星球的语言。",
      "Protect ocean biodiversity and let art speak for the blue planet.",
    ),
    foundedYear: "2009",
    region: localized("海南 / 香港 / 新加坡", "Hainan / Hong Kong / Singapore"),
    focusAreas: [
      localized("海洋保护", "Marine conservation"),
      localized("志愿行动", "Volunteer action"),
      localized("艺术传播", "Artistic outreach"),
    ],
    summary: localized(
      "跨地区的海洋环保网络，透过艺术展览、义卖与志愿行动推动珊瑚、海龟等生物保护。",
      "A cross-regional marine network leveraging exhibitions, charity sales, and volunteerism to protect coral, sea turtles, and other species.",
    ),
    mission: [
      localized(
        "联合海洋科研机构与艺术家，以艺术展览筹集珊瑚修复经费。",
        "Partner with marine scientists and artists to raise coral restoration funds via exhibitions.",
      ),
      localized(
        "训练海洋巡护志愿者，并在沿海社区开展环保教育。",
        "Train volunteer patrol teams and deliver environmental education in coastal communities.",
      ),
      localized(
        "建立海洋故事数据库，记录志愿者与艺术家的行动日记。",
        "Build a marine story archive documenting volunteers' and artists' field journals.",
      ),
    ],
    programs: [
      {
        title: localized("蓝色灯塔计划", "Blue Lighthouse Initiative"),
        description: localized(
          "与艺术家共同设计灯塔式装置，放置在沿海学校，传播海洋知识并募集善款。",
          "Co-design lighthouse installations for coastal schools, spreading ocean knowledge while raising funds.",
        ),
        impact: localized(
          "2024 年覆盖 18 所学校，捐助 35 套海龟监测设备。",
          "Reached 18 schools in 2024 and funded 35 sea turtle monitoring kits.",
        ),
      },
      {
        title: localized("海洋艺术义卖季", "Ocean Art Sale Season"),
        description: localized(
          "结合线上展厅与实体预展，售卖海洋主题艺术作品，款项定向支持珊瑚修复。",
          "Combines online galleries with physical previews to sell ocean-themed artworks that fund coral rehabilitation.",
        ),
        impact: localized(
          "累计筹集 480 万元，修复珊瑚礁 12,000 平方米。",
          "Raised 4.8 million RMB, restoring 12,000 square meters of reef habitat.",
        ),
      },
    ],
    contactEmail: "support@oceanlink.org",
  },
  {
    id: "charity-harmonyhome",
    slug: "harmony-home",
    name: localized("和鸣家园公益计划", "Harmony Home Initiative"),
    logo: "/charities/harmony-home.png",
    tagline: localized("陪伴城市弱势家庭，用艺术疗愈生活。", "Accompanying vulnerable urban families with healing arts."),
    foundedYear: "2017",
    region: localized("北京 / 天津", "Beijing / Tianjin"),
    focusAreas: [
      localized("心理关怀", "Emotional wellness"),
      localized("家庭支持", "Family support"),
      localized("艺术疗愈", "Art therapy"),
    ],
    summary: localized(
      "为城市流动儿童、失独家庭提供心理与艺术疗愈方案，打造“家”的支持网络。",
      "Provides art-based therapy and psychological care for migrant children and bereaved families, building a supportive home network.",
    ),
    mission: [
      localized(
        "与专业心理师及艺术家合作，开发艺术疗愈课程。",
        "Co-design art therapy curricula with therapists and artists.",
      ),
      localized(
        "举办家庭共创展览，让公众看见弱势家庭的力量与需求。",
        "Host family co-creation exhibitions to highlight the strengths and needs of vulnerable households.",
      ),
      localized(
        "建立志愿者陪伴小组，提供长期情绪支持与文化体验。",
        "Form volunteer companion circles that offer long-term emotional support and cultural experiences.",
      ),
    ],
    programs: [
      {
        title: localized("心光艺术课堂", "Heartlight Art Class"),
        description: localized(
          "针对流动儿童设计的艺术疗愈课程，通过绘画、舞蹈释放情绪，提升自信。",
          "Art therapy sessions tailored for migrant children, using painting and movement to release emotions and build confidence.",
        ),
        impact: localized(
          "累计服务 1,500 名儿童，形成 200 组家庭成长档案。",
          "Served 1,500 children to date, creating growth journals for 200 families.",
        ),
      },
      {
        title: localized("城市温度展", "City Warmth Exhibition"),
        description: localized(
          "集合家庭共创作品，在城市公共空间巡展，倡导包容与支持。",
          "Tours public spaces with family co-created works that advocate for empathy and support.",
        ),
        impact: localized(
          "展览巡回 8 个城市，带动 10 万人次线下参与。",
          "Has visited eight cities, engaging 100,000 in-person attendees.",
        ),
      },
    ],
  },
  {
    id: "charity-silkroad",
    slug: "silkroad-cultural-fund",
    name: localized("丝路文化公益基金", "Silk Road Cultural Fund"),
    logo: "/charities/silkroad.png",
    tagline: localized("连接丝路沿线文化，扶植青年艺术与公益创新。", "Connecting Silk Road cultures while nurturing youth art and social innovation."),
    foundedYear: "2013",
    region: localized("西安 / 乌鲁木齐 / 喀什", "Xi'an / Urumqi / Kashgar"),
    focusAreas: [
      localized("文化传承", "Cultural heritage"),
      localized("民族艺术", "Ethnic arts"),
      localized("公益创新", "Social innovation"),
    ],
    summary: localized(
      "聚焦丝路沿线城市的文化与公益创新，支持青年艺术家与社会组织合作项目。",
      "Champions cultural and philanthropic innovation along the Silk Road by backing collaborations between youth artists and civic groups.",
    ),
    mission: [
      localized(
        "筹建丝路青年艺术驻地，促进跨区域文化交流。",
        "Establish youth residencies along the Silk Road to foster cross-regional cultural exchange.",
      ),
      localized(
        "资助民族音乐、舞蹈、手工艺项目，与公益议题结合。",
        "Fund ethnic music, dance, and craft initiatives that align with social causes.",
      ),
      localized(
        "建立丝路公益创新挑战赛，孵化具有社会影响力的项目。",
        "Run a Silk Road innovation challenge to incubate high-impact social ventures.",
      ),
    ],
    programs: [
      {
        title: localized("丝路驻地计划", "Silk Road Residency"),
        description: localized(
          "每年遴选 12 位青年艺术家到丝路沿线城市驻地创作，与当地学校、机构合作。",
          "Selects 12 young artists annually for residencies across Silk Road cities, collaborating with local schools and organizations.",
        ),
        impact: localized("孵化 58 件跨界作品，覆盖 3 万名受益者。", "Produced 58 cross-disciplinary works reaching 30,000 participants."),
      },
      {
        title: localized("丝路公益挑战赛", "Silk Road Impact Challenge"),
        description: localized(
          "鼓励青年团队结合文化资源与社会议题，提出可持续的公益解决方案。",
          "Encourages youth teams to merge cultural assets with social issues to design sustainable solutions.",
        ),
        impact: localized(
          "迄今支持 34 个项目落地，累计影响人群 12 万。",
          "Supported 34 projects to launch, impacting 120,000 people to date.",
        ),
      },
    ],
    website: "https://example.org/silkroad",
  },
];

export function listCharities(locale: Locale = defaultLocale): Charity[] {
  return charitiesData.map((item) => resolveLocalizedValue(item, locale) as Charity);
}

export function listCharitySlugs(): string[] {
  return charitiesData.map((charity) => charity.slug);
}

export function getCharityBySlug(
  slug: string,
  locale: Locale = defaultLocale,
): Charity | undefined {
  const record = charitiesData.find((charity) => charity.slug === slug);
  if (!record) {
    return undefined;
  }
  return resolveLocalizedValue(record, locale) as Charity;
}
