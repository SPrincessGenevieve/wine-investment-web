import {
  IconAlertCircle,
  IconClock,
  IconTrendingDown,
} from "@tabler/icons-react"

export const id_type = [
  {
    label: "Passport",
    value: "Passport",
  },
  {
    label: "Driver's License",
    value: "Driver's License",
  },
  {
    label: "National ID",
    value: "National ID",
  },
]

export const feedback = [
  {
    label: "Existing Member",
    value: "Existing Member",
  },
  {
    label: "Partner of Ours",
    value: "Partner of Ours",
  },
  {
    label: "Search Engine",
    value: "Search Engine",
  },
  {
    label: "Publication / Press Article",
    value: "Publication / Press Article",
  },
]

export const holding_time = [
  {
    label: "5 years",
    value: "5 years",
  },
  {
    label: "5-10 years",
    value: "5-10 years",
  },
  {
    label: "10-20 years",
    value: "10-20 years",
  },
  {
    label: "20+ years",
    value: "20+ years",
  },
]

export const yes_no = [
  {
    label: "Yes",
    value: "Yes",
  },
  {
    label: "No",
    value: "No",
  },
]

export const office_region = [
  {
    label: "UK",
    value: "UK",
  },
  {
    label: "US",
    value: "US",
  },
  {
    label: "EU",
    value: "EU",
  },
]

export const agreement = [
  {
    title: "Price Risk",
    icon: IconTrendingDown,
    description:
      "Wine prices can go up and down. The value of your collection may fluctuate, and returns are not guaranteed. You will, however, always retain ownership of your wines.",
    details:
      "I understand that wine prices may fluctuate and that while the value may fall, I will continue to own my collection.",
  },
  {
    title: "Liquidity Risk",
    icon: IconClock,
    description:
      "Fine wine may take time to sell, so you might not be able to access your collection’s value immediately.",
    details: "I understand that my wine collection is not instantly liquid.",
  },
  {
    title: "Collection Warning",
    icon: IconAlertCircle,
    description:
      "The value of your wine collection can go up or down. Past performance is no indication of future performance. Seek advice if you are unsure whether wine is suitable for you.",
    details:
      "I understand that past performance is no indication of future performance.",
  },
]

export const agreement_list_2 = [
  // Introduction
  {
    content: [
      {
        title: "Introduction",
        description:
          "Welcome to <b>Vintage Associates Fine Wine Merchants</b> (“Vintage Associates”, “we”, “us”, “our”). <br/>We operate an exclusive membership-based platform allowing approved clients to purchase, store, manage, and resell fine wine through our App and website, alongside a concierge service, exclusive member-only sporting and wine events, market insights, and premium support services. <br/><br/>These Terms & Conditions (“Terms”) govern your use of our Site, App, membership programme, marketplace, and all related services. <br/><br/>By applying for membership, using our App, or purchasing wine through our platform, you agree to these Terms.",
        bullets: [],
        sub_data: [],
        footer: "",
      },
      // Eligibility & Age Requirements
      {
        title: "Eligibility & Age Requirements",
        description: "",
        bullets: [
          {
            title: "You must be 18 years or older to hold a main account.",
            bullets: [],
          },
          {
            title:
              "You may purchase wine on behalf of a minor by creating a sub-account for gifting purposes; ownership transfers only when the individual turns 18.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Membership Application & Acceptance
      {
        title: "Membership Application & Acceptance",
        description: "",
        bullets: [
          {
            title:
              "All prospective clients must complete our Membership Application Form.",
            bullets: [],
          },
          {
            title:
              "Applications are reviewed by our internal committee and may be accepted or declined at our discretion.",
            bullets: [],
          },
          {
            title:
              "Upon approval, we will create your account and provide login details.",
            bullets: [],
          },
          {
            title: "Membership is exclusively for approved individuals only.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Membership Fees & Billing
      {
        title: "Membership Fees & Billing",
        description: "",
        bullets: [],
        sub_data: [
          {
            subtitle: "Annual Management Fee",
            subdescription:
              "Members pay an annual <b>3% management fee</b>, calculated on the <b>total market value</b> of their collection. <br/><br/> This fee includes:",
            subbullets: [
              {
                title: "secure wine storage",
                bullets: "",
              },
              {
                title: "full-value insurance",
                bullets: "",
              },
              {
                title: "access to our App and marketplace",
                bullets: "",
              },
              {
                title: "portfolio monitoring",
                bullets: "",
              },
              {
                title: "concierge service",
                bullets: "",
              },
              {
                title: "invitations to exclusive sporting and wine events",
                bullets: "",
              },
              {
                title: "market updates, reports, and insights",
                bullets: "",
              },
              {
                title: "administrative and account services",
                bullets: "",
              },
            ],
          },
          {
            subtitle: "Monthly Charges",
            subdescription:
              "The annual 3% fee is charged <b>monthly</b>, using the current market value of the client’s portfolio. <br/><br/>You can view your next scheduled monthly payment at any time inside the App under Settings. This is the amount that will be debited for that month.",
            subbullets: [],
          },
          {
            subtitle: "Missed Payments",
            subdescription: "",
            subbullets: [
              {
                title:
                  "If you miss <b>one monthly payment</b>, you will be <b>locked out of your account</b> until the payment is settled. Once paid, full access is restored immediately.",
                bullets: "",
              },
              {
                title:
                  "If you miss <b>two consecutive payments</b>, we reserve the legal right to <b>sell wine from your account</b> to recover any overdue fees.",
                bullets: "",
              },
              {
                title:
                  "If you sell wine while fees are outstanding, we will <b>deduct any unpaid fees from the sale proceeds</b>, and remit the remaining balance to you.",
                bullets: "",
              },
            ],
          },
          {
            subtitle: "Payments",
            subdescription:
              "All membership fees must be paid via Direct Debit. All fees are non-refundable.",
            subbullets: [],
          },
        ],
        footer: "",
      },

      // Purchasing Fine Wine
      {
        title: "Purchasing Fine Wine",
        description: "",
        bullets: [
          {
            title:
              "Wines offered through our platform are sourced from elite, reputable suppliers and represent some of the finest wines globally.",
            bullets: [],
          },
          {
            title: "All purchases are <b>final; no refunds</b> are provided.",
            bullets: [],
          },
          {
            title:
              "Wine is priced according to our own market valuation, which may differ from other merchants.",
            bullets: [
              "Market valuations vary industry-wide.",
              "Our valuation represents what we believe to be the most accurate and fair price within the fine wine market at any given time.",
            ],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Storage & Insurance
      {
        title: "Storage & Insurance",
        description: "",
        bullets: [],
        sub_data: [
          {
            subtitle: "Storage Structure",
            subdescription: "",
            subbullets: [
              {
                title:
                  "Vintage Associates holds a <b>main master account</b> with our professional storage provider.",
                bullets: "",
              },
              {
                title:
                  "Clients receive <b>sub-accounts</b> within our master account for the specific purpose of storing their individual collections.",
                bullets: "",
              },
              {
                title: "Ownership rights remain solely with the client.",
                bullets: "",
              },
            ],
          },
          {
            subtitle: "Insurance",
            subdescription: "",
            subbullets: [
              {
                title:
                  "All wine stored through us is insured at its <b>full current market value</b>.",
                bullets: "",
              },
              {
                title:
                  "A <b>copy of the insurance policy</b> is available to clients <b>upon request at any time</b>.",
                bullets: "",
              },
            ],
          },
          {
            subtitle: "Coverage",
            subdescription:
              "Insurance covers your wine while stored in our approved bonded storage facilities.",
            subbullets: [],
          },
        ],
        footer: "",
      },
      // Delivery
      {
        title: "Delivery",
        description: "",
        bullets: [
          {
            title: "Worldwide delivery is available at the client’s cost.",
            bullets: [],
          },
          {
            title: "Delivery fees are displayed and paid at checkout.",
            bullets: [],
          },
          {
            title:
              "Once wine is <b>transferred to the courier</b>, responsibility and liability pass entirely to the courier.",
            bullets: [],
          },
          {
            title:
              "We use top-tier couriers suitable for transporting high-value wine.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Selling Wine Through Our Marketplace
      {
        title: "Selling Wine Through Our Marketplace",
        description: "",
        bullets: [
          {
            title:
              "Clients may list their wine for sale on our internal marketplace.",
            bullets: [],
          },
          {
            title:
              "We guarantee that clients will <b>always receive an offer</b>, but we <b>cannot guarantee a timeframe</b> for sale or the final sale price.",
            bullets: [],
          },
          {
            title:
              "Sale offers may differ from our internal market values due to real-time market conditions.",
            bullets: [],
          },
          {
            title:
              "If a client owes fees at the time of sale, these will be <b>deducted automatically</b> from the proceeds before the balance is paid out.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Market Valuation
      {
        title: "Market Valuation",
        description: "",
        bullets: [
          {
            title:
              "All valuations shown in your portfolio are <b>Vintage Associates’ internal market valuations</b>.",
            bullets: [],
          },
          {
            title:
              "These valuations <b>do not represent a guaranteed sale or buyout price</b>.",
            bullets: [],
          },
          {
            title:
              "Wine markets vary significantly between merchants; price differences are normal.",
            bullets: [],
          },
          {
            title:
              "We believe our valuation is the <b>most accurate and fair representation</b> based on available data, but values may fluctuate.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Market Reports, News & Insights
      {
        title: "Market Reports, News & Insights",
        description: "",
        bullets: [
          {
            title:
              "Members receive access to market reports, news updates, and insights through our App.",
            bullets: [],
          },
          {
            title: "These updates are compiled from a combination of:",
            bullets: [
              {
                title: "third-party industry sources",
                bullets: [],
              },
              {
                title: "market data providers",
                bullets: [],
              },
              {
                title: "our own research",
                bullets: [],
              },
            ],
          },
          {
            title:
              "Information is provided in good faith and to the best of our knowledge, but we <b>cannot guarantee completeness, accuracy, or authenticity</b> due to the nature of third-party data.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Risk Warnings
      {
        title: "Risk Warnings",
        description: "",
        bullets: [
          {
            title: "Our App includes a dedicated <b>Risk Warnings</b> section.",
            bullets: [],
          },
          {
            title:
              "We strongly recommend all clients read this information <b>before depositing funds or purchasing wine</b>.",
            bullets: [],
          },
          {
            title:
              "Wine markets can fluctuate, and past performance does not guarantee future results.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // No Financial Advice
      {
        title: "No Financial Advice",
        description:
          "Vintage Associates is <b>not</b> a financial advisor or investment firm.",
        bullets: [
          {
            title: "We do not provide financial, legal, or tax advice.",
            bullets: [],
          },
          {
            title:
              "Any wine recommendations are based on historical market trends, availability, and expert opinion, but <b>do not guarantee future value</b>.",
            bullets: [],
          },
          {
            title:
              "Clients must seek independent professional advice regarding investment decisions.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Tax Considerations
      {
        title: "Tax Considerations",
        description: "",
        bullets: [
          {
            title:
              "Fine wine is <b>typically considered exempt from Capital Gains Tax (CGT)</b> in the UK, but this depends on several factors, including personal tax status and HMRC classifications.",
            bullets: [],
          },
          {
            title: "Tax laws can change, and personal tax situations vary.",
            bullets: [],
          },
          {
            title:
              "It is the client’s responsibility to consult a qualified tax professional for accurate guidance.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Affiliate Programme
      {
        title: "Affiliate Programme",
        description:
          "Vintage Associates may work with affiliate partners who refer clients to our platform.",
        bullets: [
          {
            title:
              "If a client joins via an affiliate, <b>Vintage Associates accepts no responsibility</b> for any promises, claims, or representations made by that affiliate or partner.",
            bullets: [],
          },
          {
            title:
              "Only information provided directly by Vintage Associates should be relied upon.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // User Responsibilities
      {
        title: "User Responsibilities",
        description: "Clients agree to:",
        bullets: [
          {
            title: "provide accurate information",
            bullets: [],
          },
          {
            title: "secure their login details",
            bullets: [],
          },
          {
            title: "maintain an active Direct Debit",
            bullets: [],
          },
          {
            title: "use the App lawfully",
            bullets: [],
          },
          {
            title: "monitor their own tax obligations",
            bullets: [],
          },
        ],
        sub_data: [],
        footer:
          "Clients are responsible for all activity under their main account and any sub-accounts.",
      },
      // Limitation of Liability
      {
        title: "Limitation of Liability",
        description: "",
        bullets: [
          {
            title:
              "We are not liable for market fluctuations, client losses, or changes in valuation.",
            bullets: [],
          },
          {
            title:
              "We hold no liability once wine has been transferred to a courier.",
            bullets: [],
          },
          {
            title:
              "We are not responsible for indirect, consequential, or profit-related losses.",
            bullets: [],
          },
          {
            title:
              "Our responsibility is limited strictly to the storage, insurance, and administrative services we provide.",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "",
      },
      // Account Suspension or Termination
      {
        title: "Account Suspension or Termination",
        description: "We may suspend or terminate accounts for:",
        bullets: [
          {
            title: "non-payment of fees",
            bullets: [],
          },
          {
            title: "misuse of the App",
            bullets: [],
          },
          {
            title: "breach of these Terms",
            bullets: [],
          },
          {
            title: "inappropriate or unlawful activity",
            bullets: [],
          },
        ],
        sub_data: [],
        footer:
          "Outstanding fees will be collected from the client’s wine holdings or deducted from sale proceeds.",
      },
      // Intellectual Property
      {
        title: "Intellectual Property",
        description:
          "All logos, branding, images, text, and digital assets on the App or Site belong to Vintage Associates or our licensors and may not be used without permission.",
        bullets: [],
        sub_data: [],
        footer: "",
      },
      // Communications
      {
        title: "Communications",
        description: "Members agree to receive:",
        bullets: [
          {
            title: "essential account updates",
            bullets: [],
          },
          {
            title: "required notices",
            bullets: [],
          },
          {
            title: "market updates, offers, and reports",
            bullets: [],
          },
        ],
        sub_data: [],
        footer: "Marketing communications may be opted out of at any time.",
      },
      // Governing Law
      {
        title: "Governing Law",
        description:
          "These Terms are governed by the <b>laws of England and Wales</b>. <br/>Clients are encouraged to contact us in the event of any concerns; however, we do not require formal dispute resolution processes.",
        bullets: [],
        sub_data: [],
        footer: "",
      },
      {
        title: "Amendments",
        description:
          "We may update these Terms periodically. Continued use of our services constitutes acceptance of any revised Terms.",
        bullets: [],
        sub_data: [],
        footer: "",
      },
    ],
    footer: [
      {
        title: "Contact",
        content: [
          {
            title: "<b>Support:</b>",
            description: "support@vintage-associates.co.uk",
          },
          {
            title: "<b>General Enquiries:</b>",
            description: "admin@vintage-associates.co.uk",
          },
          {
            title: "<b>Telephone:</b>",
            description: "0203 998 3486",
          },
          {
            title: "<b>Address:</b>",
            description: "Sopers House, Sopers Road, Cuffley, EN6 4NY, England",
          },
        ],
      },
    ],
  },
]

export const event_list = [
  {
    id: 7,
    event_highlights: [
      {
        id: 26,
        highlights:
          "Premium Centre Court tickets with private hospitality access",
        event: 7,
      },
      {
        id: 27,
        highlights:
          "Gourmet fine wine and dining during match play, tailored for your experience",
        event: 7,
      },
      {
        id: 28,
        highlights:
          "Networking opportunities with fellow ultra-HNIs, sports professionals, and celebrities",
        event: 7,
      },
    ],
    joined: true,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/r2-min.png",
    title: "Vintage Associates VIP Wimbledon Experience 2026",
    description:
      "Experience the elegance of Wimbledon with exclusive access to Centre Court, complemented by curated fine wine and luxury hospitality.",
    guest: "1",
    location: "London, UK",
    tag: "tag1",
    event_type: "sports event",
    start_date: "2025-10-13T21:21:00Z",
    end_date: "2025-10-15T21:21:00Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 8,
    event_highlights: [
      {
        id: 29,
        highlights:
          "Premium match-day seating with access to exclusive hospitality lounges",
        event: 8,
      },
      {
        id: 30,
        highlights:
          "Private fine wine tastings and gourmet dining tailored for each game",
        event: 8,
      },
      {
        id: 31,
        highlights:
          "Networking opportunities with fellow ultra-HNIs, sports professionals, and celebrities",
        event: 8,
      },
    ],
    joined: false,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/cricket.png",
    title: "Vintage Associates VIP T20 Cricket World Cup",
    description:
      "Join us for an exclusive VIP experience at the 2026 Cricket World Cup, attending select matches in India and Sri Lanka with curated fine wine and luxury hospitality.",
    guest: "3",
    location: "India & Sri Lanka (venues TBC)",
    tag: "tag1",
    event_type: "sports event",
    start_date: "2025-10-09T21:46:00Z",
    end_date: "2025-10-31T21:46:00Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 10,
    event_highlights: [
      {
        id: 35,
        highlights:
          "Premium trackside or private suite access with exclusive hospitality",
        event: 10,
      },
      {
        id: 36,
        highlights:
          "Private fine wine tastings and gourmet dining throughout the race day",
        event: 10,
      },
      {
        id: 37,
        highlights:
          "All clients invited on a private yacht for an unparalleled vantage point and networking opportunities with fellow ultra-HNIs, celebrities, and sports professionals",
        event: 10,
      },
    ],
    joined: true,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/r5.jpg",
    title: "Vintage Associates VIP Monaco Grand Prix",
    description:
      "Experience the thrill of the Monaco Grand Prix with exclusive trackside access, luxury hospitality, curated fine wine, and a private yacht experience for all guests.",
    guest: "2",
    location: "Circuit de Monaco, Monte Carlo",
    tag: "tag 1",
    event_type: "sports event",
    start_date: "2026-06-05T21:49:00Z",
    end_date: "2026-06-07T21:49:00Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 16,
    event_highlights: [
      {
        id: 62,
        highlights:
          "Tailored, End-to-End Planning: From sourcing tickets to arranging luxury travel and accommodation, we handle every detail so your event experience is seamless and stress-free",
        event: 16,
      },
      {
        id: 61,
        highlights:
          "Exclusive Access & Insider Connections: Through our trusted network of partners and affiliates, we secure premium access to events and experiences that aren’t available to the general public",
        event: 16,
      },
      {
        id: 60,
        highlights:
          "Bespoke Experiences with Like-Minded Guests: We curate every aspect to ensure you enjoy unforgettable moments in a refined, social setting designed for discerning clients who value luxury and exclusivity",
        event: 16,
      },
    ],
    joined: true,
    image:
      "https://d18vt6ndh4jzvp.cloudfront.net/media/request_an_event_photo_FNgYhj1.png",
    title: "Plan My Event",
    description:
      "At Vintage Associates, we partner with an exclusive network of affiliates and industry leaders to bring your dream events to life. Whatever experience you’re looking for - sports, music, or luxury lifestyle - we can source tickets and secure accommodation",
    guest: "0",
    location: null,
    tag: "tag1",
    event_type: "sports event",
    start_date: "2025-12-03T10:57:48Z",
    end_date: "2025-12-31T10:57:49Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 11,
    event_highlights: [
      {
        id: 38,
        highlights:
          "Private WSET course led by expert sommeliers, covering theory, tasting, and assessment",
        event: 11,
      },
      {
        id: 39,
        highlights:
          "Curated fine wine tastings to complement the course material",
        event: 11,
      },
      {
        id: 40,
        highlights:
          "Networking opportunities with fellow ultra-HNIs, wine enthusiasts, and celebrities in an exclusive learning environment",
        event: 11,
      },
    ],
    joined: false,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/WSET.png",
    title: "WSET Certification",
    description:
      "Elevate your wine expertise with a private WSET course in London, gaining internationally recognized certification while enjoying curated fine wine and luxury hospitality.",
    guest: "2",
    location: "London, UK (venue TBC)",
    tag: "tag1",
    event_type: "wine event",
    start_date: "2025-10-23T08:45:00Z",
    end_date: "2025-10-23T08:46:00Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 12,
    event_highlights: [
      {
        id: 41,
        highlights:
          "Seamless Luxury Travel & Accommodation: Enjoy first-class transport and premium lodging, all arranged to ensure a smooth and stress-free Masters 2026 experience.",
        event: 12,
      },
      {
        id: 42,
        highlights:
          "Exclusive Viewing & Hospitality: Take in unmatched views of Augusta with access to elite hospitality areas, gourmet dining, and curated fine wine selections.",
        event: 12,
      },
      {
        id: 43,
        highlights:
          "Curated Experiences With Like-Minded Guests: Connect, relax, and indulge in a refined atmosphere designed for those who appreciate world-class golf and exceptional luxury.",
        event: 12,
      },
    ],
    joined: false,
    image:
      "https://d18vt6ndh4jzvp.cloudfront.net/media/masters_golf_photo_ySoaLW5.jpg",
    title: "Vintage Associates At The Masters 2026",
    description:
      "Join us for an unforgettable Masters 2026 experience - an exclusive gathering crafted for those who appreciate the finer things. Enjoy front-row luxury views of the iconic Augusta greens while savoring a curated selection of fine wines. Surrounded by like",
    guest: "1",
    location: "Augusta National Golf Club, USA",
    tag: "tag1",
    event_type: "sports event",
    start_date: "2026-04-06T08:46:12Z",
    end_date: "2026-04-12T08:46:22Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 13,
    event_highlights: [
      {
        id: 44,
        highlights:
          "Luxury Travel & Accommodation Included: Enjoy seamless, premium transport and a high-end hotel stay, ensuring your Champions League experience is effortless from start to finish.",
        event: 13,
      },
      {
        id: 45,
        highlights:
          "VIP Matchday Access: Take in the final from exceptional seats with exclusive hospitality, gourmet dining, and a curated selection of fine beverages.",
        event: 13,
      },
      {
        id: 46,
        highlights:
          "Elite Social Experience: Connect with fellow football lovers in a refined setting designed for comfort, excitement, and unforgettable shared moments.",
        event: 13,
      },
    ],
    joined: false,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/championsleague.png",
    title: "Vintage Associates VIP Champions League Final Experience 2026",
    description:
      "Join us for an extraordinary Champions League Final 2026 experience—an exclusive event crafted for true football enthusiasts who appreciate luxury as much as the game. Witness Europe’s biggest match with premium views, indulge in world-class hospitality,",
    guest: "1",
    location: "Puskás Aréna, Budapest",
    tag: "tag1",
    event_type: "sports event",
    start_date: "2025-09-16T08:56:07Z",
    end_date: "2026-05-30T08:56:13Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 6,
    event_highlights: [
      {
        id: 25,
        highlights:
          "Exclusive networking opportunities with fellow ultra-HNIs, celebrities, and sports professionals",
        event: 6,
      },
      {
        id: 24,
        highlights:
          "Private fine wine tastings and gourmet dining during England’s group game.",
        event: 6,
      },
      {
        id: 23,
        highlights:
          "Access to premium stadium seats and behind-the-scenes hospitality areas",
        event: 6,
      },
    ],
    joined: true,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/r1.jpg",
    title: "Vintage Associates VIP World Cup Experience 2026",
    description:
      "Join us for an exclusive, all-access World Cup experience, attending one of England’s group games while enjoying curated fine wine and luxury hospitality.",
    guest: "1",
    location: "Canada, Mexico, or USA (venues TBC)",
    tag: "tag1",
    event_type: "sports event",
    start_date: "2026-06-11T17:35:00Z",
    end_date: "2026-07-19T17:35:00Z",
    display_date: "TBC",
    is_display_date: false,
  },
  {
    id: 14,
    event_highlights: [
      {
        id: 47,
        highlights:
          "Luxury Travel & Accommodation Included: Enjoy seamless first-class transport and a stay in one of Abu Dhabi’s premier hotels, perfectly curated for comfort and style.",
        event: 14,
      },
      {
        id: 48,
        highlights:
          "VIP Race Access & Hospitality: Take in the Grand Prix with prime viewing, gourmet dining, and exclusive lounge access for a truly elevated race weekend.",
        event: 14,
      },
      {
        id: 49,
        highlights:
          "Elite Social Atmosphere: Connect with fellow motorsport enthusiasts in an upscale environment designed for excitement, relaxation, and unforgettable moments.",
        event: 14,
      },
    ],
    joined: false,
    image:
      "https://d18vt6ndh4jzvp.cloudfront.net/media/Abu_Dhabi_GRAND_PRIX_PHOTO.jpg",
    title: "Vintage Associates Vip Abu Dhabi Grand Prix",
    description:
      "Join us for a spectacular Abu Dhabi Grand Prix experience—an exclusive luxury event where world-class racing meets unmatched elegance. Feel the adrenaline of the season’s most electrifying race with premium trackside views, indulge in exceptional hospital",
    guest: "1",
    location: "Yas Island, Abu Dhabi",
    tag: "tag1",
    event_type: "sports event",
    start_date: "2026-12-04T09:26:44Z",
    end_date: "2026-12-06T09:26:51Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 1,
    event_highlights: [
      {
        id: 8,
        highlights:
          "Private guided tour of the Sassicaia vineyards and cellars",
        event: 1,
      },
      {
        id: 9,
        highlights:
          "Exclusive tasting of rare and limited-production vintages paired with gourmet Tuscan cuisine",
        event: 1,
      },
      {
        id: 10,
        highlights:
          "Networking opportunities with fellow ultra-HNIs, wine connoisseurs, and celebrities in a breathtaking setting",
        event: 1,
      },
    ],
    joined: false,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/SASSICAIA.jpg",
    title: "Tuscany Experience",
    description:
      "Immerse yourself in the heart of Tuscany with a private visit to the legendary Sassicaia estate, enjoying rare vintages, curated fine wine, and luxury hospitality.",
    guest: "0",
    location: "Sassicaia Estate, Tuscany, Italy",
    tag: "tag1",
    event_type: "wine event",
    start_date: "2025-10-20T16:15:00Z",
    end_date: "2025-10-31T16:16:00Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 3,
    event_highlights: [
      {
        id: 53,
        highlights:
          "Explore an exclusive First Growth château with a private guide, gaining insider access to historic cellars, grand barrel rooms, and the estate’s most coveted vineyards",
        event: 3,
      },
      {
        id: 15,
        highlights:
          "Enjoy a curated tasting of rare and limited-production wines - including flagship vintages - expertly presented by the château’s sommelier or winemaker",
        event: 3,
      },
      {
        id: 16,
        highlights:
          "Experience refined hospitality with optional gourmet food pairings, landscaped garden walks, and seamless concierge-style service throughout the visit",
        event: 3,
      },
    ],
    joined: false,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/w2.jpeg",
    title: "Bordeaux Experience",
    description:
      "Experience the pinnacle of Bordeaux excellence with a private visit to the legendary Lafite and Mouton Rothschild estates, featuring rare vintages, curated fine wine, and luxury hospitality.",
    guest: "0",
    location: "Pauillac, Bordeaux, France",
    tag: "tag1",
    event_type: "wine event",
    start_date: "2025-10-22T17:28:00Z",
    end_date: "2025-10-22T17:28:00Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 4,
    event_highlights: [
      {
        id: 57,
        highlights:
          "Private guided tour of the Screaming Eagle vineyards and winery",
        event: 4,
      },
      {
        id: 58,
        highlights:
          "Exclusive tasting of rare and limited-production vintages paired with gourmet Californian cuisine",
        event: 4,
      },
      {
        id: 59,
        highlights:
          "Networking opportunities with fellow ultra-HNIs, wine connoisseurs, and celebrities in an iconic Napa Valley setting",
        event: 4,
      },
    ],
    joined: false,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/w3.jpg",
    title: "California Experience",
    description:
      "Discover one of California’s most legendary cult wineries with a private tour of Screaming Eagle, enjoying rare vintages, curated fine wine, and luxury hospitality.",
    guest: "0",
    location: "Screaming Eagle Vineyard, Napa Valley, USA",
    tag: "tag1",
    event_type: "wine event",
    start_date: "2025-10-15T17:30:00Z",
    end_date: "2025-10-15T17:30:00Z",
    display_date: "TBC",
    is_display_date: true,
  },
  {
    id: 5,
    event_highlights: [
      {
        id: 55,
        highlights:
          "Private guided tour of the DRC vineyards and winemaking facilities, exploring the craft behind the legendary vintages",
        event: 5,
      },
      {
        id: 56,
        highlights:
          "Exclusive tastings of rare and limited-production wines paired with gourmet Burgundy cuisine",
        event: 5,
      },
      {
        id: 54,
        highlights:
          "Networking opportunities with fellow ultra-HNIs, wine connoisseurs, and celebrities in an unparalleled setting",
        event: 5,
      },
    ],
    joined: true,
    image: "https://d18vt6ndh4jzvp.cloudfront.net/media/w4.jpg",
    title: "Burgundy Experience",
    description:
      "Step inside the world of one of Burgundy’s most iconic vineyards with a private visit to DRC, witnessing the artistry of winemaking and enjoying curated fine wine and luxury hospitality.",
    guest: "0",
    location: "Domaine de la Romanée-Conti, Burgundy, France",
    tag: "tag1",
    event_type: "wine event",
    start_date: "2025-10-22T17:32:00Z",
    end_date: "2025-10-22T17:32:00Z",
    display_date: "TBC",
    is_display_date: true,
  },
]
