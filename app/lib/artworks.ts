import { defaultLocale } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { localized, resolveLocalizedValue, type ResolvedLocaleValue } from "../i18n/localize";

export type ArtworkStatus = "available" | "reserved";
export type ArtworkCategory =
  | "painting"
  | "installation"
  | "ceramics"
  | "digital";

type ArtworkBase = {
  id: string;
  slug: string;
  title: ReturnType<typeof localized>;
  artist: ReturnType<typeof localized>;
  artistSlug: string;
  medium: ReturnType<typeof localized>;
  dimensions: string;
  year: string;
  status: ArtworkStatus;
  category: ArtworkCategory;
  heroImage: string;
  description: ReturnType<typeof localized>;
  background: ReturnType<typeof localized>;
  meaning: ReturnType<typeof localized>;
};

const artworkCategoryLabels: Record<ArtworkCategory, ReturnType<typeof localized>> = {
  painting: localized("绘画", "Painting"),
  installation: localized("装置/综合材料", "Installation / Mixed Media"),
  ceramics: localized("陶瓷艺术", "Ceramic Art"),
  digital: localized("数字艺术", "Digital Art"),
};

const artworksData = [
  {
    id: "art-ink-river",
    slug: "ink-river",
    title: localized("墨河澄流", "Ink River, Clear Current"),
    artist: localized("林晓岩", "Lin Xiaoyan"),
    artistSlug: "lin-xiaoyan",
    medium: localized("纸本水墨", "Ink on paper"),
    dimensions: "96cm × 180cm",
    year: "2023",
    status: "available",
    category: "painting",
    heroImage: "/assets/artworks/ink-river.jpg",
    description: localized(
      "大幅水墨重山叠影，将苏州河的晨曦倒映与现代建筑线条并置，呈现流动的都市景致。",
      "Layered ink silhouettes mirror the dawn reflections of Suzhou Creek alongside contemporary architecture, portraying a city in constant motion.",
    ),
    background: localized(
      "林晓岩近年来关注城市与自然的交汇，她以驻地创作的方式采集上海的水文、声音与建筑肌理，形成这一组《墨河》系列之核心作品。",
      "In recent years Lin Xiaoyan has studied how cities and nature overlap. Through artist residencies she gathers Shanghai’s water patterns, ambient sounds, and architectural textures—forming the core of her Ink River series.",
    ),
    meaning: localized(
      "作品借以流动墨色表现公共空间里的柔性力量，呼应协会“艺术推动公益”的愿景，将城市水系的共享价值转化为视觉叙事。",
      "The flowing ink conveys the gentle strength of shared public spaces, echoing the association’s vision of art-driven philanthropy by translating the river’s communal value into visual storytelling.",
    ),
  },
  {
    id: "art-phoenix-dream",
    slug: "phoenix-dream",
    title: localized("凰火之梦", "Phoenix Dreamfire"),
    artist: localized("赵安祺", "Zhao Anqi"),
    artistSlug: "zhao-anqi",
    medium: localized("布面油画", "Oil on canvas"),
    dimensions: "120cm × 120cm",
    year: "2022",
    status: "reserved",
    category: "painting",
    heroImage: "/assets/artworks/phoenix-dream.jpg",
    description: localized(
      "抽象火焰在层叠笔触中升腾，凤凰轮廓若隐若现，象征重生与希望。",
      "Abstract flames surge through layered brushstrokes while a phoenix silhouette flickers in and out, symbolising renewal and hope.",
    ),
    background: localized(
      "赵安祺参与协会在大凉山的支教项目后，以孩子们的手工火把为灵感创作此画，曾在上海青年艺术巡展中获评“最具社会关怀奖”。",
      "After volunteering with the association’s teaching program in Daliangshan, Zhao Anqi transformed the children’s handmade torches into this painting, which later earned the “Outstanding Social Impact” prize on the Shanghai youth art tour.",
    ),
    meaning: localized(
      "红橙色调指向公益行动的热度，中央留白则寓意社区互助的空间，提醒观者通过艺术再次凝视彼此。",
      "Vibrant reds and oranges capture the heat of collective action while the central void suggests room for mutual care—inviting viewers to look at one another anew through art.",
    ),
  },
  {
    id: "art-porcelain-echo",
    slug: "porcelain-echo",
    title: localized("瓷鸣回响", "Porcelain Resonance"),
    artist: localized("韩雪凝", "Han Xuening"),
    artistSlug: "han-xuening",
    medium: localized("陶瓷装置", "Ceramic installation"),
    dimensions: "直径 45cm × 7 件",
    year: "2024",
    status: "available",
    category: "ceramics",
    heroImage: "/assets/artworks/porcelain-echo.png",
    description: localized(
      "七件青白瓷圆盘错落悬挂，蓝色釉线勾勒水波与声波，观众行走其间听得清脆撞击声。",
      "Seven celadon-white discs hang at staggered heights, blue glazes tracing ripples and sound waves. As viewers move among them, delicate chimes are set in motion.",
    ),
    background: localized(
      "作品曾在北京国际公益艺术周亮相，所得善款用于支持听障儿童的音乐治疗课程。",
      "The installation debuted at the Beijing International Philanthropy Art Week, where sales supported music therapy programs for children with hearing loss.",
    ),
    meaning: localized(
      "每一次轻拍都会触发不同频率的共鸣，象征多元声音汇聚时，公益倡议能够产生跨地域的影响力。",
      "Each gentle tap releases a new frequency of resonance, symbolising how diverse voices can carry philanthropic initiatives across regions.",
    ),
  },
  {
    id: "art-urban-silk",
    slug: "urban-silk",
    title: localized("光脉织城", "City of Woven Light"),
    artist: localized("陈然", "Chen Ran"),
    artistSlug: "chen-ran",
    medium: localized("综合材料（丝线、亚克力板）", "Mixed media (silk threads, acrylic)"),
    dimensions: "180cm × 90cm",
    year: "2024",
    status: "available",
    category: "installation",
    heroImage: "/assets/artworks/urban-silk.png",
    description: localized(
      "光纤织带在半透明亚克力中纵横穿梭，犹如夜色里跃动的城市路网与数据流。",
      "Fiber-optic ribbons weave through translucent acrylic panels, evoking the pulsing roadways and data currents that animate the city by night.",
    ),
    background: localized(
      "陈然与深港两地的青年工程师合作，以回收光纤与织物再造灯带，记录跨城志愿网络的协作轨迹。",
      "Working with young engineers in Shenzhen and Hong Kong, Chen Ran repurposed reclaimed fiber optics and textiles to map how cross-city volunteer networks collaborate.",
    ),
    meaning: localized(
      "作品借由光束与织线的交错，象征信息与善意在城市之间的流动，提醒观者公益行动需要持续连结。",
      "Interlacing beams of light and threads stands for the circulation of information and goodwill between cities, underscoring the ongoing connections philanthropy requires.",
    ),
  },
  {
    id: "art-lotus-light",
    slug: "lotus-light",
    title: localized("莲光微澜", "Lotus Radiance"),
    artist: localized("王恬澜", "Wang Tianlan"),
    artistSlug: "wang-tianlan",
    medium: localized("丝绢设色", "Pigments on silk"),
    dimensions: "80cm × 160cm",
    year: "2021",
    status: "reserved",
    category: "painting",
    heroImage: "/assets/artworks/lotus-light.png",
    description: localized(
      "柔和的设色在丝绢上铺陈，莲瓣间散射出细碎光点，贯穿古典与现代。",
      "Soft washes of colour drift across silk, scattering pinpoint light between lotus petals and bridging classical and contemporary sensibilities.",
    ),
    background: localized(
      "作品在巴黎文化交流艺术展中展出后，被海外藏家申购，全部款项定向支持协会联合的“水源守护”公益项目。",
      "Shown during the Paris cultural exchange, the work was acquired by an international collector with proceeds supporting the association’s Water Guardians initiative.",
    ),
    meaning: localized(
      "莲花出淤泥而不染的意象被重新演绎，象征公益行动让世界看见纯净与善意。",
      "Reinterpreting the lotus rising unsullied from the mud, the painting suggests philanthropic actions reveal compassion and clarity to the wider world.",
    ),
  },
  {
    id: "art-azure-peak",
    slug: "azure-peak",
    title: localized("青岚叠嶂", "Azure Peaks"),
    artist: localized("周寅珏", "Zhou Yinjue"),
    artistSlug: "zhou-yinjue",
    medium: localized("数字绘画（限量微喷）", "Digital painting (limited giclée)"),
    dimensions: "90cm × 180cm",
    year: "2023",
    status: "available",
    category: "digital",
    heroImage: "/assets/artworks/azure-peak.png",
    description: localized(
      "层层青峰与云雾交织，使用算法生成的笔触描绘少数民族村落的山水景观。",
      "Algorithmically generated strokes interlace mountain ridges and mist, depicting the landscapes surrounding minority villages.",
    ),
    background: localized(
      "周寅珏与协会共同开展“山地课堂”项目，通过数位创作课带领当地青年记录家乡风貌。",
      "Together with the association, Zhou Yinjue leads the Mountain Classroom program, guiding local youth to document their homelands through digital art workshops.",
    ),
    meaning: localized(
      "作品提醒观众关注高山社区的教育需求，并以销售收益支持数字艺术教育。",
      "The work urges viewers to acknowledge the educational needs of highland communities, channeling sales toward sustaining digital art education.",
    ),
  },
  {
    id: "art-silk-harmony",
    slug: "silk-harmony",
    title: localized("丝韵共鸣", "Silk Resonance"),
    artist: localized("刘婧仪", "Liu Jingyi"),
    artistSlug: "liu-jingyi",
    medium: localized("丝绸织物与光纤灯带", "Silk textiles with fiber-optic lighting"),
    dimensions: "240cm × 120cm",
    year: "2024",
    status: "available",
    category: "installation",
    heroImage: "/assets/artworks/silk-harmony.png",
    description: localized(
      "以多层丝绸与光纤盒构筑律动垂帘，流动光线随观众脚步缓缓变换色温。",
      "Layered silk and fiber-optic modules form a rhythmic curtain whose shifting glow follows the pace of each visitor.",
    ),
    background: localized(
      "刘婧仪在重庆的社区养老中心驻地创作，与长者共同编织丝绸结点，将记忆与时间的纹理融入作品。",
      "During a residency at a Chongqing eldercare center, Liu Jingyi co-wove silk nodes with residents, braiding memories and time into the installation.",
    ),
    meaning: localized(
      "光与丝线回应代际之间的牵连，提示公益需要持续照护与温柔陪伴。",
      "Light intertwined with silk reflects intergenerational bonds, a reminder that philanthropy thrives on patient care and gentle companionship.",
    ),
  },
  {
    id: "art-city-light",
    slug: "city-light",
    title: localized("静夜城光", "City Lights at Night"),
    artist: localized("郭晨曦", "Guo Chenxi"),
    artistSlug: "guo-chenxi",
    medium: localized("数字影像装置", "Digital video installation"),
    dimensions: "4K 动态影像 6 分钟循环",
    year: "2023",
    status: "reserved",
    category: "digital",
    heroImage: "/assets/artworks/city-light.png",
    description: localized(
      "抽象的城市灯影与交通轨迹交错闪烁，展现夜间公共空间的细碎温度。",
      "Abstract light trails and traffic paths shimmer and cross, revealing the delicate warmth of public space after dark.",
    ),
    background: localized(
      "作品在上海外滩公益光影季展出时与聋人舞团合作表演，售出的授权费用用于支持听障者生活辅具。",
      "Presented during the Shanghai Bund Light Festival, the installation collaborated with a deaf dance troupe; licensing proceeds funded assistive devices for the hearing-impaired community.",
    ),
    meaning: localized(
      "以光为媒介，让社会看见被忽视的夜行者，强调城市公益设施的可达性。",
      "Using light as a medium, the work spotlights overlooked night travelers and advocates for accessible public services throughout the city.",
    ),
  },
  {
    id: "art-ocean-whisper",
    slug: "ocean-whisper",
    title: localized("海语微澜", "Sea Whisper"),
    artist: localized("叶川", "Ye Chuan"),
    artistSlug: "ye-chuan",
    medium: localized("布面丙烯", "Acrylic on canvas"),
    dimensions: "110cm × 160cm",
    year: "2022",
    status: "available",
    category: "painting",
    heroImage: "/assets/artworks/ocean-whisper.png",
    description: localized(
      "深蓝色调的海浪层叠交错，月光在波峰间折射出细碎光芒。",
      "Deep blue waves overlap and cross as moonlight refracts into scattered glimmers along each crest.",
    ),
    background: localized(
      "叶川在海南公益环保营担任志愿者后完成此作，灵感源自夜间海龟巡护行动。",
      "After volunteering with a marine conservation camp in Hainan, Ye Chuan painted this piece inspired by nighttime turtle patrols.",
    ),
    meaning: localized(
      "作品邀请观者倾听海洋低语，强调守护海洋生态与公益教育之间的连结。",
      "The painting invites audiences to heed the sea’s whisper, highlighting the link between marine conservation and educational outreach.",
    ),
  },
  {
    id: "art-ink-dance",
    slug: "ink-dance",
    title: localized("墨舞长风", "Ink Dance on the Long Wind"),
    artist: localized("孟言川", "Meng Yanchuan"),
    artistSlug: "meng-yanchuan",
    medium: localized("宣纸水墨", "Ink on xuan paper"),
    dimensions: "140cm × 90cm",
    year: "2024",
    status: "available",
    category: "painting",
    heroImage: "/assets/artworks/ink-dance.png",
    description: localized(
      "自由挥洒的墨线在画面中盘旋，层叠笔势如同舞者编织空气。",
      "Sweeping ink lines spiral across the paper, layered strokes capturing dancers as though weaving the surrounding air.",
    ),
    background: localized(
      "孟言川为支援新疆舞蹈公益课堂创作此画，画面捕捉课堂上少数民族青年练习舞步的动态。",
      "Created to support a nonprofit dance program in Xinjiang, the piece records the motion of minority youth practicing their choreography.",
    ),
    meaning: localized(
      "墨线的旋转象征文化传承的连续性，提醒公众关注边疆艺术教育资源。",
      "The swirling ink embodies the continuity of cultural heritage and calls for sustained attention to arts education in border regions.",
    ),
  },
] as const satisfies readonly ArtworkBase[];

export type Artwork = ResolvedLocaleValue<(typeof artworksData)[number]>;

export function listArtworks(locale: Locale = defaultLocale): Artwork[] {
  return artworksData.map(
    (item) => resolveLocalizedValue(item, locale) as Artwork,
  );
}

export function listArtworkSlugs(): string[] {
  return artworksData.map((item) => item.slug);
}

export function getArtworkBySlug(
  slug: string,
  locale: Locale = defaultLocale,
): Artwork | undefined {
  const record = artworksData.find((item) => item.slug === slug);
  if (!record) {
    return undefined;
  }
  return resolveLocalizedValue(record, locale) as Artwork;
}

export function listArtworksByArtistSlug(
  artistSlug: string,
  locale: Locale = defaultLocale,
): Artwork[] {
  return artworksData
    .filter((item) => item.artistSlug === artistSlug)
    .map((item) => resolveLocalizedValue(item, locale) as Artwork);
}

export function listArtworkCategories(locale: Locale = defaultLocale): {
  id: ArtworkCategory;
  label: string;
}[] {
  const labels = resolveLocalizedValue(artworkCategoryLabels, locale) as Record<ArtworkCategory, string>;
  const unique = Array.from(new Set(artworksData.map((item) => item.category)));
  return unique.map((id) => ({ id, label: labels[id] }));
}

export function listArtworkArtists(locale: Locale = defaultLocale): {
  id: string;
  label: string;
}[] {
  const localizedArtworks = listArtworks(locale);
  const seen = new Set<string>();
  const artists: { id: string; label: string }[] = [];

  for (const artwork of localizedArtworks) {
    if (seen.has(artwork.artistSlug)) {
      continue;
    }
    seen.add(artwork.artistSlug);
    artists.push({ id: artwork.artistSlug, label: artwork.artist });
  }

  return artists;
}

export function getArtworkCategoryLabels(
  locale: Locale = defaultLocale,
): Record<ArtworkCategory, string> {
  return resolveLocalizedValue(artworkCategoryLabels, locale) as Record<ArtworkCategory, string>;
}
