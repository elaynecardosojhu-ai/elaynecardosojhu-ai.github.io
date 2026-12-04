export interface Building {
  id: string
  label: string
  x: number
  y: number
  width: number
  height: number
  route?: string
  flavor: string
  returnFlavor: string
  /** Skip rendering a door marker / proximity trigger for this building. */
  noStop?: boolean
  /** Nudge the computed door point horizontally to better meet the artwork's door. */
  doorOffsetX?: number
}

// Matches the aspect ratio of src/assets/town-profile.jpg (1672 x 941).
export const MAP_WIDTH = 900
export const MAP_HEIGHT = 507

// Coordinates are hand-placed to roughly match the buildings visible in
// src/assets/town-profile.jpg, which already has every building labeled on
// its sign, so the map itself doesn't need to draw text labels — just a
// door marker near each entrance. Nudge x/y/width/height here if a hitbox
// drifts off its building. Every building's door faces straight down onto
// the road below its row.
export const BUILDINGS: Building[] = [
  // Row 1 — top street: Church, TJSP, Elite School, Kenlo Software
  {
    id: 'church',
    label: 'Church',
    x: 90,
    y: 60,
    width: 110,
    height: 90,
    flavor: "I'm non religious. The church here represents the wedding place, but we actually did court and BBQ!",
    returnFlavor: 'Still peaceful in here.',
  },
  {
    id: 'tjsp',
    label: 'TJSP',
    x: 220,
    y: 60,
    width: 100,
    height: 90,
    flavor: 'A long, long time ago, I worked here. Great learning about law suits in the Criminal and later in the Family court. True story!',
    returnFlavor: 'Still standing tall — good memories in this building.',
  },
  {
    id: 'elite-school',
    label: 'Elite School',
    x: 330,
    y: 60,
    width: 130,
    height: 90,
    doorOffsetX: 18,
    flavor: 'One of my first jobs as a Software Developer. I love the school environment!',
    returnFlavor: 'Still hear the school bell every time I walk by.',
  },
  {
    id: 'kenlo-software',
    label: 'Kenlo Software',
    x: 510,
    y: 60,
    width: 130,
    height: 90,
    doorOffsetX: 18,
    flavor: 'Also worked here! Great friends, great environment! I led the Data Migration team.',
    returnFlavor: 'Still clocked in — the work keeps evolving.',
  },

  // Row 2 — middle street: University Unicamp, Airport, Bank
  {
    id: 'unicamp',
    label: 'Unicamp',
    x: 40,
    y: 200,
    width: 170,
    height: 90,
    route: '/resume',
    flavor: 'My alma mater! Where I got my first Bachelors degree! And my second! And where I work today! Such a mom!',
    returnFlavor: 'Back on campus — some things never change.',
  },
  {
    id: 'airport',
    label: 'Airport',
    x: 430,
    y: 200,
    width: 220,
    height: 90,
    route: '/contact',
    flavor: 'I have butterflies in my stomach every time! I love exploring the world, living in different cities than my own, making new friends, building new projects! I did my doctoral studies abroad, and soon embarking on a new adventure!',
    returnFlavor: 'Still no new arrivals, but the gate is always open.',
  },
  {
    id: 'bank',
    label: 'Bank',
    x: 720,
    y: 200,
    width: 130,
    height: 90,
    flavor: 'This represents my evolving purchasing power. As a joke! Evolving vehicles: Scooter, Motorcycle, Car. I miss my bike!',
    returnFlavor: 'Still just an idea — support options coming soon!',
  },

  // Row 3 — bottom street: Gym, Supermarket, House, Hospital, Park
  {
    id: 'gym',
    label: 'Gym',
    x: 40,
    y: 340,
    width: 120,
    height: 90,
    flavor: 'Today, I try to keep healthy by finding a work-life balance. Keep it up! Or you will need to check in to the hospital!',
    returnFlavor: 'Still keeping up the habit.',
  },
  {
    id: 'supermarket',
    label: 'Supermarket',
    x: 180,
    y: 340,
    width: 150,
    height: 90,
    flavor: 'Also part of a healthy life. You are what you eat! Health receipts here soon!',
    returnFlavor: 'Same shelves, same snacks, still good.',
  },
  {
    id: 'house',
    label: 'House',
    x: 400,
    y: 340,
    width: 130,
    height: 90,
    route: '/about',
    flavor: 'Recharging station. My home is my realm. Two doggies I love to death, and a mischievous kitty. Malbec is the puppy boy, Pietra is the puppy girl, Valentina is the kitty girl. Restoring my Happiness bar.',
    returnFlavor: "Back home again — nothing's changed, but it's good to visit.",
  },
  {
    id: 'hospital',
    label: 'Hospital',
    x: 600,
    y: 340,
    width: 140,
    height: 90,
    doorOffsetX: -35,
    flavor: "If you don't go regularly to the gym, or to the groceries store, you will get sick. Come here to restore your Health bar.",
    returnFlavor: 'All good here, just a check-up.',
  },
  {
    id: 'park',
    label: 'Park',
    x: 780,
    y: 340,
    width: 110,
    height: 90,
    flavor: 'Contemplation site. I love nature, and everything in it. The feeling of belonging.',
    returnFlavor: 'Still peaceful by the water.',
  },
]
