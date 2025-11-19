import { EnergyType, DegradationProcess, CaseStudy } from '@/types';

export const energyTypes: EnergyType[] = [
  {
    id: 1,
    name: "Coal Mining",
    description: "Surface and underground mining operations",
    degradationTypes: ["landslides", "soil-erosion", "desertification"],
    icon: "⛏️"
  },
  {
    id: 2,
    name: "Hydropower Dams",
    description: "Large-scale dam construction and reservoir creation",
    degradationTypes: ["landslides", "soil-erosion"],
    icon: "💧"
  },
  {
    id: 3,
    name: "Oil & Gas Extraction",
    description: "Drilling operations and pipeline construction",
    degradationTypes: ["soil-erosion", "desertification"],
    icon: "🛢️"
  },
  {
    id: 4,
    name: "Solar Farms",
    description: "Large-scale solar panel installations",
    degradationTypes: ["soil-erosion", "desertification"],
    icon: "☀️"
  }
];

export const degradationProcesses: DegradationProcess[] = [
  {
    id: "landslides",
    name: "Landslides",
    description: "Mass wasting of soil and rock due to slope instability",
    mechanisms: [
      "Slope undercutting from excavation",
      "Water table alteration",
      "Vibration from blasting and machinery"
    ],
    energyTypes: [1, 2]
  },
  {
    id: "soil-erosion",
    name: "Soil Erosion",
    description: "Removal of topsoil by water and wind",
    mechanisms: [
      "Vegetation removal and deforestation",
      "Soil compaction from heavy machinery",
      "Altered drainage patterns"
    ],
    energyTypes: [1, 2, 3, 4]
  },
  {
    id: "desertification",
    name: "Desertification",
    description: "Land degradation in arid, semi-arid, and dry sub-humid areas",
    mechanisms: [
      "Groundwater depletion",
      "Soil organic matter loss",
      "Reduced vegetation cover"
    ],
    energyTypes: [1, 3, 4]
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "Jharia Coal Field, India",
    energyType: 1,
    degradationType: "landslides",
    location: { lat: 23.745, lng: 86.405 },
    country: "India",
    year: 2019,
    description: "Subsidence and landslides due to underground coal fires and mining",
    impact: "Displacement of communities, loss of agricultural land",
    mitigation: "Land reclamation, controlled backfilling",
    image: "/images/jharia.jpg"
  },
  {
    id: 2,
    title: "Tehri Dam, Himalayas",
    energyType: 2,
    degradationType: "landslides",
    location: { lat: 30.375, lng: 78.480 },
    country: "India",
    year: 2021,
    description: "Increased landslide activity due to reservoir-induced seismicity",
    impact: "Threat to downstream communities, ecological damage",
    mitigation: "Slope stabilization, continuous monitoring",
    image: "/images/tehri.jpg"
  },
  {
    id: 3,
    title: "Athaibara Coal Mine, Odisha",
    energyType: 1,
    degradationType: "soil-erosion",
    location: { lat: 21.516, lng: 85.005 },
    country: "India",
    year: 2020,
    description: "Severe soil erosion from open-cast mining operations",
    impact: "Siltation of rivers, loss of topsoil",
    mitigation: "Terracing, afforestation programs",
    image: "/images/athaibara.jpg"
  }
];