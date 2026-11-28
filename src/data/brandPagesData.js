// ============================================================================
// CENTRALIZED CONTENT & AUTHENTIC FARM PHOTOGRAPHY FOR VIAN AGRO SUB-PAGES
// Adapted with Haifa Group Precision Plant Nutrition Agronomy & Real Field Photos
// ============================================================================

export const FARM_PHOTOS = {
  sunsetHorizon: '/Images/PXL_20260121_123508125.MP~2.jpg.jpeg',
  fieldWalk: '/Images/PXL_20260121_121901888.MP.jpg.jpeg',
  windSustainability: '/Images/PXL_20251112_091910630.jpg.jpeg',
  polyhouseBanana: '/Images/PXL_20261010_061059711.jpg.jpeg',
  mulchSeedling: '/Images/PXL_20261010_060255065.jpg.jpeg',
  pepperChiliField: '/Images/PXL_20260226_102218543.MP.jpg.jpeg',
  tomatoClusters: '/Images/PXL_20251208_071326424.jpg.jpeg',
  strawberryPolyhouse: '/Images/PXL_20260109_064552191.MP.jpg.jpeg',
  cauliflowerCurd: '/Images/PXL_20260205_115757393.MP.jpg.jpeg',
  dragonFruit: '/Images/PXL_20251119_055059753.MP.jpg.jpeg',
  pomegranateHarvest: '/Images/PXL_20260306_063548973.MP~2.jpg.jpeg',
  pomegranateMacro: '/Images/PXL_20260730_112749737.PORTRAIT~2.jpg.jpeg',
  pomegranateOrchard: '/Images/PXL_20251209_112208984.MP~2.jpg.jpeg',
  pomegranateFlower: '/Images/PXL_20261021_041422014~2.jpg.jpeg',
  datePalmClusters: '/Images/PXL_20260703_122755570.jpg.jpeg',
  dateCrate: '/Images/PXL_20260703_122654697.jpg.jpeg',
  datePackaging: '/Images/PXL_20260618_083739771.jpg.jpeg',
  papayaStack: '/Images/PXL_20251108_101558001.jpg.jpeg',
  muskmelonMulch: '/Images/PXL_20251225_092259955.MP.jpg.jpeg',
  muskmelonHarvest: '/Images/PXL_20260316_070637285.MP.jpg.jpeg',
  mangoBlossom: '/Images/PXL_20260214_103434457.jpg.jpeg',
  mangoDrip: '/Images/PXL_20260220_061124098.MP.jpg.jpeg',
  grapeInspection: '/Images/PXL_20261014_074430701.jpg.jpeg'
}

export const PRODUCT_LINES = [
  {
    id: 'npk-gel',
    title: 'NPK Liquid Gel Fertilizer',
    subtitle: 'High-concentration water-soluble macro-nutrition engineered for zero-clogging drip Nutrigation™ and uniform crop uptake.',
    purityBadge: '100% Water Soluble • Chloride-Free Grades',
    methods: ['Nutrigation™', 'Foliar'],
    photo: FARM_PHOTOS.pomegranateHarvest,
    items: [
      { name: 'Liquid Urea N-44', grade: '44% N', benefit: 'Rapid vegetative canopy flush without volatilization loss.', stage: 'Vegetative' },
      { name: 'NPK Liquid 14:46:00', grade: '14-46-00', benefit: 'Early root branching and phosphorus establishment.', stage: 'Establishment' },
      { name: 'NPK Liquid 24:24:00', grade: '24-24-00', benefit: 'Balanced nitrogen-phosphorus surge for vigorous frame building.', stage: 'Early Growth' },
      { name: 'NPK Liquid 00:00:46.5', grade: '00-00-46.5', benefit: 'Pure chloride-free potassium for sugar Brix and fruit sizing.', stage: 'Maturity' },
      { name: 'NPK Liquid Gel 00:00:50', grade: '00-00-50', benefit: 'High-density potassium finish for color, rind luster, and weight.', stage: 'Ripening' },
      { name: 'NPK Liquid Gel 20:10:10', grade: '20-10-10', benefit: 'Starter-to-canopy formula supporting active shoot extension.', stage: 'Vegetative' },
      { name: 'NPK Liquid Gel 10:10:50:2', grade: '10-10-50 + Mg', benefit: 'Potash-rich ripening gel fortified with magnesium for chlorophyll.', stage: 'Bulking' },
      { name: 'NPK Liquid 10:00:40', grade: '10-00-40', benefit: 'Nitrate-potassium synergy optimizing continuous fruit filling.', stage: 'Fruit Set' },
      { name: 'NPK 07:21:00 Liquid', grade: '07-21-00', benefit: 'Root-zone phosphorus booster for cold or calcareous soils.', stage: 'Root Strike' },
      { name: 'PKB Liquid Gel 35:30:08', grade: '35-30-08', benefit: 'Reproductive energy blend promoting flower bud retention.', stage: 'Flowering' },
      { name: 'NPK Liquid Gel 00:50:50', grade: '00-50-50', benefit: 'Clean MKP-grade phosphorus-potash for blossom initiation.', stage: 'Pre-Bloom' },
      { name: 'NPK Liquid Gel 19:19:19', grade: '19-19-19', benefit: 'All-round balanced nutrition across transitional growth windows.', stage: 'All Stages' },
      { name: 'NPK Liquid Gel 20:20:20', grade: '20-20-20', benefit: 'High-purity neutral NPK for drip and foliar maintenance.', stage: 'All Stages' },
      { name: 'NPK Liquid Gel 25:25:25', grade: '25-25-25', benefit: 'Concentrated three-macro balance for intensive horticulture.', stage: 'Active Growth' },
      { name: 'NPK Liquid Gel 12:32:16', grade: '12-32-16', benefit: 'High-phosphorus basal boost for strong root-to-shoot vigor.', stage: 'Transplant' },
      { name: 'Liquid Nitrogen N-46', grade: '46% N', benefit: 'Immediate leaf-surface greening and protein synthesis.', stage: 'Vegetative' }
    ]
  },
  {
    id: 'organic-npk',
    title: 'Organic + NPK Liquid Gel',
    subtitle: 'Bio-organic carbon matrices paired with mineral NPK to improve nutrient use efficiency (NUE) and soil biology.',
    purityBadge: 'Carbon-Chelated • Low Salt Index',
    methods: ['Nutrigation™', 'Root Drench'],
    photo: FARM_PHOTOS.mulchSeedling,
    items: [
      { name: 'Organic + Zincated Urea N-46%', grade: 'Org + 46% N + Zn', benefit: 'Sustained nitrogen release protected by zinc and organic carbon.', stage: 'Vegetative' },
      { name: 'Organic 4% + Liquid Urea N 44%', grade: '4% Org + 44% N', benefit: 'Gentle foliar and drip nitrogen with reduced leaching.', stage: 'Vegetative' },
      { name: 'Organic 20% + Liquid Urea 44%', grade: '20% Org + 44% N', benefit: 'Dual rhizosphere conditioning and rapid canopy expansion.', stage: 'Canopy' },
      { name: 'ORGANIC + DAP Liquid 18:46:00', grade: 'Org + 18-46-00', benefit: 'Prevents phosphorus fixation in high-pH and saline soils.', stage: 'Root Strike' },
      { name: 'ORGANIC + Calcium - Magnesium Liquid', grade: 'Org + Ca + Mg', benefit: 'Strengthens fruit cell walls and helps prevent Blossom-End Rot.', stage: 'Fruit Set' },
      { name: 'Super Phosphoric Acid 70% Liquid', grade: '70% P2O5', benefit: 'Clears drip emitters while delivering acid-stabilized phosphorus.', stage: 'Pre-Bloom' },
      { name: 'ORGANIC + NPK Liquid Gel 03:50:50', grade: 'Org + 03-50-50', benefit: 'Drives reproductive bud differentiation and flower retention.', stage: 'Flowering' },
      { name: 'ORGANIC + NPK Liquid Gel 10:26:26', grade: 'Org + 10-26-26', benefit: 'Carbon-buffered P & K for steady fruit expansion.', stage: 'Fruit Growth' },
      { name: 'ORGANIC + NPK Liquid Gel 19:19:19', grade: 'Org + 19-19-19', benefit: 'Chelated complete NPK nutrition synchronized with soil microbes.', stage: 'All Stages' },
      { name: 'ORGANIC + NPK Liquid Gel 00:50:60', grade: 'Org + 00-50-60', benefit: 'Peak sugar translocation, tuber bulking, and export firmness.', stage: 'Ripening' }
    ]
  },
  {
    id: 'micronutrients',
    title: 'Micronutrients Liquid Fertilizer',
    subtitle: 'High-density suspension and EDTA-chelated trace elements that resolve hidden hunger before yield loss occurs.',
    purityBadge: 'Flowable Suspensions & EDTA Chelates',
    methods: ['Foliar', 'Nutrigation™'],
    photo: FARM_PHOTOS.tomatoClusters,
    items: [
      { name: 'Zinc Oxide Suspension (39.5% Zn)', grade: '39.5% Zn', benefit: 'Concentrated zinc for auxin synthesis and internode elongation.', stage: 'Early Growth' },
      { name: 'Calcium + Boron Liquid Suspension', grade: 'Ca + B', benefit: 'Prevents fruit cracking, calyx drop, and pollen sterility.', stage: 'Flowering & Set' },
      { name: 'Magnesium Silicon Liquid', grade: 'Mg + Si', benefit: 'Boosts chlorophyll density and mechanical cuticle strength.', stage: 'Stress Defense' },
      { name: 'Boron Ethanolamine 10% Liquid', grade: '10% B', benefit: 'Rapidly translocated boron for pollen tube growth and uniform set.', stage: 'Bloom' },
      { name: 'Zinc Gluconate', grade: 'Bio-Chelated Zn', benefit: 'Gentle leaf absorption correcting acute chlorosis safely.', stage: 'Foliar Cure' },
      { name: 'Mix Micronutrient with EDTA mixer', grade: 'Fe/Mn/Zn/Cu/B', benefit: 'Complete chelated trace-element shield across alkaline soils.', stage: 'Preventive' },
      { name: 'Zinc + Boron Suspension Liquid', grade: 'Zn + B', benefit: 'Dual-action hormonal and reproductive stability spray.', stage: 'Pre-Bloom' },
      { name: 'Fortified Calcium Suspension', grade: 'High-Ca', benefit: 'Stops Blossom-End Rot in peppers and tomatoes while firming skin.', stage: 'Fruit Sizing' }
    ]
  },
  {
    id: 'biostimulants',
    title: 'Biostimulants as per FCO',
    subtitle: 'Natural marine extracts, amino acids, and humic-fulvic complexes engineered to unlock abiotic stress resilience.',
    purityBadge: 'FCO Compliant • Natural Origin',
    methods: ['Foliar', 'Root Drench', 'Nutrigation™'],
    photo: FARM_PHOTOS.pomegranateFlower,
    items: [
      { name: 'Seaweed (Sargassum) 10% Liquid', grade: '10% Sargassum', benefit: 'Stimulates lateral root hair density and transplant recovery.', stage: 'Establishment' },
      { name: 'Ascophyllum nodosum 15% Liquid', grade: '15% Cold-Water Kelp', benefit: 'Cold, heat, and drought stress tolerance via natural betaines.', stage: 'Stress Window' },
      { name: 'Humic acid and seaweed extract', grade: 'Humic + Kelp', benefit: 'Enhances cation exchange capacity and root-zone nutrient retention.', stage: 'Soil Health' },
      { name: 'Protein hydrolysate 16.9% Liquid', grade: '16.9% Bio-Peptides', benefit: 'Conserves plant metabolic energy during rapid flowering surges.', stage: 'Bloom' },
      { name: 'Amino acid 2% Liquid', grade: 'L-Amino Complex', benefit: 'Fast foliar carrier accelerating micronutrient absorption.', stage: 'Foliar Tank-Mix' },
      { name: 'Humic substance 16% Liquid', grade: '16% Humic', benefit: 'Chelation of immobile soil nutrients and vigorous white-root flush.', stage: 'Root Drench' },
      { name: 'Humic and Fulvic acid (29%)', grade: '29% Bio-Carbon', benefit: 'Dual fast-acting fulvic uptake and long-term humic soil structure.', stage: 'All Stages' },
      { name: 'Kappaphycus alvarezii 24% Liquid', grade: '24% Red Seaweed', benefit: 'Rich natural cytokinins promoting uniform fruit sizing and Brix.', stage: 'Fruit Bulking' }
    ]
  }
]

export const APPLICATION_METHODS = [
  {
    id: 'nutrigation',
    title: 'Nutrigation™ (Precision Drip Fertigation)',
    tagline: 'Exact nutrients synchronized with irrigation water directly to the active root zone.',
    photo: FARM_PHOTOS.mangoDrip,
    benefits: [
      'Delivers water-soluble nutrients matched precisely to each phenological uptake curve.',
      'Eliminates fertilizer leaching, volatilization, and salt build-up around sensitive roots.',
      'Chloride-free, low-EC liquid gels keep drip emitters spotless across long seasons.'
    ],
    recommended: ['NPK Liquid Gel 19:19:19', 'NPK Liquid Gel 00:00:50', 'ORGANIC + DAP Liquid 18:46:00']
  },
  {
    id: 'foliar',
    title: 'Targeted Foliar Nutrition',
    tagline: 'Rapid leaf-surface correction when root uptake stalls under cold, heat, or alkaline lock.',
    photo: FARM_PHOTOS.pomegranateFlower,
    benefits: [
      'Bypasses soil fixation to resolve micronutrient deficiencies within hours.',
      'Amino-acid and seaweed co-factors enhance stomatal penetration and adhesion.',
      'Ideal during critical flowering and fruit-set windows to curb blossom drop.'
    ],
    recommended: ['Boron Ethanolamine 10% Liquid', 'Fortified Calcium Suspension', 'Ascophyllum nodosum 15% Liquid']
  },
  {
    id: 'crf-soil',
    title: 'Root-Zone Conditioning & Organic Buffering',
    tagline: 'Sustained rhizosphere nutrition combining high-carbon humates with bioavailable macros.',
    photo: FARM_PHOTOS.mulchSeedling,
    benefits: [
      'Organic carbon carriers protect phosphorus and trace elements from soil tie-up.',
      'Promotes dense white-root hair proliferation and zero transplant shock on mulch beds.',
      'Reduces application frequency while building long-term soil fertility.'
    ],
    recommended: ['Humic and Fulvic acid (29%)', 'Organic 20% + Liquid Urea 44%', 'Seaweed (Sargassum) 10% Liquid']
  },
  {
    id: 'protected',
    title: 'Protected & Polyhouse Cultivation',
    tagline: 'Clean, residue-free programs built for high-intensity shade nets and greenhouses.',
    photo: FARM_PHOTOS.polyhouseBanana,
    benefits: [
      'Zero sodium and chloride formulation protects closed and mulched root environments.',
      'Maintains tight internodes, uniform canopy light interception, and export caliber.',
      'Proven across polyhouse strawberries, colored capsicums, bananas, and melons.'
    ],
    recommended: ['NPK Liquid Gel 20:20:20', 'ORGANIC + Calcium - Magnesium Liquid', 'Kappaphycus alvarezii 24% Liquid']
  }
]

export const PEPPER_CROP_GUIDE = {
  intro: {
    botanical: 'Capsicum annuum L.',
    headline: 'Precision Nutrition Guide: Peppers & Chilies',
    summary:
      'Peppers grow at a steady yet sensitive pace compared to other solanaceous crops. Balanced phosphorus at establishment, uninterrupted calcium and boron during flowering to limit flower abortion and Blossom-End Rot (BER), and chloride-free potassium during ripening determine marketable yield.',
    photo: FARM_PHOTOS.pepperChiliField,
    keyInsights: [
      'Root sensitivity demands balanced moisture without waterlogging or salinity spikes.',
      'Up to 40–60% of natural flowers abort if carbon/potassium-calcium balance slips.',
      'Chloride-free potassium nitrate ratios boost fruit wall thickness, color, and pungency.'
    ]
  },
  stages: [
    {
      id: 'establishment',
      step: '01',
      name: 'Establishment & Root Strike',
      window: 'Days 1 – 20 Post-Transplant',
      npkFocus: 'High P • Moderate N • Root Biostimulant',
      photo: FARM_PHOTOS.mulchSeedling,
      physiology:
        'Rapid white-root proliferation anchors transplants in mulched beds and overcomes post-transplant root shock.',
      nutrigation: 'ORGANIC + DAP Liquid 18:46:00 + Humic & Fulvic Acid (29%) via drip',
      foliar: 'Seaweed (Sargassum) 10% Liquid for stress-free canopy initiation',
      tip: 'Keep soil moisture even without saturation; pepper roots are highly sensitive to low oxygen.'
    },
    {
      id: 'vegetative',
      step: '02',
      name: 'Vegetative Framework',
      window: 'Days 21 – 45',
      npkFocus: 'High N • Balanced P & K • Magnesium',
      photo: FARM_PHOTOS.pepperChiliField,
      physiology:
        'Builds sturdy main stems, lateral branches, and chlorophyll-rich leaves capable of carrying multiple fruit flushes.',
      nutrigation: 'NPK Liquid Gel 20:10:10 alternating with NPK Liquid Gel 19:19:19',
      foliar: 'Magnesium Silicon Liquid + Zinc Oxide Suspension (39.5% Zn)',
      tip: 'Avoid excess ammoniacal nitrogen, which weakens stem tissue and competes directly with Calcium uptake.'
    },
    {
      id: 'flowering',
      step: '03',
      name: 'Flowering & Fruit-Set',
      window: 'Days 46 – 75',
      npkFocus: 'High P-K • Steady Calcium • Boron',
      photo: FARM_PHOTOS.pomegranateFlower,
      physiology:
        'Secures pollen viability, curbs high flower drop, and supplies calcium into rapidly dividing fruitlets to prevent Blossom-End Rot.',
      nutrigation: 'PKB Liquid Gel 35:30:08 + ORGANIC + Calcium - Magnesium Liquid (separate tank)',
      foliar: 'Boron Ethanolamine 10% Liquid + Fortified Calcium Suspension',
      tip: 'Never tank-mix Calcium directly with high-phosphate concentrates; alternate irrigation cycles.'
    },
    {
      id: 'ripening',
      step: '04',
      name: 'Fruit Bulking & Ripening',
      window: 'Days 76 – Harvest',
      npkFocus: 'Heavy K • Nitrate-N • Trace Finisher',
      photo: FARM_PHOTOS.tomatoClusters,
      physiology:
        'Accelerates sugar translocation, uniform color pigment synthesis, pericarp thickness, and post-harvest firmness.',
      nutrigation: 'NPK Liquid Gel 10:10:50:2 + ORGANIC + NPK Liquid Gel 00:50:60',
      foliar: 'NPK Liquid Gel 00:00:50 + Kappaphycus alvarezii 24% Liquid',
      tip: 'Chloride-free potassium sources raise dry matter weight while preventing leaf tip burn.'
    }
  ],
  nutrientMatrix: [
    {
      nutrient: 'Nitrogen (N)',
      role: 'Drives canopy architecture, leaf area, and continuous flowering flushes.',
      deficiency: 'Pale yellowing of older leaves; stunted branching and fewer fruit nodes.',
      solution: 'Liquid Urea N-44 / NPK Liquid Gel 20:10:10'
    },
    {
      nutrient: 'Phosphorus (P)',
      role: 'Powers early root architecture, ATP energy transfer, and floral initiation.',
      deficiency: 'Purplish undersides on young leaves; slow root establishment and delayed bloom.',
      solution: 'NPK 07:21:00 Liquid / ORGANIC + DAP Liquid 18:46:00'
    },
    {
      nutrient: 'Potassium (K)',
      role: 'Regulates stomatal water balance, fruit size, uniform color, and sugar Brix.',
      deficiency: 'Scorched leaf margins; thin fruit walls, uneven ripening, and poor shelf life.',
      solution: 'NPK Liquid Gel 00:00:50 / NPK Liquid 00:00:46.5'
    },
    {
      nutrient: 'Calcium (Ca)',
      role: 'Builds pectin cross-links in fruit cell walls and stabilizes cell membranes.',
      deficiency: 'Blossom-End Rot (dark sunken fruit tips) and terminal bud necrosis.',
      solution: 'Fortified Calcium Suspension / ORGANIC + Ca-Mg Liquid'
    },
    {
      nutrient: 'Magnesium (Mg)',
      role: 'Central atom in chlorophyll driving sustained photosynthesis across harvests.',
      deficiency: 'Interveinal chlorosis on older leaves during heavy fruit load.',
      solution: 'Magnesium Silicon Liquid / NPK Gel 10:10:50:2'
    },
    {
      nutrient: 'Zinc & Boron (Zn, B)',
      role: 'Auxin balance, pollen tube elongation, and uniform seed/fruit development.',
      deficiency: 'Shortened internodes, little-leaf distortion, and high flower abortion.',
      solution: 'Zinc + Boron Suspension Liquid / Boron Ethanolamine 10%'
    }
  ]
}

export const COMPANY_DIVISIONS = [
  {
    id: 'nutrition',
    number: '01',
    title: 'Vian Specialty Plant Nutrition',
    tagline: 'Pure Liquid Gels, Bio-Chelated Traces & FCO Biostimulants',
    desc: 'Formulating 150+ precision nutrient grades engineered for zero-clogging drip Nutrigation™, rapid foliar absorption, and low-EC rhizosphere safety.',
    photo: FARM_PHOTOS.mangoDrip,
    highlights: [
      'Chloride-free NPK liquid gels tailored to specific crop phenology',
      'FCO-certified seaweed, humic, and amino biostimulant complexes',
      'Batch-tested solubility and chelation stability for alkaline water'
    ]
  },
  {
    id: 'agronomy',
    number: '02',
    title: 'Vian Precision Agronomy & Field Advisory',
    tagline: 'Stage-Wise Crop Protocols Backed by Soil & Water Diagnostics',
    desc: 'Field agronomists partner directly with orchardists and vegetable growers to translate soil analysis into weekly Nutrigation™ schedules.',
    photo: FARM_PHOTOS.grapeInspection,
    highlights: [
      'Custom fertigation calendars for Pomegranate, Date Palm, Pepper & Melons',
      'On-farm canopy, inflorescence, and Brix quality monitoring',
      'Integrated physiological disorder prevention (BER, cracking, flower drop)'
    ]
  },
  {
    id: 'processing',
    number: '03',
    title: 'Vian Harvest Grading & Agro-Processing',
    tagline: 'Preserving Farm Quality from Orchard Crate to Cold Chain',
    desc: 'Supporting partner FPOs and commercial growers in post-harvest sorting, retail clamshell packing, and value-added spice and fruit processing.',
    photo: FARM_PHOTOS.datePackaging,
    highlights: [
      'Hygienic export-grade clamshell sorting for fresh Barhi dates & fruits',
      'Strict Brix, caliber, and residue compliance before dispatch',
      'Traceable block-level farm documentation across every harvest lot'
    ]
  },
  {
    id: 'exports',
    number: '04',
    title: 'Vian Global Supply & Export Network',
    tagline: 'Connecting Indian Farmers to Domestic & 30+ Global Corridors',
    desc: 'Cold-chain logistics and international trade partnerships delivering high-brix horticulture produce and agro formulations worldwide.',
    photo: FARM_PHOTOS.muskmelonHarvest,
    highlights: [
      'Direct mandi and international export corridor linkages',
      'Reliable dealer distribution across India’s key horticulture belts',
      'Consistent shelf-life resilience built from the root zone up'
    ]
  }
]

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Chloride-Free, 100% Plant-Available Purity',
    desc: 'Formulated without harmful sodium or excess chloride ballast so sensitive orchards, polyhouse vegetables, and drip lines remain salt-free.',
    photo: FARM_PHOTOS.tomatoClusters,
    stat: 'Zero Clogging & Low EC'
  },
  {
    number: '02',
    title: 'Synchronized Nutrient Use Efficiency (NUE)',
    desc: 'Delivering liquid NPK gels and organic carbon complexes directly to active feeder roots cuts nutrient leaching and maximizes uptake per rupee.',
    photo: FARM_PHOTOS.mangoDrip,
    stat: 'High Uptake Efficiency'
  },
  {
    number: '03',
    title: 'Protecting Blooms, Caliber & Skin Finish',
    desc: 'Targeted Boron, Calcium-Magnesium, and Potash ratios curb blossom drop, prevent Blossom-End Rot, and build export-ready skin luster.',
    photo: FARM_PHOTOS.muskmelonMulch,
    stat: 'Export-Grade Brix & Set'
  },
  {
    number: '04',
    title: 'Proven Across Diverse Indian Climate Belts',
    desc: 'Field-validated from arid Kutch date palms and Rajasthan pomegranates to Maharashtra vineyards and protected polyhouse strawberries.',
    photo: FARM_PHOTOS.datePalmClusters,
    stat: '36+ Field Proof Captures'
  }
]

export const COMPARISON_ROWS = [
  {
    factor: 'Nutrient Use Efficiency (NUE)',
    vian: 'Targeted root-zone delivery via Nutrigation™ minimizes leaching and fixation.',
    conventional: 'High volatilization, runoff, and soil phosphorus tie-up.'
  },
  {
    factor: 'Drip & Emitter Compatibility',
    vian: '100% flowable liquid gels & acid-buffered formulas keep laterals spotless.',
    conventional: 'Insoluble fillers clog micro-emitters and demand frequent flushing.'
  },
  {
    factor: 'Soil Salinity & Salt Index',
    vian: 'Chloride-free & sodium-free chemistry safe for salt-sensitive crops.',
    conventional: 'Accumulates chlorides and salts in root zone over seasons.'
  },
  {
    factor: 'Growth-Stage Precision',
    vian: 'Dedicated vegetative, flowering, calcium-set, and potash-ripening grades.',
    conventional: 'Generic blanket ratios mismatched to physiological crop demand.'
  },
  {
    factor: 'Produce Quality & Shelf Life',
    vian: 'Higher sugar Brix, thicker pericarp walls, and reduced cracking/BER.',
    conventional: 'Uneven sizing, softer rind, and shorter post-harvest window.'
  }
]
