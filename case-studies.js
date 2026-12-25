export const projects = [
  {
    "id": "billing-portal",
    "lead": { "value": "30–50%", "label": "fewer clicks on high-traffic workflows" },
    "name": "Billing & Payment Portal Redesign",
    "org": "London Hydro",
    "category": "Business Analysis & UX Design",
    "art": "portal",
    "summary": "I helped redesign roughly 46 workflows on a portal serving about 113,000 active accounts.",
    "metrics": [
      "Roughly 113,000 active accounts",
      "30–50% fewer clicks on high-traffic workflows"
    ],
    "deliverables": [
      "Usage analysis",
      "User flows & prototypes",
      "Acceptance criteria"
    ],
    "challenge": "London Hydro needed to make common tasks, such as paying a bill or managing service, easier to find and complete in its online billing and payment portal.",
    "contribution": "I used Google Analytics and Firebase to find where customers got stuck across roughly 46 workflows. I turned those findings into requirements, wireframes and prototypes, then helped test the changes.",
    "outcome": "On a portal serving roughly 113,000 active accounts, clicks fell 30–50% on high-traffic workflows and 11% overall. The portal recorded over 380,000 logins in one reporting snapshot."
  },
  {
    "id": "mobile",
    "lead": { "value": "30,000", "label": "app users, approximately" },
    "name": "Mobile App UI & Launch Creative",
    "org": "London Hydro",
    "category": "UX & Visual Design",
    "art": "mobile",
    "summary": "I redesigned the interface using usage data and produced the visuals for launch.",
    "metrics": [
      "Roughly 30,000 app users",
      "App Store & campaign assets"
    ],
    "deliverables": [
      "Mobile UI design",
      "App Store promotional images",
      "Digital banners & posters"
    ],
    "challenge": "London Hydro needed to improve the experience for roughly 30,000 mobile users and communicate the changes at launch.",
    "contribution": "I used app usage data to identify usability improvements, redesigned the interface, and created the promotional images, banners, and posters with developers, vendors, and Corporate Communications.",
    "outcome": "I redesigned the app interface for roughly 30,000 users and created the App Store images, digital banners and posters for launch."
  },
  {
    "id": "legal",
    "lead": { "value": "4.75 hrs", "label": "saved per person, every week" },
    "name": "Legal Workflow Automation",
    "org": "County of Simcoe",
    "category": "Process Improvement & Development",
    "art": "workflow",
    "summary": "I built a web app that cut a five-hour weekly task to 15 minutes for each person on a team of 5–10.",
    "metrics": [
      "Estimated 4.75 hours saved per person, every week",
      "95% less time on the task",
      "Team of 5–10 people"
    ],
    "deliverables": [
      "Requirements discovery",
      "Internal web application",
      "Process documentation"
    ],
    "challenge": "Each person using the workflow lost roughly an hour a day to it. The software uploaded to the cloud after every single action.",
    "contribution": "I took it from support ticket to launch. I traced the cause, gathered requirements from Legal staff, then designed and built a web app that uploads once at the end. I also documented the new workflow to help staff adopt it.",
    "outcome": "Each person went from about five hours a week to 15 minutes. That’s an estimated 4.75 hours saved per person, every week, or 95% less time on the task. Across a team of 5–10, that adds up to roughly 24–47 hours a week. When I left, the team gave me a handwritten thank-you certificate, gold seal and all."
  },
  {
    "id": "monitoring",
    "lead": { "value": "~2 weeks", "label": "to build a dashboard for an 18-person team" },
    "name": "Service Monitoring Dashboard",
    "org": "London Hydro",
    "category": "Technical Analysis & Development",
    "art": "monitor",
    "summary": "I built a React dashboard that shows service status and production issues in one view.",
    "metrics": [
      "Built in roughly two weeks",
      "18-person delivery team"
    ],
    "deliverables": [
      "React dashboard",
      "Status visualization",
      "Operational reporting"
    ],
    "challenge": "The team needed a single place to check system health, operational performance, and active issues.",
    "contribution": "I designed and built the React dashboard in roughly two weeks, combining service status, performance, and active issues in one view.",
    "outcome": "In roughly two weeks, I built a dashboard that gave an 18-person team a single view of service status, performance and production issues."
  },
  {
    "id": "forms",
    "lead": { "value": "10 utilities", "label": "reached by the partner program" },
    "name": "From PDFs to Online Forms",
    "org": "Ontario Utility",
    "category": "Business Systems & Delivery",
    "art": "forms",
    "summary": "I designed one utility’s move from PDFs to web forms and coordinated testing through release.",
    "metrics": [
      "Automated specification checks",
      "Client testing & rollout"
    ],
    "deliverables": [
      "Form workflows",
      "Automated field checks",
      "Client feedback tracking"
    ],
    "challenge": "An Ontario utility needed online forms that captured the required fields, accepted supporting uploads, and enforced validation rules.",
    "contribution": "I used Codex to automate checks against the documented field specifications and reviewed the results before client testing. I coordinated demos, relayed client feedback to developers, and verified upload and validation fixes.",
    "outcome": "An Ontario utility replaced PDF forms with online submissions after client testing and approval."
  }
];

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
      <h3>The problem</h3><p class="study-problem"></p>
      <h3>My contribution</h3><p class="study-contribution"></p>
      <h3>What I delivered</h3><ul></ul>
    </div>
    <form method="dialog"><button type="submit" class="action solid">Close</button></form>`;
  dialog.querySelector('.study-context').textContent = project.org + ' · ' + project.category;
  dialog.querySelector('h2').textContent = project.name;
  dialog.querySelector('.study-outcome p').textContent = project.outcome;
  dialog.querySelector('.study-problem').textContent = project.challenge;
  dialog.querySelector('.study-contribution').textContent = project.contribution;
  for (const item of project.deliverables) {
    const li = document.createElement('li');
    li.textContent = item;
    dialog.querySelector('ul').append(li);
  }
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}
