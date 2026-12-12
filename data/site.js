// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "dogooses app team",
      "en": "dogooses app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "dogooses@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": ""
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": true,
      "status": "synced",
      "note": "由 scripts/sync_apps.py 执行：用本地凭据（config/asc.credentials.json，已 gitignore）调用 App Store Connect API 列出应用，再用公开 iTunes Lookup 补 mzstatic 图标链接和 App Store 页面链接，写回 apps。缺少凭据时不改动数据。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": "2026-12-10T19:59:14-08:00"
    }
  },
  "apps": [
    {
      "id": "snap",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "en-US"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "EventSnap-Calendar",
          "tagline": "Flyers & tickets to Calendar",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6845512444",
      "bundleId": "xia.event.snap",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/34/57/23/34572348-be50-aef1-f166-92459a081bc4/AppIcon-1x_U007epad-0-1-0-85-220-0.png/512x512bb.png",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6845512444",
      "order": 1,
      "siteUrl": "eventsnap/"
    },
    {
      "id": "transfer",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad",
        "Mac"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "互传 - 一键换机助手",
          "tagline": "资料极速互传，数据迁移专家",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "1558457909",
      "bundleId": "lightning.file.transfer",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fe/ff/ce/feffce08-b1f1-db35-89d1-b2477ba499b0/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BA%92%E4%BC%A0-%E4%B8%80%E9%94%AE%E6%8D%A2%E6%9C%BA%E5%8A%A9%E6%89%8B/id1558457909?uo=4",
      "order": 2,
      "siteUrl": "huchuan/"
    },
    {
      "id": "zt",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad",
        "Mac"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "CAD快速看图-CAD看图王·看图纸软件·手机CAD快速看图",
          "tagline": "绘图软件，制图工具，CAD制图，画图工具，画图软件，机械制图",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6841899818",
      "bundleId": "xrg.com.zt",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/31/2f/77/312f7749-f3fd-b696-baa3-f6ab0f6824e8/AppIcon-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/cad%E5%BF%AB%E9%80%9F%E7%9C%8B%E5%9B%BE-cad%E7%9C%8B%E5%9B%BE%E7%8E%8B-%E7%9C%8B%E5%9B%BE%E7%BA%B8%E8%BD%AF%E4%BB%B6-%E6%89%8B%E6%9C%BAcad%E5%BF%AB%E9%80%9F%E7%9C%8B%E5%9B%BE/id6841899818?uo=4",
      "order": 3,
      "siteUrl": "zt/"
    },
    {
      "id": "xiangji",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad",
        "Mac"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "拍照特效相机-胶片滤镜拍照",
          "tagline": "记录美好生活",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6830599898",
      "bundleId": "xrg.dian.xiangji",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9c/a6/45/9ca645f7-d6f4-5772-7cb6-3d0eabd71403/AppIcon76x76@2x_U007eipad.png/512x512bb.png",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6830599898",
      "order": 4,
      "siteUrl": "xiangji/"
    }
  ]
};
