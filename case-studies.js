// The Work page carousel, in order: leading the work first, then the craft behind it.
export const projects = [
  {
    "id": "stepping-up",
    "lead": { "value": "Stepped Up", "label": "to lead a client project day to day" },
    "name": "Stepping Up Mid-Project",
    "org": "London Hydro, for an Ontario utility",
    "category": "Project Leadership",
    "art": "climb",
    "summary": "A manager came off a client utility’s project. I took the lead, reporting to our director, and saw it through the contracted scope.",
    "metrics": ["Led day to day for about two months", "Reported to the director"],
    "challenge": "Partway through a client utility’s project, a manager came off it. It still needed someone leading it day to day.",
    "moved": "I stepped up and led the work day to day, reporting to the director. I handled client communication, requirements, priorities, testing and release coordination.",
    "outcome": "I led the project day to day for about two months, through completion of the contracted scope.",
    "skills": ["Project Leadership", "Client Communication", "Prioritization"]
  },
  {
    "id": "platform-pitch",
    "lead": { "value": "2 for 2", "label": "utilities signed on after my pitch" },
    "name": "Pitching the Platform",
    "org": "London Hydro",
    "category": "Client Presentations & Sales",
    "art": "signed",
    "summary": "I walked utility leaders and staff through our customer portal platform, how it could be set up and what rollout would take.",
    "metrics": ["Two pitches", "Both utilities signed on"],
    "challenge": "London Hydro offers its customer portal to other utilities as a software platform. Prospective clients needed to see what it could do for them, how it could be set up and what rollout would involve.",
    "moved": "I pitched and demoed the platform to client leadership and staff, walking them through the features, implementation options and rollout. I came at it as someone who also designs, tests and delivers the product.",
    "outcome": "I pitched the platform to two utilities, and both signed on.",
    "skills": ["Executive Communication", "Client Communication", "Product Demos"]
  },
  {
    "id": "scope",
    "lead": { "value": "Made the Call", "label": "on what was in the contract, and what wasn’t" },
    "name": "The Form That Wasn’t in the Contract",
    "org": "London Hydro, for an Ontario utility",
    "category": "Scope Decisions",
    "art": "scope",
    "summary": "A client asked for a form we hadn’t agreed to. I held the line on the contract, then said yes to the small changes that would keep them happy.",
    "metrics": ["Checked against the signed document", "Small changes made to keep the client happy"],
    "challenge": "A client utility asked us for a form it thought was already part of the project. It was an easy mix-up, because two forms had similar names.",
    "moved": "I went back to the original signed document and found only one of the two. I told the client the other was outside our scope and would need its own contract. Small requests, like wording changes or swapping a drop-down for radio buttons, were a different call. I decided a satisfied client was worth the extra effort, so we said yes.",
    "outcome": "I protected the contract on the big request and put the client first on the small ones. The project stayed in scope, and the client got the changes it wanted.",
    "skills": ["Scope Management", "Client Communication", "Attention to Detail"]
  },
  {
    "id": "billing-portal",
    "lead": { "value": "30-50%", "label": "fewer clicks on high-traffic workflows" },
    "name": "Billing & Payment Portal Redesign",
    "org": "London Hydro",
    "category": "UX Design & Usage Data",
    "art": "portal",
    "summary": "I led the UX redesign of roughly 46 workflows on a portal serving about 113,000 active accounts.",
    "metrics": [
      "Roughly 113,000 active accounts",
      "30-50% fewer clicks on high-traffic workflows"
    ],
    "skills": ["Usage Analysis", "UX Design", "Executive Communication"],
    "challenge": "London Hydro needed to make common tasks, such as paying a bill or managing service, easier to find and complete in its online billing and payment portal.",
    "built": "I led the redesign of roughly 46 workflows. I used Google Analytics and Firebase to find where customers got stuck, then turned that into requirements, wireframes and prototypes.",
    "moved": "I met with our CIO every week to go over the designs, then helped review and test the build.",
    "outcome": "On a portal serving roughly 113,000 active accounts, clicks fell 30-50% on high-traffic workflows. One customer called the new bill review “very user friendly.” Customers logged in an estimated 380,000 times between the May 2026 launch and September."
  },
  {
    "id": "mobile",
    "lead": { "value": "~30,000", "label": "mobile app users" },
    "name": "Mobile App UI & Launch Creative",
    "org": "London Hydro",
    "category": "UX & Visual Design",
    "art": "mobile",
    "summary": "I led the redesign using real usage data, then created all the visuals for launch.",
    "metrics": [
      "Roughly 30,000 app users",
      "App Store & campaign assets"
    ],
    "skills": ["Usage Analysis", "Visual Design", "Working Across Teams"],
    "challenge": "London Hydro needed to improve the experience for roughly 30,000 mobile users and communicate the changes at launch.",
    "built": "I used app usage data to find what to improve, redesigned the interface, and created all the App Store images, banners and posters.",
    "moved": "I worked with developers, vendors and Corporate Communications to get it launched.",
    "outcome": "Usage went up after the redesign, and the app picked up several new five-star reviews. Roughly 30,000 people use it."
  },
  {
    "id": "legal",
    "lead": { "value": "4.75 hrs", "label": "saved per person, every week" },
    "name": "Legal Workflow Automation",
    "org": "County of Simcoe",
    "category": "Process Improvement & Development",
    "art": "workflow",
    "summary": "I built a web app that cut a five-hour weekly task to 15 minutes for everyone on the team.",
    "metrics": [
      "Estimated 4.75 hours saved per person, every week",
      "95% less time on the task"
    ],
    "skills": ["Root-Cause Analysis", "Requirements Gathering", "Process Improvement"],
    "challenge": "I was given a support ticket about a laggy upload. When I talked to the lawyer behind it, she said the task took her an hour a day. Much of the work had moved to the cloud during COVID, and the software uploaded after every single action.",
    "built": "I designed and built a web app that uploads once, at the end, instead of after every action.",
    "moved": "The ticket only asked for a fix to the lag. I looked for the root cause instead, gathered requirements from Legal staff, and documented the new workflow to help them adopt it.",
    "outcome": "Each person went from about five hours a week to 15 minutes. That’s an estimated 4.75 hours saved per person, every week, or 95% less time on the task. Across the team, that adds up to as much as a full work week, every week. When I left, the team gave me a handwritten thank-you certificate, gold seal and all."
  }
];

// Shorter stories behind the other highlights and the T on the Experience page.
// They open in the same dialog but stay out of the carousel.
export const stories = [
  {
    "id": "monitoring",
    "name": "Service Monitoring Dashboard",
    "org": "London Hydro",
    "category": "UI/UX Design & Front-End Development",
    "skills": ["UX Design", "Front-End Development", "Production Support"],
    "challenge": "London Hydro runs systems for itself and its client utilities. When one breaks, from a lost database connection to a login that stops working, the team needs to see it right away.",
    "built": "I did the UI/UX design and front-end development in React. The dashboard checks database connections, and uses Selenium to catch what a customer would notice, like a graph that won’t load or a login that fails.",
    "moved": "I showed the working product to our director. He liked it, and we put it up in the office.",
    "outcome": "It went up on TV screens in our office, so the team could watch every product live. The design and front end took roughly two weeks."
  },
  {
    "id": "forms",
    "name": "Online Forms Portal",
    "org": "London Hydro, for an Ontario utility",
    "category": "Workflow Design & Delivery",
    "skills": ["Client Communication", "Quality Assurance", "Workflow Design"],
    "challenge": "An Ontario utility still relied on PDF forms that had to be reviewed by hand. It needed online forms that captured every required field, accepted uploads and caught mistakes.",
    "built": "I designed the workflow for moving the forms online. Once developers had built them, I used Codex to check each form against its field specifications and reviewed the results myself.",
    "moved": "I ran the demos, passed the client’s feedback to developers, verified the fixes and coordinated approval and release.",
    "outcome": "The utility tested and approved the forms, and they were released to replace its PDFs."
  },
  {
    "id": "field-app",
    "name": "A Heads-Up for Field Crews",
    "org": "London Hydro",
    "category": "UX Design & Requirements",
    "challenge": "An aggressive dog. A meter that isn’t where it should be. Crews needed a way to pass on what they learned at a site before the next person showed up.",
    "built": "I designed upgrades to the app crews already use for work orders and site visits. They can now leave notes on a property or a meter.",
    "moved": "I started with the line crews and the business team to gather requirements, then tested the changes and supported the release.",
    "outcome": "The app’s 300+ field staff can see what’s waiting at a site before they get there.",
    "skills": ["Requirements Gathering", "UX Design", "Quality Assurance"]
  },
  {
    "id": "service-portal",
    "name": "One Portal for Customer Service",
    "org": "London Hydro",
    "category": "UX Design & Workflow Analysis",
    "challenge": "Customer service representatives’ workflows were spread across three separate systems, with no standard interface between them.",
    "built": "I designed one portal to bring all three together, so representatives get a single, consistent interface.",
    "moved": "I worked through the workflows in all three systems first. That gave the team a shared view of how each task gets done.",
    "outcome": "Three systems became one portal, and it has launched for London Hydro’s customer service team.",
    "skills": ["Workflow Design", "UX Design", "Process Improvement"]
  },
  {
    "id": "client-websites",
    "name": "Client Websites, Concept to Launch",
    "org": "Freelance",
    "category": "Web Design & Full-Stack Development",
    "challenge": "London-area clients in real estate, community and faith-based settings needed websites they could keep up to date on their own.",
    "built": "Responsive websites, using Squarespace and custom code. A partner and I shared the design and full-stack development.",
    "moved": "I met with each client to gather requirements, write the brief and agree on a first version. After launch, I fixed issues and made the changes clients asked for.",
    "outcome": "Every site launched, and I showed each client how to update their own content.",
    "skills": ["Requirements Gathering", "Web Development", "Client Training"]
  },
  {
    "id": "billing-estimator",
    "name": "Tracing a Missing Billing Estimator",
    "org": "London Hydro",
    "category": "Production Support & SQL",
    "challenge": "A billing estimator was missing, and the team needed to know why before it could be fixed properly.",
    "moved": "I used SQL to investigate and looked for the root cause, not just the missing piece. That led me to a wider issue with a portal update. Then I helped validate the fix and roll it out.",
    "outcome": "The real cause turned out to be a portal update. The fix was validated and rolled out.",
    "skills": ["Root-Cause Analysis", "SQL", "Production Support"]
  },
  {
    "id": "mentoring",
    "name": "Showing New Analysts the Ropes",
    "org": "London Hydro",
    "category": "Training & Mentoring",
    "challenge": "Junior analysts were joining the team. I’d been the new one myself not long before.",
    "moved": "I assigned their work, reviewed it and gave them direction, including the field specifications one analyst wrote for a client’s forms project.",
    "outcome": "I’ve mentored five junior analysts so far.",
    "skills": ["Mentoring", "Working Across Teams", "Quality Assurance"]
  }
];

// Each tag searches the portfolio for related work. A tag that is too specific
// to find anything else uses a broader term.
const searchTerms = {
  'Usage Analysis': 'usage data',
  'Visual Design': 'banners',
  'Executive Communication': 'executive',
  'Client Communication': 'client utility',
  'Working Across Teams': 'team',
  'Requirements Gathering': 'requirements',
  'Workflow Design': 'workflow',
  'Quality Assurance': 'testing',
  'Root-Cause Analysis': 'root cause',
  'Front-End Development': 'front end',
  'Product Demos': 'demos',
  'Client Training': 'mentoring',
  'Scope Management': 'scope',
  'Attention to Detail': 'specifications',
  'Prioritization': 'backlogs',
  'Project Leadership': 'leading',
  // Skills on the Experience page
  'Acceptance Criteria': 'requirements',
  'Workflow Mapping': 'workflow',
  'Functional Specifications': 'specifications',
  'Adobe Creative Tools': 'Adobe',
  'REST APIs': 'full stack',
  'Release Coordination': 'release',
  'Client Demos': 'demos',
  'Test Planning': 'testing'
};
export const searchFor = tag => searchTerms[tag] ?? tag;
export const searchLink = tag => './search.html?q=' + encodeURIComponent(searchFor(tag));

// Only build the pop-up that is opened. The browser handles focus, Escape and focus return.
// Each part is [heading, text, highlighted], and parts without text are skipped.
export function openStudy({ context, title, parts, skills = [], link, className = '' }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'study ' + className;
  dialog.setAttribute('aria-labelledby', 'study-title');
  dialog.innerHTML = `
    <div class="study-body" role="region" aria-label="Details" tabindex="0" autofocus>
      <p class="study-context"></p>
      <h2 id="study-title"></h2>
    </div>
    <form method="dialog"><button type="submit" class="action solid">Close</button></form>`;
  const body = dialog.querySelector('.study-body');
  const add = (parent, tag, text) => parent.appendChild(Object.assign(document.createElement(tag), { textContent: text }));
  dialog.querySelector('.study-context').textContent = context;
  dialog.querySelector('h2').textContent = title;
  for (const [heading, text, highlighted] of parts) {
    if (!text) continue;
    const part = highlighted ? add(body, 'div', '') : body;
    if (highlighted) part.className = 'study-outcome';
    add(part, 'h3', heading);
    add(part, 'p', text);
  }
  if (skills.length) {
    add(body, 'h3', 'Top Skills');
    const list = add(body, 'ul', '');
    list.className = 'tags';
    for (const item of skills) {
      const tag = add(add(list, 'li', ''), 'a', '');
      tag.className = 'tag';
      tag.href = searchLink(item);
      tag.title = 'Find related work';
      tag.innerHTML = '<svg class="icon" aria-hidden="true"><use href="./icons.svg#search"/></svg>';
      tag.append(item);
    }
  }
  if (link) {
    const button = add(body, 'button', link.text);
    button.type = 'button';
    button.className = 'study-link';
    button.insertAdjacentHTML('beforeend', '<svg class="icon" aria-hidden="true"><use href="./icons.svg#arrow-right"/></svg>');
    button.addEventListener('click', () => { dialog.close(); link.open(); });
  }
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}

export const openCase = project => openStudy({
  context: project.org + ' · ' + project.category,
  title: project.name,
  parts: [
    ['Outcome', project.outcome, true],
    ['The Problem', project.challenge],
    ['What I Built', project.built],
    ['How I Moved It Forward', project.moved]
  ],
  skills: project.skills
});
