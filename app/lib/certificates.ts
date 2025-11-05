import { defaultLocale } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { localized, resolveLocalizedValue } from "../i18n/localize";

type CertificateBase = {
  id: string;
  certificateNumber: string;
  title: ReturnType<typeof localized>;
  level: ReturnType<typeof localized>;
  issuedBy: ReturnType<typeof localized>;
  issuedAt: string;
  holderName: ReturnType<typeof localized>;
  relatedEvent: ReturnType<typeof localized>;
  description: ReturnType<typeof localized>;
};

export type Certificate = {
  id: string;
  certificateNumber: string;
  title: string;
  level: string;
  issuedBy: string;
  issuedAt: string;
  holderName: string;
  relatedEvent: string;
  description: string;
};

const certificatesData: readonly CertificateBase[] = [
  {
    id: "cert-2024-riverlight-gold",
    certificateNumber: "AGI-RL-2024-001",
    title: localized(
      "2024 苏州河公益艺术创新奖 · 年度城市水系叙事奖",
      "2024 Suzhou Creek Public Art Innovation Award · Urban Water Narrative of the Year",
    ),
    level: localized("金奖", "Gold Award"),
    issuedBy: localized(
      "国际慈善艺术家协会 × 河光公益基金会",
      "International Philanthropic Artists Association × Riverlight Foundation",
    ),
    issuedAt: "2024-09-18",
    holderName: localized("林晓岩", "Lin Xiaoyan"),
    relatedEvent: localized(
      "2024 苏州河公益艺术创新奖",
      "2024 Suzhou Creek Public Art Innovation Award",
    ),
    description: localized(
      "表彰《墨河澄流》在城市水环境倡议中的创新叙事与公众影响力。",
      "Recognizes “Ink River, Clear Current” for advancing urban water advocacy through innovative storytelling and public impact.",
    ),
  },
  {
    id: "cert-2024-riverlight-innovation",
    certificateNumber: "AGI-RL-2024-014",
    title: localized(
      "2024 苏州河公益艺术创新奖 · 数据可视化大奖",
      "2024 Suzhou Creek Public Art Innovation Award · Data Visualization Grand Prize",
    ),
    level: localized("银奖", "Silver Award"),
    issuedBy: localized(
      "国际慈善艺术家协会 × 河光公益基金会",
      "International Philanthropic Artists Association × Riverlight Foundation",
    ),
    issuedAt: "2024-09-18",
    holderName: localized("周寅珏", "Zhou Yinjue"),
    relatedEvent: localized(
      "2024 苏州河公益艺术创新奖",
      "2024 Suzhou Creek Public Art Innovation Award",
    ),
    description: localized(
      "表彰《青岚叠嶂》通过算法绘画呈现水系数据，推动科学与艺术跨界合作。",
      "Honors “Azure Peaks” for rendering watershed data through algorithmic painting, advancing science-art collaboration.",
    ),
  },
  {
    id: "cert-2023-harmony-gold",
    certificateNumber: "AGI-HM-2023-005",
    title: localized(
      "2023 艺术点亮公益·和鸣奖 · 年度疗愈绘画奖",
      "2023 Art Lights Philanthropy · Harmony Award · Healing Painting of the Year",
    ),
    level: localized("金奖", "Gold Award"),
    issuedBy: localized(
      "国际慈善艺术家协会 × 和鸣家园公益计划",
      "International Philanthropic Artists Association × Harmony Home Initiative",
    ),
    issuedAt: "2023-11-12",
    holderName: localized("赵安祺", "Zhao Anqi"),
    relatedEvent: localized(
      "2023 艺术点亮公益·和鸣奖",
      "2023 Art Lights Philanthropy · Harmony Award",
    ),
    description: localized(
      "表彰《凰火之梦》在心理疗愈课堂中对流动儿童产生的积极影响。",
      "Highlights “Phoenix Dreamfire” for its positive impact on migrant children in therapeutic art sessions.",
    ),
  },
  {
    id: "cert-2023-harmony-special",
    certificateNumber: "AGI-HM-2023-018",
    title: localized(
      "2023 艺术点亮公益·和鸣奖 · 年度陪伴行动奖",
      "2023 Art Lights Philanthropy · Harmony Award · Companionship Initiative of the Year",
    ),
    level: localized("特别奖", "Special Mention"),
    issuedBy: localized(
      "国际慈善艺术家协会 × 和鸣家园公益计划",
      "International Philanthropic Artists Association × Harmony Home Initiative",
    ),
    issuedAt: "2023-11-12",
    holderName: localized("刘婧仪", "Liu Jingyi"),
    relatedEvent: localized(
      "2023 艺术点亮公益·和鸣奖",
      "2023 Art Lights Philanthropy · Harmony Award",
    ),
    description: localized(
      "肯定《丝韵共鸣》装置在长者与青年的跨代共创中发挥的陪伴作用。",
      "Acknowledges “Silk Resonance” for nurturing intergenerational companionship between elders and youth through co-creation.",
    ),
  },
];

export function listCertificates(locale: Locale = defaultLocale): Certificate[] {
  return certificatesData.map((item) => resolveLocalizedValue(item, locale) as Certificate);
}

export function findCertificateByNumber(
  certificateNumber: string,
  locale: Locale = defaultLocale,
) {
  const record = certificatesData.find(
    (certificate) =>
      certificate.certificateNumber.toLowerCase() ===
      certificateNumber.trim().toLowerCase(),
  );
  if (!record) {
    return undefined;
  }
  return resolveLocalizedValue(record, locale) as Certificate;
}
