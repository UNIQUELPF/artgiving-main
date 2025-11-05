import { defaultLocale } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { localized, resolveLocalizedValue } from "../i18n/localize";
import { listArtworksByArtistSlug } from "./artworks";

type ArtistBase = {
  id: string;
  slug: string;
  name: ReturnType<typeof localized>;
  avatar: string;
  title: ReturnType<typeof localized>;
  location: ReturnType<typeof localized>;
  disciplines: Array<ReturnType<typeof localized>>;
  summary: ReturnType<typeof localized>;
  biography: Array<ReturnType<typeof localized>>;
  highlights: Array<ReturnType<typeof localized>>;
  contactEmail?: string;
  website?: string;
};

const artistsData: readonly ArtistBase[] = [
  {
    id: "artist-lin-xiaoyan",
    slug: "lin-xiaoyan",
    name: localized("林晓岩", "Lin Xiaoyan"),
    avatar: "/artists/lin-xiaoyan.png",
    title: localized("水墨与城市文化研究者", "Ink artist & urban culture researcher"),
    location: localized("上海", "Shanghai"),
    disciplines: [localized("水墨绘画", "Ink painting"), localized("城市采集", "Urban fieldwork")],
    summary: localized(
      "通过水墨重构城市记忆，将苏州河的声、光、影转译为流动的艺术语言。",
      "Reimagines city memories through ink, translating Suzhou Creek's sounds, light, and shadows into living visual language.",
    ),
    biography: [
      localized(
        "2014 年毕业于中国美术学院国画系，随后赴伦敦艺术大学深造，专注于水墨与城市语境的结合研究。",
        "Graduated from China Academy of Art in 2014 and later studied at University of the Arts London, focusing on merging ink traditions with urban contexts.",
      ),
      localized(
        "近年以驻地创作形式采集城市水文、声音与居民记忆，形成《墨河》系列核心作品。",
        "Recent residencies collect waterways, ambient sound, and community memories to shape the core of her “Ink River” series.",
      ),
      localized(
        "与协会合作期间，推动“河流公益课堂”，邀请青少年参与城市水系的环保与写生行动。",
        "With the association she leads the “River Classroom,” inviting youth to join waterway conservation and sketching sessions.",
      ),
    ],
    highlights: [
      localized("2023 上海青年艺术巡展 · 最佳城市叙事奖", "2023 Shanghai Emerging Art Tour · Best Urban Narrative"),
      localized("2022 “城市之眼”青年驻地计划入选艺术家", "2022 “City Eye” Youth Residency Artist"),
    ],
    website: "https://example.com/lin-xiaoyan",
    contactEmail: "studio@linxiaoyan.cn",
  },
  {
    id: "artist-zhao-anqi",
    slug: "zhao-anqi",
    name: localized("赵安祺", "Zhao Anqi"),
    avatar: "/artists/zhao-anqi.png",
    title: localized("具象绘画与公益叙事创作者", "Figurative painter & social impact storyteller"),
    location: localized("成都 / 上海", "Chengdu / Shanghai"),
    disciplines: [localized("油画", "Oil painting"), localized("社区工作坊", "Community workshops")],
    summary: localized(
      "以热烈色彩描绘基层故事，关注乡村与少数民族儿童的教育权利。",
      "Paints grassroots stories in vivid colors, spotlighting education equity for rural and minority children.",
    ),
    biography: [
      localized(
        "2016 年毕业于四川美术学院油画系，本科期间即投身偏远地区支教，关注教育公平议题。",
        "Graduated from Sichuan Fine Arts Institute in 2016 after volunteering as a rural art teacher and advocating for education equity.",
      ),
      localized(
        "作品《凰火之梦》源自大凉山支教经历，曾在协会巡展中获“最具社会关怀奖”。",
        "Her work “Phoenix Dreamfire” grew from volunteer teaching in Daliangshan and earned the tour’s Social Impact Award.",
      ),
      localized(
        "目前在上海设立工作室，定期举办“画中家乡”青少年艺术辅导计划。",
        "Now based in Shanghai, she runs the “Home in Paint” youth studio supporting local storytelling through art.",
      ),
    ],
    highlights: [
      localized("2022 年度公益艺术奖 · 青年特别提名", "2022 Philanthropic Art Award · Youth Special Mention"),
      localized("2021 涂鸦长廊共创计划首席艺术家", "2021 Graffiti Corridor Co-creation Lead Artist"),
    ],
  },
  {
    id: "artist-han-xuening",
    slug: "han-xuening",
    name: localized("韩雪凝", "Han Xuening"),
    avatar: "/artists/han-xuening.png",
    title: localized("陶瓷装置艺术家", "Ceramic installation artist"),
    location: localized("景德镇 / 北京", "Jingdezhen / Beijing"),
    disciplines: [localized("陶瓷", "Ceramics"), localized("声音装置", "Sound installations")],
    summary: localized(
      "探索陶瓷与声音共振的可能性，并关注听障群体的艺术体验。",
      "Explores resonances between ceramics and sound while designing inclusive experiences for the deaf community.",
    ),
    biography: [
      localized(
        "2015 年于中央美院雕塑系毕业后前往景德镇学习传统陶瓷技艺，逐步将声音与陶瓷结合。",
        "After graduating from CAFA’s sculpture program in 2015 she trained in traditional ceramics in Jingdezhen, integrating sound with clay.",
      ),
      localized(
        "作品《瓷鸣回响》在北京国际公益艺术周展出，观众可与陶瓷圆盘互动发声。",
        "Her installation “Porcelain Resonance” debuted at the Beijing Philanthropy Art Week, inviting visitors to trigger tones from suspended plates.",
      ),
      localized(
        "与协会合作开展“声音花园”工作坊，为听障儿童提供音乐与触觉艺术体验。",
        "Collaborates on the “Sound Garden” workshop to offer musical and tactile art experiences for children with hearing loss.",
      ),
    ],
    highlights: [
      localized("2024 国际陶艺双年展 · 实验陶瓷单元入围", "2024 International Ceramics Biennial · Experimental Ceramics Finalist"),
      localized("2023 声音艺术周特邀艺术家", "2023 Sound Art Week Featured Artist"),
    ],
  },
  {
    id: "artist-chen-ran",
    slug: "chen-ran",
    name: localized("陈然", "Chen Ran"),
    avatar: "/artists/chen-ran.png",
    title: localized("综合材料与社区共创设计师", "Mixed-media & community co-creation designer"),
    location: localized("深圳 / 香港", "Shenzhen / Hong Kong"),
    disciplines: [localized("装置艺术", "Installation art"), localized("纤维艺术", "Fiber art")],
    summary: localized(
      "以丝线与社区故事织出城市共享的“公益织锦”，关注跨城协作。",
      "Weaves community stories and fibers into public “philanthropy tapestries,” mapping cross-city collaboration.",
    ),
    biography: [
      localized(
        "毕业于香港理工大学环境设计专业，擅长以纤维材料营造空间叙事。",
        "Graduated in environmental design from Hong Kong PolyU, specializing in spatial storytelling with fiber materials.",
      ),
      localized(
        "在深圳社区艺术工坊担任主理人，带领志愿者完成《城市织锦》装置。",
        "Leads a Shenzhen community art lab where volunteers co-created the installation “City Tapestry.”",
      ),
      localized(
        "积极推动深港青年共同参与社区改造与公益实践，作品屡获社会创新奖项。",
        "Champions youth participation across Shenzhen and Hong Kong in community redesign and social innovation projects.",
      ),
    ],
    highlights: [
      localized("2024 粤港澳设计奖 · 公益创新类金奖", "2024 Greater Bay Design Awards · Gold in Philanthropy Innovation"),
      localized("2023 城市共创计划 · 年度贡献团队", "2023 Urban Co-creation Program · Contribution Team of the Year"),
    ],
  },
  {
    id: "artist-wang-tianlan",
    slug: "wang-tianlan",
    name: localized("王恬澜", "Wang Tianlan"),
    avatar: "/artists/wang-tianlan.png",
    title: localized("丝绢水墨与生态保护倡导者", "Silk-ink artist & ecology advocate"),
    location: localized("巴黎 / 杭州", "Paris / Hangzhou"),
    disciplines: [localized("丝绢设色", "Pigments on silk"), localized("生态艺术", "Eco art")],
    summary: localized(
      "以丝绢设色描绘水源故事，倡议国际水环境保护与公益合作。",
      "Paints freshwater stories on silk, advocating for global water stewardship and collaborative philanthropy.",
    ),
    biography: [
      localized(
        "2012 年杭州师范大学毕业后赴巴黎艺术学院进修，专研丝绢染绘技法。",
        "After graduating from Hangzhou Normal University in 2012 she studied silk painting techniques in Paris.",
      ),
      localized(
        "作品《莲光微澜》在巴黎文化交流艺术展售出，收益支持“水源守护”项目。",
        "Her piece “Lotus Radiance” sold at the Paris cultural exchange exhibition, funding the Water Guardians program.",
      ),
      localized(
        "现居巴黎，定期组织中法青年艺术家共同参与生态主题创作。",
        "Now based in Paris, she convenes Chinese and French youth artists for eco-themed collaborations.",
      ),
    ],
    highlights: [
      localized("2024 巴黎文化交流艺术展 · 最佳视觉奖", "2024 Paris Cross-Cultural Exhibition · Best Visual Award"),
      localized("2021 法国生态基金会艺术巡展特邀艺术家", "2021 French Ecology Foundation Art Tour Featured Artist"),
    ],
  },
  {
    id: "artist-zhou-yinjue",
    slug: "zhou-yinjue",
    name: localized("周寅珏", "Zhou Yinjue"),
    avatar: "/artists/zhou-yinjue.png",
    title: localized("数字艺术与山区教育计划发起人", "Digital artist & mountain education advocate"),
    location: localized("贵阳 / 北京", "Guiyang / Beijing"),
    disciplines: [localized("数字绘画", "Digital painting"), localized("数据艺术", "Data art")],
    summary: localized(
      "运用算法绘画记录少数民族村落风貌，推动数字艺术教育普及。",
      "Uses algorithmic painting to archive minority villages and expand access to digital art education.",
    ),
    biography: [
      localized(
        "毕业于中国传媒大学数字媒体艺术系，研究方向为数据可视化与生成艺术。",
        "Graduated in digital media art from Communication University of China, researching data visualization and generative art.",
      ),
      localized(
        "与协会联合发起“山地课堂”项目，在贵州山区开展数字绘画工作坊。",
        "Co-founded the Mountain Classroom program in Guizhou, leading digital painting workshops for local youth.",
      ),
      localized(
        "致力于通过艺术科技赋能地方教育，倡导可持续的创作资源共享。",
        "Advocates for sustainable creative resources, using art-tech to empower regional education.",
      ),
    ],
    highlights: [
      localized("2023 数字未来艺术奖 · 生成艺术优秀作品", "2023 Digital Futures Award · Outstanding Generative Work"),
      localized("2022 贵州公益创新大赛 · 优秀倡议奖", "2022 Guizhou Social Innovation Awards · Outstanding Initiative"),
    ],
  },
  {
    id: "artist-liu-jingyi",
    slug: "liu-jingyi",
    name: localized("刘婧仪", "Liu Jingyi"),
    avatar: "/artists/liu-jingyi.png",
    title: localized("光纤互动装置艺术家", "Fiber-optic interactive installation artist"),
    location: localized("重庆", "Chongqing"),
    disciplines: [localized("光纤装置", "Fiber-optic installation"), localized("跨代共创", "Intergenerational co-creation")],
    summary: localized(
      "以光线与丝绸构筑情感地景，让长者与青年在创作中互相陪伴。",
      "Builds luminous textile landscapes where elders and youth co-create and accompany one another.",
    ),
    biography: [
      localized(
        "毕业于四川美术学院新媒体系，作品关注时间与记忆的交织。",
        "Graduated from Sichuan Fine Arts Institute in new media, exploring the weave of time and memory.",
      ),
      localized(
        "在重庆社区养老中心驻地，与长者共同编织《丝韵共鸣》装置。",
        "Completed a residency in a Chongqing eldercare center, co-weaving the installation “Silk Resonance.”",
      ),
      localized(
        "持续推动“光影回忆录”计划，收集社区故事并转化为公共艺术。",
        "Leads the ongoing “Light & Memory” project, converting community stories into public art.",
      ),
    ],
    highlights: [
      localized("2024 西南青年艺术周 · 最佳公共艺术奖", "2024 Southwest Youth Art Week · Best Public Art"),
      localized("2023 社区艺术共创计划优胜团队", "2023 Community Art Co-creation · Winning Team"),
    ],
  },
  {
    id: "artist-guo-chenxi",
    slug: "guo-chenxi",
    name: localized("郭晨曦", "Guo Chenxi"),
    avatar: "/artists/guo-chenxi.png",
    title: localized("影像与互动媒体艺术家", "Video & interactive media artist"),
    location: localized("上海", "Shanghai"),
    disciplines: [localized("数字影像", "Digital video"), localized("舞台设计", "Stage design")],
    summary: localized(
      "结合光影与舞蹈叙事，为听障舞者创造可视化的节奏场域。",
      "Blends light imagery with dance storytelling, creating visual rhythm spaces for deaf performers.",
    ),
    biography: [
      localized(
        "毕业于上海戏剧学院舞台设计系，后转向数字影像与互动媒体创作。",
        "Graduated in stage design from Shanghai Theatre Academy before moving into digital and interactive media.",
      ),
      localized(
        "作品《静夜城光》与聋人舞团共创，义卖收益支持听障者辅具采购。",
        "Co-created “City Lights at Night” with a deaf dance troupe; sales fund assistive devices for the community.",
      ),
      localized(
        "目前开发“光束行动”平台，连接舞蹈、影像与公益演出。",
        "Developing the “Lightbeam Initiative” platform linking dance, projection, and social impact performances.",
      ),
    ],
    highlights: [
      localized("2023 上海公共艺术季 · 互动舞台奖", "2023 Shanghai Public Art Season · Interactive Stage Award"),
      localized("2022 媒体艺术节青年单元入选", "2022 Media Art Festival · Youth Selection"),
    ],
  },
  {
    id: "artist-ye-chuan",
    slug: "ye-chuan",
    name: localized("叶川", "Ye Chuan"),
    avatar: "/artists/ye-chuan.png",
    title: localized("海洋生态主题艺术家", "Marine ecology-focused artist"),
    location: localized("海南 / 广州", "Hainan / Guangzhou"),
    disciplines: [localized("丙烯绘画", "Acrylic painting"), localized("环保行动", "Environmental action")],
    summary: localized(
      "关注海洋生态与志愿行动，作品记录海龟巡护与珊瑚修复故事。",
      "Documents sea turtle patrols and coral restoration through painting, amplifying marine conservation work.",
    ),
    biography: [
      localized(
        "广州美术学院毕业，常年在海南开展海洋生态志愿服务。",
        "Graduated from Guangzhou Academy of Fine Arts and volunteers year-round on Hainan’s coasts.",
      ),
      localized(
        "作品《海语微澜》致敬夜间巡护的志愿者，同时推广海洋环保知识。",
        "Her work “Sea Whisper” honors nighttime patrol volunteers while sharing ocean protection knowledge.",
      ),
      localized(
        "发起“海岛美术课”，教当地儿童使用回收材料进行创作。",
        "Founded the “Island Art Class,” teaching local children to create with recovered materials.",
      ),
    ],
    highlights: [
      localized("2024 南海青年环保奖 · 艺术行动特别奖", "2024 South China Sea Youth Eco Award · Art for Action"),
      localized("2022 海洋公益联盟合作艺术家", "2022 Ocean Philanthropy Alliance Partner Artist"),
    ],
  },
  {
    id: "artist-meng-yanchuan",
    slug: "meng-yanchuan",
    name: localized("孟言川", "Meng Yanchuan"),
    avatar: "/artists/meng-yanchuan.png",
    title: localized("水墨与舞蹈跨界艺术家", "Ink painter & dance collaborator"),
    location: localized("乌鲁木齐 / 北京", "Urumqi / Beijing"),
    disciplines: [localized("水墨绘画", "Ink painting"), localized("舞蹈合作", "Dance collaboration")],
    summary: localized(
      "以水墨捕捉舞者的动态能量，致力于少数民族舞蹈文化的记录与推广。",
      "Captures dancers’ kinetic energy in ink while documenting and sharing minority dance traditions.",
    ),
    biography: [
      localized(
        "中央民族大学舞蹈专业背景，后自学水墨与书法，形成独特的“舞墨”风格。",
        "Trained in dance at Minzu University before self-studying ink and calligraphy to craft a “dance-ink” style.",
      ),
      localized(
        "为新疆公益舞蹈课堂创作《墨舞长风》，记录青年舞者的身姿。",
        "Created “Ink Dance on the Long Wind” for a Xinjiang nonprofit dance class, capturing youth performers in motion.",
      ),
      localized(
        "积极组织跨地域交流演出，让更多人看见边疆年轻舞者的力量。",
        "Organizes cross-region showcases so wider audiences witness the strength of young borderland dancers.",
      ),
    ],
    highlights: [
      localized("2024 丝绸之路青年艺术节 · 优秀作品奖", "2024 Silk Road Youth Art Festival · Outstanding Work"),
      localized("2023 少数民族文化守护计划 · 年度人物", "2023 Minority Culture Guardians Program · Honoree"),
    ],
  },
] ;

export type Artist = {
  id: string;
  slug: string;
  name: string;
  avatar: string;
  title: string;
  location: string;
  disciplines: string[];
  summary: string;
  biography: string[];
  highlights: string[];
  contactEmail?: string;
  website?: string;
};

export function listArtists(locale: Locale = defaultLocale): Artist[] {
  return artistsData.map((item) => resolveLocalizedValue(item, locale) as Artist);
}

export function listArtistSlugs(): string[] {
  return artistsData.map((artist) => artist.slug);
}

export function getArtistBySlug(slug: string, locale: Locale = defaultLocale): Artist | undefined {
  const record = artistsData.find((artist) => artist.slug === slug);
  if (!record) {
    return undefined;
  }
  return resolveLocalizedValue(record, locale) as Artist;
}

export function listArtworksForArtist(slug: string, locale: Locale = defaultLocale) {
  return listArtworksByArtistSlug(slug, locale);
}
