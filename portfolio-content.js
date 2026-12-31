export const profiles = [
  {
    "id": "leadership",
    "label": "People & Projects",
    "title": "Move It Forward",
    "scene": "climb",
    "description": "I find out what’s really needed, then keep the people, the priorities and the scope on track.",
    "evidence": [
      { "value": "Stepped Up", "text": "to lead a client utility’s project through launch", "projectId": "stepping-up" },
      { "value": "2 for 2", "text": "utilities signed on after I pitched our customer portal", "projectId": "platform-pitch" },
      { "value": "5 Analysts", "text": "trained, not long after being the new one myself", "projectId": "mentoring" },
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
      { "value": "300+", "text": "field staff can warn each other about a site", "projectId": "field-app" },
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
      { "value": "SQL", "text": "used to trace a broken billing estimator to a portal update", "projectId": "billing-estimator" },
      { "value": "Concept to Launch", "text": "for client websites they can run themselves", "projectId": "client-websites" }
    ]
  }
];

export const roles = [
  {
    "id": "london-hydro",
    "icon": "bulb",
    "company": "London Hydro",
    "role": "Business Systems Analyst II",
    "dates": "May 2024–Jan 2027",
    "summary": "London Hydro sells the software it uses to other utilities. I was the primary UX designer on customer-facing projects for London Hydro and its clients, and I helped run them from the first workshop through release.",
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
        "dates": "Jan 2026–Jan 2027",
        "icon": "briefcase",
        "badge": "star"
      }
    ],
    "moments": [
      { "icon": "flag", "value": "Stepped Up", "text": "Led a utility’s online forms project through launch when a manager came off it", "projectId": "stepping-up", "title": "Taking Over a Client Project" },
      { "icon": "present", "value": "Won the Room", "text": "Pitched our customer portal to two other utilities, and both signed on", "projectId": "platform-pitch", "title": "Pitching Our Customer Portal" },
      { "icon": "scope", "value": "Made the Call", "text": "Held the line on a form that wasn’t in the contract, and said yes to the small changes", "projectId": "scope", "title": "The Form That Wasn’t in the Contract" }
    ],
    "results": [
      {
        "value": "10 Utilities",
        "label": "in a shared-services program",
        "title": "Client Utility Projects",
        "detail": ["London Hydro offers the software it uses to other utilities as a service, and the program reaches 10 of them across more than one province. I ran client projects day to day and prioritized their backlogs in Jira and Azure DevOps by business value, contractor effort and scope. They included a redesign of a client utility’s ", {"href": "https://greenbuttonalliance.org/about", "text": "Green Button"}, " energy-data portal, a mini portal for an Ontario municipality and an ", {"projectId": "forms", "text": "online forms portal"}, " that replaced PDFs."]
      },
      {
        "value": "30-50%",
        "label": "fewer clicks on busy tasks",
        "title": "Billing and Payment Portal",
        "projectId": "billing-portal",
        "detail": "I led the UX redesign of the website where customers see and pay their bills, with about 113,000 active accounts. I used Google Analytics and Firebase to find where customers got stuck across roughly 46 workflows, then designed simpler ones."
      },
      {
        "value": "~30,000",
        "label": "mobile app users",
        "title": "Mobile App Redesign",
        "projectId": "mobile",
        "detail": "I led the interface redesign: one consistent look, higher contrast, clearer labels and home screen shortcuts to the most-used features. After launch, usage went up and the app picked up new five-star reviews."
      },
      {
        "value": "300+",
        "label": "field staff use the app",
        "title": "Field Work App Upgrades",
        "projectId": "field-app",
        "detail": "I gathered requirements from line crews, then designed and tested upgrades to the app they use for work orders. Crews can now leave notes on a property, so the next person knows about an aggressive animal or a hard-to-find meter before they arrive."
      },
      {
        "value": "3 into 1",
        "label": "three systems, one portal",
        "title": "Customer Service Portal",
        "projectId": "service-portal",
        "detail": "I did all the design work for a portal that lets customer service staff work from a single, consistent interface. It has now launched."
      },
      {
        "value": "5 Analysts",
        "label": "mentored on the team",
        "title": "Mentoring Junior Analysts",
        "projectId": "mentoring",
        "detail": "I helped them get up to speed, from Figma to how client meetings run, then assigned and reviewed their work."
      },
      {
        "value": "~2 Weeks",
        "label": "to design and build",
        "title": "Service Monitoring Dashboard",
        "projectId": "monitoring",
        "detail": "I designed the interface and built the React front end for a dashboard that shows whether our systems, and the ones we run for other utilities, are working. It checks database connections and uses Selenium, a testing tool, to spot failed logins and graphs that don’t load, so the team could see problems on the office TVs instead of looking them up."
      },
      {
        "value": "End to End",
        "label": "testing and production support",
        "title": "Quality and Releases",
        "detail": ["I planned release testing across contractors, analysts and client staff, wrote the test scripts, and automated checks with Selenium and Playwright. When the tool that estimates customers’ next bill broke, I used SQL to ", {"projectId": "billing-estimator", "text": "trace it to a portal update"}, ", then helped validate and roll out the fix."]
      }
    ]
  },
  {
    "id": "county-of-simcoe",
    "icon": "stopwatch",
    "company": "County of Simcoe",
    "role": "IT Programmer Assistant (Web Design)",
    "dates": "Apr–Aug 2021",
    "summary": "I built a web app that gave everyone on the Legal team back almost an hour a day, plus tools for HR and long-term care.",
    "results": [
      {
        "value": "4.75 hrs",
        "label": "saved per person, every week",
        "title": "Legal Workflow Automation",
        "projectId": "legal",
        "detail": "I was asked to fix a laggy upload. Instead of patching it, I looked for the root cause: the software uploaded to the cloud after every action. I built an app that uploads once, at the end, cutting roughly an hour a day to 15 minutes a week for everyone on the Legal team. When I left, they gave me a handwritten thank-you certificate for the time it saved them."
      },
      {
        "value": "3 Apps",
        "label": "built in five months",
        "title": "Tools Built from Scratch",
        "detail": "Beyond the Legal app, I built a booking app so families could schedule long-term care visits during COVID, and an HR tool that matched employees for meetings around their shared availability while everyone was remote."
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
        "detail": "I kept SharePoint sites running for townships and County-owned companies, and worked through access and technical tickets. One of those tickets became the Legal app."
      }
    ]
  },
  {
    "id": "freelance",
    "icon": "computer",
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
        "detail": "Clients needed to make their own updates, so a partner and I designed and coded each site with that in mind. Each project ended with a demo showing them how."
      }
    ]
  },
  {
    "id": "honda-canada",
    "icon": "conveyor",
    "company": "Honda Canada",
    "role": "Summer Student",
    "dates": "May–Sep 2022 and 2023",
    "summary": "I worked on the line building Civic doors. It gave me an in-depth look at manufacturing and industrial processes, and a real respect for high-quality craftsmanship.",
    "steps": [
      { "title": "Worked on the Line", "note": "Learned how the work really gets done", "icon": "conveyor", "badge": "gears" },
      { "title": "Spotted the Small Things", "note": "Moving where a part is delivered can noticeably speed up a station", "icon": "eye", "badge": "bulb" },
      { "title": "Made the Fix", "note": "Moved part holders closer and helped rebuild a parts rack that kept catching", "icon": "tools", "badge": "check" }
    ],
    "results": [
      {
        "value": "Permanent",
        "label": "changes to daily operations",
        "title": "Kaizen Improvements That Stuck",
        "detail": "Kaizen means making small, steady improvements. I repositioned part holders to make the work easier on the body. During a model changeover, our team also designed holders that kept new drills within easy reach, and rebuilt a gravity-fed parts rack that kept catching its bins. The changes were adopted for good, across multiple stations."
      },
      {
        "value": "2 Summers",
        "label": "on the Civic door line",
        "title": "Hands-On Assembly Work",
        "detail": "Working the same line every day is how I learned to spot what slows a station down, even something as small as where a part gets delivered."
      }
    ]
  }
];

export const skills = [
  {
    "id": "delivery",
    "title": "Leading People & Projects",
    "icon": "flag",
    "lead": "Step In, See It Through",
    "methods": [
      "Client Demos",
      "Jira",
      "Azure DevOps",
      "Release Coordination"
    ],
    "story": "On client projects, I ran demos, sorted the feedback, prioritized backlogs in Jira and Azure DevOps, and coordinated releases. When a manager came off a utility’s online forms project, I stepped up to lead it.",
    "result": "That utility’s new online forms went live in December 2026."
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
    "lead": "Questions That Change the Plan",
    "methods": [
      "Root-Cause Analysis",
      "Workflow Mapping",
      "Functional Specifications",
      "Acceptance Criteria"
    ],
    "story": "London Hydro customers moving into a new home were asked for details we already had. I mapped the workflow and helped set up rules to reuse them.",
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
    "story": "London Hydro’s billing estimator shows customers what their next bill could look like. When it broke, I used SQL to trace it to a portal update, then helped validate the fix.",
    "result": "Customers had their estimates back as soon as the fix went out."
  }
];

// These entries share their order and wording with the search results.
export const shsm = {
  title: 'Specialist High Skills Major (SHSM) · Arts & Culture',
  award: 'A scholarship for the highest program average, plus awards in graphic design and programming',
  focus: 'Photography, digital media and graphic design'
};

// Each school or certificate leads with its result and opens the rest in a pop-up.
export const schools = [
  {
    id: 'western', icon: 'graduation', context: 'Western University · 2021–2025', title: 'Software Engineering',
    lead: { value: '95%', label: 'on my capstone project' },
    intro: 'My classes taught me to build software. Everything around them taught me to lead.',
    parts: [
      ['Two Full Loads', 'In my final year, I worked nearly full-time hours as a business analyst at London Hydro while finishing my degree. At the same time, my team built What The Puck, an AI system that predicts how hockey players will do in their next game. It was graded 95%, and I graduated with real projects already behind me.', 'briefcase'],
      ['Looking After People', 'By third year, I was Delta Upsilon’s VP of Brotherhood, planning events, helping members with concerns and running our social media. I also started building websites for local clients. One taught me to look after a team, and the other taught me to look after a client.', 'people'],
      ['Speaking Up', 'In first year, I was the Engineering Student Representative. When exams and projects piled up, I asked our professors to spread them out, and they started coming to me for input before setting timelines. It’s still a big part of what I do: listen to one side, then make the case to the other.', 'bubble']
    ],
    story: ['See What I Did at London Hydro', 'billing-portal']
  },
  {
    id: 'lean', icon: 'gears', value: 'Green Belt', text: 'Certified in December 2026 to find the root cause of a problem and make the fix last', more: 'Lean Six Sigma',
    context: 'Six Sigma Academy Amsterdam (SSAA)', title: 'Lean Six Sigma Green Belt',
    lead: { value: 'Certified', label: 'in December 2026' },
    parts: [
      ['What It Is', 'Lean cuts out wasted effort. Six Sigma cuts down on mistakes. Together, they’re a step-by-step way to find what’s really causing a problem, measure it and make the fix last.', 'bulb'],
      ['What I Learned', 'The steps are called DMAIC: define, measure, analyze, improve and control. I learned how to check that a measurement can be trusted, use statistics to separate a real cause from a coincidence, and watch a process so old problems don’t creep back.', 'graph'],
      ['Why It Fits Me', 'I was already working this way. At Honda, I helped fix small things that slowed down the line. At the County of Simcoe, I was asked to fix a slow upload and rebuilt the whole workflow. The certification gave my instincts a method.', 'check']
    ],
    story: ['See the Workflow I Rebuilt', 'legal']
  },
  {
    id: 'lakehead', icon: 'code', value: 'Dean’s List', text: 'With an average above 90% at Lakehead University and Georgian College', more: 'Computer Science',
    context: 'Lakehead University & Georgian College', title: 'Computer Programming & Computer Science',
    lead: { value: 'Dean’s List', label: 'with an average above 90%' },
    parts: [
      ['More Than Learning to Code', 'I loved coding in high school, so I started with two years of computer programming in Barrie, in a program shared by both schools. The most valuable thing I learned wasn’t how to write code. It was how to think through a problem.', 'bulb'],
      ['Finding What’s Wrong', 'A lot of programming is working out why something doesn’t work. I learned to trace a bug back to its cause, test the fix, and spot code that was doing more work than it needed to.', 'bug'],
      ['Getting It Right', 'I learned to pin down what a program has to do before building it, break a big problem into smaller ones, and document my work so the next person could follow it.', 'blocks'],
      ['Why It Still Matters', 'AI can help write code now, but someone still has to know what to ask for and whether the answer is any good. It’s the same thinking I used at the County of Simcoe, where I traced a slow upload to its real cause and saved a legal team 4.75 hours per person, every week.', 'rocket']
    ],
    story: ['See How I Traced It', 'legal'],
    logos: [['./lakehead-university-CRixcX_T.webp', 500, 136], ['./georgian-college-C_cAZtgN.webp', 500, 122]]
  },
  {
    id: 'shsm', icon: 'camera', value: 'Award-Winning', text: 'A scholarship for the highest program average, plus top grades in graphic design and programming', more: 'High School Arts & Culture',
    context: 'Specialist High Skills Major (SHSM)', title: 'Arts & Culture',
    lead: { value: 'Award-Winning', label: 'in graphic design and programming' },
    parts: [
      ['What I Won', [
        'A scholarship for the highest average in the SHSM Arts & Culture program',
        'Top grade in graphic design, two years in a row',
        'Top grade in Grade 12 programming',
        'Ontario Scholar and honour roll'
      ], 'star'],
      ['What I Studied', 'SHSM is an Ontario program for high school students who want to specialize early. I focused on photography, digital media and graphic design, added an internship and industry training, and earned the program’s seal on my diploma.', 'camera'],
      ['Why Things Look Good', 'Anyone can make something look cool. I learned why it does: the psychology behind it, how colours work together, and how to draw someone’s eye to the right spot.', 'eye'],
      ['Where It Shows Up Now', 'I still design that way. When I redesigned London Hydro’s mobile app, I raised the contrast, matched the icons and put the most-used features right on the home screen.', 'phone']
    ],
    story: ['See the App Redesign', 'mobile'],
    logos: [['./shsm-BffqXbuI.webp', 456, 200]]
  }
];

export const creativeWork = [
  {
    id: 'portal-design', icon: 'cursor', org: 'London Hydro', title: 'Billing Portal UX Design',
    summary: 'I led the redesign, turning usage data into user flows and prototypes that cut clicks on high-traffic workflows.',
    projectId: 'billing-portal'
  },
  {
    id: 'app-launch', icon: 'phone', org: 'London Hydro', title: 'Mobile App Launch Creative',
    summary: 'I created all the App Store images, digital ads and posters for the launch of the redesigned app.',
    projectId: 'mobile'
  },
  {
    id: 'bear-creek', icon: 'pencil', org: 'Bear Creek Design Lab', title: 'Graphic Design',
    summary: 'My final project earned a perfect mark. I also designed a race car livery, dance team uniforms, posters and logos.',
    study: {
      lead: { value: 'Perfect Mark', label: 'on my final project' },
      parts: [
        ['A Construction Site You Could Explore', 'For my final project, I had to show off my graphic design work. I built a whole construction site to display it in, with a cage, metal fences, crates and work boxes.', 'tools'],
        ['Down to the Track Lists', 'There was even a boom box with a stack of CDs. I designed every cover and track list, and put a real mixtape on each disc, even though nobody could take them out and play them. That attention to detail impressed a lot of people, and I got a perfect mark.', 'star'],
        ['My Favourite Designs', 'In my internship at the design lab, it’s a tie. One is a race car livery for a local short-track driver, made to honour cancer awareness. The other is the uniforms our dance team wore at their year-end competition.', 'pencil'],
        ['Passing It On', 'I also led student design work and taught my classmates Adobe’s creative tools. Years later, at London Hydro, I trained five new analysts in Figma.', 'graduation']
      ],
      story: ['See How I Train New Analysts', 'mentoring']
    }
  },
  {
    id: 'photo-credential', icon: 'camera', school: 'shsm', org: 'High School Arts & Culture Program', title: 'Photography & Digital Media',
    summary: 'I won a scholarship for the highest average in the program, plus awards in graphic design and programming.',
    href: './about.html?item=shsm#education'
  },
  {
    id: 'client-websites', icon: 'computer', projectId: 'client-websites', org: 'Freelance', title: 'Client Websites',
    summary: 'I co-designed and launched responsive sites for local clients, then showed each client how to update their own content.'
  },
  {
    id: 'photography', icon: 'megaphone', org: 'Delta Upsilon Fraternity', title: 'Chapter Photography & Social Media',
    summary: 'I grew our chapter’s social media to more than 1,200 followers in a few months, with photos and invites from our events.',
    study: {
      lead: { value: '1,200+', label: 'followers in a few months' },
      parts: [
        ['Giving People Their Photos', 'I photographed our events, edited the shots and posted them. Then I shared them in a Google Drive, so everyone who came could download their own.', 'camera'],
        ['Bringing New People In', 'I also posted invites to our next events, so people who’d never met us had an easy way to find us.', 'megaphone'],
        ['What Happened', 'People had two good reasons to follow: their own photos and the next invite. The account grew to more than 1,200 followers in a few months.', 'graph'],
        ['Where It Led', 'It taught me what makes someone stop scrolling. Later, I created every App Store image, ad and poster for the launch of London Hydro’s redesigned app.', 'phone']
      ],
      story: ['See the App Launch', 'mobile']
    }
  }
];

export const leadership = [
  {
    id: 'delivery-leadership', icon: 'flag', org: 'London Hydro', title: 'Running Projects Day to Day',
    summary: 'I kept client projects moving from the first workshop to release, with developers, vendors, clients and executives all on the same page.',
    study: {
      lead: { value: '10 Utilities', label: 'in the program I worked on' },
      parts: [
        ['Situation', 'London Hydro runs projects for other utilities as well as itself. Each one involves developers, vendors, client staff and executives, and they all see a different piece of it.', 'S'],
        ['Task', 'I ran the day-to-day work on client projects and made sure everyone was working towards the same thing.', 'T'],
        ['Action', [
          'I led requirements workshops, vendor meetings and client demos.',
          'I set priorities by weighing the value to the business, the effort and what was in the contract.',
          'I planned the testing and split it between contractors, analysts and client staff.',
          'I walked executives through new screens and explained why each one was better than the last.'
        ], 'A'],
        ['Result', 'Projects kept moving, and people trusted me to run them. So when a manager came off one partway through, I was the one who took it over.', 'R']
      ],
      story: ['See How That Went', 'stepping-up']
    }
  },
  {
    id: 'alumni-board', icon: 'handshake', org: 'Delta Upsilon Alumni Board', title: 'Director',
    summary: 'I work with our student members on upgrades to their house, alumni events and a scholarship fund we’re setting up.',
    study: {
      parts: [
        ['Looking After the House', 'Our student members live in a house that the alumni help look after. I take their ideas for renovations, work out the upgrades with them and help schedule the construction.', 'tools'],
        ['Weighing the Costs', 'I weigh in on rent and on the services alumni provide, including a scholarship fund we’re working on setting up.', 'chart'],
        ['Keeping People Connected', 'I help plan alumni events and work with student leaders on mentorship and long-term plans. I joined the board in September 2025.', 'handshake'],
        ['Full Circle', 'Not long ago, I was one of those students, as class president and then VP. Now I get to help the next ones.', 'check']
      ]
    }
  },
  {
    id: 'delta-upsilon', icon: 'people', org: 'Delta Upsilon Fraternity', title: 'VP of Brotherhood & Class President',
    summary: 'I looked after events, members and their concerns as VP. Before that, my class elected me president.',
    study: {
      parts: [
        ['VP of Brotherhood', 'By third year, I was planning events, keeping members involved and being someone they could bring a concern to.', 'people'],
        ['Elected Class President', 'In first year, my class elected me president. I organized our volunteer work, meetings and education sessions, and I spoke for the group, much like I was doing for first-year engineers.', 'bubble'],
        ['Still Involved', 'Today, I’m a Director on the Alumni Board, helping the next student leaders plan ahead.', 'handshake']
      ]
    }
  },
  {
    id: 'student-rep', icon: 'bubble', org: 'Western University', title: 'Engineering Student Representative',
    summary: 'I spoke for first-year engineers with our professors. When exams and projects piled up, I asked to spread them out, and professors came to me for input on timelines and what to cover in class.',
    study: {
      parts: [
        ['Situation', 'First-year engineering is heavy, and sometimes the exams and projects all landed at once. Some exams were also harder than what we’d covered in class.', 'S'],
        ['Task', 'As a student representative, I had to bring my classmates’ concerns to our professors and find something that worked for both sides.', 'T'],
        ['Action', [
          'I talked with other first-year engineers to find out what was really going wrong.',
          'I asked professors to space out exams and projects.',
          'When an exam missed the mark, I suggested changes or other ways for students to show what they knew.'
        ], 'A'],
        ['Result', 'Professors started coming to me ahead of time for input on timelines and what to focus on in class.', 'R']
      ]
    }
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
    "description": "Fashion was how I first expressed my love of design. It started with sneakers, and clothes and watches came next. I love learning the history and technology behind the pieces I own, and talking with friends and strangers about theirs.",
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
