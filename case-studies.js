export const projects = [
  {
    "id": "billing-portal",
    "lead": { "value": "30-50%", "label": "fewer clicks on high-traffic workflows" },
    "name": "Billing & Payment Portal Redesign",
    "org": "London Hydro",
    "category": "Business Analysis & UX Design",
    "art": "portal",
    "summary": "I led the UX redesign of roughly 46 workflows on a portal serving about 113,000 active accounts.",
    "metrics": [
      "Roughly 113,000 active accounts",
      "30-50% fewer clicks on high-traffic workflows"
    ],
    "deliverables": [
      "Usage Analysis",
      "User Flows & Prototypes",
      "Acceptance Criteria"
    ],
    "challenge": "London Hydro needed to make common tasks, such as paying a bill or managing service, easier to find and complete in its online billing and payment portal.",
    "contribution": "I used Google Analytics and Firebase to find where customers got stuck across roughly 46 workflows. I turned those findings into requirements, wireframes and prototypes, then helped review and test the build.",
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
    "deliverables": [
      "Mobile UI Design",
      "App Store Promotional Images",
      "Digital Banners & Posters"
    ],
    "challenge": "London Hydro needed to improve the experience for roughly 30,000 mobile users and communicate the changes at launch.",
    "contribution": "I used app usage data to identify usability improvements, redesigned the interface, and created all the App Store images, banners and posters. I worked with developers, vendors and Corporate Communications to get it launched.",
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
    "deliverables": [
      "Requirements Discovery",
      "Internal Web Application",
      "Process Documentation"
    ],
    "challenge": "I was given a support ticket about a laggy upload. When I talked to the lawyer behind it, she said the task took her an hour a day. Much of the work had moved to the cloud during COVID, and the software uploaded after every single action.",
    "contribution": "The ticket only asked for a fix to the lag. I looked for the root cause instead, gathered requirements from Legal staff, then designed and built a web app that uploads once at the end. I also documented the new workflow to help staff adopt it.",
    "outcome": "Each person went from about five hours a week to 15 minutes. That’s an estimated 4.75 hours saved per person, every week, or 95% less time on the task. Across the team, that adds up to as much as a full work week, every week. When I left, the team gave me a handwritten thank-you certificate, gold seal and all."
  },
  {
    "id": "monitoring",
    "lead": { "value": "~2 Weeks", "label": "from idea to working dashboard" },
    "name": "Service Monitoring Dashboard",
    "org": "London Hydro",
    "category": "UI/UX Design & Front-End Development",
    "art": "monitor",
    "summary": "I designed and built the front end of a live dashboard that watches London Hydro’s systems and its client utilities’ systems.",
    "metrics": [
      "Built in roughly two weeks",
      "Live status for London Hydro and its client utilities"
    ],
    "deliverables": [
      "UI/UX Design",
      "React Front End",
      "Live System Monitoring"
    ],
    "challenge": "London Hydro runs systems for itself and its client utilities. When one breaks, from a lost database connection to a login that stops working, the team needs to see it right away.",
    "contribution": "I did the UI/UX design and front-end development in React. The dashboard checks database connections, and uses Selenium to catch what a customer would notice, like a graph that won’t load or a login that fails.",
    "outcome": "It went up on TV screens in our office, so the team could watch every product live. The design and front end took roughly two weeks."
  },
  {
    "id": "forms",
    "lead": { "value": "Modernized", "label": "a client utility’s forms, from PDF to portal" },
    "name": "Online Forms Portal",
    "org": "London Hydro, for an Ontario utility",
    "category": "Business Systems & Delivery",
    "art": "forms",
    "summary": "I designed the workflow that replaced a utility’s PDFs with online forms, then coordinated testing through release.",
    "metrics": [
      "Automated specification checks",
      "Client testing & rollout"
    ],
    "deliverables": [
      "Form Workflows",
      "Automated Field Checks",
      "Client Feedback Tracking"
    ],
    "challenge": "An Ontario utility still relied on PDF forms that had to be reviewed by hand. It needed online forms that captured every required field, accepted uploads and caught mistakes.",
    "contribution": "I designed the workflow for moving the forms online. Once developers had built them, I used Codex to check each form against its field specifications and reviewed the results myself. Then I ran demos, passed the client’s feedback to developers and verified the fixes.",
    "outcome": "The utility tested and approved the forms, and they were released to replace its PDFs."
  }
];

// Shorter stories behind the other highlights. They open in the same dialog but
// stay out of the carousel; "field-app" opens from the Experience page only.
export const stories = [
  {
    "id": "field-app",
    "name": "A Heads-Up for Field Crews",
    "org": "London Hydro",
    "category": "Business Analysis & UX Design",
    "challenge": "An aggressive dog. A meter that isn’t where it should be. Crews needed a way to pass on what they learned at a site before the next person showed up.",
    "contribution": "I gathered requirements from line crews and the business team, then designed upgrades to the app they already use for work orders and site visits. Crews can now leave notes on a property or a meter. I tested the changes and supported the release.",
    "outcome": "The app’s 300+ field staff can see what’s waiting at a site before they get there.",
    "deliverables": ["Requirements from Field Crews", "Property & Meter Notes", "Testing & Release Support"]
  },
  {
    "id": "platform-pitch",
    "name": "Pitching the Platform",
    "org": "London Hydro",
    "category": "Client Presentations & Sales",
    "challenge": "London Hydro offers its customer portal to other utilities as a software platform. Prospective clients needed to see what it could do for them, how it could be set up and what rollout would involve.",
    "contribution": "I pitched and demoed the platform to client leadership and staff, walking them through the features, implementation options and rollout. I came at it as someone who also designs, tests and delivers the product.",
    "outcome": "I pitched the platform to two utilities, and both signed on.",
    "deliverables": ["Platform Pitches", "Product Demos", "Implementation Options"]
  },
  {
    "id": "service-portal",
    "name": "One Portal for Customer Service",
    "org": "London Hydro",
    "category": "UX Design & Workflow Analysis",
    "challenge": "Customer service representatives’ workflows were spread across three separate systems, with no standard interface between them.",
    "contribution": "I worked through the workflows in all three systems, then designed one portal to bring them together. Representatives get a single, consistent interface, and the team gets a shared view of how each task gets done.",
    "outcome": "Three systems became one portal, and it has launched for London Hydro’s customer service team.",
    "deliverables": ["Workflow Consolidation", "Portal Interface Design", "Shared View of Agent Workflows"]
  },
  {
    "id": "client-websites",
    "name": "Client Websites, Concept to Launch",
    "org": "Freelance",
    "category": "Web Design & Full-Stack Development",
    "challenge": "London-area clients in real estate, community and faith-based settings needed websites they could keep up to date on their own.",
    "contribution": "I met with each client to gather requirements, write the brief and agree on a first version. A partner and I shared the design and full-stack development, using Squarespace and custom code. After launch, I fixed issues and made the changes clients asked for.",
    "outcome": "Every site launched, and I showed each client how to update their own content.",
    "deliverables": ["Requirements & Briefs", "Responsive Websites", "Client Training"]
  },
  {
    "id": "billing-estimator",
    "name": "Tracing a Missing Billing Estimator",
    "org": "London Hydro",
    "category": "Production Support & SQL",
    "challenge": "A billing estimator was missing, and the team needed to know why before it could be fixed properly.",
    "contribution": "I used SQL to investigate and looked for the root cause, not just the missing piece. That led me to a wider issue with a portal update. Then I helped validate the fix and roll it out.",
    "outcome": "The real cause turned out to be a portal update. The fix was validated and rolled out.",
    "deliverables": ["SQL Investigation", "Root-Cause Analysis", "Fix Validation & Rollout"]
  }
];

// Each tag searches the portfolio for related work. A tag that is too specific
// to find anything else uses a broader term.
const searchTerms = {
  'Usage Analysis': 'usage data',
  'User Flows & Prototypes': 'prototypes',
  'App Store Promotional Images': 'mobile app',
  'Digital Banners & Posters': 'posters',
  'Requirements Discovery': 'requirements',
  'Internal Web Application': 'web app',
  'Process Documentation': 'workflow',
  'UI/UX Design': 'UI/UX',
  'React Front End': 'React',
  'Live System Monitoring': 'production support',
  'Operational Reporting': 'reporting',
  'Form Workflows': 'forms',
  'Automated Field Checks': 'automate',
  'Client Feedback Tracking': 'feedback',
  'Platform Pitches': 'pitch',
  'Product Demos': 'demos',
  'Implementation Options': 'rollout',
  'Workflow Consolidation': 'workflow',
  'Portal Interface Design': 'interface design',
  'Shared View of Agent Workflows': 'customer service',
  'Requirements & Briefs': 'requirements',
  'Responsive Websites': 'websites',
  'Client Training': 'clients',
  'SQL Investigation': 'SQL',
  'Root-Cause Analysis': 'root cause',
  'Fix Validation & Rollout': 'production support',
  'Requirements from Field Crews': 'requirements',
  'Property & Meter Notes': 'UX design',
  'Testing & Release Support': 'release',
  // Skills on the Experience page
  'Workflow Mapping': 'workflow',
  'Functional Specifications': 'specifications',
  'Adobe Creative Tools': 'Adobe',
  'REST APIs': 'full stack',
  'Release Coordination': 'release',
  'Test Planning': 'testing'
};
export const searchFor = tag => searchTerms[tag] ?? tag;
export const searchLink = tag => './search.html?q=' + encodeURIComponent(searchFor(tag));

// Only build the selected study. The browser handles focus, Escape and focus return.
export function openCase(project) {
  const dialog = document.createElement('dialog');
  dialog.className = 'study';
  dialog.setAttribute('aria-labelledby', 'study-title');
  dialog.innerHTML = `
    <div class="study-body" role="region" aria-label="Case study details" tabindex="0" autofocus>
      <p class="study-context"></p>
      <h2 id="study-title"></h2>
      <div class="study-outcome"><h3>Outcome</h3><p></p></div>
      <h3>The Problem</h3><p class="study-problem"></p>
      <h3>My Contribution</h3><p class="study-contribution"></p>
      <h3>What I Delivered</h3><ul class="tags"></ul>
    </div>
    <form method="dialog"><button type="submit" class="action solid">Close</button></form>`;
  dialog.querySelector('.study-context').textContent = project.org + ' · ' + project.category;
  dialog.querySelector('h2').textContent = project.name;
  dialog.querySelector('.study-outcome p').textContent = project.outcome;
  dialog.querySelector('.study-problem').textContent = project.challenge;
  dialog.querySelector('.study-contribution').textContent = project.contribution;
  for (const item of project.deliverables) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'tag';
    link.href = searchLink(item);
    link.title = 'Find related work';
    link.innerHTML = '<svg class="icon" aria-hidden="true"><use href="./icons.svg#search"/></svg>';
    link.append(item);
    li.append(link);
    dialog.querySelector('ul').append(li);
  }
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}
