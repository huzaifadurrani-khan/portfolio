// Everything the inner pages say. Edit here, then run: node build.mjs
// Case studies hold only what the site already stated: add detail when you can back it up.

export const groups = ['Software & product', 'Cloud, data & AI', 'Business systems', 'Growth (AI-era)'];

export const services = [
  { id: 'web-development', art: 1, group: 0, name: 'Web Development', line: 'Sites built to be read by people and machines.',
    lead: 'A site has two audiences now: the person deciding whether to trust you, and the software deciding whether to mention you. I build for both from the first line of markup.',
    gets: ['Pages that load quickly on an ordinary phone', 'Clean, structured markup that search engines and assistants can read', 'Accessible by keyboard and screen reader', 'An editing setup your team can use without me'],
    fit: ['Your site is slow and nobody can say why', 'Changing a sentence needs a developer', 'It looks fine but brings in no enquiries'],
    related: ['seo', 'custom-software'] },
  { id: 'custom-software', art: 2, group: 0, name: 'Custom Software', line: 'Bespoke systems for awkward workflows.',
    lead: 'Off-the-shelf tools handle the ordinary part of a business. The awkward part, the bit that makes you different, usually ends up in a spreadsheet. That is the part worth building.',
    gets: ['A map of the workflow as it really runs', 'A small first version in use before the big one is built', 'Connections to the tools you are keeping', 'Documentation written for the people who will use it'],
    fit: ['One spreadsheet is quietly running the company', 'Staff copy the same data between two systems', 'You pay for a platform and use a tenth of it'],
    related: ['digital-transformation', 'data-analytics'] },
  { id: 'mobile-apps', art: 3, group: 0, name: 'Mobile Apps', line: 'Cross-platform, one codebase.',
    lead: 'One codebase for iOS and Android means one set of bugs, one release plan and one bill. The work goes into what the app does, not into building it twice.',
    gets: ['One app for both platforms', 'Screens that cope with a weak or missing connection', 'Store listing and release preparation', 'Crash and usage reporting you can read'],
    fit: ['Your team works away from a desk', 'Customers come back often enough to want an app', 'You have two native apps drifting apart'],
    related: ['custom-software', 'cloud-migration'] },
  { id: 'ai-agent-development', art: 4, group: 1, name: 'AI Agent Development', line: 'Production-grade agents, not demos.',
    lead: 'A demo has to work once. An agent in production has to work on a bad day, with a confused customer, and know when to hand over to a person. The second one is the job.',
    gets: ['One clearly bounded task for the agent to own', 'Tests built from your real cases, run before every change', 'A clean handover to a person when it is unsure', 'Logs that show what it did and why'],
    fit: ['Your team answers the same questions every day', 'A pilot impressed everyone and then stalled', 'Requests wait in a queue for simple sorting'],
    related: ['data-analytics', 'custom-software'] },
  { id: 'cloud-migration', art: 5, group: 1, name: 'Cloud Migration', line: 'Move to AWS, Azure, Vercel.',
    lead: 'Moving a mess to the cloud gives you a more expensive mess. I sort out what should move, what should change first, and what should simply be switched off.',
    gets: ['An inventory of what runs today and who depends on it', 'A move in stages, each with a way back', 'Backups that have been restored, not only scheduled', 'A clear view of the monthly cost'],
    fit: ['A server in the office worries you', 'The hosting bill grows and nobody owns it', 'Releases happen at night because they are risky'],
    related: ['custom-software', 'data-analytics'] },
  { id: 'data-analytics', art: 6, group: 1, name: 'Data & Analytics', line: 'Turn scattered logs into decisions.',
    lead: 'Most businesses have plenty of data and very few answers. I start with the decision you need to make, then work back to the numbers that would settle it.',
    gets: ['Agreed definitions, so one word means one number', 'Data pulled together from the tools you already use', 'A short dashboard built around decisions', 'Checks that warn you when a feed breaks'],
    fit: ['Two reports disagree and both look right', 'Someone spends Mondays building a report by hand', 'You find out about problems from customers'],
    related: ['ai-agent-development', 'digital-transformation'] },
  { id: 'digital-transformation', art: 7, group: 2, name: 'Digital Transformation', line: 'Rewire how your business runs.',
    lead: 'The phrase is worn out, but the problem is real: the business changed and the systems did not. This is the full five-phase method, applied to how work moves through your company.',
    gets: ['A picture of how work moves today, including the workarounds', 'A ranked list of leaks, with the cost of each', 'A plan in steps that pay for themselves', 'Training until the team runs it alone'],
    fit: ['Growth has made everything slower', 'Every department bought its own tools', 'Only one person knows how it all works'],
    related: ['erp-implementation', 'crm-implementation'] },
  { id: 'erp-implementation', art: 8, group: 2, name: 'ERP Implementation', line: 'ERP that ships this quarter.',
    lead: 'ERP projects go wrong when they try to do everything at once. I start with the one process that hurts most, get it live, and let the next step earn its place.',
    gets: ['One process live first, then the next', 'Clean data moved across and checked with you', 'Standard features before custom ones', 'Roles and permissions that match your real team'],
    fit: ['Stock, orders and accounts never agree', 'An ERP project started and quietly stopped', 'Month end takes a week'],
    related: ['crm-implementation', 'digital-transformation'] },
  { id: 'crm-implementation', art: 9, group: 2, name: 'CRM Implementation', line: 'Salesforce, HubSpot & friends.',
    lead: 'A CRM only works if the sales team opens it without being told to. So I set it up around how they sell, and take out every field nobody will fill in.',
    gets: ['Stages that match how you actually sell', 'Contacts cleaned and merged before the move', 'Follow-ups that happen without anyone remembering', 'Reports the team trusts enough to use'],
    fit: ['Leads live in inboxes and notebooks', 'You pay for a CRM the team avoids', 'Nobody can say what will close this month'],
    related: ['erp-implementation', 'paid-media'] },
  { id: 'seo', art: 10, group: 3, name: 'SEO', line: 'Ranked on Google.',
    lead: 'Good search work is mostly unglamorous: a fast site, clear pages, and honest answers to what people type. I fix what blocks you first, then build what is missing.',
    gets: ['A technical audit, ranked by what it costs you', 'Pages matched to what people really search for', 'Titles, structure and internal links put right', 'Reporting on enquiries, not only on positions'],
    fit: ['Traffic fell and nobody knows why', 'You only rank for your own name', 'You publish often and nothing happens'],
    related: ['geo-aeo', 'web-development'] },
  { id: 'geo-aeo', art: 11, group: 3, name: 'GEO / AEO', line: 'Get cited by ChatGPT.',
    lead: 'People now ask an assistant and read one answer instead of ten links. GEO and AEO are about being a source that answer can use: clear facts, plainly stated, easy to check.',
    gets: ['A record of what assistants say about you today', 'Pages that answer one question well', 'Structured data and an llms.txt file', 'The same facts about you everywhere they appear'],
    fit: ['Assistants name your competitors and not you', 'What they say about you is out of date', 'Your best knowledge is locked inside PDFs'],
    related: ['seo', 'web-development'] },
  { id: 'paid-media', art: 12, group: 3, name: 'Paid Media', line: 'ROI-focused spend.',
    lead: 'Advertising makes a working funnel bigger. It also makes a broken one more expensive. I check the path from click to customer before asking you to spend more.',
    gets: ['Tracking that follows a click through to a sale', 'Campaigns built around margin, not only clicks', 'Landing pages made for the ad that leads there', 'A plain report on what to stop, keep and grow'],
    fit: ['You cannot say which ads bring customers', 'Costs rise while sales stay flat', 'Every ad leads to the home page'],
    related: ['seo', 'crm-implementation'] }
];

export const work = [
  { id: 'meridian-retail', art: 13, sector: 'Commerce', name: 'Meridian Retail', line: '+218% organic revenue in 9 months.', figure: '+218%', label: 'organic revenue in 9 months',
    services: ['seo', 'web-development'], look: 'In commerce, organic revenue is the figure that matters: visits that arrive without paying for each click, and then buy. Speed, page structure and matching what people search for all feed it.',
    quote: 'Fast, precise, and refreshingly honest about trade-offs. Our load times went from four seconds to under one.', by: 'Ayesha Noor', role: 'Head of Digital · Meridian' },
  { id: 'northbound', art: 14, sector: 'Commerce', name: 'Northbound', line: 'Headless replatform, 0.9s LCP.', figure: '0.9s', label: 'LCP after a headless replatform',
    services: ['web-development', 'cloud-migration'], look: 'LCP is the time until the main content of a page is visible. Google counts 2.5 seconds or less as good. A headless shop separates what customers see from the system behind it, which is what makes that kind of speed possible.',
    quote: 'He is on top of everything. Incredibly attentive and always reachable when I have questions. A genuinely hard worker who sticks around after launch.', by: 'Raquel Fisk', role: 'Founder · Northbound' },
  { id: 'atlas-logistics', art: 15, sector: 'Platforms', name: 'Atlas Logistics', line: 'Fleet telemetry, 40k events/min.', figure: '40k', label: 'events a minute from the fleet',
    services: ['data-analytics', 'cloud-migration'], look: 'Telemetry is the stream of signals vehicles send while they work. At this volume the hard part is not collecting it. It is deciding which signals deserve a person’s attention.',
    quote: 'Excellent work on our platform. The diagnosis phase alone paid for the project — he found three silent leaks nobody had measured.', by: 'Daniel Okonkwo', role: 'CTO · Atlas Logistics' },
  { id: 'fieldnote', art: 16, sector: 'Platforms', name: 'Fieldnote', line: 'Offline-first field ops app.', figure: 'Offline', label: 'first, for teams in the field',
    services: ['mobile-apps', 'custom-software'], look: 'Offline-first means the app treats having no signal as normal. Work is saved on the phone straight away and sent when a connection returns, so nobody loses an hour of notes in a basement.' },
  { id: 'sable-health', art: 17, sector: 'AI', name: 'Sable Health', line: 'Triage agent, 71% deflection.', figure: '71%', label: 'deflection by the triage agent',
    services: ['ai-agent-development', 'data-analytics'], look: 'Deflection is the share of requests settled without a member of staff stepping in. In triage it only counts if the agent also knows when not to answer, and passes the case on.',
    quote: 'The AI agent handles 70% of our intake. What impressed me was that he talked us out of the expensive version first.', by: 'Tomás Rivera', role: 'GM · Sable Health' },
  { id: 'verso', art: 18, sector: 'AI', name: 'Verso', line: 'RAG over 2M legal docs.', figure: '2M', label: 'legal documents, searchable by question',
    services: ['ai-agent-development', 'custom-software'], look: 'RAG means the system finds the relevant documents first, then answers from them. In legal work that order is everything, because an answer is only useful if you can open the source behind it.',
    quote: 'We came for a website and left with a proper operating system for the business. Documentation so clear our team ships without him now.', by: 'Mira Haddad', role: 'Director · Verso Legal' }
];

export const phases = [
  { name: 'Discover', lead: '80% of tech projects fail because no one asked the right question.', points: ['we don\'t start at the solution, we start at the uncomfortable truth', 'how your business actually runs — not the org-chart version', 'clarity before code'],
    more: 'We talk, and I watch how the work is really done. That includes the workarounds nobody mentions, because they are usually where the problem lives.', leave: 'One page that states the problem in words everyone agrees on.' },
  { name: 'Diagnose', lead: 'If it can\'t be measured, it doesn\'t exist.', points: ['every friction, bottleneck and silent leak — mapped', 'the operative diagnosis few consultants will sign their name to', 'measured truth, zero opinions'],
    more: 'Each problem gets a number: hours lost, orders dropped, seconds waited. Some turn out to be small. That is useful too, because it tells us what to leave alone.', leave: 'A ranked list of leaks and what each one costs.' },
  { name: 'Design', lead: 'I don\'t prescribe software. I prescribe outcomes.', points: ['every architectural decision tied to a business KPI', 'if it doesn\'t move the needle, it doesn\'t make the plan', 'blueprint, not buzzwords'],
    more: 'We agree the result first and the technology second. If a setting in a tool you already own solves it, that is the plan.', leave: 'A blueprint with scope, order and the measure for success.' },
  { name: 'Deliver', lead: 'Code without adoption is debt with ego.', points: ['victory isn\'t deploy, it\'s your team running it without me', 'understood without a manual, improved without permission', 'adoption, not delivery'],
    more: 'Work arrives in small pieces you can use, not in one reveal at the end. Your team is in it from the first piece, so launch day is not the day they meet it.', leave: 'A working system, and people who know how to run it.' },
  { name: 'Evolve', lead: 'What doesn\'t evolve is already dying.', points: ['while most invoice and disappear, I stay', 'your business changes every quarter — your tech has to match', 'partnership, not project'],
    more: 'We go back to the numbers from the diagnosis and check that they moved. Then we pick the next thing, or decide that nothing needs doing yet.', leave: 'An honest before and after, and a short list of what is next.' }
];

export const notes = [
  { id: 'clarity-before-code', topic: 'Method', name: 'Clarity before code', line: 'Why the first question matters more than the first commit.', body: [
    ['The expensive mistake', 'The most expensive software is the kind that works perfectly and solves the wrong problem. Nobody notices for months, because everything is technically fine.'],
    ['Ask what happens today', 'Before asking what to build, ask someone to show you the job. Not describe it: show it. The gap between the two is where most of the useful information is.'],
    ['Write the problem down', 'Put it in one or two sentences that contain no technology. “Orders wait two days because one person approves them all” is a problem. “We need a portal” is a guess at an answer.'],
    ['Then decide', 'With the problem written down, some solutions become obviously too big. Sometimes the fix is a rule, a setting or a conversation. That is a good result, and a cheap one.']] },
  { id: 'measure-the-leak', topic: 'Method', name: 'Measure the leak first', line: 'A simple way to put a cost on a slow process.', body: [
    ['Pick one process', 'Choose something that happens every week and annoys people. Annoyance is a good detector.'],
    ['Count three things', 'How often it happens, how long it takes, and how often it goes wrong. A week of tally marks is enough to start. You do not need a tool for this.'],
    ['Turn it into a cost', 'Multiply the time by what an hour costs you, then add the cost of the mistakes. The number will be rough. It only has to be good enough to compare with the next problem.'],
    ['Keep the number', 'Measure the same thing again after the change. If it did not move, the fix did not work, however good it looks.']] },
  { id: 'what-an-agent-should-not-do', topic: 'AI', name: 'What an AI agent should not do', line: 'The limits you set matter as much as the model you choose.', body: [
    ['Start with a fence', 'Give the agent one job and write down where it ends. “Sort incoming requests” is a job. “Help customers” is a wish.'],
    ['Decide when it must stop', 'List the cases that always go to a person: money, health, legal questions, anyone who is upset. Build that route first, before the clever part.'],
    ['Test with real cases', 'Collect real questions, including the strange ones, and check the answers before every change. An agent that was right last month can be wrong today.'],
    ['Make it show its work', 'If you cannot see what it did and what it based the answer on, you cannot fix it. Logs are not an extra. They are how you learn to trust it.']] },
  { id: 'being-readable-to-machines', topic: 'Growth', name: 'Being readable to machines', line: 'How to become a source that an assistant can quote.', body: [
    ['One page, one question', 'A page that answers one question clearly is easier to quote than a page that touches ten. Put the answer near the top, then explain it.'],
    ['Say facts plainly', 'State what you do, where and for whom in ordinary sentences. A slogan may be memorable, but nothing can be quoted from it.'],
    ['Say the same thing everywhere', 'Your site, your profiles and your listings should agree. When they do not, a machine has to guess, and so does a customer.'],
    ['Keep the text as text', 'Words inside images, videos and scripts are easy to miss. If it matters, it should also be on the page as plain text.']] }
];

export const checks = {
  'seo-check': { name: 'Free SEO check', line: 'Ten questions, two minutes. Nothing is sent anywhere.', next: 'seo', items: [
    ['Your main page appears within about three seconds on a phone', 'Open it on mobile data, not on office wifi.'],
    ['Every page has its own title that says what it is about', 'Look at the text on the browser tab.'],
    ['Every page has its own description', 'It is often the text under your link in search results.'],
    ['Each page has one clear main heading', 'It should match what the page is really about.'],
    ['You have a page for each thing you sell', 'One long “services” page rarely ranks for all of them.'],
    ['No link on your site leads to an error', 'Click through the menu and the footer.'],
    ['The site is easy to use with one thumb', 'Buttons far enough apart, no zooming needed.'],
    ['Your images have descriptions', 'Search engines and screen readers both rely on them.'],
    ['You have a sitemap, and Google Search Console is connected', 'It is free, and it tells you what Google sees.'],
    ['You know which pages bring enquiries', 'Not only which pages bring visits.']] },
  'ai-visibility-check': { name: 'AI visibility check', line: 'Can an assistant find you, understand you and quote you?', next: 'geo-aeo', items: [
    ['An assistant knows who you are when asked by name', 'Try it in two different assistants.'],
    ['What it says about you is correct', 'Check the services, the place and the contact details.'],
    ['You are mentioned when someone asks for what you do', 'Ask the way a customer would, without your name.'],
    ['Your site says what you do in one plain sentence', 'Near the top of the home page.'],
    ['Common customer questions have written answers on your site', 'Each with a heading that states the question.'],
    ['Your important facts are text, not pictures or PDFs', 'Try to select the text with your mouse.'],
    ['Your details match on every profile and listing', 'The same name, services and address.'],
    ['Your pages use structured data', 'Google’s Rich Results Test will show it.'],
    ['Other sites mention you', 'Clients, partners, directories or press.'],
    ['You have an llms.txt file', 'A short plain-text guide to your site for assistants.']] }
};
