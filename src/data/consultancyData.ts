export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface SectorItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: { label: string; value: string }[];
  capabilities: string[];
  codes: string[];
}

export interface ServicePillar {
  id: string;
  code: string;
  title: string;
  stage: string;
  summary: string;
  deliverables: string[];
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  sectorId: string;
  sectorLabel: string;
  location: string;
  country: string;
  status: 'Completed' | 'Ongoing';
  year: string;
  clientType: string;
  role: string;
  image: string;
  imageAlt: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  summary: string;
  challenge: string;
  solution: string;
  standards: string[];
}

export interface OfficeLocation {
  id: string;
  city: string;
  country: string;
  role: string;
  address: string;
  phone: string;
  email: string;
  coordinates: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  experience: string;
  type: string;
  summary: string;
  requirements: string[];
}

export const STATS: StatMetric[] = [
  {
    id: 'years',
    value: 24,
    suffix: '+',
    label: 'Years of Precision',
    sublabel: 'Multidisciplinary design heritage',
  },
  {
    id: 'projects',
    value: 680,
    suffix: '+',
    label: 'Projects Delivered',
    sublabel: 'Highways, Rail, Buildings & Water',
  },
  {
    id: 'engineers',
    value: 2400,
    suffix: '+',
    label: 'Technical Specialists',
    sublabel: 'Structural, Geotech, BIM & PMC',
  },
  {
    id: 'corridors',
    value: 14500,
    suffix: ' km',
    label: 'Corridors Engineered',
    sublabel: 'Expressways, Rail & Metro networks',
  },
  {
    id: 'states',
    value: 26,
    suffix: '+',
    label: 'Indian States & UTs',
    sublabel: 'Pan-India engineering footprint',
  },
];

export const SECTORS: SectorItem[] = [
  {
    id: 'highways',
    slug: 'highways',
    name: 'Highways, Expressways & Mobility',
    shortName: 'Highways & Expressways',
    tagline: 'High-capacity arterial corridors engineered for safety, speed, and longevity.',
    description:
      'From greenfield access-controlled expressways and multi-level trumpet interchanges to brownfield widening and smart traffic corridors, Vaayu delivers full lifecycle highway design backed by LiDAR corridor mapping and pavement optimization.',
    image: '/images/sector-highway.jpg',
    imageAlt: 'Multi-lane elevated expressway viaduct curving gracefully through green terrain at golden hour',
    stats: [
      { label: 'Expressways & NH Designed', value: '9,800+ km' },
      { label: 'Grade-Separated Interchanges', value: '140+' },
      { label: 'Pavement Life Modeling', value: 'IRC 37 / AASHTO' },
    ],
    capabilities: [
      'Feasibility Studies & Detailed Project Reports (DPR)',
      'Geometric Alignment & Multi-Level Interchange Design',
      'Flexible, Rigid & Perpetual Pavement Engineering',
      'Road Safety Audits (RSA) & Intelligent Transport Systems (ITS)',
      'Independent Engineer & Authority’s Engineer Supervision',
    ],
    codes: ['IRC:SP:84', 'IRC:37', 'MoRTH Specs', 'AASHTO'],
  },
  {
    id: 'railways',
    slug: 'railways',
    name: 'Railways, High-Speed Rail & Metro',
    shortName: 'Railways & Metro',
    tagline: 'Next-generation mass transit, freight corridors, and high-speed rail systems.',
    description:
      'Vaayu engineers complex elevated metro viaducts, underground stations, dedicated freight corridors, and high-speed rail alignments with integrated traction, signaling coordination, and multimodal station hubs.',
    image: '/images/sector-railway.jpg',
    imageAlt: 'High-speed electric train crossing a prestressed concrete railway viaduct above an urban transit corridor',
    stats: [
      { label: 'Rail & Metro Corridors', value: '4,700+ km' },
      { label: 'Elevated & Underground Stations', value: '115+' },
      { label: 'Electrification & Signalling', value: '25 kV AC / CBTC' },
    ],
    capabilities: [
      'Alignment Optimization & Final Location Surveys (FLS)',
      'Precast Segmental Box Girder & U-Girder Viaducts',
      'Cut-and-Cover & TBM Underground Metro Stations',
      'Traction OHE, S&T Coordination & Depot Masterplanning',
      'Track Ballastless Slab & Turnout Engineering',
    ],
    codes: ['RDSO', 'EN 1991-2', 'AREMA', 'IRS Bridge Rules'],
  },
  {
    id: 'buildings',
    slug: 'buildings',
    name: 'Buildings, Commercial & Urban Systems',
    shortName: 'Buildings & Urban',
    tagline: 'Resilient structural frames, seismic-ready towers, and net-zero campuses.',
    description:
      'Our structural and MEP architects craft high-rise commercial towers, institutional campuses, aviation terminals, and industrial logistics parks using performance-based seismic analysis and integrated BIM Level 350+ coordination.',
    image: '/images/sector-buildings.jpg',
    imageAlt: 'Contemporary sustainable high-rise commercial campus with structural steel and glass atrium at dusk',
    stats: [
      { label: 'Built-Up Area Engineered', value: '48M+ sq.ft' },
      { label: 'Tallest Structural Core', value: '62 Storeys' },
      { label: 'Green Building Compliance', value: 'LEED / IGBC Gold+' },
    ],
    capabilities: [
      'Performance-Based Seismic & Wind Tunnel Structural Design',
      'Composite Steel, Post-Tensioned & Precast Building Systems',
      'MEPF, HVAC, District Cooling & Life-Safety Engineering',
      'Smart Townships, Multimodal Logistics Parks & IT Towers',
      'Structural Retrofitting & Health Assessment',
    ],
    codes: ['IS 456 / IS 1893', 'ACI 318', 'ASCE 7', 'Eurocode 2 & 8'],
  },
  {
    id: 'bridges',
    slug: 'bridges',
    name: 'Signature Bridges, Viaducts & Tunnels',
    shortName: 'Bridges & Tunnels',
    tagline: 'Long-span marine crossings, cable-stayed landmarks, and deep mountain bores.',
    description:
      'Tackling extreme geotechnical and hydrodynamic challenges, Vaayu specializes in cable-stayed, extradosed, balanced cantilever, and steel truss bridges alongside NATM and TBM highway and rail tunnels.',
    image: '/images/sector-bridges.jpg',
    imageAlt: 'Monumental long-span steel arch and cable-stayed bridge spanning a dramatic river gorge',
    stats: [
      { label: 'Major & Signature Bridges', value: '320+' },
      { label: 'Max Single Cable-Stayed Span', value: '520 m' },
      { label: 'Highway & Rail Tunnels', value: '185+ km' },
    ],
    capabilities: [
      'Cable-Stayed, Extradosed & Balanced Cantilever Bridges',
      'Deep Marine Pile & Caisson Foundation Engineering',
      'NATM & TBM Tunnel Lining, Ventilation & Fire-Life Safety',
      'Computational Fluid Dynamics (CFD) & Scour Protection',
      'Non-Linear Pushover & Time-History Seismic Verification',
    ],
    codes: ['IRC:6 / IRC:112', 'BS 5400', 'EN 1993 / 1994', 'ITA Tunneling'],
  },
  {
    id: 'water-energy',
    slug: 'water-energy',
    name: 'Water Resources, Renewables & Environment',
    shortName: 'Water & Energy',
    tagline: 'Climate-resilient hydrology, pumped storage hydro, and urban water security.',
    description:
      'Vaayu plans and designs large-scale lift irrigation schemes, dam safety rehabilitation, municipal 24x7 water supply & STP networks, pumped hydro storage plants, and utility-scale solar and EHV transmission infrastructure.',
    image: '/images/sector-water-energy.jpg',
    imageAlt: 'Modern concrete arch hydroelectric dam, stepped spillway, and solar microgrid in mountain valley',
    stats: [
      { label: 'Pumped Hydro & Renewables', value: '6.4 GW' },
      { label: 'Water & Wastewater Networks', value: '8,200+ km' },
      { label: 'Dam Safety & Irrigation Audits', value: '95+ Basins' },
    ],
    capabilities: [
      'Pumped Storage Hydro (PSP) & Spillway Hydraulics',
      '24x7 Pressurized Water Supply & SCADA Distribution',
      'Flood Modeling, River Basin Management & Dam Rehabilitation',
      'Floating Solar PV & EHV Substation / Transmission Design',
      'Environmental & Social Impact Assessments (ESIA)',
    ],
    codes: ['CWC Guidelines', 'ICOLD', 'IEC / IEEE', 'CPHEEO'],
  },
];

export const SERVICES: ServicePillar[] = [
  {
    id: 'advisory-dpr',
    code: '01 / ADVISORY',
    title: 'Feasibility, Masterplanning & DPR',
    stage: 'Concept & Pre-Bid',
    summary:
      'Bankable technical-economic feasibility studies, traffic & ridership forecasting, alignment optioneering, and Detailed Project Reports for multilateral and government tenders.',
    deliverables: [
      'Techno-Economic Feasibility Reports (TEFR)',
      'Traffic Demand, Toll & Ridership Modeling',
      'Detailed Project Reports (DPR) & Bid Packaging',
      'Environmental & Land Acquisition Advisory',
    ],
    tools: ['PTV Visum / Vissim', 'HDM-4', 'QGIS / ArcGIS', 'LiDAR Drone Photogrammetry'],
  },
  {
    id: 'structural-design',
    code: '02 / DETAILED DESIGN',
    title: 'Structural, Bridge & Building Engineering',
    stage: 'Design Engineering',
    summary:
      'Detailed architectural, structural, and seismic engineering for long-span bridges, high-rise towers, industrial plants, and prestressed transit viaducts.',
    deliverables: [
      'Preliminary & Good-for-Construction (GFC) Drawings',
      'Non-Linear Seismic & Wind Response Analysis',
      'Precast Segmental & Post-Tensioned Detailing',
      'Proof Checking & Value Engineering Optimization',
    ],
    tools: ['MIDAS Civil', 'ETABS / SAFE', 'CSI Bridge', 'STAAD.Pro / Sofistik'],
  },
  {
    id: 'geotech-tunnel',
    code: '03 / SUBSURFACE',
    title: 'Geotechnical & Tunnel Engineering',
    stage: 'Subsurface & Risk',
    summary:
      'Deep foundation design, slope stabilization, ground improvement, and 3D numerical modeling for NATM and TBM tunnels across complex Himalayan and urban strata.',
    deliverables: [
      'Geotechnical Investigation & Rock Mass Classification',
      '3D Finite Element Soil-Structure Interaction',
      'Deep Pile, Diaphragm Wall & Excavation Shoring',
      'Tunnel Support Classes & Instrumentation Plans',
    ],
    tools: ['PLAXIS 2D / 3D', 'Rocscience RS2 / Slide2', 'GeoStudio', 'FLAC3D'],
  },
  {
    id: 'bim-digital',
    code: '04 / DIGITAL TWIN',
    title: 'BIM, Digital Engineering & GIS',
    stage: 'ISO 19650 CDE',
    summary:
      'Unified Common Data Environment (CDE) workflows delivering clash-free LOD 350–500 models, 4D construction sequencing, 5D BOQ extraction, and asset digital twins.',
    deliverables: [
      'BIM Execution Plans (ISO 19650 Compliant)',
      'Multi-Discipline Clash Detection & Coordination',
      '4D Schedule Simulation & 5D Cost Estimation',
      'Scan-to-BIM & GIS Asset Management Portals',
    ],
    tools: ['Autodesk Civil 3D', 'Revit & Navisworks', 'Bentley OpenRoads / OpenBridge', 'InfraWorks'],
  },
  {
    id: 'traffic-transport',
    code: '05 / MOBILITY',
    title: 'Traffic, Transport & Multimodal Hubs',
    stage: 'Urban Mobility',
    summary:
      'Micro-simulation of complex interchanges, multimodal logistics parks (MMLPs), station pedestrian flow modeling, and comprehensive road safety engineering.',
    deliverables: [
      'Microscopic Junction & Interchange Simulation',
      'Pedestrian Evacuation & Station Concourse Modeling',
      'Road Safety Audits (Stages 1 to 4)',
      'ITS, ATMS & Electronic Tolling Architecture',
    ],
    tools: ['VISSIM', 'SIDRA Intersection', 'MassMotion', 'AutoTURN'],
  },
  {
    id: 'pmc-ie',
    code: '06 / SUPERVISION',
    title: 'PMC, Independent & Authority’s Engineer',
    stage: 'Execution & QA',
    summary:
      'End-to-end site supervision, EPC/HAM contract administration, QA/QC material auditing, milestone certification, and safety governance through commissioning.',
    deliverables: [
      'Construction Supervision & Quality Assurance Labs',
      'FIDIC / EPC / HAM Contract & Claims Management',
      'Progress Telemetry, S-Curve & Earned Value Tracking',
      'Pre-Commissioning Load Testing & Handover',
    ],
    tools: ['Oracle Primavera P6', 'BIM 360 Field', 'PowerBI Project Telemetry', 'NDT Diagnostics'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'deccan-expressway',
    title: 'Deccan Western Orbital Expressway (Phase II)',
    sectorId: 'highways',
    sectorLabel: 'Highways & Expressways',
    location: 'Telangana & Maharashtra',
    country: 'India',
    status: 'Completed',
    year: '2025',
    clientType: 'National Highways Authority',
    role: 'Detailed Design & Authority’s Engineer',
    image: '/images/sector-highway.jpg',
    imageAlt: 'Deccan Western Orbital Expressway elevated concrete corridor',
    keyMetricLabel: 'Corridor Length',
    keyMetricValue: '158 km / 8-Lane',
    summary:
      'Greenfield 8-lane access-controlled orbital expressway featuring 6 major trumpet interchanges, 42 underpasses, and full ATMS intelligent traffic instrumentation.',
    challenge:
      'Crossing expansive black-cotton soil stretches and intersecting 3 active railway corridors without disrupting regional freight movement.',
    solution:
      'Engineered lime-stabilized subgrade layers, precast segmental composite ROBs erected during 4-hour rail blocks, and Civil 3D BIM clash elimination.',
    standards: ['IRC:SP:84', 'IRC:37', 'ISO 19650'],
  },
  {
    id: 'western-hsr-corridor',
    title: 'Coastal High-Speed Rail Viaduct Package C4',
    sectorId: 'railways',
    sectorLabel: 'Railways & Metro',
    location: 'Gujarat – Maharashtra',
    country: 'India',
    status: 'Ongoing',
    year: '2026',
    clientType: 'High Speed Rail Corporation',
    role: 'Detailed Design Consultant (Viaduct & Stations)',
    image: '/images/sector-railway.jpg',
    imageAlt: 'High-speed electric train crossing prestressed concrete railway viaduct',
    keyMetricLabel: 'Design Speed',
    keyMetricValue: '320 km/h',
    summary:
      'Design consultancy for 64 km of elevated full-span precast box girder viaducts, 2 iconic aerodynamic rail stations, and river crossing spans.',
    challenge:
      'Strict slab-track deflection limits (< L/2500) under 320 km/h dynamic train-bridge resonance across seismic Zone III alluvial plains.',
    solution:
      'Conducted 3D dynamic train-structure interaction analysis in MIDAS Civil and standardized 40m full-span prestressed box girders for rapid launching.',
    standards: ['EN 1991-2', 'RDSO', 'JTG High-Speed Specs'],
  },
  {
    id: 'narmada-cable-bridge',
    title: 'Vindhya Extradosed & Cable-Stayed River Crossing',
    sectorId: 'bridges',
    sectorLabel: 'Bridges & Tunnels',
    location: 'Madhya Pradesh',
    country: 'India',
    status: 'Completed',
    year: '2024',
    clientType: 'Ministry of Road Transport',
    role: 'Proof Check & Detailed Structural Design',
    image: '/images/sector-bridges.jpg',
    imageAlt: 'Monumental long-span cable-stayed and arch bridge over a river gorge',
    keyMetricLabel: 'Main Span',
    keyMetricValue: '420 m Stayed',
    summary:
      '6-lane signature twin-pylon cable-stayed river crossing with aerodynamic orthotropic steel-concrete composite deck and 1.8 km approach viaducts.',
    challenge:
      'High monsoon flood velocities (5.8 m/s) and deep weathered basalt riverbed requiring minimal in-river pier footprints.',
    solution:
      'Adopted two diamond-shaped concrete pylons on 2.4m-diameter rock-socketed piles, verified through wind-tunnel flutter testing and CFD scour models.',
    standards: ['IRC:112', 'IRC:6', 'fib Model Code'],
  },
  {
    id: 'aero-tech-towers',
    title: 'Vaayu Aero-Tech Innovation Campus & Towers',
    sectorId: 'buildings',
    sectorLabel: 'Buildings & Urban',
    location: 'Bengaluru',
    country: 'India',
    status: 'Completed',
    year: '2025',
    clientType: 'Urban Infrastructure Development Corp',
    role: 'Structural, MEP & BIM Lead Consultant',
    image: '/images/sector-buildings.jpg',
    imageAlt: 'Contemporary sustainable commercial tower campus at dusk',
    keyMetricLabel: 'Built-Up Area',
    keyMetricValue: '3.4M sq.ft',
    summary:
      'Twin 42-storey Grade-A commercial towers linked by a 36m clear-span skybridge atrium, district cooling plant, and net-zero water recycling hub.',
    challenge:
      'Suspending a 4-level collaborative skybridge at 110m elevation between independently oscillating structural cores.',
    solution:
      'Designed composite steel trusses on viscous fluid dampers and spherical sliding bearings, coordinated zero-clash in Revit LOD 400.',
    standards: ['IS 1893', 'ASCE 7', 'ASHRAE 90.1'],
  },
  {
    id: 'sahayadri-psp',
    title: 'Sahyadri 1,800 MW Pumped Storage & Dam Modernization',
    sectorId: 'water-energy',
    sectorLabel: 'Water & Energy',
    location: 'Western Ghats',
    country: 'India',
    status: 'Ongoing',
    year: '2026',
    clientType: 'Clean Grid Energy Consortium',
    role: 'Feasibility, Hydrology & Underground Cavern Design',
    image: '/images/sector-water-energy.jpg',
    imageAlt: 'Hydroelectric concrete dam, spillway, and clean energy infrastructure',
    keyMetricLabel: 'Peak Capacity',
    keyMetricValue: '1,800 MW PSP',
    summary:
      'Closed-loop pumped hydro storage project featuring upper/lower roller-compacted concrete reservoirs, 9.2m steel-lined pressure shafts, and an underground powerhouse cavern.',
    challenge:
      'Managing high hydraulic transient pressures and complex shear zones inside a 240m-deep basalt powerhouse excavation.',
    solution:
      'Deployed 3D PLAXIS cavern support optimization, NATM rock-bolting telemetry, and integrated 150 MW floating solar array on the lower reservoir.',
    standards: ['CWC', 'ICOLD', 'ASCE Hydropower'],
  },
  {
    id: 'east-coast-metro',
    title: 'Bayfront Metro Line 3 & Multimodal Interchange',
    sectorId: 'railways',
    sectorLabel: 'Railways & Metro',
    location: 'Chennai',
    country: 'India',
    status: 'Ongoing',
    year: '2025',
    clientType: 'Metro Rail Corporation',
    role: 'General Consultancy & Underground Stations Design',
    image: '/images/hero-infrastructure.jpg',
    imageAlt: 'Elevated highway and bridge transit corridor at twilight',
    keyMetricLabel: 'Underground Stretch',
    keyMetricValue: '18.5 km Twin TBM',
    summary:
      'Underground twin-bore metro corridor with 14 deep diaphragm-wall stations beneath dense coastal heritage neighborhoods.',
    challenge:
      'Controlling ground settlement (< 10mm) under historic masonry structures during EPB Tunnel Boring Machine drives in saturated marine clay.',
    solution:
      'Implemented real-time automated total-station settlement telemetry, compensation grouting, and sequential top-down station construction.',
    standards: ['BS 8002', 'NFPA 130', 'EN 1997'],
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'hyd',
    city: 'Hyderabad',
    country: 'Telangana (Registered Office)',
    role: 'Registered Office & Principal Engineering Hub',
    address: 'PL No 632, Vasanth Nagar, Kukatpally, Hyderabad, Telangana – 500085, India',
    phone: '+91 7672010608',
    email: 'Vaayurailcivilenggconsultants@gmail.com',
    coordinates: '17.4948° N, 78.3996° E',
  },
  {
    id: 'blr',
    city: 'Bengaluru',
    country: 'Karnataka',
    role: 'BIM Digital Twin & Metro Systems Center',
    address: 'Level 14, Horizon Business Park, Outer Ring Road, Bengaluru 560103',
    phone: '+91 80 4120 7400',
    email: 'bengaluru@vaayuconsultants.com',
    coordinates: '12.9279° N, 77.6762° E',
  },
  {
    id: 'del',
    city: 'Delhi NCR',
    country: 'Haryana / NCR',
    role: 'Highways, Rail & Tunneling Directorate',
    address: 'Tower B, Cyber Greens, DLF Phase III, Gurugram 122002',
    phone: '+91 124 468 9200',
    email: 'north@vaayuconsultants.com',
    coordinates: '28.4950° N, 77.0895° E',
  },
  {
    id: 'bom',
    city: 'Mumbai',
    country: 'Maharashtra',
    role: 'Coastal Bridges, HSR & Marine Infrastructure',
    address: 'Unit 1102, One BKC, Bandra Kurla Complex, Mumbai 400051',
    phone: '+91 22 6145 7900',
    email: 'west@vaayuconsultants.com',
    coordinates: '19.0674° N, 72.8669° E',
  },
  {
    id: 'maa',
    city: 'Chennai',
    country: 'Tamil Nadu',
    role: 'Ports, Urban Transit & Water Engineering',
    address: 'Floor 8, Tidel Techno Park, Taramani, Chennai 600113',
    phone: '+91 44 4291 6300',
    email: 'south@vaayuconsultants.com',
    coordinates: '12.9896° N, 80.2484° E',
  },
  {
    id: 'ccu',
    city: 'Kolkata',
    country: 'West Bengal',
    role: 'Eastern Freight Corridors & River Basins',
    address: 'Tower 2, Sector V, Salt Lake Electronics Complex, Kolkata 700091',
    phone: '+91 33 4018 5400',
    email: 'east@vaayuconsultants.com',
    coordinates: '22.5726° N, 88.4339° E',
  },
];

export const JOBS: JobOpening[] = [
  {
    id: 'lead-bridge-eng',
    title: 'Principal Bridge Design Engineer (Cable-Stayed / Extradosed)',
    department: 'Bridges & Tunnels',
    location: 'Hyderabad / Mumbai',
    experience: '12–18 Years',
    type: 'Full-Time',
    summary:
      'Lead conceptual and detailed structural design for long-span river crossings, seismic isolation systems, and balanced cantilever viaducts.',
    requirements: [
      'M.Tech / M.Sc in Structural Engineering',
      'Deep expertise in MIDAS Civil, Sofistik, IRC:112, and Eurocode 2/3',
      'Proven track record delivering spans > 150m',
    ],
  },
  {
    id: 'highway-geom-lead',
    title: 'Senior Highway & Interchange Alignment Specialist',
    department: 'Highways & Expressways',
    location: 'Delhi NCR / Hyderabad',
    experience: '8–14 Years',
    type: 'Full-Time',
    summary:
      'Drive 3D geometric design, multi-level interchange optioneering, and DPR delivery for national expressway corridors.',
    requirements: [
      'B.Tech / M.Tech in Civil / Transportation Engineering',
      'Proficiency in Bentley OpenRoads Designer & Autodesk Civil 3D',
      'Experience with IRC:SP:84, IRC:SP:87, and NHAI DPR standards',
    ],
  },
  {
    id: 'bim-manager-infra',
    title: 'BIM Manager — Civil Infrastructure & Digital Twins',
    department: 'BIM & Digital Engineering',
    location: 'Bengaluru / Delhi NCR',
    experience: '7–12 Years',
    type: 'Full-Time',
    summary:
      'Govern ISO 19650 Common Data Environments, automated Dynamo/Python coordination scripts, and 4D/5D federation across mega-rail and expressway contracts.',
    requirements: [
      'Certified ISO 19650 BIM practitioner',
      'Expertise in Revit, Civil 3D, Navisworks, and ACC / ProjectWise',
      'Experience leading multidisciplinary teams of 25+ modelers',
    ],
  },
  {
    id: 'rail-viaduct-eng',
    title: 'Structural Engineer — Metro Viaducts & Underground Stations',
    department: 'Railways & Metro',
    location: 'Bengaluru / Chennai',
    experience: '5–10 Years',
    type: 'Full-Time',
    summary:
      'Design prestressed U-girders, segmental box viaducts, and deep diaphragm wall excavations for urban rapid transit corridors.',
    requirements: [
      'M.Tech in Structural or Geotechnical Engineering',
      'Hands-on proficiency in STAAD.Pro, PLAXIS 2D/3D, and ETABS',
      'Familiarity with RDSO, IRS, and EN transit standards',
    ],
  },
  {
    id: 'seismic-bldg-eng',
    title: 'Senior Tall Building Structural Engineer',
    department: 'Buildings & Urban',
    location: 'Hyderabad / Bengaluru',
    experience: '6–11 Years',
    type: 'Full-Time',
    summary:
      'Engineer high-rise composite steel and post-tensioned concrete commercial towers using performance-based seismic and wind analysis.',
    requirements: [
      'M.Tech in Structural Engineering',
      'Strong command of ETABS, SAFE, Perform-3D, and IS 1893 / ACI 318',
      'Experience on towers exceeding 30 storeys',
    ],
  },
];
