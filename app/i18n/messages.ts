import { defaultLocale, type Locale, localeMeta } from "./config";
import { localized, resolveLocalizedValue, type ResolvedLocaleValue } from "./localize";

const baseMessages = {
  common: {
    site: {
      name: localized("国际慈善艺术家协会", "International Philanthropic Artists Association"),
      shortName: localized("International Philanthropic Artists Association", "国际慈善艺术家协会"),
      description: localized(
        "我们连接艺术与公益，让青年艺术家的作品在国际舞台上持续闪耀并支持社会行动。",
        "We connect art with philanthropy so emerging Chinese artists can shine globally while sustaining social impact initiatives.",
      ),
    },
    navigation: [
      { key: "home", href: "/", label: localized("首页", "Home") },
      { key: "artworks", href: "/artworks", label: localized("艺术作品", "Artworks") },
      { key: "honors", href: "/honors", label: localized("荣誉与奖项", "Honors & Awards") },
      { key: "artists", href: "/artists", label: localized("艺术家", "Artists") },
      { key: "charities", href: "/charities", label: localized("慈善机构", "Charity Partners") },
      { key: "news", href: "/news", label: localized("新闻", "News") },
      { key: "donations", href: "/donations", label: localized("捐赠计划", "Giving Programs") },
      { key: "certificates", href: "/certificates", label: localized("捐赠凭证查询", "Certificate Lookup") },
    ],
    languageSwitcher: {
      ariaLabel: localized("切换界面语言", "Switch interface language"),
      buttonLabel: localized("EN", "中"),
    },
    theme: {
      light: localized("浅色模式", "Light mode"),
      dark: localized("深色模式", "Dark mode"),
      toggleToDark: localized("切换为深色模式", "Switch to dark mode"),
      toggleToLight: localized("切换为浅色模式", "Switch to light mode"),
    },
    footer: {
      copyright: localized(
        "© 国际慈善艺术家协会。保留所有权利。",
        "© International Philanthropic Artists Association. All rights reserved.",
      ),
    },
  },
  home: {
    heroBadge: localized("国际慈善艺术家协会", "International Philanthropic Artists Association"),
    heroImageAlt: localized(
      "让中国艺术走向世界，让艺术成为推动公益的力量",
      "Bring Chinese art to the world; let art become a force for good.",
    ),
    heroDescription: localized(
      "我们致力于连接艺术与公益，为中国青年艺术家搭建国际舞台，让作品在被看见的同时，也能点燃世界各地的善意。",
      "We connect art and philanthropy, building an international stage for emerging Chinese artists so their work sparks generosity worldwide.",
    ),
    vision: {
      title: localized("愿景", "Vision"),
      description: localized(
        "帮助中国青年艺术家走向世界，携手各界伙伴，以艺术凝聚公益能量，让这股力量持续影响全球。",
        "Help emerging Chinese artists reach the world, partnering across sectors to gather philanthropic energy through art and keep its impact echoing globally.",
      ),
    },
    mission: {
      title: localized("使命", "Mission"),
      description: localized(
        "通过国际展览、慈善义卖与文化传播，让艺术作品既能被看见，也能改变世界，推动公益项目落地与持续发展。",
        "Through international exhibitions, charity sales, and cultural exchange, ensure art is both seen and transformative—advancing philanthropic projects from launch to long-term growth.",
      ),
    },
    ctas: {
      artworks: localized("浏览艺术作品", "Explore Artworks"),
      donations: localized("支持捐赠计划", "Support Giving Programs"),
      charities: localized("了解合作机构", "Meet Our Partners"),
    },
    media: {
      mute: localized("关闭声音", "Mute"),
      unmute: localized("开启声音", "Unmute"),
      paused: localized("播放", "Play"),
    },
    gallery: {
      heading: localized("艺术作品", "Artworks"),
      title: localized("精选青年艺术家的创作与公益故事", "Selected works and impact stories from emerging artists"),
      description: localized(
        "点击作品查看艺术家、创作背景与寓意。每件艺术品都与特定的公益计划相连，申购即意味着支持该项目的持续运作。",
        "Explore each artist’s story, creative background, and charitable purpose. Every artwork connects to a specific initiative—collecting it sustains that mission.",
      ),
      filters: {
        all: localized("全部", "All"),
        artists: localized("所有艺术家", "All Artists"),
        artistLabel: localized("艺术家", "Artist"),
        artistPlaceholder: localized("输入艺术家姓名搜索", "Search by artist name"),
        clearArtist: localized("清除筛选", "Clear filter"),
      },
      artworkStatus: {
        available: localized("可申购", "Available"),
        reserved: localized("已申购", "Reserved"),
        reservedBadge: localized("已申购", "Reserved"),
        availableBadge: localized("可申购", "Available"),
        apply: localized("申请申购", "Submit Interest"),
        viewDetail: localized("查看详情", "View details"),
      },
      pagination: {
        previous: localized("上一页", "Previous"),
        next: localized("下一页", "Next"),
        pageOf: localized("第 {current} / {total} 页", "Page {current} of {total}"),
      },
      emptyState: localized(
        "当前分类暂无作品，敬请期待新的艺术与公益故事。",
        "No artworks under this filter yet—stay tuned for the next stories where art meets impact.",
      ),
    },
    exhibitions: {
      heading: localized("展览现场", "Exhibition Highlights"),
      title: localized("推动公益的艺术光谱", "The spectrum where art fuels social impact"),
      locationLabel: localized("展览地点", "Venue"),
      previous: localized("上一场展览", "Previous exhibition"),
      next: localized("下一场展览", "Next exhibition"),
    },
  },
  artworks: {
    metadata: {
      notFoundTitle: localized(
        "艺术品未找到 | 国际慈善艺术家协会",
        "Artwork Not Found | International Philanthropic Artists Association",
      ),
      listTitle: localized(
        "艺术作品 | 国际慈善艺术家协会",
        "Artworks | International Philanthropic Artists Association",
      ),
      listDescription: localized(
        "欣赏青年艺术家的精选作品，了解每件作品背后的公益故事与申购信息。",
        "Explore curated works from emerging artists and learn the charitable stories behind each piece.",
      ),
    },
    detail: {
      backHome: localized("← 返回首页", "← Back to Home"),
      backGallery: localized("查看其他作品", "Browse other artworks"),
      statusReserved: localized("已申购", "Reserved"),
      statusAvailable: localized("可申购", "Available"),
      createdYearLabel: localized("创作年份", "Year Created"),
      mediumLabel: localized("创作媒材", "Medium"),
      categoryLabel: localized("艺术类别", "Category"),
      dimensionsLabel: localized("尺寸", "Dimensions"),
      philanthropyLabel: localized("公益状态", "Philanthropy Status"),
      philanthropyReserved: localized(
        "与藏家共同支持公益项目，暂不可申购",
        "Collected in partnership with a patron; currently unavailable for acquisition.",
      ),
      philanthropyAvailable: localized(
        "开放申购，收益将定向支持公益计划",
        "Open for acquisition; proceeds support a designated giving program.",
      ),
      summaryHeading: localized("作品简介", "Artwork Overview"),
      backgroundHeading: localized("创作背景", "Creative Background"),
      meaningHeading: localized("公益寓意", "Philanthropic Meaning"),
      applyCta: localized("申请申购此作品", "Submit interest in this artwork"),
      reservedCta: localized("已被申购", "Already acquired"),
    },
    apply: {
      metadataTitle: localized("申购《{title}》", "Submit interest for “{title}”"),
      metadataDescription: localized(
        "申请申购艺术家作品，协会团队将与你确认公益定向与付款流程。",
        "Share your interest in acquiring the artwork so our team can confirm the giving designation and payment details with you.",
      ),
      backToArtwork: localized("← 返回作品详情", "← Back to artwork detail"),
      backHome: localized("← 返回首页", "← Back to Home"),
      sectionLabel: localized("申购意向", "Acquisition Interest"),
      title: localized("申请申购《{title}》", "Submit interest for “{title}”"),
      summaryLine: localized(
        "艺术家：{artist} · 创作年份：{year} · 媒材：{medium} · 类别：{category}",
        "Artist: {artist} · Year: {year} · Medium: {medium} · Category: {category}",
      ),
      reservedTitle: localized("该作品已被申购", "This artwork has already been collected"),
      reservedDescription: localized(
        "感谢你的关注！《{title}》已由藏家认捐，未来我们会发布更多开放申购的艺术作品。",
        "Thank you for your interest! “{title}” has been pledged by a collector, and we’ll share new opportunities as they open for acquisition.",
      ),
      reservedLink: localized("查看其他可申购作品 →", "Explore other available artworks →"),
      formIntro: localized(
        "请留下联系方式与支持意向，我们的工作人员将在 2 个工作日内与您确认付款流程与公益定向方案。",
        "Leave your preferred contact and support notes; our team will reach out within two business days to confirm payment steps and the philanthropic designation.",
      ),
      nameLabel: localized("姓名", "Name"),
      namePlaceholder: localized("请输入您的姓名", "Enter your name"),
      contactLabel: localized("邮箱 / 电话", "Email / Phone"),
      contactPlaceholder: localized("方便联络的方式", "Best contact method"),
      messageLabel: localized("支持留言（选填）", "Support message (optional)"),
      messagePlaceholder: localized(
        "例如：希望了解作品的运输与公益定向细节",
        "For example: please share shipping or funding allocation details",
      ),
      submitCta: localized("提交申购意向", "Submit interest"),
      formNote: localized(
        "当前表单仅为演示，接入 Supabase 与对象存储后，将保存申购请求并由工作人员联系。",
        "This form is currently for demonstration; once connected to Supabase and storage it will log requests for our team to follow up.",
      ),
    },
  },
  artists: {
    list: {
      metadata: {
        title: localized("艺术家 | 国际慈善艺术家协会", "Artists | International Philanthropic Artists Association"),
        description: localized(
          "认识与协会合作的青年艺术家，他们通过艺术实践推动公益行动。",
          "Meet the emerging artists partnering with us to turn creative practice into social impact.",
        ),
      },
      badge: localized("艺术家档案", "Artist Profiles"),
      heading: localized("同行的艺术伙伴", "Artists journeying alongside us"),
      description: localized(
        "这些青年艺术家来自不同地域，正在用绘画、装置、数字影像等方式，将公益需求与艺术想象连接起来。",
        "Across regions and media—painting, installation, digital storytelling—these artists connect community needs with artistic imagination.",
      ),
      viewProfile: localized("查看档案", "View profile"),
    },
    detail: {
      metadata: {
        title: localized("{name} | 艺术家档案", "{name} | Artist Profile"),
        notFoundTitle: localized("艺术家未找到 | 国际慈善艺术家协会", "Artist Not Found | International Philanthropic Artists Association"),
      },
      backToList: localized("← 返回艺术家列表", "← Back to artist list"),
      contactEmailLabel: localized("联系邮箱：", "Email: "),
      websiteLabel: localized("作品集：", "Portfolio: "),
      biographyHeading: localized("人物经历", "Biography"),
      highlightsHeading: localized("公益与艺术亮点", "Impact & artistic highlights"),
      artworksHeading: localized("代表作品", "Featured artworks"),
      backToGallery: localized("返回作品展厅", "Back to gallery"),
      emptyArtworks: localized("该艺术家的作品即将上线，敬请期待。", "This artist’s works are coming soon—stay tuned."),
    },
  },
  charities: {
    list: {
      metadata: {
        title: localized("慈善机构 | 国际慈善艺术家协会", "Charity Partners | International Philanthropic Artists Association"),
        description: localized(
          "了解与协会携手的公益机构，共同推动艺术驱动的社会影响力。",
          "Meet the partner organizations working with us to amplify art-led social impact.",
        ),
      },
      badge: localized("慈善伙伴", "Partner Organizations"),
      heading: localized("与我们携手的公益组织", "Our philanthropic collaborators"),
      description: localized(
        "这些机构在环保、教育、心理疗愈等领域深耕，通过与艺术家的合作，将公益诉求转化为可感知的行动与故事。",
        "From conservation to education and care, these organizations translate social needs into tangible stories through artist partnerships.",
      ),
      foundedLabel: localized("成立年份 {year} · 覆盖区域 {region}", "Founded {year} · Regions {region}"),
      viewDetails: localized("查看详情", "View details"),
    },
    detail: {
      metadata: {
        title: localized("{name} | 慈善机构档案", "{name} | Partner Profile"),
        notFoundTitle: localized("机构未找到 | 国际慈善艺术家协会", "Organization Not Found | International Philanthropic Artists Association"),
      },
      backToList: localized("← 返回机构列表", "← Back to organization list"),
      foundedRegionLabel: localized("成立年份 {year} · 服务区域 {region}", "Founded {year} · Serving {region}"),
      contactEmailLabel: localized("联系邮箱：", "Email: "),
      websiteLabel: localized("官网：", "Website: "),
      missionHeading: localized("使命与愿景", "Mission & vision"),
      programHeading: localized("核心项目", "Key programs"),
      impactLabel: localized("影响：{impact}", "Impact: {impact}"),
      discoverArtists: localized("认识合作艺术家", "Meet collaborating artists"),
      readNews: localized("查看相关资讯", "Read related news"),
    },
  },
  donations: {
    list: {
      metadata: {
        title: localized("捐赠计划 | 国际慈善艺术家协会", "Giving Programs | International Philanthropic Artists Association"),
        description: localized(
          "了解正在进行的公益项目，查看资金用途与进展，在线完成捐赠并获取凭证。",
          "Explore current philanthropic initiatives, review how funds are used, and complete your gift with an instant receipt.",
        ),
      },
      badge: localized("捐赠计划", "Giving Programs"),
      heading: localized("让艺术的力量化作持续的公益支持", "Turn artistic energy into sustained support"),
      description: localized(
        "选择一个与你共鸣的项目，了解资金如何使用、项目进度以及真实的捐赠记录。每一笔捐赠都会收到电子凭证，感谢你与我们同行。",
        "Choose a project that resonates with you—see how funds are applied, track progress, and read real donor notes. Every contribution receives a digital receipt—thank you for journeying with us.",
      ),
    },
    project: {
      updatedLabel: localized("更新：{date}", "Updated: {date}"),
      fundUsageLabel: localized("资金用途", "Fund allocation"),
      progressSummary: localized("已筹：{raised} / 目标 {goal}", "Raised: {raised} / Goal {goal}"),
      videoLabel: localized("项目视频", "Project video"),
      latestDonationsHeading: localized("最新 5 笔捐赠", "Latest 5 donations"),
      donationMessage: localized("“{message}”", "“{message}”"),
      imageAlt: localized("{name} 项目影像 {index}", "{name} photo {index}"),
      cta: localized("立即捐赠", "Donate now"),
    },
    checkout: {
      metadata: {
        title: localized("完成捐赠 | 国际慈善艺术家协会", "Complete Your Donation | International Philanthropic Artists Association"),
        description: localized(
          "填写捐赠信息、确认收款方并上传付款凭证。我们将通过邮箱发送捐赠凭证与发票/收据。",
          "Share your donation details, confirm the payee, and attach proof of payment. We'll email your receipt and invoice promptly.",
        ),
      },
      badge: localized("捐赠确认", "Donation Confirmation"),
      heading: localized("填写资料并完成捐赠", "Complete your donation details"),
      description: localized(
        "请先完成支付，再填写下方表单。我们将在 2 个工作日内与您确认款项并发送凭证。",
        "Please complete payment before submitting the form. Our team will confirm funds and send your receipt within two business days.",
      ),
    },
    form: {
      donationInfoHeading: localized("捐赠信息", "Donation Details"),
      genericNote: localized(
        "当前为通用捐赠。如果你在项目页点击按钮进入，可自动填写对应项目。",
        "This form accepts general donations. If you start from a project page, its details will fill in automatically.",
      ),
      projectLabel: localized("支持项目", "Supporting project"),
      payment: {
        heading: localized("收款信息", "Payee Information"),
        payeeLabel: localized("收款方", "Payee"),
        payeeValue: localized("国际慈善艺术家协会（Artgiving Institute）", "International Philanthropic Artists Association (Artgiving Institute)"),
        accountLabel: localized("收款账号", "Account"),
        accountValue: localized("1234 5678 9012 3456", "1234 5678 9012 3456"),
        bankLabel: localized("开户行", "Bank"),
        bankValue: localized("中国银行上海分行", "Bank of China, Shanghai Branch"),
        methodsLabel: localized("付款方式", "Payment methods"),
        methodsDescription: localized(
          "支持银行转账 / 微信支付 / 支付宝（请备注“爱心捐赠”）",
          "Supports bank transfer / WeChat Pay / Alipay (please note “Artgiving Donation”).",
        ),
        qrHeading: localized("微信扫码捐赠", "Donate via WeChat"),
        qrInstructions: localized(
          "扫码后可填写金额，支付后请保留截图以备对账。",
          "Scan to enter an amount; keep the payment screenshot for reconciliation.",
        ),
        qrImageAlt: localized("捐赠付款二维码", "Donation QR code"),
      },
      fields: {
        nameLabel: localized("捐赠人姓名", "Donor name"),
        nameHint: localized("(可匿名)", "(optional, you may give anonymously)"),
        namePlaceholder: localized("请输入姓名或留空", "Enter your name or leave blank"),
        anonymousToggle: localized("匿名捐赠", "Donate anonymously"),
        phoneLabel: localized("联系电话", "Phone number"),
        phoneHint: localized("(选填)", "(optional)"),
        phonePlaceholder: localized("方便我们与您确认信息", "Helps us confirm details with you"),
        giftLabel: localized("选择回赠艺术品", "Select a thank-you artwork"),
        giftHint: localized("(选填，仅展示可申购作品)", "(optional, shows currently available works)"),
        giftPlaceholder: localized("搜索艺术品，例如：墨河澄流", "Search artworks, e.g., Ink River"),
        giftNone: localized("无需回赠艺术品", "No artwork needed"),
        giftEmpty: localized("未找到匹配的艺术品，请换个关键词。", "No artworks matched that keyword—try another."),
        giftHelper: localized(
          "若需要协会回寄小幅艺术品感谢，请选择心仪作品（数量有限，以实物为准）。",
          "Select an artwork if you'd like a small thank-you gift (while supplies last).",
        ),
        giftClearAria: localized("清除回赠艺术品", "Clear selected thank-you artwork"),
        emailLabel: localized("邮箱地址", "Email address"),
        emailHint: localized("(必填，用于发送捐赠凭证)", "(required for your receipt)"),
        emailPlaceholder: localized("example@artgiving.org", "example@artgiving.org"),
        messageLabel: localized("支持留言（选填）", "Support message (optional)"),
        messagePlaceholder: localized(
          "例如：希望了解作品的运输与公益定向细节",
          "For example: please share shipping or funding allocation details",
        ),
      },
      invoice: {
        question: localized("是否需要捐赠票据？", "Do you need a donation receipt?"),
        options: {
          none: localized("无需票据", "No receipt"),
          electronic: localized("电子发票", "Electronic invoice"),
          paper: localized("纸质收据", "Paper receipt"),
        },
      },
      submitLabel: localized("提交捐赠信息", "Submit donation info"),
      alerts: {
        emailRequired: localized("请输入用于接收捐款凭证的邮箱地址。", "Please enter the email address for your donation receipt."),
      },
      summary: {
        heading: localized("感谢您的支持！我们已记录以下信息：", "Thank you for your support! We've recorded the details below:"),
        donorLabel: localized("捐赠人：", "Donor:"),
        phoneLabel: localized("联系电话：", "Phone:"),
        emailLabel: localized("邮箱：", "Email:"),
        invoiceLabel: localized("发票/收据：", "Receipt:"),
        invoiceNone: localized("无需票据", "No receipt"),
        invoiceElectronic: localized("电子发票", "Electronic invoice"),
        invoicePaper: localized("纸质收据", "Paper receipt"),
        projectLabel: localized("捐赠项目：", "Project:"),
        artworkLabel: localized("回赠艺术品：", "Thank-you artwork:"),
        anonymousName: localized("匿名", "Anonymous"),
        followupNote: localized(
          "工作人员将在 2 个工作日内通过邮箱与您确认收款及发送凭证。若需加急处理，可致电 400-800-1234。",
          "Our team will confirm receipt and send documentation within two business days. For urgent requests, call +86-400-800-1234.",
        ),
      },
    },
  },
  honors: {
    metadata: {
      title: localized("荣誉与奖项 | 国际慈善艺术家协会", "Honors & Awards | International Philanthropic Artists Association"),
      description: localized(
        "回顾协会历次荣誉与奖项，了解获奖作品、艺术家与公益合作成果。",
        "Explore how art-driven philanthropy has been celebrated through past awards, artists, and collaborative impact.",
      ),
    },
    page: {
      certificateCta: localized("证书查询", "Certificate Lookup"),
      badge: localized("荣誉与奖项", "Honors & Awards"),
      heading: localized("记录艺术推动公益的高光时刻", "Highlighting how art powers philanthropy"),
      description: localized(
        "每一次颁奖都凝聚了艺术家、公益伙伴与志愿者的努力。以下是协会与合作伙伴共同见证的获奖作品及颁奖现场。",
        "Each ceremony reflects the collective efforts of artists, partners, and volunteers. Discover the award-winning projects and the moments we celebrated together.",
      ),
      awardsHeading: localized("获奖作品", "Awarded Works"),
      awardeeLabel: localized("获奖者：", "Awardee: "),
      trophyImageAlt: localized("{category} 奖项奖杯", "Trophy for {category}"),
      trophyCaption: localized("奖杯 / 证书展示", "Trophy / certificate display"),
      ceremonyHeading: localized("颁奖现场回顾", "Ceremony Highlights"),
      ceremonyDescription: localized(
        "手动切换颁奖现场影像，重温现场氛围与互动瞬间。",
        "Browse through ceremony images to relive the atmosphere and shared moments.",
      ),
    },
  },
  news: {
    metadata: {
      title: localized("新闻资讯 | 国际慈善艺术家协会", "News & Updates | International Philanthropic Artists Association"),
      description: localized(
        "了解协会最新的展览动态、公益项目与合作伙伴消息，关注艺术推动公益的故事。",
        "Stay up to date on exhibitions, philanthropic programs, and partner collaborations that show art igniting change.",
      ),
    },
    list: {
      badge: localized("新闻资讯", "News"),
      heading: localized("记录艺术与公益交汇的最新瞬间", "Latest moments where art meets philanthropy"),
      description: localized(
        "查看协会的展览动态、慈善计划与合作项目，与我们一起见证艺术如何点亮世界各地的公益行动。",
        "Follow our exhibitions, giving programs, and collaborations—witness how art sparks philanthropy worldwide.",
      ),
      authorPrefix: localized("撰稿：", "Author: "),
      readMore: localized("阅读详情", "Read more"),
    },
    detail: {
      metadata: {
        notFoundTitle: localized("新闻未找到 | 国际慈善艺术家协会", "Article Not Found | International Philanthropic Artists Association"),
        titleSuffix: localized(" | 国际慈善艺术家协会", " | International Philanthropic Artists Association"),
      },
      backToList: localized("← 返回新闻列表", "← Back to news"),
      badge: localized("新闻资讯", "News"),
      authorLabel: localized("撰稿：", "Author: "),
      publishedLabel: localized("发布日期：", "Published:"),
      tagsLabel: localized("标签：", "Tags:"),
    },
  },
  certificates: {
    metadata: {
      title: localized("证书查询 | 国际慈善艺术家协会", "Certificate Lookup | International Philanthropic Artists Association"),
      description: localized(
        "输入证书编号即可查询颁发记录，包括证书名称、等级、颁发机构与时间等详细信息。",
        "Enter a certificate number to view its record, including title, level, issuing organization, and date.",
      ),
    },
    page: {
      badge: localized("证书查询", "Certificate Lookup"),
      heading: localized("查看协会颁发的荣誉证书", "Browse certificates issued by the Association"),
      description: localized(
        "目前为演示数据，后续接入 Supabase 与对象存储后将展示真实证书记录。",
        "Demo data shown for now—real certificates will appear once Supabase and storage integrations are live.",
      ),
    },
    search: {
      label: localized("输入证书编号", "Enter certificate number"),
      hint: localized("例如：AGI-RL-2024-001。证书编号位于证书正文或随附邮件中。", "Example: AGI-RL-2024-001. You'll find it on the certificate or in the email confirmation."),
      placeholder: localized("请输入证书编号", "Enter the certificate number"),
      button: localized("查询证书", "Search"),
      recentHeading: localized("最近颁发证书（示例）", "Recently issued certificates (demo)"),
      recentHolderLabel: localized("持有者：", "Holder: " ),
      recentIssuedLabel: localized("颁发日期：", "Issued: " ),
      idleMessage: localized("查询结果将在此处显示。请输入证书编号并点击查询。", "Results will appear here after you search for a certificate number."),
      notFoundMessage: localized("未找到证书编号 {query}。请确认编号是否正确或联系协会秘书处获取帮助。", "Certificate number {query} was not found. Please double-check the number or contact our secretariat for assistance."),
      details: {
        numberLabel: localized("证书编号", "Certificate Number"),
        levelLabel: localized("等级", "Level"),
        titleLabel: localized("证书名称", "Certificate Title"),
        holderLabel: localized("持有者", "Holder"),
        issuedByLabel: localized("颁发机构", "Issuing Organization"),
        issuedAtLabel: localized("颁发日期", "Issued Date"),
        relatedEventLabel: localized("所属活动", "Associated Program"),
        descriptionLabel: localized("证书说明", "Description"),
      },
    },
  },
  components: {
    ceremonyCarousel: {
      previous: localized("上一张颁奖现场图", "Previous ceremony image"),
      next: localized("下一张颁奖现场图", "Next ceremony image"),
      indicator: localized("查看 {alt}", "View {alt}"),
    },
  },
} as const;

export type Messages = ResolvedLocaleValue<typeof baseMessages>;

const messageCache = new Map<Locale, Messages>();

export function getMessages(locale: Locale): Messages {
  if (messageCache.has(locale)) {
    return messageCache.get(locale)!;
  }

  const resolved = resolveLocalizedValue(baseMessages, locale);
  messageCache.set(locale, resolved);
  return resolved;
}

export function getLocaleFromMessages(locale: Locale | undefined): Locale {
  if (!locale) {
    return defaultLocale;
  }

  return localeMeta[locale] ? locale : defaultLocale;
}
