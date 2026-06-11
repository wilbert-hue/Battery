/**
 * Demo customer intelligence data for Global Drone Battery Market
 * Column structure matches Customer Database_Global Drone Battery Market_CMI.xlsx
 */

export const CUSTOMER_DATABASE_TITLE =
  'Global Drone Battery Market- Customer Database'

export const CUSTOMER_DATABASE_SUBTITLE =
  'Verified directory and insight on customers (Drone Manufacturers, Fleet Operators, Defense and Tactical Unmanned Aircraft System Manufacturers, Drone Delivery and Logistics Operators, Public Safety and Emergency Response Drone Users, Industrial Inspection and Mapping Drone Operators, Drone-as-a-Service and Fleet Service Providers, Etc.)'

export interface DroneBatteryCustomerBase {
  sNo: number
  customerOrCompanyName: string
  businessOverview: string
  droneBatteryBuyerType: string
  droneBatteryApplication: string
  annualRevenueOrBudget: string
  sizeOrScale: string
  keyPerson: string
  roleOrDesignation: string
  email: string
  phoneOrWhatsApp: string
  linkedIn: string
  website: string
}

export interface DroneBatteryCustomerAdvance extends DroneBatteryCustomerBase {
  droneBatteryBuyCriteria: string
  flightTimePayloadPainPoints: string
  batterySafetyTransportIssues: string
  smartBatteryMaturity: string
  deliveryOrAftermarketRequirement: string
  batteryPerformanceExpectation: string
  benchmarkSummary: string
}

export interface DroneBatteryCustomerPremium extends DroneBatteryCustomerAdvance {
  batteryBuyTriggers: string
  budgetOwner: string
  procurementModel: string
  vendorSelectionCriteria: string
  preferredEngagement: string
  preferredBatteryServiceOrContract: string
  preferredBatterySolutionType: string
  integrationTechnicalOrServiceRequirement: string
}

export const droneBatteryCustomersPremium: DroneBatteryCustomerPremium[] = [
  {
    sNo: 1,
    customerOrCompanyName: 'DJI Technology Co.',
    businessOverview: 'Global leader in consumer and commercial drone manufacturing; large-scale Li-ion battery integration across multi-SKU portfolio',
    droneBatteryBuyerType: 'Drone Manufacturer',
    droneBatteryApplication: 'Consumer & prosumer multi-rotor platforms',
    annualRevenueOrBudget: '$4,200',
    sizeOrScale: 'Enterprise (10,000+ employees)',
    keyPerson: 'Wei Lin',
    roleOrDesignation: 'Director, Power Systems Engineering',
    email: 'w.lin@dji.com',
    phoneOrWhatsApp: '+86 755 2665 6666',
    linkedIn: 'linkedin.com/in/weilin-dji',
    website: 'www.dji.com',
    droneBatteryBuyCriteria: 'Energy density, cycle life, BMS reliability, certification (UN38.3)',
    flightTimePayloadPainPoints: 'Extended flight time under high payload; heat management in tropical climates',
    batterySafetyTransportIssues: 'Air cargo restrictions; need certified smart packs for international shipping',
    smartBatteryMaturity: 'Advanced — telemetry, SOC balancing, firmware-managed charging',
    batteryBuyTriggers: 'New platform launch (Matrice 4 series); EU battery regulation compliance',
    budgetOwner: 'VP Engineering & Central Procurement',
    procurementModel: 'Strategic OEM partnership with multi-year supply agreements',
    vendorSelectionCriteria: 'Scale, cost, safety certification, co-development capability',
    preferredEngagement: 'Joint development + long-term supply contract',
    preferredBatteryServiceOrContract: 'Volume-based pricing with performance SLA',
    preferredBatterySolutionType: 'Custom smart Li-ion packs with integrated BMS',
    integrationTechnicalOrServiceRequirement: 'Form-factor customization, firmware API for BMS data',
    deliveryOrAftermarketRequirement: 'Global logistics hub support; swap program for fleet operators',
    batteryPerformanceExpectation: '45+ min flight time; 500+ charge cycles at 80% capacity retention',
    benchmarkSummary: 'Tier-1 strategic account — highest volume potential'
  },
  {
    sNo: 2,
    customerOrCompanyName: 'Skydio Inc.',
    businessOverview: 'US-based autonomous drone company focused on defense, public safety, and enterprise inspection',
    droneBatteryBuyerType: 'Defense & Tactical UAS Manufacturer',
    droneBatteryApplication: 'Autonomous surveillance & reconnaissance UAVs',
    annualRevenueOrBudget: '$180',
    sizeOrScale: 'Mid-size (500–1,000 employees)',
    keyPerson: 'Marcus Chen',
    roleOrDesignation: 'Head of Hardware — Power & Propulsion',
    email: 'm.chen@skydio.com',
    phoneOrWhatsApp: '+1 650 242 0326',
    linkedIn: 'linkedin.com/in/marcuschen-skydio',
    website: 'www.skydio.com',
    droneBatteryBuyCriteria: 'Ruggedization, fast swap, cold-weather performance, NDAA compliance',
    flightTimePayloadPainPoints: 'Mission endurance vs. sensor payload weight trade-off',
    batterySafetyTransportIssues: 'Military transport standards; thermal runaway mitigation',
    smartBatteryMaturity: 'High — encrypted BMS, mission-aware power budgeting',
    batteryBuyTriggers: 'DoD contract expansion; X10D platform battery refresh',
    budgetOwner: 'CTO Office & Defense Program Manager',
    procurementModel: 'Qualified vendor list with annual RFQ cycles',
    vendorSelectionCriteria: 'US supply chain preference, ITAR compliance, proven defense track record',
    preferredEngagement: 'Pilot program → qualification → volume contract',
    preferredBatteryServiceOrContract: 'Mission-critical SLA with rapid replacement',
    preferredBatterySolutionType: 'High-discharge Li-ion smart packs',
    integrationTechnicalOrServiceRequirement: 'MIL-spec connectors, encrypted BMS handshake',
    deliveryOrAftermarketRequirement: 'CONUS rapid replacement; field depot stocking',
    batteryPerformanceExpectation: '35 min endurance at max ISR payload; -20°C operational range',
    benchmarkSummary: 'High-value defense segment — premium pricing tolerance'
  },
  {
    sNo: 3,
    customerOrCompanyName: 'Zipline International',
    businessOverview: 'Autonomous delivery drone operator serving healthcare and logistics in Africa, US, and Japan',
    droneBatteryBuyerType: 'Drone Delivery & Logistics Operator',
    droneBatteryApplication: 'Fixed-wing delivery UAV fleet (P1, P2 platforms)',
    annualRevenueOrBudget: '$320',
    sizeOrScale: 'Growth-stage (1,000+ employees)',
    keyPerson: 'Amara Okafor',
    roleOrDesignation: 'VP Fleet Operations',
    email: 'a.okafor@flyzipline.com',
    phoneOrWhatsApp: '+1 415 890 1200',
    linkedIn: 'linkedin.com/in/amaraokafor',
    website: 'www.flyzipline.com',
    droneBatteryBuyCriteria: 'Fleet uptime, swap speed, total cost per delivery, recyclability',
    flightTimePayloadPainPoints: 'Range for rural routes; battery degradation in high-cycle fleet ops',
    batterySafetyTransportIssues: 'Multi-country regulatory variance; end-of-life recycling mandates',
    smartBatteryMaturity: 'Fleet-managed — centralized health monitoring across hubs',
    batteryBuyTriggers: 'P2 platform scale-up; new Rwanda & Ghana hub expansions',
    budgetOwner: 'COO & Fleet Procurement Director',
    procurementModel: 'Fleet-as-a-service model with per-pack lifecycle contracts',
    vendorSelectionCriteria: 'Fleet TCO, hub logistics support, sustainability reporting',
    preferredEngagement: 'Fleet supply + lifecycle management partnership',
    preferredBatteryServiceOrContract: 'Per-cycle pricing with health monitoring dashboard',
    preferredBatterySolutionType: 'High-cycle Li-ion packs optimized for fixed-wing',
    integrationTechnicalOrServiceRequirement: 'Hub charging infrastructure integration, RFID swap tracking',
    deliveryOrAftermarketRequirement: 'Regional hub stocking; 24hr replacement SLA',
    batteryPerformanceExpectation: '160 km range; 1,000+ cycles; <5 min swap time',
    benchmarkSummary: 'Fleet operator — volume + lifecycle services opportunity'
  },
  {
    sNo: 4,
    customerOrCompanyName: 'AeroVironment Inc.',
    businessOverview: 'Defense UAV manufacturer (Puma, Raven, JUMP systems) serving US military and allied forces',
    droneBatteryBuyerType: 'Defense & Tactical UAS Manufacturer',
    droneBatteryApplication: 'Hand-launched & VTOL military surveillance systems',
    annualRevenueOrBudget: '$580',
    sizeOrScale: 'Enterprise (1,500+ employees)',
    keyPerson: 'James Patterson',
    roleOrDesignation: 'Senior Program Manager — Power Systems',
    email: 'j.patterson@avinc.com',
    phoneOrWhatsApp: '+1 805 520 8350',
    linkedIn: 'linkedin.com/in/jamespatterson-av',
    website: 'www.avinc.com',
    droneBatteryBuyCriteria: 'MIL-STD compliance, field reliability, multi-platform compatibility',
    flightTimePayloadPainPoints: 'Silent operation endurance; battery weight for hand-launch constraints',
    batterySafetyTransportIssues: 'Explosive safety certification for forward-deployed units',
    smartBatteryMaturity: 'Moderate — field diagnostics via ground control software',
    batteryBuyTriggers: 'Puma LE 3 battery upgrade program; NATO allied nation orders',
    budgetOwner: 'Program Executive Office & Supply Chain VP',
    procurementModel: 'IDIQ contracts with annual option years',
    vendorSelectionCriteria: 'Defense pedigree, cost per mission hour, supply security',
    preferredEngagement: 'Program-level contract with option years',
    preferredBatteryServiceOrContract: 'Warranty + field support bundled pricing',
    preferredBatterySolutionType: 'Modular Li-ion packs with field-replaceable cells',
    integrationTechnicalOrServiceRequirement: 'GCS battery health telemetry, NATO STANAG compatibility',
    deliveryOrAftermarketRequirement: 'Forward-deployed spare pack kits; CONUS depot repair',
    batteryPerformanceExpectation: '3+ hr Puma endurance; 200+ field cycles without degradation',
    benchmarkSummary: 'Established defense OEM — stable recurring revenue'
  },
  {
    sNo: 5,
    customerOrCompanyName: 'PrecisionHawk Inc.',
    businessOverview: 'Enterprise drone data analytics and DaaS provider for utilities, insurance, and agriculture',
    droneBatteryBuyerType: 'Industrial Inspection & Mapping Operator',
    droneBatteryApplication: 'Multi-rotor inspection fleets for utilities & infrastructure',
    annualRevenueOrBudget: '$95',
    sizeOrScale: 'Mid-size (200–500 employees)',
    keyPerson: 'Sarah Mitchell',
    roleOrDesignation: 'Director of Field Operations',
    email: 's.mitchell@precisionhawk.com',
    phoneOrWhatsApp: '+1 919 590 9200',
    linkedIn: 'linkedin.com/in/sarahmitchell-ph',
    website: 'www.precisionhawk.com',
    droneBatteryBuyCriteria: 'Inspection mission duration, weather resilience, multi-vendor compatibility',
    flightTimePayloadPainPoints: 'LiDAR + thermal sensor payload reducing flight windows',
    batterySafetyTransportIssues: 'Utility site transport rules; lithium storage at field depots',
    smartBatteryMaturity: 'Growing — fleet dashboard for SOC tracking across regions',
    batteryBuyTriggers: 'Utility contract renewals; fleet standardization initiative',
    budgetOwner: 'Operations VP & Regional Fleet Managers',
    procurementModel: 'Regional depot purchasing with central vendor approval',
    vendorSelectionCriteria: 'Cross-platform fit, depot logistics, training support',
    preferredEngagement: 'Annual supply agreement with regional depot delivery',
    preferredBatteryServiceOrContract: 'AMC with quarterly health reports',
    preferredBatterySolutionType: 'Universal smart packs for DJI + custom platforms',
    integrationTechnicalOrServiceRequirement: 'Fleet management software API integration',
    deliveryOrAftermarketRequirement: 'Regional US depot stocking; next-day field replacement',
    batteryPerformanceExpectation: '50 min with standard sensor package; IP54 environmental rating',
    benchmarkSummary: 'DaaS operator — service + pack bundle opportunity'
  },
  {
    sNo: 6,
    customerOrCompanyName: 'Amazon Prime Air',
    businessOverview: 'Amazon\'s drone delivery program developing MK30 autonomous delivery drones',
    droneBatteryBuyerType: 'Drone Delivery & Logistics Operator',
    droneBatteryApplication: 'MK30 delivery drone suburban delivery network',
    annualRevenueOrBudget: '$2,800 (parent)',
    sizeOrScale: 'Enterprise division within Amazon',
    keyPerson: 'David Okonkwo',
    roleOrDesignation: 'Principal Engineer — Energy Storage',
    email: 'd.okonkwo@amazon.com',
    phoneOrWhatsApp: '+1 206 266 1000',
    linkedIn: 'linkedin.com/in/davidokonkwo-amazon',
    website: 'www.amazon.com/primeair',
    droneBatteryBuyCriteria: 'Safety (beyond UN38.3), noise-optimized power delivery, automation-ready charging',
    flightTimePayloadPainPoints: 'Sub-30 min delivery window vs. battery weight for noise compliance',
    batterySafetyTransportIssues: 'Suburban deployment safety standards; FAA Part 135 requirements',
    smartBatteryMaturity: 'Cutting-edge — autonomous charging dock integration',
    batteryBuyTriggers: 'MK30 production ramp; Texas & Arizona hub launches',
    budgetOwner: 'Prime Air Engineering & Amazon Supply Chain',
    procurementModel: 'Strategic partnership with Amazon-scale volume commitments',
    vendorSelectionCriteria: 'Scale, automation integration, safety redundancy, sustainability',
    preferredEngagement: 'Exclusive development partnership → production contract',
    preferredBatteryServiceOrContract: 'Volume pricing with automated dock lifecycle management',
    preferredBatterySolutionType: 'Custom smart packs with autonomous charging interface',
    integrationTechnicalOrServiceRequirement: 'Dock-to-BMS handshake, predictive maintenance AI feed',
    deliveryOrAftermarketRequirement: 'Hub-integrated automated charging; zero-touch swap at scale',
    batteryPerformanceExpectation: '25 min delivery mission; 2,000+ automated charge cycles',
    benchmarkSummary: 'Mega-scale opportunity — highest strategic priority if qualified'
  }
]
