import type { Project } from './types'

export const projects: Project[] = [
  {
    slug: 'color-forecasting',
    title: 'Color Forecasting',
    categorySlug: 'pm-projects',
    tag: 'Product',
    blurb:
      'Color Forecasting is an AI-powered data pipeline that predicts the specific color or finish a homebuyer selected for materials like flooring, siding, and countertops.',
    description: `What it is
A multi-stage data pipeline that ingests purchase order data from the ERP system and buyer preference selections captured in the CRM, matches them using weighted text scoring, and uses an LLM to extract the exact color/finish for each purchase order line. The output is a forecast dataset that gives supply chain and purchasing teams — and their manufacturer partners — visibility into color-level demand that previously lived only in disconnected, unstructured text fields.

Value
Before this pipeline, purchase orders carried item and quantity data but not the specific color or finish selected, preventing manufacturers from staging inventory accurately and leaving a manual, incomplete process as the only workaround. Color Forecasting automates that matching and enrichment step, giving suppliers reliable color-level estimates that unlock manufacturer incentives and reduce inventory mis-staging, while creating a reusable dataset for broader forecasting and plan-intelligence use cases.

Customer base
Internal purchasing and supply chain teams use the forecast data directly, and it's designed to be shared downstream with external material manufacturers and suppliers so they can plan production and inventory around expected color/finish demand. It was piloted with purchasing leadership before scaling across divisions and material categories (tile, carpet, siding, brick, countertops, and more).

My involvement
I owned this product from problem definition through MVP. I wrote the PRD, defined scope and success criteria, and ran proof-of-concept demos for purchasing leadership. I partnered with data and engineering teams to design the preference-matching and LLM-based color-detection pipeline, and defined the roadmap to integrate the output into the Trade Partner Portal.`,
    year: '2026',
    role: 'Product Manager',
    tools: 'Palantir Foundry, Figma',
    timeline: 'Q1 2026',
    buildingClass: null,
  },
  {
    slug: 'tpp-platform',
    title: 'TPP Platform',
    categorySlug: 'pm-projects',
    tag: 'Product',
    blurb:
      'The Trade Partner Platform is a unified system for managing the full lifecycle of trade partner relationships, from onboarding through bidding, contracts, and payments.',
    description: `What it is
A homebuilder-scale platform covering trade partner onboarding and prequalification, a searchable trade directory, bid management, volume forecast sharing, contract lifecycle management, performance scorecards, and payments — designed to integrate with existing scheduling and payment systems rather than replace them. The Onboarding module is the first phase: a guided, self-service application flow with document collection, automated compliance checks, and status visibility for both trade partners and internal reviewers.

Value
The platform consolidates work that was previously spread across emails, spreadsheets, and disconnected legacy tools into a single system of record, cutting down duplicated data entry and reducing compliance risk (expired licenses, missing documentation, unclear contract ownership). It also lays the foundation for higher-value capabilities — like forecast sharing and performance-linked trade tiering — that don't exist in any off-the-shelf construction software today, since most vendors cover only part of the trade relationship lifecycle.

Customer base
Internally, the platform serves national and division-level trade partner management teams — operations, purchasing, legal/risk, and safety. Once fully rolled out, it's designed to serve a large, nationwide network of subcontractor trade partners directly through a self-service onboarding and bidding portal.

My involvement
I led product management for the Trade Partner Platform and its Onboarding module. I ran competitive and market research to inform a build-vs-buy recommendation (evaluating construction platforms and supplier-relationship-management tools), led discovery sessions with division and corporate stakeholders to surface requirements and pain points, and defined the phased roadmap — starting with the onboarding and compliance MVP, with bidding, forecast sharing, and performance management to follow. I also directed wireframing of the onboarding experience.`,
    year: '2026',
    role: 'Product Manager',
    tools: 'React, Kafka',
    timeline: '2026-Q2',
    buildingClass: null,
  },
  {
    slug: 'home-design-and-estimation',
    title: 'Studio',
    categorySlug: 'pm-projects',
    tag: 'Product',
    blurb: 'Studio is a home design and estimation web-app.',
    description: `Studio is a home design and estimation software for Lennar production homes, with full digitization of designs to rich digital 3D models without any technical knowledge required.

What it is
Studio is a web application that lets non-CAD users interactively configure home plans: placing and resizing rooms, adding or removing walls, editing elevations (siding, brick, stone, window/porch placement), building dynamic staircases, and selecting interior/exterior finish elements from a catalog of building components. Once a plan is configured, Studio generates a construction-ready 3D model and the associated documentation needed to move a design from concept to build.

Value
Studio replaces hours of manual modeling per plan variation with an interactive, self-service configuration workflow. It lets design, purchasing, and estimating teams produce accurate, code-aligned elevations and framing options on demand, shortens the path from plan concept to construction drawings, and reduces rework caused by mismatched or outdated documentation between design and field teams.

Customer base
Studio was used internally across design, architecture, and purchasing operations to configure home plans and generate construction-ready output faster than traditional CAD workflows. It was piloted and stress-tested with regional teams against real-world plan complexity, including highly detailed flagship plans with varied facades, multi-story layouts, and non-standard wall configurations.

My involvement
I was the Product Manager for Studio. I led evaluation and rollout of the platform with the Veev team, ran hands-on training and demo sessions with internal stakeholders, and gathered structured field feedback (e.g., stair head-clearance validation, support for angled walls, wall-finish parameters by room type) that fed directly into the product roadmap. I worked closely with engineering to prioritize features including the element catalog, elevation split lines, dynamic stair generation, and add/remove wall tools.`,
    year: '2024-2025',
    role: 'Product Manager',
    tools: 'Figma, Jira, ChatGPT',
    timeline: '',
    buildingClass: null,
  },
  {
    slug: 'stickynotes',
    title: 'StickyNotes',
    categorySlug: 'solo-projects',
    tag: 'Independent',
    blurb: 'Song capture and organizational app — built and released solo.',
    description: `StickyNotes is a minimalist song idea organization application.

The problem is simple: songwriters have easy access to record their ideas on their phones, but weeks later, these ideas are buried with all the other "recording 87" or "riff that sounds cool."

StickyNotes builds on the simple recording, with inherently organized functionality, so you never lose your "rock idea." Instead of a long list, a post-it note style dashboard is color coded and filterable by style, key, feel, and others.

Technical details
React frontend, Netlify server, Supabase backend database and storage (via S3).

Stage
Early beta release phase, looking for beta testers.

Sign up for the app: https://audiostickynotes.netlify.app/dashboard
Further details on the GitHub overview: https://github.com/DanielJLester/RiffBoard`,
    year: '2026',
    role: 'Full-stack (PM, Dev, UX/UI)',
    tools: 'React Native, Supabase, Expo',
    timeline: 'July 2026',
    buildingClass: null,
  },
  {
    slug: 'iwac',
    title: 'In-Wall Air Conditioning',
    categorySlug: 'platform-rd',
    tag: 'HVAC, Manufacturer',
    blurb: 'Design and integration of an all-in-one AC system into Veev prefab walls.',
    description: `Research and development to production.

The Problem: Traditional decentralized Air conditioning units were expensive, with large costs for onsite pipe and cabling installations. The polar opposite of the Veev vision, of a simpler wall based installation.

I ran Competitor Research, through attending conferences, Online and Onsite company product demos. I wrote the PRD, including scope, KPIs, success criteria, initial budget and wireframe designs. I ran data collection and research to run calculations for the technical criteria.

I physcially built and tested a physical prototype, then Engineering and (Industrial) Design team developed and iterated through the solution. Running Design reviews.

Integration with 3rd party control interface for Veev's proprietary smart home system (with screens and iOS app)`,

    year: null,
    role: "Product,R&D Manager",
    tools: null,
    timeline: null,
    buildingClass: null,
  },
  {
    slug: 'bim-ecosystem',
    title: 'BIM Ecosystem',
    categorySlug: 'platform-rd',
    tag: 'BIM',
    blurb: 'Building Veev\'s BIM standards, automation and calculation tools from scratch.',
    description: `Built Autodesk-based BIM at Veev from scratch: libraries, family management, and templates for the MEP team to design against.

Led the digital transformation at HPF, HRVAC, and Veev in turn, including training and best-practice rollout, and rolled out Autodesk's cloud construction platform for designers and site teams.

Wrote Dynamo-based low-code automation tools, including electrical auto-routing projected to remove hundreds of manual design hours, plus an internal HVAC calculation app to standardise sizing across the team.`,
    year: null,
    role: 'BIM Manager',
    tools: 'Revit, Dynamo, Autodesk Construction Cloud',
    timeline: null,
    buildingClass: null,
  },
  {
    slug: 'panelised-bathroom-system',
    title: 'Panelised Bathroom System',
    categorySlug: 'platform-rd',
    tag: 'Plumbing, DfMA',
    blurb: 'Simplifying drainage across prefabricated bathroom wall panels.',
    description: `The challenge was routing drainage inside walls and across vertical panel joints and structure, in a system built from prefabricated panels rather than a continuous on-site build.

I brought air admittance valves (AAVs) over from UK practice in place of conventional venting, and specified PVC instead of cast iron piping, keeping the design UPC compliant throughout.

The result was a lighter, simpler, and cheaper bathroom panel system, ready for factory assembly.`,
    year: null,
    role: 'Senior Manager, R&D Building Systems',
    tools: null,
    timeline: null,
    buildingClass: null,
  },
  {
    slug: 'plug-and-play-electrical',
    title: 'Plug-and-Play Electrical',
    categorySlug: 'platform-rd',
    tag: 'Electrical, DfMA',
    blurb: 'Pre-wired wall assemblies to cut skilled electrical labor on site and in the factory.',
    description: `Skilled electricians were scarce and costly on both the factory floor and the job site, and every additional hour of skilled labor slowed the build.

I standardised and pre-wired wall assemblies to NFPA 70 (California), so factory and site teams could connect rather than wire from scratch.

The result was rapid electrical install with less skilled site labor required.`,
    year: null,
    role: 'Senior Manager, R&D Building Systems',
    tools: null,
    timeline: null,
    buildingClass: null,
  },
  {
    slug: 'chelsea-barracks',
    title: 'Chelsea Barracks',
    categorySlug: 'construction',
    tag: 'Construction, Residential',
    blurb: 'Luxury residential apartment scheme in London, UK.',
    description: `£3 billion Chelsea Barracks masterplan in Belgravia, London.
https://www.chelseabarracks.com/`,
    year: '2017',
    role: 'Lead MEP Engineer',
    tools: 'Revit',
    timeline: null,
    buildingClass: 'Residential',
  },
  {
    slug: 'wembley',
    title: 'Wembley Residential',
    categorySlug: 'construction',
    tag: 'Design, Optioneering, Sustainability, Affordable Housing',
    blurb: null,
    description: `Role: Acted as Project Team Lead, running a multi-disciplinary engineering team of 8 people. Ran coordination meetings, client presentations, resource and budget planning.

Company: HPF
Client: Quintain

Project: Wembley E01/E02 (also known as the Madison building) is a massive mixed-use residential development at Wembley Park. Comprising four 15-story buildings, it houses 633 apartments, retail spaces, a fitness club, and a nursery next to Wembley Stadium.`,
    year: '2016-2017',
    role: 'Project MEP Team Lead',
    tools: 'Workday, Bluebeam, Revit, Excel',
    timeline: null,
    buildingClass: 'Residential',
  },
  {
    slug: 'al-rayyan-stadium',
    title: 'Al Rayyan Stadium',
    categorySlug: 'construction',
    tag: 'Construction, Sports',
    blurb: 'FIFA World Cup Qatar 2022 stadium and surrounding sports precinct.',
    description: `Al Rayyan Stadium (also known as Ahmad Bin Ali Stadium) is a 40,000-seat stadium built for the FIFA World Cup Qatar 2022, part of a wider sports precinct including training pitches and indoor arenas.

Took the MEP design from a blank canvas at a late architecture and structure design stage through to a full tender package, working within tight plant space, high-end architecture with minimal room for movement, and high solar gains in Qatar's heat. Designed to ASHRAE 62.1 & 90.1, GSAS, and NFPA, using VAV, kitchen ventilation, CRAC units, and district cooling.

Also led the venting design for the stadium's substation and cooling for its communications rooms.

Role: Mechanical Lead
Company: Ramboll`,
    year: '2014-2016',
    role: 'Mechanical Lead',
    tools: null,
    timeline: null,
    buildingClass: 'Sports & Leisure',
  },
  {
    slug: 'mandarin-oriental-tel-aviv',
    title: 'Mandarin Oriental Tel Aviv',
    categorySlug: 'construction',
    tag: 'Construction, Hospitality',
    blurb: "Luxury beachfront hotel and residences on Tel Aviv's Mediterranean coastline.",
    description: `Mandarin Oriental, Tel Aviv is a luxury beachfront hotel and residences overlooking the Mediterranean.

Role: Mechanical Engineer
Company: HRVAC`,
    year: '2017-2019',
    role: 'Mechanical Engineer',
    tools: null,
    timeline: null,
    buildingClass: 'Hospitality',
  },
  {
    slug: 'peninsula-london',
    title: 'Peninsula London',
    categorySlug: 'construction',
    tag: 'Construction, Hospitality',
    blurb: 'Luxury hotel next to Hyde Park Corner and Wellington Arch, London.',
    description: `The Peninsula London is a luxury hotel located next to Hyde Park Corner and Wellington Arch.

Role: Project Engineer
Company: Ramboll`,
    year: '2014-2016',
    role: 'Project Engineer',
    tools: null,
    timeline: null,
    buildingClass: 'Hospitality',
  },
  {
    slug: '33-grosvenor-square',
    title: '33 Grosvenor Square',
    categorySlug: 'construction',
    tag: 'Construction, Commercial, Heritage',
    blurb: 'Mechanical design and delivery for a heritage office building in Mayfair, London.',
    description: `Detailed design and tender through to construction supervision for 33 Grosvenor Square, with detailed architectural and structural coordination throughout.

The key challenge was integrating new building services into a heritage building without any touch to the original wooden panelling and furniture.

Designed to UK Regulations, BS EN, and BREEAM, with ducted fresh air, a heat-recovery heat pump, and fan coil units.

Role: Designer to Lead
Company: Ramboll`,
    year: '2014-2016',
    role: 'Designer to Lead',
    tools: null,
    timeline: null,
    buildingClass: 'Commercial',
  },
  {
    slug: 'microsoft-israel-hq',
    title: 'Microsoft Israel HQ',
    categorySlug: 'construction',
    tag: 'Construction, Commercial',
    blurb: "HVAC design for Microsoft's Israeli headquarters.",
    description: `HVAC design for Microsoft's Israeli headquarters, maintaining a clean aesthetic with exposed services across long office spans with large structural downstand beams.

Designed to Israeli standards and Microsoft's own specification, with water-cooled roof chillers, exposed water-cooled fan coils, ducted fresh air, and smoke extract.

Role: HVAC Engineer
Company: HRVAC`,
    year: '2017-2019',
    role: 'HVAC Engineer',
    tools: null,
    timeline: null,
    buildingClass: 'Commercial',
  },
  {
    slug: 'crossrail',
    title: 'Crossrail',
    categorySlug: 'construction',
    tag: 'Construction, Infrastructure',
    blurb: 'Ventilation, smoke control and air conditioning for underground technical rooms.',
    description: `Detailed design of ventilation, smoke control, and air conditioning for underground technical rooms on the Crossrail project in London, designed to BS EN 12101-6 pressurisation requirements.

Role: Detailed Design
Company: Ramboll`,
    year: '2014-2016',
    role: 'Detailed Design',
    tools: null,
    timeline: null,
    buildingClass: 'Infrastructure',
  },
  {
    slug: 'kokhav-hayarden-power-station',
    title: 'Kokhav HaYarden Power Station',
    categorySlug: 'construction',
    tag: 'Construction, Infrastructure, Energy',
    blurb: 'Ventilation and smoke control for tunnels and process technical areas at a power station.',
    description: `Tender-stage ventilation design for tunnels and process technical areas at Kokhav HaYarden power station, including smoke control, using jet fans and split units.

Role: Tender
Company: HRVAC`,
    year: '2017-2019',
    role: 'Tender',
    tools: null,
    timeline: null,
    buildingClass: 'Infrastructure',
  },
  {
    slug: 'road-tunnels-israel',
    title: 'Road Tunnels, Israel',
    categorySlug: 'construction',
    tag: 'Construction, Infrastructure',
    blurb: 'Tunnel ventilation, smoke control and air conditioning for road tunnels.',
    description: `Tender-stage design of tunnel ventilation using jet fans, plus smoke control and air conditioning for internal technical rooms, across road tunnel projects in Israel.

Role: Tender
Company: HRVAC`,
    year: '2017-2019',
    role: 'Tender',
    tools: null,
    timeline: null,
    buildingClass: 'Infrastructure',
  },
  {
    slug: 'broadcom-tau-labs',
    title: 'Broadcom / TAU Labs',
    categorySlug: 'construction',
    tag: 'Construction, Commercial, Laboratories',
    blurb: 'Lab ventilation and roof plant design for chip R&D spaces at Tel Aviv University.',
    description: `Concept through tender-stage lab ventilation, roof plant design, and MEP coordination for Broadcom chip R&D spaces, including chemical lab hoods and air-cooled chillers.

Role: Concept > Tender
Company: HRVAC`,
    year: '2017-2019',
    role: 'Concept > Tender',
    tools: null,
    timeline: null,
    buildingClass: 'Commercial',
  },
]
