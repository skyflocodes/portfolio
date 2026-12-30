export const profiles = [
  {
    "id": "leadership",
    "label": "People & Projects",
    "title": "Move It Forward",
    "scene": "climb",
    "description": "I ask the questions that change the plan, then keep the people, the priorities and the scope moving.",
    "evidence": [
      { "value": "Stepped Up", "text": "to lead a client utility’s project day to day", "projectId": "stepping-up" },
      { "value": "2 for 2", "text": "utilities signed on after my platform pitch", "projectId": "platform-pitch" },
      { "value": "Modernized", "text": "a client utility’s forms, from PDF to portal", "projectId": "forms" }
    ]
  },
  {
    "id": "design",
    "label": "UX & Creative",
    "title": "Design the Fix",
    "scene": "sketch",
    "description": "I map user flows and build Figma prototypes early, so people can react before anything gets built.",
    "evidence": [
      { "value": "30-50%", "text": "fewer clicks on the billing portal’s high-traffic workflows", "projectId": "billing-portal" },
      { "value": "~30,000", "text": "people use the mobile app I redesigned", "projectId": "mobile" },
      { "value": "3 into 1", "text": "customer service systems brought into one portal", "projectId": "service-portal" }
    ]
  },
  {
    "id": "development",
    "label": "Development & Data",
    "title": "Build It and Support It",
    "scene": "build",
    "description": "I build internal tools that save staff time, and use SQL to track down production issues.",
    "evidence": [
      { "value": "4.75 hrs", "text": "saved per person, every week, for a legal team", "projectId": "legal" },
      { "value": "~2 Weeks", "text": "to design and build a React monitoring dashboard", "projectId": "monitoring" },
      { "value": "SQL", "text": "used to trace a missing billing estimator to a portal update", "projectId": "billing-estimator" }
    ]
  }
];

export const roles = [
  {
    "id": "london-hydro",
    "company": "London Hydro",
    "role": "Business Systems Analyst II",
    "dates": "May 2024–Present",
    "summary": "I’m the primary UX designer on customer-facing projects for London Hydro and its utility clients, and I help run them from the first workshop through release.",
    "progression": [
      {
        "title": "Co-op",
        "dates": "May–Aug 2024",
        "icon": "student"
      },
      {
        "title": "Analyst I",
        "dates": "Sep 2024–Dec 2025",
        "icon": "id-badge"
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
        "value": "10 Utilities",
        "label": "in a shared-services program",
        "title": "Client Utility Projects",
        "detail": ["I ran day-to-day delivery on projects for client utilities in Ontario and the Maritimes, from requirements to release. My work included a Nova Scotia utility’s ", {"href": "https://greenbuttonalliance.org/about", "text": "Green Button"}, " energy-data portal, a mini portal for an Ontario municipality and an ", {"projectId": "forms", "text": "online forms portal"}, " that replaced PDFs. When a manager came off one client’s project, I ", {"projectId": "stepping-up", "text": "stepped up to lead it"}, "."]
      },
      {
        "value": "2 for 2",
        "label": "utilities signed on after my pitch",
        "title": "Platform Pitches and Demos",
        "projectId": "platform-pitch",
        "detail": "I pitched and demoed London Hydro’s customer portal platform to utility leaders and staff, walking them through features, options and rollout. Both utilities signed on."
      },
      {
        "value": "5 Analysts",
        "label": "mentored on the team",
        "title": "Mentoring and Prioritization",
        "projectId": "mentoring",
        "detail": "I mentored junior analysts, assigning and reviewing their work. I also presented options to leadership and clients, and helped prioritize Jira and Azure DevOps backlogs by business value, contractor effort and scope."
      },
      {
        "value": "30-50%",
        "label": "fewer clicks on busy tasks",
        "title": "Billing and Payment Portal",
        "projectId": "billing-portal",
        "detail": "I led the UX redesign of a portal with about 113,000 active accounts. I used Google Analytics and Firebase to find where customers got stuck across roughly 46 workflows, then designed simpler ones."
      },
      {
        "value": "~30,000",
        "label": "mobile app users",
        "title": "Mobile App Redesign",
        "projectId": "mobile",
        "detail": "I led the interface redesign and created all the App Store images, digital banners and posters for launch. Usage went up, and the app picked up new five-star reviews."
      },
      {
        "value": "300+",
        "label": "field staff use the app",
        "title": "Field Work App Upgrades",
        "projectId": "field-app",
        "detail": "I gathered requirements from line crews, then designed and tested upgrades to the app they use for work orders. Crews can now warn each other about a site before a visit, from aggressive animals to hard-to-find meters."
      },
      {
        "value": "3 into 1",
        "label": "three systems, one portal",
        "title": "Customer Service Portal",
        "projectId": "service-portal",
        "detail": "I designed the portal that brings workflows from three separate systems together, so customer service staff work from a single, consistent interface. It has now launched."
      },
      {
        "value": "~2 Weeks",
        "label": "from idea to working tool",
        "title": "Service Monitoring Dashboard",
        "projectId": "monitoring",
        "detail": "I designed the interface and built the React front end for a live dashboard of our systems and our client utilities’ systems. It checks database connections and uses Selenium to spot failed logins and graphs that don’t load. It went up on TV screens in our office."
      },
      {
        "value": "End to End",
        "label": "testing and production support",
        "title": "Quality and Releases",
        "detail": ["I planned release testing across contractors, analysts and client staff, wrote test scripts and automated checks with Selenium and Playwright. I also used SQL to ", {"projectId": "billing-estimator", "text": "trace a missing billing estimator"}, " to a portal update, then helped validate and roll out the fix."]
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
        "title": "Legal Workflow Automation",
        "projectId": "legal",
        "detail": "I was asked to fix a laggy upload. Instead of patching it, I looked for the root cause and found the software uploaded to the cloud after every action. I built an app that uploads once at the end, cutting roughly an hour a day to 15 minutes a week for everyone on the Legal team. When I left, they gave me a handwritten thank-you certificate for the time it saved them."
      },
      {
        "value": "3 Apps",
        "label": "built in five months",
        "title": "Tools Built from Scratch",
        "detail": "Beyond the Legal app, I built a booking app so families could schedule long-term care visits during COVID, and an internal tool that matched remote employees and set up meetings around their shared availability."
      },
      {
        "value": "Excel to SQL",
        "label": "for prescription records",
        "title": "Long-Term Care Data Migration",
        "detail": "I contributed to moving residents’ prescription records from Excel workbooks stored in SharePoint into a SQL database, and cleaned up the data along the way."
      },
      {
        "value": "SharePoint",
        "label": "for townships and the County",
        "title": "Web and Technical Support",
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
      { "title": "Scope the Job", "note": "Met each client and wrote the brief", "icon": "handshake", "badge": "pencil" },
      { "title": "Design and Build", "note": "Shared drafts and worked in their feedback", "icon": "ux", "badge": "code" },
      { "title": "Launch and Hand Over", "note": "Fixed issues and taught them to make updates", "icon": "rocket", "badge": "key" }
    ],
    "results": [
      {
        "value": "Concept to Launch",
        "label": "for London-area clients",
        "title": "Client Websites",
        "projectId": "client-websites",
        "detail": "I met with clients, wrote their requirements, then co-designed, built and launched responsive sites using Squarespace and custom code."
      },
      {
        "value": "Full Stack",
        "label": "design and development",
        "title": "Built to Hand Over",
        "detail": "I worked with a partner on both the design and the code. We built each site so the client could run it, then I showed them how."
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
      { "title": "Worked on the Line", "note": "Learned how the work really gets done", "icon": "conveyor", "badge": "gears" },
      { "title": "Spotted the Small Things", "note": "Moving where a part is delivered can noticeably speed up a station", "icon": "eye", "badge": "bulb" },
      { "title": "Made the Fix", "note": "Repositioned part holders and improved automated stock rotation", "icon": "tools", "badge": "check" }
    ],
    "results": [
      {
        "value": "2 Summers",
        "label": "on the Civic door line",
        "title": "Hands-On Assembly Work",
        "detail": "I spent two summers building Civic doors as part of the line team, and learned to spot what slows a station down."
      },
      {
        "value": "Permanent",
        "label": "changes to daily operations",
        "title": "Kaizen Improvements That Stuck",
        "detail": "I repositioned part holders and improved automated stock rotation to make the work smoother and easier on the body. The team adopted the changes for good, across multiple stations."
      }
    ]
  }
];

export const skills = [
  {
    "id": "delivery",
    "title": "Leading People & Projects",
    "icon": "flag",
    "lead": "I step in, then see it through",
    "methods": [
      "Client Demos",
      "Jira",
      "Azure DevOps",
      "Release Coordination"
    ],
    "story": "When a manager came off a client project, I stepped up, led it day to day and reported to the director.",
    "result": "Led for about two months, through completion of the contracted scope."
  },
  {
    "id": "design",
    "title": "UX & Visual Design",
    "icon": "ux",
    "lead": "Ideas People Can React To",
    "methods": [
      "Figma",
      "Adobe Creative Tools",
      "Prototyping"
    ],
    "story": "I led UX for London Hydro’s billing portal and mobile app, then designed one portal to bring three customer service systems together.",
    "result": "Designs used across roughly 113,000 accounts and 30,000 app users."
  },
  {
    "id": "analysis",
    "title": "Finding the Real Problem",
    "icon": "process",
    "lead": "I ask the questions that change the plan",
    "methods": [
      "Root-Cause Analysis",
      "Workflow Mapping",
      "Functional Specifications",
      "Acceptance Criteria"
    ],
    "story": "Customers moving into a new home were asked for details we already had. I mapped the workflow and helped set up rules to reuse them.",
    "result": "Fewer repeat questions, and no more outdated ID requirements."
  },
  {
    "id": "analytics",
    "title": "Digital Analytics",
    "icon": "chart",
    "lead": "Let Real Usage Decide",
    "methods": [
      "Google Analytics",
      "Firebase",
      "Operational Reporting"
    ],
    "story": "I used Google Analytics and Firebase to find where customers got stuck paying bills, then helped simplify those paths.",
    "result": "30-50% fewer clicks on high-traffic workflows."
  },
  {
    "id": "development",
    "title": "Web Development",
    "icon": "code",
    "lead": "Tools That Save Time",
    "methods": [
      "React",
      "REST APIs",
      "SQL",
      "SharePoint"
    ],
    "story": "A Legal team was losing an hour a day to slow uploads. I built a web app that uploads once, not after every action.",
    "result": "4.75 hours saved per person, every week."
  },
  {
    "id": "testing",
    "title": "Testing & Production Support",
    "icon": "bug",
    "lead": "Catch It, Then Trace It",
    "methods": [
      "Test Planning",
      "Selenium & Playwright",
      "User Acceptance Testing",
      "SQL"
    ],
    "story": "A billing estimator was missing. I used SQL to trace it to a portal update, then helped validate the fix.",
    "result": "The real cause found, and the fix rolled out."
  }
];

// The T on the Experience page: people skills across the top, technical skills down the stem.
export const shape = {
  across: [
    { title: 'Leading Projects', short: 'Leading', icon: 'flag', story: 'stepping-up' },
    { title: 'Presenting to Executives', short: 'Presenting', icon: 'present', story: 'billing-portal' },
    { title: 'Client Meetings & QA', short: 'Clients & QA', icon: 'handshake', story: 'forms' },
    { title: 'Scope Decisions', short: 'Scope', icon: 'scope', story: 'scope' },
    { title: 'Training', short: 'Training', icon: 'training', story: 'mentoring' }
  ],
  deep: [
    { title: 'UX Design', note: 'Redesigned an app used by ~30,000', icon: 'ux', story: 'mobile' },
    { title: 'Web Development', note: 'Built a live dashboard in React', icon: 'code', story: 'monitoring' },
    { title: 'SQL', note: 'Traced a missing billing estimator', icon: 'database', story: 'billing-estimator' },
    { title: 'Creative Problem Solving', note: 'Asked to fix a slow upload. Fixed the whole workflow.', icon: 'bulb', story: 'legal' }
  ]
};

// These entries share their order and wording with the search results.
export const shsm = {
  title: 'Specialist High Skills Major (SHSM) · Arts & Culture',
  award: 'Two Awards for the Highest Program Average',
  focus: 'Photography, digital media and graphic design'
};

export const creativeWork = [
  {
    id: 'portal-design', org: 'London Hydro', title: 'Billing Portal UX Design',
    summary: 'I led the redesign, turning usage data into user flows and prototypes that cut clicks on high-traffic workflows.',
    projectId: 'billing-portal', link: 'View billing portal case study'
  },
  {
    id: 'app-launch', org: 'London Hydro', title: 'Mobile App Launch Creative',
    summary: 'I led the interface redesign and created all the App Store images, digital ads and posters for launch.',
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
    summary: 'I led workshops, vendor meetings and client demos, and mentored junior analysts on the team.'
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
    "label": "PCs & Cars",
    "title": "Cars, Computers, & LEGO",
    "icon": "computer",
    "layout": "triptych",
    "description": "I think LEGO is the reason I went into engineering. I’ve always loved creative problem-solving, and as I got older I found my version of “adult LEGO” in PC building. I love tuning, overclocking, and debugging my builds. I’m into cars too, and I’m always up for a summer Sunday morning at a local Cars and Coffee.",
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
    "label": "Style & Watches",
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
    "label": "Pop Culture",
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
