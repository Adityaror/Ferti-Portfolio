// src/data/cropSolutionsData.js
// Vian Agro Science - Crop Solutions Knowledge Base & Phenological Protocols

export const CROPS_DATA = [
  {
    id: 'pomegranate',
    name: 'Pomegranate',
    hindiName: 'अनार (Dalimb)',
    botanicalName: 'Punica granatum',
    tagline: 'Precision Nutrition for Export-Quality Size, Weight & Ruby-Red Arils',
    category: 'Horticulture / Fruit Crops',
    image: '/pomegranate-orchard.jpg',
    floweringImage: '/pomegranate-flowering.jpg',
    season: 'Ambia / Mrig / Hasta Bahar',
    lifecycleDays: '150 - 180 Days from Defoliation',
    yieldPotential: '12 - 18 Tonnes / Acre',
    soilDetails: {
      idealType: 'Deep well-drained loamy, sandy-loam or medium black soils',
      phRange: '6.5 - 7.5 (Tolerant up to 8.2)',
      drainage: 'High - Strictly avoid waterlogging to prevent root asphyxia & wilt',
      organicCarbon: '> 0.6% recommended for optimal mycorrhizal activity',
      salinityTolerance: 'Moderately tolerant (EC < 1.5 dS/m)',
      pitPreparation:
        'Pits of 1m x 1m x 1m filled with 25-30 kg well-decomposed FYM, 1 kg Vian Organic DAP, 500g Neem cake, and 50g Trichoderma/Mycorrhiza.'
    },
    climate: {
      temperature: 'Optimal 25°C - 38°C during fruit growth; hot dry summer prevents fungal spots',
      rainfall: 'Low to moderate (500 - 700 mm); sensitive to excess moisture during fruit maturity',
      sunlight: 'Full direct sunlight (minimum 7-8 hours daily for vibrant pigmentation)'
    },
    howToGrow: [
      {
        step: '1. Bahar Treatment & Rest Period',
        desc: 'Withhold irrigation for 35-45 days prior to flowering to induce flower bud dormancy and stress triggering. Defoliate chemically or manually as per local climate.'
      },
      {
        step: '2. Root Awakening & Basal Drenching',
        desc: 'Re-irrigate lightly and apply Vian Root Activation Bio-Complex (Humic + Fulvic + Organic DAP) to activate white feeding roots rapidly.'
      },
      {
        step: '3. Floral Induction & Bud Differentiation',
        desc: 'Promote dominant bisexual/hermaphrodite (female) flowers using high Phosphorus-Potassium-Boron nutrition (Vian PKB 35:30:08) while restricting excessive vegetative flush.'
      },
      {
        step: '4. Fruit Setting & Calyx Hygiene',
        desc: 'Ensure 80%+ flower-to-fruit transformation with Vian Organic NPK 03:50:50 and Calcium-Boron foliar sprays to eliminate flower drop and calyx drying.'
      },
      {
        step: '5. Cell Division & Fruit Sizing',
        desc: 'Feed balanced emulsion gel (NPK 25:25:25) combined with micronutrient cocktails to accelerate cell expansion and rind elasticity.'
      },
      {
        step: '6. Color Development, Brix & Sugar Translocation',
        desc: 'Switch to zero-nitrogen high-potassium nutrition (NPK Liquid Gel 10:10:50:2 & 00:00:50) for deep ruby red arils and rich gloss.'
      },
      {
        step: '7. Stress Mitigation & Anti-Cracking Management',
        desc: 'Maintain uniform soil moisture through drip. Apply Fortified Calcium-Boron-Silicon to prevent fruit splitting during sudden rain or temperature spikes.'
      }
    ],
    growthStages: [
      {
        id: 'stage-1',
        title: 'Pruning & Root Flush Stage',
        days: 'Day 0 - 15',
        focus: 'White Root Development & Soil Rejuvenation',
        summary:
          'After stress period, waking up dormant feeder roots is critical. Healthy white root hairs absorb 85% of early vegetative inputs.',
        problems: ['Dormant root system', 'Soil salinity shocks', 'Slow shoot emergence'],
        vianSolutions: [
          {
            product: 'Humic & Fulvic Acid (29%) Liquid',
            type: 'Biostimulant / Soil Rejuvenator',
            method: 'Drip Fertigation',
            dosage: '1 - 2 Litre / Acre',
            benefit: 'Activates rhizosphere microbes, enhances CEC, stimulates 3x more fibrous white roots.'
          },
          {
            product: 'ORGANIC + DAP Liquid 18:46:00',
            type: 'Organic + NPK Liquid Gel',
            method: 'Drip Fertigation',
            dosage: '2 - 3 Litre / Acre',
            benefit: 'High organic bio-phosphorus sparks rapid cell division in new root tips.'
          },
          {
            product: 'Mix Micronutrient with EDTA Mixer',
            type: 'Chelated Micronutrient',
            method: 'Foliar Spray',
            dosage: '2.5 ml / Litre of water',
            benefit: 'Overcomes micro deficiencies instantly as buds begin to swell.'
          }
        ]
      },
      {
        id: 'stage-2',
        title: 'Vegetative & Canopy Development',
        days: 'Day 15 - 35',
        focus: 'Photosynthetic Foliage & Sturdy Branching',
        summary:
          'Dense healthy dark-green leaves provide the photosynthetic factory to nourish upcoming fruit load.',
        problems: ['Pale yellow leaves', 'Slow branch girth development', 'Interveinal chlorosis'],
        vianSolutions: [
          {
            product: 'NPK Liquid Gel 19:19:19',
            type: 'Balanced Soluble Gel',
            method: 'Drip Fertigation',
            dosage: '2.5 Litre / Acre',
            benefit: 'Balanced 1:1:1 nitrogen-phosphorus-potassium gel fuels thick healthy shoot growth.'
          },
          {
            product: 'Zinc Oxide Suspension (39.5% Zn)',
            type: 'Concentrated Micronutrient',
            method: 'Foliar Spray',
            dosage: '1.5 - 2 ml / Litre',
            benefit: 'Stimulates native auxin synthesis for longer inter-nodes and wider leaf lamina.'
          },
          {
            product: 'Amino Acid 2% Liquid Bio-stimulant',
            type: 'Stress Recovery & Protein Building',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Accelerates chlorophyll accumulation and prevents vegetative heat stress.'
          }
        ]
      },
      {
        id: 'stage-3',
        title: 'Bahar Flower Initiation & Bud Differentiation',
        days: 'Day 35 - 55',
        focus: 'Female Hermaphrodite Flower Formation & Drop Prevention',
        summary:
          'The most critical phase in pomegranate! Low hermaphrodite flower ratio leads to crop failure. Balanced P, K, and Boron ensure plump, viable female flowers.',
        problems: ['Excessive male flowers', 'Flower drop at bud stage', 'Weak flower stalks'],
        vianSolutions: [
          {
            product: 'PKB Liquid Gel 35:30:08',
            type: 'Specialized Emulsion Fertilizer',
            method: 'Drip Fertigation & Foliar',
            dosage: 'Drip: 2.5 L/Acre | Spray: 2.5 ml/L',
            benefit: 'High Phosphorus & Potassium with active Boron drives floral bud differentiation and prevents bud abscission.'
          },
          {
            product: 'Boron Ethanolamine 10% Liquid',
            type: 'Bio-Available Boron Formulation',
            method: 'Foliar Spray',
            dosage: '1.5 ml / Litre',
            benefit: 'Ensures strong pollen tube germination and stigma receptivity.'
          },
          {
            product: 'Seaweed (Sargassum) 10% Liquid',
            type: 'FCO Certified Biostimulant',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Provides natural cytokinins & betaines to boost flower retention by 40%.'
          }
        ]
      },
      {
        id: 'stage-4',
        title: 'Fruit Setting & Pea Stage',
        days: 'Day 55 - 75',
        focus: 'Maximum Fruit Conversion & Calyx Health',
        summary:
          'Converting pollinated flowers into firm, spherical pea-sized fruitlets with strong calyxes resistant to pin-hole borers and drying.',
        problems: ['Fruitlet drop', 'Dry blackened calyx cup', 'Poor initial fruit hold'],
        vianSolutions: [
          {
            product: 'ORGANIC + NPK Liquid Gel 03:50:50',
            type: 'Ultra-High P-K Organic Complex',
            method: 'Drip Fertigation',
            dosage: '2 - 3 Litre / Acre',
            benefit: 'Supplies concentrated energy molecules to seal fruitlet connection to branch.'
          },
          {
            product: 'Calcium + Boron Liquid Suspension',
            type: 'Dual Secondary & Trace Formula',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Strengthens middle lamella cell walls in developing fruit calyx.'
          }
        ]
      },
      {
        id: 'stage-5',
        title: 'Fruit Sizing & Cell Expansion (Lemon to Walnut)',
        days: 'Day 75 - 110',
        focus: 'Rapid Fruit Weight & Rind Elasticity',
        summary:
          'Fruit expands rapidly in volume. Proper potassium and secondary elements prevent rind rigidity, setting the foundation for 350g+ export fruits.',
        problems: ['Stunted fruit growth', 'Hard rind', 'Micro-cracking on rind skin'],
        vianSolutions: [
          {
            product: 'NPK Liquid Gel 25:25:25',
            type: 'Emulsion Liquid Fertilizer',
            method: 'Drip Fertigation',
            dosage: '3 Litre / Acre (Every 10 days)',
            benefit: 'Uniform nutrient delivery supporting both foliage health and expanding fruit volume.'
          },
          {
            product: 'Magnesium Silicon Liquid',
            type: 'Cell Fortifier',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Silicon deposits in epidermal cells, making the rind flexible and tough against chewing pests.'
          },
          {
            product: 'Protein Hydrolysate 16.9% Liquid',
            type: 'Hydrolyzed Amino Peptide Chain',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Direct organic nitrogen nourishment without vegetative surge.'
          }
        ]
      },
      {
        id: 'stage-6',
        title: 'Aril Development, Color & Brix Boost',
        days: 'Day 110 - 150',
        focus: 'Deep Ruby Red Aril Coloration & High Sugar (Brix 16+)',
        summary:
          'Translocation of photosynthates into fruit arils. Zero nitrogen prevents vegetative flushing while massive potassium and calcium enhance pigment & shelf life.',
        problems: ['Pale pink arils', 'Low sweetness/acidity ratio', 'Sunscald on exposed skin'],
        vianSolutions: [
          {
            product: 'NPK Liquid Gel 10:10:50:2',
            type: 'High Potassium + Boron Gel',
            method: 'Drip Fertigation',
            dosage: '3 - 4 Litre / Acre',
            benefit: 'Massive potassium drives sugar accumulation, juice filling, and heavy fruit weight.'
          },
          {
            product: 'NPK Liquid Gel 00:00:50',
            type: 'Zero-Nitrogen Potash Gel',
            method: 'Drip & Foliar Spray',
            dosage: 'Spray: 3 - 4 g/L | Drip: 2.5 L/Acre',
            benefit: 'Triggers anthocyanin synthesis for deep ruby red skin and aril brilliance.'
          },
          {
            product: 'Fortified Calcium Suspension',
            type: 'High Concentration Calcium',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Improves skin gloss and increases post-harvest cold storage life by 25+ days.'
          }
        ]
      },
      {
        id: 'stage-7',
        title: 'Stress Mitigation & Anti-Cracking Management',
        days: 'Throughout Growth, Peak at 120+ Days',
        focus: 'Prevent Fruit Splitting, Sunburn & Heat Stress',
        summary:
          'Fruit cracking is the biggest nightmare of pomegranate farmers, causing 30-50% economic loss. Vian calcium-boron-silicon protocol guarantees intact, crack-free fruits.',
        problems: ['Fruit splitting after rain', 'Sunburn spots on fruit surface', 'Internal aril breakdown'],
        vianSolutions: [
          {
            product: 'Calcium + Boron Liquid Suspension',
            type: 'Elastic Rind Reinforcer',
            method: 'Foliar Spray',
            dosage: '2.5 ml / Litre (Repeat every 12 days)',
            benefit: 'Maintains elasticity of pomegranate pericarp so it expands smoothly with aril growth.'
          },
          {
            product: 'Ascophyllum nodosum 15% Liquid',
            type: 'Cold-Extracted Marine Biostimulant',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Provides natural osmoprotectants that stop moisture stress shock.'
          },
          {
            product: 'Super Phosphoric Acid 70% Liquid',
            type: 'Soil Drip Buffer & Nutrient Mobilizer',
            method: 'Drip Fertigation',
            dosage: '1.5 Litre / Acre',
            benefit: 'Clears drip dripper clogging and lowers rhizosphere pH for instant nutrient mobilization.'
          }
        ]
      },
      {
        id: 'stage-8',
        title: 'Post-Harvest Orchard Rejuvenation',
        days: 'Post Harvest (Day 180+)',
        focus: 'Replenishing Tree Reserves for Next Bahar',
        summary:
          'Heavy bearing exhausts orchard trees. Immediate post-harvest fertilization restores carbohydrate reserves and primes buds for the subsequent flowering cycle.',
        problems: ['Branch dieback', 'Nutrient depletion', 'Weak root system for next cycle'],
        vianSolutions: [
          {
            product: 'ORGANIC + Calcium - Magnesium Liquid',
            type: 'Secondary Macro Nutrient Restorer',
            method: 'Drip Fertigation',
            dosage: '2.5 Litre / Acre',
            benefit: 'Strengthens woody trunks, scaffolds, and root bark tissues.'
          },
          {
            product: 'Liquid Urea N-44',
            type: 'Controlled Release Liquid Nitrogen',
            method: 'Drip Fertigation',
            dosage: '2 Litre / Acre',
            benefit: 'Maintains basal foliage without unwanted flush.'
          }
        ]
      }
    ],
    fullScheduleTable: [
      {
        stage: 'Stage 01: Pruning to Sprouting',
        timing: 'Day 0 - 15',
        soilDrip: 'Humic & Fulvic Acid 29% (1.5 L) + Organic DAP (2.5 L)',
        foliarSpray: 'Mix Micronutrient with EDTA (2.5 ml/L)',
        purpose: 'Activate white feeder roots and detoxify soil'
      },
      {
        stage: 'Stage 02: Early Vegetative Growth',
        timing: 'Day 16 - 35',
        soilDrip: 'NPK Liquid Gel 19:19:19 (2.5 L/Acre)',
        foliarSpray: 'Zinc Oxide 39.5% (2 ml/L) + Amino Acid 2% (2 ml/L)',
        purpose: 'Leaf area expansion and active chlorophyll synthesis'
      },
      {
        stage: 'Stage 03: Bahar Flower Initiation',
        timing: 'Day 36 - 55',
        soilDrip: 'PKB Liquid Gel 35:30:08 (2.5 L/Acre)',
        foliarSpray: 'Boron Ethanolamine 10% (1.5 ml/L) + Seaweed 10% (2 ml/L)',
        purpose: 'Drive female hermaphrodite flower ratio & stop drop'
      },
      {
        stage: 'Stage 04: Fruit Setting (Pea Size)',
        timing: 'Day 56 - 75',
        soilDrip: 'Organic NPK Gel 03:50:50 (2.5 L/Acre)',
        foliarSpray: 'Calcium + Boron Liquid Suspension (2 ml/L)',
        purpose: 'Strengthen fruitlet hold and protect calyx cups'
      },
      {
        stage: 'Stage 05: Fruit Sizing & Cell Growth',
        timing: 'Day 76 - 110',
        soilDrip: 'NPK Liquid Gel 25:25:25 (3 L/Acre alternating with Organic DAP)',
        foliarSpray: 'Magnesium Silicon (2 ml/L) + Protein Hydrolysate (2 ml/L)',
        purpose: 'Fast fruit enlargement and rind cell wall elasticity'
      },
      {
        stage: 'Stage 06: Aril Development & Sizing',
        timing: 'Day 111 - 135',
        soilDrip: 'NPK Liquid Gel 10:10:50:2 (3.5 L/Acre)',
        foliarSpray: 'Fortified Calcium Suspension (2 ml/L)',
        purpose: 'Juice accumulation, aril expansion & weight boost'
      },
      {
        stage: 'Stage 07: Color, Brix & Maturity',
        timing: 'Day 136 - 165',
        soilDrip: 'NPK Liquid Gel 00:00:50 (3 L/Acre)',
        foliarSpray: 'Ascophyllum nodosum 15% (2 ml/L) + NPK 00:00:50 (3 g/L)',
        purpose: 'Ruby-red pericarp gloss, sugar sweetening & crack resistance'
      },
      {
        stage: 'Stage 08: Post Harvest Rest',
        timing: 'Day 166 - 180+',
        soilDrip: 'Organic Ca-Mg Liquid (2.5 L) + Liquid Urea N-44 (2 L)',
        foliarSpray: 'Mix Micronutrients EDTA (2 ml/L)',
        purpose: 'Replenish woody tissue reserves for next season'
      }
    ],
    faqs: [
      {
        q: 'How to control severe pomegranate fruit cracking during monsoons?',
        a: 'Fruit cracking occurs when internal arils absorb water faster than the pericarp (rind) can expand. Apply Vian Calcium + Boron Suspension foliar spray (2.5 ml/L) combined with Magnesium Silicon (2 ml/L) every 10-12 days from day 75 onwards. Maintain consistent drip irrigation rather than fluctuating moisture.'
      },
      {
        q: 'Which Bahar is best for pomegranate cultivation?',
        a: 'In Maharashtra, Karnataka, and Gujarat, Mrig Bahar (June-July flowering) suits rainfed belts, while Hasta Bahar (Sept-Oct flowering) brings premium export pricing in March-April. Ambia Bahar (Jan-Feb flowering) requires abundant guaranteed summer irrigation.'
      },
      {
        q: 'Why use Vian Liquid Gels instead of regular dry water-soluble fertilizers?',
        a: 'Traditional dry 19:19:19 or 00:52:34 has low nutrient use efficiency (20-30%) due to leaching and volatilization. Vian emulsion-based liquid gels boast 85-90% nutrient absorption, zero leaf scorch, perfectly chelated trace elements, and lower application dosage.'
      }
    ]
  },
  {
    id: 'grapes',
    name: 'Grapes',
    hindiName: 'अंगूर (Draksh)',
    botanicalName: 'Vitis vinifera',
    tagline: 'Export Grade Berry Elongation, Uniform Bunch Architecture & High Brix',
    category: 'Horticulture / Vineyards',
    image: '/grape-vineyard.jpg',
    floweringImage: '/grape-vineyard.jpg',
    season: 'October Foundation & Forward Pruning',
    lifecycleDays: '120 - 145 Days',
    yieldPotential: '14 - 20 Tonnes / Acre',
    soilDetails: {
      idealType: 'Deep well-aerated sandy loam, red gravelly loam, or well-drained alluvial',
      phRange: '6.5 - 7.8',
      drainage: 'High - roots cannot tolerate stagnation; raised beds required',
      organicCarbon: '> 0.7%',
      salinityTolerance: 'Sensitive to salinity (EC strictly < 1.0 dS/m)',
      pitPreparation: 'Trench system (1m deep, 1m wide) loaded with green manure, FYM, single super phosphate, and humic complex.'
    },
    climate: {
      temperature: '15°C - 35°C; clear dry sunny days during berry ripening',
      rainfall: 'Dry period essential during flowering and harvest to avoid Downy/Powdery mildew',
      sunlight: 'Abundant open canopy sunlight for uniform bunch coloration'
    },
    howToGrow: [
      {
        step: '1. Foundation & Fruit Pruning',
        desc: 'Execute forward pruning (October) leaving 4-6 buds per cane based on cane diameter and bud fruitfulness.'
      },
      {
        step: '2. Bud Sprouting & Cane Uniformity',
        desc: 'Apply Vian Humic & Fulvic acid 29% and balanced liquid gel to ensure simultaneous, uniform bud break across the trellis.'
      },
      {
        step: '3. Pre-Bloom Inflorescence Elongation',
        desc: 'Promote cluster stretching and rachis elongation with Vian Seaweed Extract and Amino acid liquids.'
      },
      {
        step: '4. Berry Set & Calyptra Fall',
        desc: 'Eliminate flower shattering using Vian PKB 35:30:08 and Boron Ethanolamine 10%.'
      },
      {
        step: '5. Berry Sizing (4mm, 8mm, 12mm)',
        desc: 'Targeted dip and drip nutrition with NPK Liquid Gel 25:25:25 and Calcium-Boron for crisp texture and 18mm+ diameter.'
      },
      {
        step: '6. Veraison (Color Break) & Sugar Accumulation',
        desc: 'Shift to zero nitrogen NPK Liquid Gel 00:00:50 and Potassium Suspension for uniform berry color and 18-20° Brix.'
      }
    ],
    growthStages: [
      {
        id: 'grapes-s1',
        title: 'Pruning & Bud Sprouting',
        days: 'Day 0 - 20',
        focus: 'Uniform Bud Break & Vigorous Shoot Growth',
        summary: 'Synchronized bud break across all cordons prevents shoot dominance and guarantees uniform bunch flowering.',
        problems: ['Blind buds', 'Uneven sprouting', 'Weak early shoot vigor'],
        vianSolutions: [
          {
            product: 'Humic & Fulvic Acid (29%) Liquid',
            type: 'Rhizosphere Activator',
            method: 'Drip Fertigation',
            dosage: '2 Litre / Acre',
            benefit: 'Activates feeder roots to push stored carbohydrates rapidly to dormant buds.'
          },
          {
            product: 'NPK Liquid 24:24:00',
            type: 'Liquid Nitrogen-Phosphate Formula',
            method: 'Drip Fertigation',
            dosage: '2.5 Litre / Acre',
            benefit: 'Provides fast-acting phosphorus and nitrogen for rapid shoot elongation.'
          }
        ]
      },
      {
        id: 'grapes-s2',
        title: 'Pre-Bloom & Cluster Elongation',
        days: 'Day 20 - 45',
        focus: 'Rachis Stretching & Loose Bunch Architecture',
        summary: 'Long, loose clusters allow good air circulation, minimizing fungal rot and eliminating manual thinning labor.',
        problems: ['Compact tight clusters', 'Poor rachis elongation', 'Uneven flower development'],
        vianSolutions: [
          {
            product: 'Seaweed (Sargassum) 10% Liquid',
            type: 'Natural Growth Promoter',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Natural gibberellin-like action stretches cluster rachis naturally.'
          },
          {
            product: 'Zinc Oxide Suspension (39.5% Zn)',
            type: 'Micronutrient Catalyst',
            method: 'Foliar Spray',
            dosage: '1.5 ml / Litre',
            benefit: 'Aids internode elongation and healthy pollen grain formation.'
          }
        ]
      },
      {
        id: 'grapes-s3',
        title: 'Berry Set & Berry Sizing (4mm - 12mm)',
        days: 'Day 45 - 85',
        focus: 'Crisp Flesh, Berry Diameter & Pedicel Grip',
        summary: 'Applying targeted secondary calcium and potassium gel produces crunchy, large export-grade table berries.',
        problems: ['Berry dropping', 'Water berries', 'Rind weakness / split'],
        vianSolutions: [
          {
            product: 'NPK Liquid Gel 12:32:16',
            type: 'Phosphorus-Rich Gel Formulation',
            method: 'Drip Fertigation',
            dosage: '3 Litre / Acre',
            benefit: 'Sustained cell division in young berry flesh.'
          },
          {
            product: 'Calcium + Boron Liquid Suspension',
            type: 'Flesh Cell Wall Fortifier',
            method: 'Foliar Spray & Bunch Dip',
            dosage: '2 ml / Litre',
            benefit: 'Strengthens berry attachment pedicel, ending post-harvest berry shatter.'
          }
        ]
      },
      {
        id: 'grapes-s4',
        title: 'Veraison, Color Break & Brix 18°+',
        days: 'Day 85 - 130',
        focus: 'Uniform Color, Berry Sweetness & Shelf Life',
        summary: 'Zero-nitrogen high potash translocates natural sugars, giving Thompson Seedless glowing translucent amber and Sharad/Flames rich purple-black luster.',
        problems: ['Uneven bunch coloring', 'Low sugar brix', 'Soft berry texture'],
        vianSolutions: [
          {
            product: 'NPK Liquid Gel 00:00:50',
            type: 'Ultra Potash Gel',
            method: 'Drip Fertigation',
            dosage: '3.5 Litre / Acre',
            benefit: 'Maximizes sugar accumulation to reach 18-20° Brix rapidly.'
          },
          {
            product: 'Ascophyllum nodosum 15% Liquid',
            type: 'Marine Osmoprotectant',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Protects bunch berries against sunscald and dry winds.'
          }
        ]
      }
    ],
    fullScheduleTable: [
      {
        stage: 'Stage 01: Sprouting to Shoot Growth',
        timing: 'Day 1 - 25',
        soilDrip: 'Humic & Fulvic Acid 29% (2 L) + NPK Liquid 24:24:00 (2.5 L)',
        foliarSpray: 'Mix Micronutrients EDTA (2 ml/L)',
        purpose: 'Uniform bud break and vigorous green shoots'
      },
      {
        stage: 'Stage 02: Pre-Bloom & Inflorescence',
        timing: 'Day 26 - 45',
        soilDrip: 'PKB Liquid Gel 35:30:08 (2.5 L/Acre)',
        foliarSpray: 'Seaweed Extract (2 ml/L) + Boron 10% (1.5 ml/L)',
        purpose: 'Cluster stretching and tight calyptra shedding'
      },
      {
        stage: 'Stage 03: Berry Sizing (4 - 12mm)',
        timing: 'Day 46 - 85',
        soilDrip: 'NPK Liquid Gel 25:25:25 (3 L/Acre)',
        foliarSpray: 'Calcium + Boron Suspension (2 ml/L) + Protein Hydrolysate (2 ml/L)',
        purpose: 'Crisp flesh, export size diameter and strong pedicel'
      },
      {
        stage: 'Stage 04: Veraison & Ripening',
        timing: 'Day 86 - 125+',
        soilDrip: 'NPK Liquid Gel 00:00:50 (3.5 L) + NPK 10:10:50:2 (2.5 L)',
        foliarSpray: 'Ascophyllum nodosum 15% (2 ml/L)',
        purpose: 'Color uniformity, 18-20° Brix sweetness and export storage longevity'
      }
    ],
    faqs: [
      {
        q: 'How to prevent berry dropping (shatter) during harvest & transit?',
        a: 'Berry drop occurs due to weak pedicel tissue and calcium deficiency. Apply Vian Calcium + Boron Liquid Suspension at 6-8mm berry stage and repeat at veraison. Avoid excess free nitrogen during ripening.'
      },
      {
        q: 'How to increase grape bunch berry size without chemical PGR overuse?',
        a: 'Integrate Vian Seaweed Liquid (2 ml/L) at pre-bloom for cluster elongation, followed by Vian NPK Liquid Gel 12:32:16 and Calcium Boron at 4mm and 8mm stage for natural cellular expansion.'
      }
    ]
  },
  {
    id: 'banana',
    name: 'Banana',
    hindiName: 'केला (Kela)',
    botanicalName: 'Musa acuminata',
    tagline: 'Heavy Bunch Weight, Uniform Hand Caliber & Fast Pseudostem Girth',
    category: 'Horticulture / Fruit Crops',
    image: '/pomegranate-orchard.jpg',
    floweringImage: '/pomegranate-flowering.jpg',
    season: 'Year-Round (Tissue Culture Grand Naine)',
    lifecycleDays: '300 - 340 Days',
    yieldPotential: '35 - 45 Tonnes / Acre',
    soilDetails: {
      idealType: 'Deep fertile rich loamy soil with high organic matter',
      phRange: '6.0 - 7.5',
      drainage: 'Excellent - water stagnation invites Panama wilt and root rot',
      organicCarbon: '> 0.8%',
      salinityTolerance: 'Sensitive (EC < 1.0 dS/m)',
      pitPreparation: 'Pit 0.6m x 0.6m x 0.6m with 15 kg compost, 250g Vian Organic DAP, and 50g neem cake.'
    },
    climate: {
      temperature: 'Optimal 26°C - 35°C; sensitive to frost and hot dry winds',
      rainfall: 'High water requirement (1500 - 2000 mm distributed or precision drip)',
      sunlight: 'Abundant warm tropical sunlight'
    },
    howToGrow: [
      {
        step: '1. Planting & Root Strike',
        desc: 'Plant disease-free hardened tissue culture plantlets. Drench with Vian Humic & Organic DAP for rapid root strike.'
      },
      {
        step: '2. Grand Vegetative Stage (Month 2 - 5)',
        desc: 'Drive rapid leaf emergence (producing 30-35 functional leaves) using Vian NPK Liquid Gel 19:19:19 and Liquid Urea N-44.'
      },
      {
        step: '3. Shooting & Inflorescence Emergence (Month 7 - 8)',
        desc: 'Transition into bunch emergence with high Phosphorus-Potassium-Boron (PKB 35:30:08).'
      },
      {
        step: '4. Bunch Development & Finger Filling (Month 9 - 11)',
        desc: 'Feed heavy potassium (NPK Liquid Gel 10:10:50:2) to maximize finger length, uniform curve, and hand bunch weight.'
      }
    ],
    growthStages: [
      {
        id: 'ban-s1',
        title: 'Establishment & Early Vegetative',
        days: 'Month 1 - 3',
        focus: 'Anchoring Roots & Vigorous Pseudostem Girth',
        summary: 'Heavy banana bunches require a stout pseudostem base supported by expansive lateral roots.',
        problems: ['Transplant shock', 'Slow leaf unfurling', 'Weak trunk base'],
        vianSolutions: [
          {
            product: 'Humic & Fulvic Acid (29%) Liquid',
            type: 'Root Inoculant',
            method: 'Drip / Drenching',
            dosage: '2 Litre / Acre',
            benefit: 'Overcomes tissue culture transplant shock and quadruples root mass.'
          },
          {
            product: 'ORGANIC + DAP Liquid 18:46:00',
            type: 'Bio-Organic Phosphorus',
            method: 'Drip Fertigation',
            dosage: '3 Litre / Acre',
            benefit: 'Strengthens corm structure and initiates rapid leaf unfurling.'
          }
        ]
      },
      {
        id: 'ban-s2',
        title: 'Shooting & Bunch Inflorescence',
        days: 'Month 6 - 8',
        focus: 'Long Clean Inflorescence & Maximum Hand Count',
        summary: 'More hands per bunch translates to 35-40 kg individual bunch weights.',
        problems: ['Choking of bunch in throat', 'Fewer hands per bunch', 'Curved or deformed fingers'],
        vianSolutions: [
          {
            product: 'PKB Liquid Gel 35:30:08',
            type: 'Inflorescence Initiator',
            method: 'Drip Fertigation',
            dosage: '3.5 Litre / Acre',
            benefit: 'Facilitates smooth emergence of bunch without neck choke.'
          },
          {
            product: 'Boron Ethanolamine 10% Liquid',
            type: 'Finger Structuring',
            method: 'Foliar Spray',
            dosage: '1.5 ml / Litre',
            benefit: 'Ensures straight, uniform fingers and complete tip development.'
          }
        ]
      },
      {
        id: 'ban-s3',
        title: 'Finger Filling & Bunch Weight',
        days: 'Month 9 - 11',
        focus: 'Fruit Caliber, Pulp Density & Finger Length (8+ inches)',
        summary: 'Potassium is the lifeblood of banana. Applying Vian 10:10:50:2 ensures uniform finger filling from top to bottom hand.',
        problems: ['Immature bottom fingers', 'Thin finger skin prone to transit bruising', 'Low bunch weight'],
        vianSolutions: [
          {
            product: 'NPK Liquid Gel 10:10:50:2',
            type: 'High Potassium + Boron',
            method: 'Drip Fertigation',
            dosage: '4 Litre / Acre (Fortnightly)',
            benefit: 'Translocates high starch into pulp, adding 6-8 kg extra weight per bunch.'
          },
          {
            product: 'Calcium + Boron Liquid Suspension',
            type: 'Rind Thickener',
            method: 'Bunch Spray',
            dosage: '2.5 ml / Litre',
            benefit: 'Toughens peel against handling friction, extending export shelf life.'
          }
        ]
      }
    ],
    fullScheduleTable: [
      {
        stage: 'Stage 01: Transplanting to Month 3',
        timing: 'Days 1 - 90',
        soilDrip: 'Humic & Fulvic Acid (2 L) + Organic DAP (3 L/Acre)',
        foliarSpray: 'Mix Micronutrients EDTA (2 ml/L)',
        purpose: 'Deep root anchorage and robust pseudostem'
      },
      {
        stage: 'Stage 02: Grand Growth (Month 4 - 6)',
        timing: 'Days 91 - 180',
        soilDrip: 'NPK Liquid Gel 19:19:19 (3 L) + Liquid Urea N-44 (2 L)',
        foliarSpray: 'Amino Acid 2% (2 ml/L) + Zinc Oxide 39.5% (1.5 ml/L)',
        purpose: 'Rapid emergence of 30+ large functional leaves'
      },
      {
        stage: 'Stage 03: Shooting & Inflorescence (Month 7 - 8)',
        timing: 'Days 181 - 240',
        soilDrip: 'PKB Liquid Gel 35:30:08 (3.5 L/Acre)',
        foliarSpray: 'Boron Ethanolamine 10% (1.5 ml/L)',
        purpose: 'Smooth bunch emergence and high hand count'
      },
      {
        stage: 'Stage 04: Finger Filling & Harvest (Month 9 - 11)',
        timing: 'Days 241 - 330',
        soilDrip: 'NPK Liquid Gel 10:10:50:2 (4 L/Acre)',
        foliarSpray: 'Calcium + Boron Suspension (2.5 ml/L on bunch)',
        purpose: 'Export-grade caliber, dense pulp and heavy bunch weight'
      }
    ],
    faqs: [
      {
        q: 'How to increase individual banana bunch weight to 35-40 kg?',
        a: 'Maintain 12-14 green leaves at shooting. Drip-feed Vian PKB 35:30:08 at shooting stage, followed by bi-weekly fertigation of Vian NPK Liquid Gel 10:10:50:2 until 15 days before harvest.'
      }
    ]
  },
  {
    id: 'cotton',
    name: 'Cotton',
    hindiName: 'कपास (Kapas)',
    botanicalName: 'Gossypium hirsutum',
    tagline: 'Maximum Square Retention, Heavy Boll Weight & Premium Fiber Micronaire',
    category: 'Cash Crops / Industrial',
    image: '/pomegranate-orchard.jpg',
    floweringImage: '/pomegranate-flowering.jpg',
    season: 'Kharif (June to December)',
    lifecycleDays: '150 - 180 Days',
    yieldPotential: '14 - 18 Quintals / Acre',
    soilDetails: {
      idealType: 'Deep black cotton soils (Vertisols) or deep well-drained loams',
      phRange: '6.5 - 8.2',
      drainage: 'Good internal drainage; avoids prolonged surface waterlogging',
      organicCarbon: '> 0.5%',
      salinityTolerance: 'Moderately tolerant (EC up to 2.5 dS/m)',
      pitPreparation: 'Deep summer ploughing followed by ridge and furrow preparation.'
    },
    climate: {
      temperature: 'Warm climate (21°C - 35°C); requires hot sunny weather during boll opening',
      rainfall: 'Moderate (600 - 850 mm); dry sunny conditions essential during harvesting',
      sunlight: 'High solar radiation for square development'
    },
    howToGrow: [
      {
        step: '1. Sowing & Emergence',
        desc: 'Sow treated seeds on ridges. Apply basal organic bio-nutrition to establish deep taproot.'
      },
      {
        step: '2. Square Formation (35-45 DAS)',
        desc: 'Stop square shedding caused by temperature swings using Vian Boron and Amino acids.'
      },
      {
        step: '3. Peak Flowering & Boll Setting (55-80 DAS)',
        desc: 'Supply balanced Phosphorus-Potash nutrition (PKB 35:30:08) to set maximum bolls per sympodial branch.'
      },
      {
        step: '4. Boll Development & Bursting (90-130 DAS)',
        desc: 'Feed high potassium (NPK Liquid Gel 00:00:50) to prevent internal boll rotting and maximize lint strength.'
      }
    ],
    growthStages: [
      {
        id: 'cot-s1',
        title: 'Square Initiation & Anti-Shedding',
        days: 'Day 35 - 55',
        focus: 'Retaining Early Squares & Sympodial Branching',
        summary: 'Every dropped square directly reduces final yield by 3-4 grams. Vian anti-shedding spray halts square abortion.',
        problems: ['Square dropping', 'Excessive vegetative monopodial flush', 'Aphid & jassid suckling stress'],
        vianSolutions: [
          {
            product: 'PKB Liquid Gel 35:30:08',
            type: 'Floral Energy Fertilizer',
            method: 'Foliar Spray & Fertigation',
            dosage: 'Spray: 2.5 ml/L | Drip: 2 L/Acre',
            benefit: 'Channels tree sap towards reproductive squares instead of unproductive wild foliage.'
          },
          {
            product: 'Boron Ethanolamine 10% Liquid',
            type: 'Anti-Abscission Agent',
            method: 'Foliar Spray',
            dosage: '1.5 ml / Litre',
            benefit: 'Prevents formation of abscission layer in square stalks.'
          }
        ]
      },
      {
        id: 'cot-s2',
        title: 'Peak Boll Formation & Weight Gain',
        days: 'Day 65 - 110',
        focus: 'Heavy Bolls, Uniform Opening & Fiber Strength',
        summary: 'Large bolls with dense seed cotton weight create bumper harvests.',
        problems: ['Small light bolls', 'Premature leaf reddening (Lalya rog)', 'Parawilt under heat'],
        vianSolutions: [
          {
            product: 'NPK Liquid Gel 10:10:50:2',
            type: 'Potassium + Boron Gel',
            method: 'Drip / Foliar Spray',
            dosage: 'Drip: 2.5 L/Acre | Spray: 3 ml/L',
            benefit: 'Eliminates potassium deficiency leaf reddening (Lalya) and boosts boll weight by 15-20%.'
          },
          {
            product: 'Magnesium Silicon Liquid',
            type: 'Chlorophyll Restorer',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Keeps foliage photosynthetic till late harvest flush.'
          }
        ]
      }
    ],
    fullScheduleTable: [
      {
        stage: 'Stage 01: Seedling to Early Growth',
        timing: 'Day 15 - 35',
        soilDrip: 'Humic & Fulvic Acid (1.5 L) + Organic DAP (2 L/Acre)',
        foliarSpray: 'Zinc Oxide 39.5% (1.5 ml/L)',
        purpose: 'Deep taproot penetration and early vigor'
      },
      {
        stage: 'Stage 02: Square Initiation',
        timing: 'Day 36 - 55',
        soilDrip: 'PKB Liquid Gel 35:30:08 (2 L/Acre)',
        foliarSpray: 'Boron 10% (1.5 ml/L) + Amino Acid 2% (2 ml/L)',
        purpose: 'Stop square dropping and stimulate sympodial nodes'
      },
      {
        stage: 'Stage 03: Peak Flowering & Boll Setting',
        timing: 'Day 56 - 90',
        soilDrip: 'Organic NPK Gel 03:50:50 (2 L/Acre)',
        foliarSpray: 'Calcium + Boron Suspension (2 ml/L)',
        purpose: 'Max boll setting and insect stress resilience'
      },
      {
        stage: 'Stage 04: Boll Sizing & Fluffing',
        timing: 'Day 91 - 140',
        soilDrip: 'NPK Liquid Gel 10:10:50:2 (2.5 L/Acre)',
        foliarSpray: 'Magnesium Silicon (2 ml/L) + NPK 00:00:50 (3 g/L)',
        purpose: 'Prevent leaf reddening, maximize boll weight and clean opening'
      }
    ],
    faqs: [
      {
        q: 'How to control cotton leaf reddening (Lalya) during peak boll stage?',
        a: 'Leaf reddening is predominantly caused by acute potassium and magnesium starvation when developing bolls suck nutrition from leaves. Spray Vian NPK Liquid Gel 10:10:50:2 (3 ml/L) combined with Magnesium Silicon (2 ml/L) twice at 15-day intervals.'
      }
    ]
  },
  {
    id: 'tomato',
    name: 'Tomato & Chilli',
    hindiName: 'टमाटर व मिर्च',
    botanicalName: 'Solanum lycopersicum & Capsicum annuum',
    tagline: 'Continuous Heavy Flowering, Thick Pericarp Wall & Virus Resilience',
    category: 'Vegetable Crops',
    image: '/pomegranate-orchard.jpg',
    floweringImage: '/pomegranate-flowering.jpg',
    season: 'Year-Round (Kharif, Rabi, Summer)',
    lifecycleDays: '120 - 150 Days',
    yieldPotential: '30 - 45 Tonnes / Acre',
    soilDetails: {
      idealType: 'Well drained sandy loam to clay loam rich in organic matter',
      phRange: '6.0 - 7.0',
      drainage: 'High - sensitive to damping off and root asphyxia in clayey soils',
      organicCarbon: '> 0.7%',
      salinityTolerance: 'Moderately sensitive (EC < 1.5 dS/m)',
      pitPreparation: 'Raised beds (1m top width) with drip line, silver-black plastic mulch, and basal organic nutrition.'
    },
    climate: {
      temperature: 'Optimal 20°C - 30°C; night temperature below 15°C or above 32°C causes flower drop',
      rainfall: 'Moderate; high humidity triggers early and late blight',
      sunlight: 'Full direct sunlight'
    },
    howToGrow: [
      {
        step: '1. Seedling Drench & Transplanting',
        desc: 'Treat seedlings with Vian Humic & Fulvic acid before planting on raised mulched beds.'
      },
      {
        step: '2. Branching & Trellising Support',
        desc: 'Promote bushy side branches with Vian NPK 19:19:19 and Zinc Oxide suspension.'
      },
      {
        step: '3. Continuous Flowering & Setting',
        desc: 'Solanaceous vegetables flower continuously. Alternate Vian PKB 35:30:08 and Organic 03:50:50 weekly.'
      },
      {
        step: '4. Fruit Firmness & Blossom End Rot Defense',
        desc: 'Feed Vian Calcium + Boron Liquid weekly to prevent black sunken fruit bottoms and increase transit shelf life.'
      }
    ],
    growthStages: [
      {
        id: 'tom-s1',
        title: 'Vegetative & Flower Priming',
        days: 'Day 15 - 35',
        focus: 'Multiple Side Branching & Strong Floral Stems',
        summary: 'More sturdy branches translate to more fruiting trusses.',
        problems: ['Stunted growth', 'Thin weak stems', 'Early flower drop'],
        vianSolutions: [
          {
            product: 'NPK Liquid Gel 19:19:19',
            type: 'Balanced Soluble Gel',
            method: 'Drip Fertigation',
            dosage: '2 Litre / Acre',
            benefit: 'Supplies uniform nutrition to expand root and foliage.'
          },
          {
            product: 'Seaweed (Sargassum) 10% Liquid',
            type: 'Cytokinin Biostimulant',
            method: 'Foliar Spray',
            dosage: '2 ml / Litre',
            benefit: 'Triggers lateral bud break for heavy branching.'
          }
        ]
      },
      {
        id: 'tom-s2',
        title: 'Continuous Fruit Setting & Sizing',
        days: 'Day 40 - 100+',
        focus: 'Uniform Fruit Sizing, Deep Red Lycopene & Firm Skin',
        summary: 'Harvesting occurs every 3-4 days. Continuous nutrition maintains fruit weight without plant exhaustion.',
        problems: ['Blossom end rot (black bottom)', 'Fruit cracking', 'Sunscald'],
        vianSolutions: [
          {
            product: 'Calcium + Boron Liquid Suspension',
            type: 'Blossom End Rot Destroyer',
            method: 'Drip & Foliar Spray',
            dosage: 'Drip: 2 L/Acre | Spray: 2 ml/L',
            benefit: 'Guarantees 100% protection against Blossom End Rot (BER) and fruit splitting.'
          },
          {
            product: 'NPK Liquid Gel 10:10:50:2',
            type: 'High Potash Gel',
            method: 'Drip Fertigation',
            dosage: '2.5 Litre / Acre',
            benefit: 'High potassium drives deep red color, thick pericarp walls, and long shelf life.'
          }
        ]
      }
    ],
    fullScheduleTable: [
      {
        stage: 'Stage 01: Transplanting to Day 20',
        timing: 'Day 1 - 20',
        soilDrip: 'Humic & Fulvic Acid (1.5 L) + Organic DAP (2 L/Acre)',
        foliarSpray: 'Mix Micronutrients EDTA (2 ml/L)',
        purpose: 'Instant root strike and zero transplant mortality'
      },
      {
        stage: 'Stage 02: Branching & 1st Flowering',
        timing: 'Day 21 - 40',
        soilDrip: 'NPK Liquid Gel 19:19:19 (2.5 L) alternating with PKB 35:30:08 (2 L)',
        foliarSpray: 'Seaweed 10% (2 ml/L) + Boron 10% (1.5 ml/L)',
        purpose: 'Stimulate multi-truss flowering without flower drop'
      },
      {
        stage: 'Stage 03: Fruit Development & Peak Picking',
        timing: 'Day 41 - 90',
        soilDrip: 'NPK Liquid Gel 10:10:50:2 (2.5 L) + Calcium Boron (2 L/Acre)',
        foliarSpray: 'Calcium + Boron (2 ml/L) + Protein Hydrolysate (2 ml/L)',
        purpose: 'Stop Blossom End Rot, maximize fruit firmness and deep red shine'
      },
      {
        stage: 'Stage 04: Late Harvest Maintenance',
        timing: 'Day 91 - 130+',
        soilDrip: 'Organic NPK Gel 03:50:50 (2 L/Acre)',
        foliarSpray: 'Ascophyllum nodosum 15% (2 ml/L)',
        purpose: 'Prolong plant lifecycle for extra 3-4 pickings'
      }
    ],
    faqs: [
      {
        q: 'What causes black rotting at the bottom of tomatoes (Blossom End Rot)?',
        a: 'Blossom End Rot is a classic symptom of localized calcium deficiency during rapid fruit cell division, often exacerbated by fluctuating soil moisture. Apply Vian Calcium + Boron Liquid Suspension via drip and foliar spray to eliminate this problem completely.'
      }
    ]
  }
]

export const CROP_CATEGORIES = [
  { id: 'all', label: 'All Crops (सभी फसलें)' },
  { id: 'horticulture', label: 'Horticulture & Fruits (फल व बागवानी)' },
  { id: 'cash', label: 'Cash & Field Crops (व्यावसायिक फसलें)' },
  { id: 'vegetables', label: 'Vegetables (सब्जियां)' }
]
