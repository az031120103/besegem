/**
 * Data and helpers for BESEGEM DIY cuttable magnetic mesh lids on rimless tanks.
 * Tank dimensions are typical outer footprints for popular models; always
 * advise customers to measure their own glass before cutting.
 */

export const MAX_LID_LENGTH_CM = 150
export const MAX_LID_WIDTH_CM = 60
export const MAX_TANK_GALLONS = 75

const CM_PER_INCH = 2.54

export type Region = 'US' | 'CA' | 'UK' | 'EU' | 'AU'

export type UnitSystem = 'imperial' | 'metric'

export type BrandSlug =
  | 'ada'
  | 'uns'
  | 'waterbox'
  | 'red-sea'
  | 'landen'
  | 'innovative-marine'
  | 'oase'
  | 'dennerle'
  | 'aqua-one'

export type SizeSlug =
  | '5-gallon'
  | '10-gallon'
  | '15-gallon'
  | '20-gallon-high'
  | '20-gallon-long'
  | '29-gallon'
  | '40-breeder'
  | '55-gallon'
  | '75-gallon'
  | '30cm'
  | '45cm'
  | '60cm-60l'
  | '90cm'
  | '120cm'
  | '150cm'

export interface FaqItem {
  question: string
  answer: string
}

export interface TankModel {
  model: string
  lengthCm: number
  widthCm: number
  gallons: number
  litres: number
  glassThicknessMm: number
}

export interface BrandGuide {
  slug: BrandSlug
  name: string
  regionFocus: readonly Region[]
  seoTitle: string
  seoDescription: string
  seoKeywords: readonly string[]
  fitNotes: readonly string[]
  faq: readonly FaqItem[]
  models: readonly TankModel[]
}

export interface SizeGuide {
  slug: SizeSlug
  title: string
  unitSystem: UnitSystem
  typicalLengthCm: number
  typicalWidthCm: number
  searchTerms: readonly string[]
  commonTanks: readonly string[]
  seoDescription: string
  faq: readonly FaqItem[]
}

export interface LidFitSuccess {
  fits: true
  lengthCm: number
  widthCm: number
  trimAllowanceNote: string
}

export interface LidFitFailure {
  fits: false
  reason: string
}

export type LidFitResult = LidFitSuccess | LidFitFailure

export const BRAND_GUIDES: readonly BrandGuide[] = [
  {
    slug: 'ada',
    name: 'ADA',
    regionFocus: ['US', 'CA', 'UK', 'EU', 'AU'],
    seoTitle: 'DIY Magnetic Mesh Lid for ADA Rimless Tanks | BESEGEM',
    seoDescription:
      'BESEGEM DIY cut-to-fit magnetic mesh lid for ADA Cube Garden rimless tanks (30C, 45-P, 60-P, 60-F, 90-P, 120-P). Helps keep fish and shrimp from jumping while your aquascape stays visible.',
    seoKeywords: [
      'mesh lid for ADA rimless tank',
      'mesh lid for ADA Cube Garden',
      'screen top for ADA 60-P',
      'jump guard for ADA 60-P',
      'aquarium net cover compatible with ADA tanks',
      'rimless aquarium mesh lid',
    ],
    fitNotes: [
      'ADA uses clean, thin optical-white glass, so mount the magnetic frame along the outer edge to keep the silicone lines visible.',
      'Leave a small notch in the frame where lily pipes and CO2 tubing cross the rim instead of lifting the whole lid.',
      'On 90-P and 120-P tanks, consider splitting the lid into two panels so you can open one side for trimming plants.',
    ],
    faq: [
      {
        question: 'Will the magnetic mesh lid affect light from my ADA Solar or pendant light?',
        answer:
          'The fine black mesh lets most light pass through and keeps air moving across the water surface, so planted layouts keep receiving light from your fixture.',
      },
      {
        question: 'Can I keep using glass lily pipes with the lid fitted?',
        answer:
          'Yes. Cut a small slot in the frame where the inflow and outflow pipes hang over the glass, and the rest of the lid still seals the surface.',
      },
      {
        question: 'Does the lid scratch ADA glass?',
        answer:
          'The magnets sit on soft contact strips, so they hold securely without grinding against the glass rim.',
      },
    ],
    models: [
      { model: 'Cube Garden 30C', lengthCm: 30, widthCm: 30, gallons: 7.1, litres: 27, glassThicknessMm: 5 },
      { model: 'Cube Garden 45-P', lengthCm: 45, widthCm: 27, gallons: 9.5, litres: 36, glassThicknessMm: 5 },
      { model: 'Cube Garden 60-P', lengthCm: 60, widthCm: 30, gallons: 16.9, litres: 64, glassThicknessMm: 6 },
      { model: 'Cube Garden 60-F', lengthCm: 60, widthCm: 45, gallons: 21.4, litres: 81, glassThicknessMm: 6 },
      { model: 'Cube Garden 90-P', lengthCm: 90, widthCm: 45, gallons: 48.1, litres: 182, glassThicknessMm: 10 },
      { model: 'Cube Garden 120-P', lengthCm: 120, widthCm: 45, gallons: 64.2, litres: 243, glassThicknessMm: 10 },
    ],
  },
  {
    slug: 'uns',
    name: 'Ultum Nature Systems',
    regionFocus: ['US', 'CA'],
    seoTitle: 'DIY Magnetic Mesh Lid for Ultum Nature Systems (UNS) Rimless Tanks | BESEGEM',
    seoDescription:
      'BESEGEM DIY magnetic mesh lid compatible with Ultum Nature Systems rimless tanks. Cut it to fit UNS 30C, 45U, 60U, 60F and 90U and help keep jumpers inside.',
    seoKeywords: [
      'mesh lid for UNS rimless tank',
      'mesh lid for UNS 60U',
      'screen top compatible with Ultum Nature Systems',
      'lid for UNS 45U',
      'rimless fish tank lid',
      'jump guard for UNS tanks',
    ],
    fitNotes: [
      'UNS glass edges are polished and square, so the magnetic frame sits flush along the full perimeter.',
      'Most UNS setups run hang-on-back filters or lily pipes; trim a back-edge cutout before fixing the final length.',
      'For the 60U, which is taller than it is deep, a single-piece lid keeps the frame rigid and easy to lift.',
    ],
    faq: [
      {
        question: 'Will the lid fit a UNS tank with a hang-on-back filter?',
        answer:
          'Yes. Measure the width of the HOB lip, cut a matching notch in the frame, and the mesh still covers the rest of the opening.',
      },
      {
        question: 'Do I need a different lid for the UNS 60U and 60F?',
        answer:
          'Both are 60 cm long but the 60F is much deeper, so you cut the same kit to a different width for each tank.',
      },
    ],
    models: [
      { model: '30C', lengthCm: 30, widthCm: 30, gallons: 7.1, litres: 27, glassThicknessMm: 5 },
      { model: '45U', lengthCm: 45, widthCm: 27, gallons: 9.5, litres: 36, glassThicknessMm: 6 },
      { model: '60U', lengthCm: 60, widthCm: 30, gallons: 17.2, litres: 65, glassThicknessMm: 6 },
      { model: '60F', lengthCm: 60, widthCm: 45, gallons: 21.4, litres: 81, glassThicknessMm: 6 },
      { model: '90U', lengthCm: 90, widthCm: 45, gallons: 48.1, litres: 182, glassThicknessMm: 10 },
    ],
  },
  {
    slug: 'waterbox',
    name: 'Waterbox Aquariums',
    regionFocus: ['US', 'CA'],
    seoTitle: 'DIY Magnetic Mesh Lid for Waterbox Rimless Reef Tanks | BESEGEM',
    seoDescription:
      'BESEGEM cut-to-fit magnetic mesh screen top compatible with Waterbox Cube and Marine X rimless tanks. Fits around rear overflow boxes and helps keep wrasses and gobies from jumping.',
    seoKeywords: [
      'mesh lid for Waterbox aquarium',
      'mesh lid for Waterbox Cube 20',
      'screen top compatible with Waterbox tanks',
      'reef tank jump guard',
      'rimless reef tank lid',
      'wrasse proof mesh lid',
    ],
    fitNotes: [
      'Waterbox tanks use a rear or corner overflow, so cut a notch around the overflow box or stop the frame just in front of it.',
      'Reef lights hang close to the water; the open mesh lets LED light and heat escape without lowering PAR much.',
      'Leave a small gap at the back for return nozzles, dosing lines and probe cables.',
    ],
    faq: [
      {
        question: 'How do I fit the lid around the Waterbox overflow?',
        answer:
          'Either cut a notch so the frame wraps around the overflow box, or end the lid at the front face of the overflow and let the box itself close the gap.',
      },
      {
        question: 'Will a mesh lid stop my wrasse from jumping?',
        answer:
          'Yes. A fully covered surface is the most reliable way to keep wrasses, gobies and firefish inside a reef tank.',
      },
    ],
    models: [
      { model: 'Cube 10', lengthCm: 35.6, widthCm: 35.6, gallons: 10, litres: 38, glassThicknessMm: 6 },
      { model: 'Cube 20', lengthCm: 45.7, widthCm: 45.7, gallons: 20.1, litres: 76, glassThicknessMm: 8 },
      { model: 'Marine X 60.2', lengthCm: 61, widthCm: 45.7, gallons: 32.8, litres: 124, glassThicknessMm: 10 },
    ],
  },
  {
    slug: 'red-sea',
    name: 'Red Sea',
    regionFocus: ['US', 'UK', 'EU', 'AU'],
    seoTitle: 'DIY Magnetic Mesh Lid for Red Sea Reefer & Max Nano Tanks | BESEGEM',
    seoDescription:
      'BESEGEM DIY magnetic mesh net cover compatible with Red Sea Reefer and Max Nano rimless tanks. Cut it to sit around the overflow and help keep jumpy reef fish inside.',
    seoKeywords: [
      'mesh lid for Red Sea Reefer',
      'mesh lid for Red Sea Max Nano',
      'jump guard for Red Sea Reefer',
      'reef tank net cover',
      'rimless reef tank screen top',
      'lid for Red Sea Reefer 170',
    ],
    fitNotes: [
      'Red Sea Reefer tanks have a rear overflow with a removable cover; cut the frame to sit in front of it or around it.',
      'The Max Nano has a built-in rear filtration compartment, so only cover the display area.',
      'On larger Reefer models, a two-panel lid makes feeding and coral placement easier.',
    ],
    faq: [
      {
        question: 'Does the lid fit the Reefer with the overflow lid still on?',
        answer:
          'Yes. Measure from the front glass to the overflow box and cut the mesh lid to that depth so both covers sit side by side.',
      },
      {
        question: 'Does the mesh lid allow gas exchange on a Red Sea reef tank?',
        answer:
          'Yes. The open mesh lets air move across the water surface, which supports gas exchange and evaporative cooling in a reef system.',
      },
    ],
    models: [
      { model: 'Max Nano G2', lengthCm: 45, widthCm: 45, gallons: 19.8, litres: 75, glassThicknessMm: 8 },
      { model: 'Reefer 170', lengthCm: 90, widthCm: 50, gallons: 34.3, litres: 130, glassThicknessMm: 10 },
      { model: 'Reefer 350', lengthCm: 120, widthCm: 55, gallons: 69.5, litres: 263, glassThicknessMm: 12 },
    ],
  },
  {
    slug: 'landen',
    name: 'Landen',
    regionFocus: ['US', 'CA', 'EU'],
    seoTitle: 'DIY Magnetic Mesh Lid for Landen Rimless Tanks | BESEGEM',
    seoDescription:
      'BESEGEM magnetic mesh lid you cut to fit Landen rimless tanks, from 30 cm cubes to 120 cm displays. Helps keep shrimp, rasboras and killifish inside.',
    seoKeywords: [
      'mesh lid for Landen rimless tank',
      'lid for Landen 60x30x36',
      'screen top compatible with Landen tanks',
      'mesh lid for Landen aquarium',
      'shrimp tank jump guard',
      'rimless fish tank lid',
    ],
    fitNotes: [
      'Landen tanks use metric footprints, so measure in centimetres and cut the frame from the same reference corner on each side.',
      'For nano shrimp setups, keep the mesh fully closed at the corners because shrimp climb along the silicone.',
      'The 120 cm model benefits from a centre support or two separate panels to keep the lid flat.',
    ],
    faq: [
      {
        question: 'Is the mesh fine enough for shrimp?',
        answer:
          'Yes. The mesh openings are small enough to stop adult shrimp and small nano fish from climbing or jumping out.',
      },
      {
        question: 'Can one kit cover the Landen 90 x 45 cm tank?',
        answer:
          'Yes. The kit cuts down to any size up to 150 x 60 cm, so a 90 x 45 cm tank fits with plenty of material to spare.',
      },
    ],
    models: [
      { model: '30 x 30 x 30 cm', lengthCm: 30, widthCm: 30, gallons: 7.1, litres: 27, glassThicknessMm: 5 },
      { model: '45 x 27 x 30 cm', lengthCm: 45, widthCm: 27, gallons: 9.5, litres: 36, glassThicknessMm: 5 },
      { model: '60 x 30 x 36 cm', lengthCm: 60, widthCm: 30, gallons: 17.2, litres: 65, glassThicknessMm: 6 },
      { model: '90 x 45 x 45 cm', lengthCm: 90, widthCm: 45, gallons: 48.1, litres: 182, glassThicknessMm: 10 },
      { model: '120 x 45 x 45 cm', lengthCm: 120, widthCm: 45, gallons: 64.2, litres: 243, glassThicknessMm: 12 },
    ],
  },
  {
    slug: 'innovative-marine',
    name: 'Innovative Marine',
    regionFocus: ['US', 'CA'],
    seoTitle: 'DIY Magnetic Mesh Lid for Innovative Marine Nuvo All-in-One Tanks | BESEGEM',
    seoDescription:
      'BESEGEM cut-to-fit magnetic mesh screen top compatible with Innovative Marine Nuvo Fusion and INT all-in-one rimless tanks. Covers the display while leaving the rear chamber open.',
    seoKeywords: [
      'mesh lid for Innovative Marine tanks',
      'mesh lid for Nuvo Fusion 20',
      'screen top compatible with IM Nuvo',
      'all in one reef tank lid',
      'reef tank jump guard',
      'rimless aquarium mesh lid',
    ],
    fitNotes: [
      'Nuvo all-in-one tanks have a rear filtration chamber; cut the lid to cover only the display section in front of the rear wall.',
      'Leave access to the rear chamber lid so you can service media baskets without removing the mesh.',
      'Route ATO and heater cables through the rear chamber rather than across the mesh frame.',
    ],
    faq: [
      {
        question: 'Should the lid cover the rear filtration chamber too?',
        answer:
          'No. Fish cannot reach the rear chamber, so cover the display area only and keep the chamber easy to open.',
      },
      {
        question: 'Will the lid fit the Fusion Lagoon models?',
        answer:
          'Yes. Lagoon tanks are wide and shallow, and the kit can be cut to both the long and short sides of that footprint.',
      },
    ],
    models: [
      { model: 'Nuvo Fusion 10', lengthCm: 35.6, widthCm: 30.5, gallons: 10, litres: 38, glassThicknessMm: 6 },
      { model: 'Nuvo Fusion 20', lengthCm: 45.7, widthCm: 40.6, gallons: 20.1, litres: 76, glassThicknessMm: 6 },
      { model: 'Fusion Lagoon 25', lengthCm: 61, widthCm: 45.7, gallons: 25.1, litres: 95, glassThicknessMm: 8 },
      { model: 'Nuvo INT 50', lengthCm: 76.2, widthCm: 50.8, gallons: 49.9, litres: 189, glassThicknessMm: 10 },
    ],
  },
  {
    slug: 'oase',
    name: 'Oase',
    regionFocus: ['UK', 'EU'],
    seoTitle: 'DIY Magnetic Mesh Lid for Oase ScaperLine & HighLine Tanks | BESEGEM',
    seoDescription:
      'BESEGEM DIY magnetic mesh jump guard compatible with Oase ScaperLine and HighLine Optiwhite tanks. Cut it to fit at home for a lightweight, open-mesh cover that helps keep fish inside.',
    seoKeywords: [
      'mesh lid for Oase ScaperLine',
      'net cover for Oase HighLine',
      'jump guard compatible with Oase tanks',
      'aquarium net cover UK',
      'rimless tank mesh cover',
      'fish tank jump guard EU',
    ],
    fitNotes: [
      'ScaperLine tanks are open-top optiwhite glass; place the frame along the outer edge to keep the clean look.',
      'If you run an Oase BioMaster with lily pipes, cut a back-edge notch for both pipes.',
      'On the ScaperLine 90, a two-panel layout lets you open the front half for maintenance.',
    ],
    faq: [
      {
        question: 'Can I use the net cover with an Oase hanging light?',
        answer:
          'Yes. The mesh sits flat on the glass and does not interfere with pendant or bracket-mounted lights.',
      },
      {
        question: 'Does the cover reduce evaporation?',
        answer:
          'It reduces splashing a little, but mostly keeps fish in while preserving the gas exchange of an open-top tank.',
      },
    ],
    models: [
      { model: 'ScaperLine 60', lengthCm: 60, widthCm: 30, gallons: 17.2, litres: 65, glassThicknessMm: 6 },
      { model: 'HighLine Optiwhite 125', lengthCm: 80, widthCm: 40, gallons: 33, litres: 125, glassThicknessMm: 8 },
      { model: 'ScaperLine 90', lengthCm: 90, widthCm: 50, gallons: 57.1, litres: 216, glassThicknessMm: 10 },
    ],
  },
  {
    slug: 'dennerle',
    name: 'Dennerle',
    regionFocus: ['UK', 'EU'],
    seoTitle: "DIY Magnetic Mesh Lid for Dennerle Nano Cube & Scaper's Tank | BESEGEM",
    seoDescription:
      "BESEGEM magnetic mesh net cover compatible with Dennerle Nano Cube and Scaper's Tank aquariums. Cut it to fit and help keep shrimp and nano fish from escaping.",
    seoKeywords: [
      'mesh lid for Dennerle Nano Cube',
      "cover for Dennerle Scaper's Tank",
      'nano tank jump guard',
      'shrimp tank net cover',
      'nano aquarium mesh lid',
      'rimless nano tank lid',
    ],
    fitNotes: [
      'Nano Cubes have thin glass, so use the shortest frame strips and avoid overhanging the edge.',
      "Scaper's Tanks often run a corner filter; cut a small corner notch for the intake and cables.",
      'Shrimp are strong climbers, so keep every corner of the mesh closed.',
    ],
    faq: [
      {
        question: 'Is the kit too big for a 20 litre Nano Cube?',
        answer:
          'No. You trim the frame and mesh down to size, so even small 25 cm cubes are easy to cover.',
      },
      {
        question: 'Will the magnets hold on thin nano glass?',
        answer:
          'Yes. The magnets clamp from both sides of the glass, so they hold on thin nano panels as well as on thicker glass.',
      },
    ],
    models: [
      { model: 'Nano Cube 20', lengthCm: 25, widthCm: 25, gallons: 5.3, litres: 20, glassThicknessMm: 4 },
      { model: 'Nano Cube 30', lengthCm: 30, widthCm: 30, gallons: 7.9, litres: 30, glassThicknessMm: 5 },
      { model: "Scaper's Tank 35", lengthCm: 40, widthCm: 32, gallons: 9.2, litres: 35, glassThicknessMm: 5 },
      { model: "Scaper's Tank 50", lengthCm: 45, widthCm: 36, gallons: 13.2, litres: 50, glassThicknessMm: 6 },
      { model: 'Nano Cube 60', lengthCm: 38, widthCm: 38, gallons: 15.9, litres: 60, glassThicknessMm: 6 },
    ],
  },
  {
    slug: 'aqua-one',
    name: 'Aqua One',
    regionFocus: ['AU'],
    seoTitle: 'DIY Magnetic Mesh Lid for Aqua One Rimless Tanks in Australia | BESEGEM',
    seoDescription:
      'BESEGEM DIY magnetic mesh jump guard compatible with Aqua One OptiWhite rimless tanks in Australia. Cut it to fit 45, 60 and 90 cm tanks and help keep fish from jumping.',
    seoKeywords: [
      'mesh lid for Aqua One tank',
      'cover for Aqua One OptiWhite',
      'fish tank jump guard Australia',
      'aquarium net cover AU',
      'rimless tank mesh lid',
      'lid for Aqua One 90cm',
    ],
    fitNotes: [
      'Aqua One OptiWhite tanks are commonly paired with hang-on or canister filters; notch the frame at the rear for pipes.',
      'Australian native fish such as rainbowfish are strong jumpers, so cover the full surface.',
      'In warm climates the open mesh lets heat and moisture escape from the water surface.',
    ],
    faq: [
      {
        question: 'Do you ship the lid kit to Australia?',
        answer:
          'Yes. Send a worldwide inquiry with your tank size and postcode, and we will confirm shipping options to Australia.',
      },
      {
        question: 'Will it stop rainbowfish jumping?',
        answer:
          'Yes. A fully covered surface is the most effective way to stop rainbowfish and other active jumpers.',
      },
    ],
    models: [
      { model: 'OptiWhite 45', lengthCm: 45, widthCm: 30, gallons: 10.6, litres: 40, glassThicknessMm: 6 },
      { model: 'OptiWhite 60', lengthCm: 60, widthCm: 30, gallons: 14.3, litres: 54, glassThicknessMm: 6 },
      { model: 'OptiWhite 90', lengthCm: 90, widthCm: 45, gallons: 48.1, litres: 182, glassThicknessMm: 10 },
    ],
  },
]

export const SIZE_GUIDES: readonly SizeGuide[] = [
  {
    slug: '5-gallon',
    title: '5 Gallon Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 40.6,
    typicalWidthCm: 20.3,
    searchTerms: ['5 gallon tank lid', '5 gallon rimless lid', '5 gallon mesh lid', '5 gallon screen top'],
    commonTanks: ['Fluval Spec V', 'Aqueon 5 gallon', 'UNS 30C'],
    seoDescription:
      'Cut-to-fit magnetic mesh lid for 5 gallon rimless tanks (about 16 x 8 inches). Ideal for betta and shrimp tanks.',
    faq: [
      {
        question: 'Does a betta need a lid on a 5 gallon tank?',
        answer: 'Yes. Bettas can jump, and a mesh lid keeps them in while letting them breathe air at the surface.',
      },
      {
        question: 'How much of the kit is left after cutting a 5 gallon lid?',
        answer: 'A 5 gallon lid uses only a small part of the 150 x 60 cm kit, so you keep spare strips for repairs.',
      },
    ],
  },
  {
    slug: '10-gallon',
    title: '10 Gallon Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 50.8,
    typicalWidthCm: 25.4,
    searchTerms: ['10 gallon tank lid', '10 gallon rimless lid', '10 gallon screen top', '10 gallon mesh lid'],
    commonTanks: ['Standard 20 x 10 inch tank', 'Waterbox Cube 10', 'Nuvo Fusion 10'],
    seoDescription:
      'DIY magnetic mesh screen top for 10 gallon rimless tanks (20 x 10 inches). Cut to fit at home in minutes.',
    faq: [
      {
        question: 'What size is a standard 10 gallon tank top?',
        answer: 'Most standard 10 gallon tanks measure about 20 x 10 inches (50.8 x 25.4 cm) on the outside.',
      },
      {
        question: 'Can I fit a HOB filter on a 10 gallon with this lid?',
        answer: 'Yes. Cut a notch in the back edge of the frame for the filter lip.',
      },
    ],
  },
  {
    slug: '15-gallon',
    title: '15 Gallon Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 61,
    typicalWidthCm: 30.5,
    searchTerms: ['15 gallon tank lid', '15 gallon rimless lid', '15 gallon screen top', '24 inch tank lid'],
    commonTanks: ['Standard 24 x 12 inch 15 gallon', 'UNS 60U', 'ADA 60-P'],
    seoDescription:
      'Magnetic mesh lid for 15 gallon and 60 cm rimless tanks (24 x 12 inches). Cut to fit and keep fish safely inside.',
    faq: [
      {
        question: 'Is a 15 gallon lid the same as a 60 cm lid?',
        answer: 'Very close. Both are about 24 x 12 inches, but always measure your glass before cutting.',
      },
      {
        question: 'Will the lid sag across 24 inches?',
        answer: 'No. The frame stays rigid over this length without any centre support.',
      },
    ],
  },
  {
    slug: '20-gallon-high',
    title: '20 Gallon High Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 61,
    typicalWidthCm: 30.5,
    searchTerms: ['20 gallon high lid', '20 high rimless lid', '20 gallon high screen top', '20H mesh lid'],
    commonTanks: ['Standard 20 gallon high (24 x 12 x 16 inch)'],
    seoDescription:
      'DIY magnetic mesh lid for 20 gallon high tanks (24 x 12 inches). Covers the surface of tall tanks without blocking light.',
    faq: [
      {
        question: 'Is a 20 high lid different from a 20 long lid?',
        answer: 'Yes. A 20 high is 24 x 12 inches on top, while a 20 long is 30 x 12 inches.',
      },
      {
        question: 'Does a tall tank still need a lid?',
        answer: 'Yes. Fish jump from the surface regardless of tank height, so a lid is still useful.',
      },
    ],
  },
  {
    slug: '20-gallon-long',
    title: '20 Gallon Long Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 76.2,
    typicalWidthCm: 30.5,
    searchTerms: ['20 gallon long lid', '20 long rimless lid', '20 long screen top', '30 inch tank lid'],
    commonTanks: ['Standard 20 gallon long (30 x 12 x 12 inch)'],
    seoDescription:
      'Cut-to-fit magnetic mesh screen top for 20 gallon long tanks (30 x 12 inches). Great for shallow community and shrimp setups.',
    faq: [
      {
        question: 'Do 20 long and 29 gallon tanks use the same lid size?',
        answer: 'Usually yes. Both are about 30 x 12 inches on top, but measure your own tank first.',
      },
      {
        question: 'Can I split the lid into two pieces?',
        answer: 'Yes. Two 15 inch panels make feeding and maintenance easier on a 30 inch tank.',
      },
    ],
  },
  {
    slug: '29-gallon',
    title: '29 Gallon Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 76.2,
    typicalWidthCm: 30.5,
    searchTerms: ['29 gallon tank lid', '29 gallon rimless lid', '29 gallon screen top', '29 gallon mesh lid'],
    commonTanks: ['Standard 29 gallon (30 x 12 x 18 inch)'],
    seoDescription:
      'Magnetic mesh lid for 29 gallon rimless tanks (30 x 12 inches). DIY cut to fit, with cutouts for filters and cables.',
    faq: [
      {
        question: 'What is the top size of a 29 gallon tank?',
        answer: 'A standard 29 gallon is about 30 x 12 inches (76.2 x 30.5 cm) on top.',
      },
      {
        question: 'Can I add a feeding window?',
        answer: 'Yes. Choose the feeding window version to open a small section without lifting the whole lid.',
      },
    ],
  },
  {
    slug: '40-breeder',
    title: '40 Gallon Breeder Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 91.4,
    typicalWidthCm: 45.7,
    searchTerms: ['40 breeder lid', '40 gallon breeder screen top', '40 breeder rimless lid', '40 breeder mesh lid'],
    commonTanks: ['Standard 40 breeder (36 x 18 x 16 inch)'],
    seoDescription:
      'DIY magnetic mesh screen top for 40 gallon breeder tanks (36 x 18 inches). Fits around overflows and HOB filters.',
    faq: [
      {
        question: 'Is the kit big enough for a 40 breeder?',
        answer: 'Yes. A 36 x 18 inch breeder fits well within the 150 x 60 cm maximum.',
      },
      {
        question: 'Should I use one or two panels on a 40 breeder?',
        answer: 'Two panels are easier to lift on a deep 18 inch tank, but a single panel also works.',
      },
      {
        question: 'Can I use it on a 40 breeder reef tank?',
        answer: 'Yes. Cut around the overflow and return lines and the lid covers the rest of the surface.',
      },
    ],
  },
  {
    slug: '55-gallon',
    title: '55 Gallon Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 121.9,
    typicalWidthCm: 33,
    searchTerms: ['55 gallon tank lid', '55 gallon screen top', '55 gallon rimless lid', '48 inch tank lid'],
    commonTanks: ['Standard 55 gallon (48 x 13 x 21 inch)'],
    seoDescription:
      'Magnetic mesh lid for 55 gallon tanks (48 x 13 inches). Cut to fit with a long frame that stays flat across 4 feet.',
    faq: [
      {
        question: 'Will a single lid cover 48 inches?',
        answer: 'Yes, but most people use two 24 inch panels so they can open one side at a time.',
      },
      {
        question: 'Does a 55 gallon need a centre brace cutout?',
        answer: 'Rimless 55s have no brace. If yours has a centre brace, split the lid at the brace.',
      },
    ],
  },
  {
    slug: '75-gallon',
    title: '75 Gallon Tank Lid',
    unitSystem: 'imperial',
    typicalLengthCm: 121.9,
    typicalWidthCm: 45.7,
    searchTerms: ['75 gallon tank lid', '75 gallon screen top', '75 gallon rimless lid', '75 gallon mesh lid'],
    commonTanks: ['Standard 75 gallon (48 x 18 x 21 inch)', 'Red Sea Reefer 350'],
    seoDescription:
      'DIY magnetic mesh screen top for 75 gallon tanks (48 x 18 inches), the largest size the kit is designed for.',
    faq: [
      {
        question: 'Is 75 gallons the largest tank the kit fits?',
        answer: 'Yes. A 48 x 18 inch top is within the 150 x 60 cm maximum; larger tanks are outside the kit size.',
      },
      {
        question: 'How should I lay out the lid on a 75 gallon reef?',
        answer: 'Use two or three panels and cut around the overflow so you can open sections for coral work.',
      },
    ],
  },
  {
    slug: '30cm',
    title: '30 cm Cube Tank Lid',
    unitSystem: 'metric',
    typicalLengthCm: 30,
    typicalWidthCm: 30,
    searchTerms: ['30cm tank lid', '30cm cube jump guard', '30cm aquarium net cover', '30cm cube mesh lid'],
    commonTanks: ['ADA Cube Garden 30C', 'UNS 30C', 'Landen 30 x 30 x 30', 'Dennerle Nano Cube 30'],
    seoDescription:
      'Magnetic mesh jump guard for 30 cm cube nano tanks. Cut to fit and keep shrimp and nano fish safe.',
    faq: [
      {
        question: 'Is a 30 cm cube lid square?',
        answer: 'Yes. Cut both sides to the same length, measured from the outer glass edge.',
      },
      {
        question: 'Can I leave space for a hang-on filter?',
        answer: 'Yes. Notch one edge of the frame for the filter or lily pipe.',
      },
    ],
  },
  {
    slug: '45cm',
    title: '45 cm Tank Lid',
    unitSystem: 'metric',
    typicalLengthCm: 45,
    typicalWidthCm: 27,
    searchTerms: ['45cm tank lid', '45cm aquarium net cover', '45p jump guard', '45cm rimless lid'],
    commonTanks: ['ADA Cube Garden 45-P', 'UNS 45U', 'Landen 45 x 27 x 30'],
    seoDescription:
      'DIY magnetic mesh net cover for 45 cm rimless tanks. Fits the popular 45 x 27 cm footprint.',
    faq: [
      {
        question: 'Do all 45 cm tanks have the same width?',
        answer: 'No. Most are 27 cm deep, but some are 30 cm or more, so measure the width before cutting.',
      },
      {
        question: 'Is a 45 cm lid good for a betta?',
        answer: 'Yes. It keeps the betta in while leaving air at the surface.',
      },
    ],
  },
  {
    slug: '60cm-60l',
    title: '60 cm (60 L) Tank Lid',
    unitSystem: 'metric',
    typicalLengthCm: 60,
    typicalWidthCm: 30,
    searchTerms: ['60cm tank lid', '60l aquarium net cover', '60p jump guard', '60cm rimless lid'],
    commonTanks: ['ADA Cube Garden 60-P', 'UNS 60U', 'Oase ScaperLine 60', 'Aqua One OptiWhite 60'],
    seoDescription:
      'Magnetic mesh jump guard for 60 cm (about 60 litre) rimless tanks, the most popular aquascaping size.',
    faq: [
      {
        question: 'Is a 60 cm tank the same as a US 15 gallon?',
        answer: 'They are close in size, but a 60 cm tank is 60 x 30 cm while a US 15 gallon is about 61 x 30.5 cm.',
      },
      {
        question: 'Can I add a feeding window on a 60 cm lid?',
        answer: 'Yes. The feeding window version lets you feed without removing the whole lid.',
      },
    ],
  },
  {
    slug: '90cm',
    title: '90 cm Tank Lid',
    unitSystem: 'metric',
    typicalLengthCm: 90,
    typicalWidthCm: 45,
    searchTerms: ['90cm tank lid', '90cm aquarium net cover', '90p jump guard', '90cm rimless lid'],
    commonTanks: ['ADA Cube Garden 90-P', 'UNS 90U', 'Landen 90 x 45 x 45', 'Aqua One OptiWhite 90'],
    seoDescription:
      'DIY magnetic mesh net cover for 90 cm rimless tanks. Cut as one or two panels to fit 90 x 45 cm footprints.',
    faq: [
      {
        question: 'One panel or two on a 90 cm tank?',
        answer: 'Two 45 cm panels are easier to handle and let you open one side for maintenance.',
      },
      {
        question: 'Will the lid fit a 90 cm reef tank with an overflow?',
        answer: 'Yes. Cut a notch around the overflow box or stop the panel just in front of it.',
      },
    ],
  },
  {
    slug: '120cm',
    title: '120 cm Tank Lid',
    unitSystem: 'metric',
    typicalLengthCm: 120,
    typicalWidthCm: 45,
    searchTerms: ['120cm tank lid', '120cm aquarium net cover', '4ft tank jump guard', '120cm rimless lid'],
    commonTanks: ['ADA Cube Garden 120-P', 'Landen 120 x 45 x 45', 'Red Sea Reefer 350'],
    seoDescription:
      'Magnetic mesh jump guard for 120 cm (4 ft) rimless tanks. Fits 120 x 45 cm and wider footprints up to 60 cm deep.',
    faq: [
      {
        question: 'Is a 120 cm lid the same as a 4 ft lid?',
        answer: 'Nearly. 4 ft is about 122 cm, so measure your glass and cut to the actual size.',
      },
      {
        question: 'How many panels should I use on 120 cm?',
        answer: 'Two or three panels keep each section light and easy to lift.',
      },
    ],
  },
  {
    slug: '150cm',
    title: '150 cm Tank Lid',
    unitSystem: 'metric',
    typicalLengthCm: 150,
    typicalWidthCm: 50,
    searchTerms: ['150cm tank lid', '150cm aquarium net cover', '5ft tank jump guard', '150cm rimless lid'],
    commonTanks: ['150 x 50 cm rimless display tanks', '150 x 60 cm rimless display tanks'],
    seoDescription:
      'DIY magnetic mesh net cover for 150 cm (5 ft) rimless tanks, the maximum length the kit supports.',
    faq: [
      {
        question: 'Is 150 cm the maximum length?',
        answer: 'Yes. The kit covers tanks up to 150 cm long and 60 cm wide.',
      },
      {
        question: 'Should I split a 150 cm lid?',
        answer: 'Yes. Three 50 cm panels are the easiest way to handle and service a tank this long.',
      },
    ],
  },
]

export function inchToCm(inches: number): number {
  return Math.round(inches * CM_PER_INCH * 10) / 10
}

export function cmToInch(cm: number): number {
  return Math.round((cm / CM_PER_INCH) * 10) / 10
}

export function checkLidFit(lengthCm: number, widthCm: number): LidFitResult {
  if (!Number.isFinite(lengthCm) || !Number.isFinite(widthCm)) {
    return { fits: false, reason: 'Please enter valid numbers for both length and width.' }
  }

  if (lengthCm <= 0 || widthCm <= 0) {
    return { fits: false, reason: 'Length and width must both be greater than 0 cm.' }
  }

  // Round to 1 decimal before any comparison or message: a millimetre
  // input reaches here as value / 10, and 2483.8 / 10 is
  // 248.38000000000002 in floating point — without this rounding the
  // tail leaked straight into the "over the maximum" reason strings.
  const longSide = Math.round(Math.max(lengthCm, widthCm) * 10) / 10
  const shortSide = Math.round(Math.min(lengthCm, widthCm) * 10) / 10

  if (longSide > MAX_LID_LENGTH_CM && shortSide > MAX_LID_WIDTH_CM) {
    return {
      fits: false,
      reason: `Your tank (${longSide} x ${shortSide} cm) is larger than the maximum kit size of ${MAX_LID_LENGTH_CM} x ${MAX_LID_WIDTH_CM} cm on both sides.`,
    }
  }

  if (longSide > MAX_LID_LENGTH_CM) {
    return {
      fits: false,
      reason: `The long side (${longSide} cm) is over the ${MAX_LID_LENGTH_CM} cm maximum length.`,
    }
  }

  if (shortSide > MAX_LID_WIDTH_CM) {
    return {
      fits: false,
      reason: `The short side (${shortSide} cm) is over the ${MAX_LID_WIDTH_CM} cm maximum width.`,
    }
  }

  return {
    fits: true,
    lengthCm: longSide,
    widthCm: shortSide,
    trimAllowanceNote: `Fits within the ${MAX_LID_LENGTH_CM} x ${MAX_LID_WIDTH_CM} cm kit. Measure the outer glass edge, cut the frame about 2-3 mm longer than ${longSide} x ${shortSide} cm first, dry-fit it on the tank, then trim to a flush fit. Mark any cutouts for overflows, HOB filters or cables before the final cut.`,
  }
}

export function getBrandBySlug(slug: string): BrandGuide | undefined {
  return BRAND_GUIDES.find((brand) => brand.slug === slug)
}

export function getSizeBySlug(slug: string): SizeGuide | undefined {
  return SIZE_GUIDES.find((size) => size.slug === slug)
}
