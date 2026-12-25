export const profiles = [
  {
    "id": "analyst",
    "label": "Analysis & product",
    "title": "Find the real problem",
    "scene": "find",
    "description": "I dig into usage data, talk to customers and staff, and turn what I learn into clear requirements.",
    "evidence": [
      { "value": "30–50%", "text": "fewer clicks on high-traffic billing workflows", "projectId": "billing-portal" },
      { "value": "10 utilities", "text": "reached by the partner program I helped deliver", "projectId": "forms" },
      { "value": "6 initiatives", "text": "as the primary UX designer and business analyst" }
    ]
  },
  {
    "id": "design",
    "label": "UX & creative",
    "title": "Design the fix",
    "scene": "sketch",
    "description": "I map user flows and build Figma prototypes early, so people can react before anything gets built.",
    "evidence": [
      { "value": "30,000", "text": "app users, approximately, on the app I redesigned", "projectId": "mobile" },
      { "value": "3 into 1", "text": "customer service portals combined in one design" },
      { "value": "3 websites", "text": "co-designed, built and launched for local clients" }
    ]
  },
  {
    "id": "development",
    "label": "Development & data",
    "title": "Build it and support it",
    "scene": "build",
    "description": "I build internal tools that save staff time, and use SQL to track down production issues.",
    "evidence": [
      { "value": "4.75 hrs", "text": "saved per person, every week, for a legal team", "projectId": "legal" },
      { "value": "~2 weeks", "text": "to build a React dashboard for an 18-person team", "projectId": "monitoring" },
      { "value": "SQL", "text": "traced a missing billing estimator and helped ship the fix" }
    ]
  }
];

export const roles = [
  {
    "id": "london-hydro",
    "company": "London Hydro",
    "role": "Business Systems Analyst II",
    "dates": "May 2024–Present",
    "summary": "As the primary UX designer and business analyst on six customer-facing initiatives, I ran discovery workshops, mapped workflows and helped teams release changes.",
    "progression": [
      {
        "title": "Co-op",
        "dates": "May–Aug 2024",
        "icon": "graduation"
      },
      {
        "title": "Analyst I",
        "dates": "Sep 2024–Dec 2025",
        "icon": "checklist"
      },
      {
        "title": "Analyst II",
        "dates": "Jan 2026–Present",
        "icon": "briefcase",
        "badge": "star",
        "current": true
      }
    ],
    "results": [
      {
        "value": "30–50%",
        "label": "fewer clicks on busy tasks",
        "title": "Billing and payment portal",
        "detail": "I used Google Analytics and Firebase to find friction across roughly 46 workflows on a portal with about 113,000 active accounts. After the redesign, clicks fell 11% overall and 30–50% on high-traffic workflows."
      },
      {
        "value": "30,000",
        "label": "app users, approximately",
        "title": "Mobile app redesign",
        "detail": "I redesigned the interface, then created the App Store images, digital banners and posters and worked with Corporate Communications, developers and vendors on the release."
      },
      {
        "value": "10 utilities",
        "label": "reached by the program",
        "title": "Partner projects",
        "detail": ["I worked with a Nova Scotia utility’s UI designers to refresh its ", {"href": "https://greenbuttonalliance.org/about", "text": "Green Button"}, " energy-data portal, built a mini portal for a municipality in Ontario and updated partner app interfaces. I also coordinated client testing, vendor fixes and rollout of online forms for an Ontario utility."]
      },
      {
        "value": "6 initiatives",
        "label": "all customer-facing",
        "title": "Primary UX designer and business analyst",
        "detail": "I led workshops and turned input from operations, Corporate Communications and leadership into requirements, process maps, prototypes and acceptance criteria."
      },
      {
        "value": "~2 weeks",
        "label": "to design and build",
        "title": "Service monitoring dashboard",
        "detail": "I built a React dashboard so an 18-person team could see service status and production issues in one view."
      },
      {
        "value": "3 into 1",
        "label": "systems in one design",
        "title": "Customer service portal",
        "detail": "I designed a portal that brings customer service workflows from three systems into one place. I also helped set up move-in rules that reuse customer information and drop redundant questions and outdated ID requirements."
      },
      {
        "value": "35 accounts",
        "label": "validated end to end",
        "title": "Testing and production support",
        "detail": "I wrote test scripts and supported releases through QA, alpha and beta. I also used SQL to trace a missing billing estimator to a portal update, then helped validate and roll out the fix."
      },
      {
        "value": "5 analysts",
        "label": "mentored on the team",
        "title": "Product delivery and prioritization",
        "detail": "I directed and reviewed work from junior analysts, presented options to leadership and clients, and helped prioritize Jira and Azure DevOps backlogs by business value, contractor effort and scope."
      }
    ]
  },
  {
    "id": "county-of-simcoe",
    "company": "County of Simcoe",
    "role": "IT Programmer Assistant (Web Design)",
    "dates": "Apr–Aug 2021",
    "summary": "I built a web app that gave each person on the Legal workflow back almost an hour a day, plus tools for HR and long-term care.",
    "results": [
      {
        "value": "4.75 hrs",
        "label": "saved per person, every week",
        "title": "Legal workflow automation",
        "detail": "I investigated a ticket about a slow workflow and found the software uploaded to the cloud after every action. I built an app that uploads once at the end, cutting roughly an hour a day to 15 minutes a week for each person on a team of 5–10. When I left, they gave me a handwritten thank-you certificate for the time it saved them."
      },
      {
        "value": "3 apps",
        "label": "for Legal, HR and long-term care",
        "title": "Tools built from scratch",
        "detail": "Beyond the Legal app, I built a booking app so families could schedule long-term care visits during COVID, and an internal tool that matched remote employees and set up meetings around their shared availability."
      },
      {
        "value": "Excel to SQL",
        "label": "for prescription records",
        "title": "Long-term care data migration",
        "detail": "I contributed to moving residents’ prescription records from Excel workbooks stored in SharePoint into a SQL database."
      },
      {
        "value": "SharePoint",
        "label": "for townships and the County",
        "title": "Web and technical support",
        "detail": "I maintained sites for townships and County-owned companies on a web team working in Scrum, and resolved access and technical tickets."
      }
    ]
  },
  {
    "id": "freelance",
    "company": "Freelance",
    "role": "Web Design & Full-Stack Development",
    "dates": "During Studies at Western University",
    "summary": "I took London-area clients in real estate, community and faith-based settings from a first conversation to a live website, then showed them how to run it themselves.",
    "steps": [
      { "title": "Scope the job", "note": "Met each client and wrote the brief", "icon": "people", "badge": "bubble" },
      { "title": "Design and build", "note": "Shared drafts and worked in their feedback", "icon": "ux", "badge": "code" },
      { "title": "Launch and hand over", "note": "Fixed issues and taught them to make updates", "icon": "rocket", "badge": "check" }
    ],
    "results": [
      {
        "value": "3 websites",
        "label": "designed, built and launched",
        "title": "Client work in London",
        "detail": "I co-designed and developed responsive sites for clients in real estate, community and faith-based settings."
      },
      {
        "value": "2-person team",
        "label": "from design to code",
        "title": "Shared design and development",
        "detail": "My partner and I shared the design and full-stack development, splitting the pages roughly evenly."
      }
    ]
  },
  {
    "id": "honda-canada",
    "company": "Honda Canada",
    "role": "Summer Student",
    "dates": "May–Sep 2022 and 2023",
    "summary": "I worked on the line building Civic doors. It gave me an in-depth look at manufacturing and industrial processes, and a real respect for high-quality craftsmanship.",
    "steps": [
      { "title": "Worked on the line", "note": "Learned how each station really runs", "icon": "conveyor", "badge": "gears" },
      { "title": "Spotted the small things", "note": "Moving where a part is delivered can noticeably speed up a station", "icon": "eye", "badge": "bulb" },
      { "title": "Made the fix", "note": "Repositioned part holders and improved automated stock rotation", "icon": "box", "badge": "check" }
    ],
    "results": [
      {
        "value": "2 summers",
        "label": "on the Civic door line",
        "title": "Hands-on assembly work",
        "detail": "I worked on the line itself and saw how small things, like where a part is delivered, set the pace for everyone."
      },
      {
        "value": "20–30 people",
        "label": "adopted my changes",
        "title": "Kaizen improvements that stuck",
        "detail": "I repositioned part holders and improved automated stock rotation to make the work smoother and easier on the body. The changes became a permanent part of daily operations."
      }
    ]
  }
];

export const skills = [
  {
    "id": "analysis",
    "title": "Business & Systems Analysis",
    "methods": [
      "Workflow mapping",
      "Functional specifications",
      "Acceptance criteria"
    ],
    "story": "On a billing portal with roughly 113,000 active accounts, I translated usage data into requirements and acceptance criteria for the redesign. Clicks fell 30–50% on high-traffic workflows.",
    "practice": "At London Hydro, customers moving into a new home were asked for details they had already given us. I mapped the workflow and helped configure rules to reuse that information and remove duplicate questions and outdated ID requirements. I document business rules and functional specifications so developers and testers agree on what to build."
  },
  {
    "id": "design",
    "title": "UX & Visual Design",
    "methods": [
      "Figma",
      "Adobe creative tools",
      "Prototyping"
    ],
    "story": "I helped redesign a billing portal serving roughly 113,000 active accounts and redesigned the app interface for about 30,000 users. I also designed a single portal to bring customer service workflows from three systems into one place.",
    "practice": "I map customer journeys and user flows, then use Figma to turn them into wireframes, prototypes, and interface designs. My background with Adobe creative tools also helps me design for launches, including App Store images, digital banners, and posters for London Hydro."
  },
  {
    "id": "analytics",
    "title": "Digital Analytics",
    "methods": [
      "Google Analytics",
      "Firebase",
      "Operational reporting"
    ],
    "story": "Navigation clicks fell 11% overall and 30–50% on high-traffic workflows. I used Google Analytics and Firebase to find where customers got stuck paying bills or managing service on web and mobile.",
    "practice": "I use usage analysis to decide which workflows deserve closer review. For operational reporting, I visualized service status, performance, and active issues into one view so the delivery team can see where and when to investigate."
  },
  {
    "id": "development",
    "title": "Web Development",
    "methods": [
      "React",
      "REST APIs",
      "SQL",
      "SharePoint"
    ],
    "story": "I saved each person on a County of Simcoe Legal workflow an estimated 4.75 hours every week by rebuilding it to upload once instead of after every action. I also built a long-term care visitor booking app and an HR tool that matched employees for meetings.",
    "practice": "I contributed to a migration from Excel workbooks in SharePoint to a SQL database. At London Hydro, I built a React dashboard for service monitoring and production support. My full-stack work also includes REST APIs, deployment, and helping freelance clients maintain their own websites."
  },
  {
    "id": "delivery",
    "title": "Product Delivery",
    "methods": [
      "Jira",
      "Azure DevOps",
      "Release coordination"
    ],
    "story": "In a program that reached 10 utilities, I helped an Ontario partner switch from PDFs to online forms. I led demos, verified fixes with developers and coordinated approvals through release.",
    "practice": "In Agile and Scrum teams, I use Jira and Azure DevOps to help refine backlogs for sprint planning. I weigh business value, scope, and contractor effort with stakeholders, then coordinate vendors and document changes in release notes."
  },
  {
    "id": "testing",
    "title": "Testing & Production Support",
    "methods": [
      "Test scripts",
      "User acceptance testing",
      "SQL"
    ],
    "story": "I used SQL to trace a missing billing estimator to a portal update and helped verify the fix. During a London Hydro release, I also validated 35 accounts end to end in a test group of roughly 500.",
    "practice": "I write test scripts from acceptance criteria and help triage issues through QA, alpha and beta testing. For an Ontario utility’s forms portal, I used Codex to check each form against field specifications before user acceptance testing."
  }
];

// These entries share their order and wording with the search results.
export const shsm = {
  title: 'Specialist High Skills Major (SHSM) · Arts & Culture',
  award: 'Two awards for the highest program average',
  focus: 'Photography, digital media and graphic design'
};

export const creativeWork = [
  {
    id: 'portal-design', org: 'London Hydro', title: 'Billing Portal UX Design',
    summary: 'I turned usage data into user flows and prototypes that helped cut clicks on high-traffic workflows.',
    projectId: 'billing-portal', link: 'View billing portal case study'
  },
  {
    id: 'app-launch', org: 'London Hydro', title: 'Mobile App Launch Creative',
    summary: 'I redesigned the interface and created the App Store images, digital ads and posters for launch.',
    projectId: 'mobile', link: 'View mobile app case study'
  },
  {
    id: 'photo-credential', org: 'SHSM · Arts & Culture', title: 'Photography & Digital Media',
    summary: 'I earned two awards for the highest program average while studying photography, digital media and graphic design.',
    href: './about.html?item=shsm#education', link: 'View SHSM certification'
  },
  {
    id: 'photography', org: 'Delta Upsilon', title: 'Chapter Photography & Social Media',
    summary: 'I grew the chapter account to more than 1,200 followers in a few months.'
  },
  {
    id: 'client-websites', org: 'Freelance', title: 'Client Websites',
    summary: 'I co-designed and launched responsive sites for local clients, then trained each one to update their own content.'
  },
  {
    id: 'bear-creek', org: 'Bear Creek Design Lab', title: 'Graphic Design',
    summary: 'I led student design work, taught Adobe tools and designed posters, team logos and merchandise.'
  }
];

export const leadership = [
  {
    id: 'delivery-leadership', org: 'London Hydro', title: 'Cross-Functional Delivery',
    summary: 'I led workshops, vendor meetings and demos to help teams agree on what to build.'
  },
  {
    id: 'alumni-board', org: 'Delta Upsilon Alumni Board', title: 'Director',
    summary: 'I work with alumni and undergraduate leaders on mentorship, events and long-term planning.'
  },
  {
    id: 'delta-upsilon', org: 'Delta Upsilon', title: 'Class President & VP of Brotherhood',
    summary: 'I led member engagement, planned events and helped address member concerns.'
  },
  {
    id: 'student-rep', org: 'Western University', title: 'Engineering Student Representative',
    summary: 'I represented engineering students in my first year at Western.'
  }
];

export const interests = [
  {
    "id": "sports",
    "label": "Sports",
    "title": "Sports",
    "icon": "baseball",
    "layout": "single",
    "description": "Watching and talking about baseball, hockey, basketball, and the CFL is one of my favourite ways to bond with friends, family, and coworkers. I take any chance I can get to go to a live game.",
    "photos": [
      {
        "src": "./game-night-u6_LVLBP.webp",
        "alt": "At a basketball game at Madison Square Garden",
        "position": "50% 35%"
      }
    ]
  },
  {
    "id": "builds",
    "label": "PCs & cars",
    "title": "Cars, Computers, & LEGO",
    "icon": "computer",
    "layout": "triptych",
    "description": "I think LEGO is the reason I became an engineer. I’ve always loved creative problem-solving, and as I got older I found my version of “adult LEGO” in PC building. I love tuning, overclocking, and debugging my builds. I’m into cars too, and I’m always up for a summer Sunday morning at a local Cars and Coffee.",
    "photos": [
      {
        "src": "./pc-build-B9PfsL6i.webp",
        "alt": "White custom PC with illuminated fans",
        "position": "48% 50%"
      },
      {
        "src": "./cars-and-coffee-DQx8U4Kv.webp",
        "alt": "Black Porsche at a Cars and Coffee meet",
        "position": "50% 69%"
      },
      {
        "src": "./lego-CZ34BWHJ.webp",
        "alt": "Built LEGO Jurassic Park T. rex scene",
        "position": "50% 78%"
      }
    ]
  },
  {
    "id": "style",
    "label": "Style & watches",
    "title": "Sneakers, Clothes, & Watches",
    "icon": "shirt",
    "layout": "triptych",
    "description": "I’ve always had a passion for design, and for a long time clothing was how I expressed it. I’ve been obsessed with sneakers and watches for a while now. I love learning the history and technology behind pieces I own and talking with friends and strangers about theirs.",
    "photos": [
      {
        "src": "./outfits-B7XYL0dD.webp",
        "alt": "Two people in light-coloured outfits",
        "position": "50% 47%"
      },
      {
        "src": "./watch-BByk8sbd.webp",
        "alt": "A wristwatch photographed at sunset",
        "position": "50% 76%"
      },
      {
        "src": "./sneaker-CmqDnXJM.webp",
        "alt": "Green New Balance sneaker photographed at a ballpark",
        "position": "50% 62%"
      }
    ]
  },
  {
    "id": "pop-culture",
    "label": "Pop culture",
    "title": "Pop Culture",
    "icon": "gamepad",
    "layout": "pair",
    "description": "I spend my downtime gaming and watching movies. I’m a die-hard Star Wars fan, and I also love Transformers and Marvel. For games, it’s GTA, Call of Duty, and Forza.",
    "photos": [
      {
        "src": "./forza-taBTz-AI.webp",
        "alt": "A car racing across a bridge in Forza",
        "position": "60% 50%"
      },
      {
        "src": "./movie-and-coffee-Cwh3d6jy.webp",
        "alt": "Coffee in a Star Wars mug in front of a movie playing on TV",
        "position": "53% 50%"
      }
    ]
  }
];
