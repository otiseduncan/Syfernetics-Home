export const showroomPath = '/demos/garza-auto'
export const photoPath = '/images/garza-demo'
export const officialInventory = 'https://garzaautomotive.com/inventory'

export const vehicles = [
  {
    id: 'camry', name: 'Toyota Camry', shortName: 'Camry', year: 2018, trim: 'LE', style: 'Sedan',
    engine: '2.5L four-cylinder', seats: 5, cargoAccess: 'Separate trunk', cargo: '15.1 cu ft of trunk space',
    description: 'The Camry keeps groceries and luggage in a separate trunk. Its low loading height makes it easy to try your usual bags before a drive.',
    photoAlt: { front: 'Silver 2018 Toyota Camry LE viewed from the front left.', rear: 'The same silver Camry from the rear, showing the trunk lid.' },
    cabinUrl: 'https://cdn.dealereprocess.org/cdn/brochures/toyota/2018-camry.pdf#page=12',
    guideUrl: 'https://cdn.dealereprocess.org/cdn/brochures/toyota/2018-camry.pdf#page=35',
    questions: ['Will my everyday bags fit through the trunk opening?', 'Can a rear passenger sit comfortably behind my driving position?'],
  },
  {
    id: 'tacoma', name: 'Toyota Tacoma', shortName: 'Tacoma', year: 2023, trim: 'TRD Off-Road Double Cab', style: 'Pickup',
    engine: '3.5L V6', seats: 5, cargoAccess: 'Open bed and tailgate', cargo: '5- or 6-ft bed options',
    description: 'The Double Cab has a second row of seats and a separate open bed. Check which bed length fits both your gear and your parking space.',
    photoAlt: { front: 'Black 2023 Toyota Tacoma TRD Off-Road Double Cab viewed from the front left.', rear: 'The same black Tacoma from the rear right, showing the tailgate and bed.' },
    cabinUrl: 'https://www.toyota.com/content/dam/toyota/brochures/pdf/2023/tacoma_ebrochure.pdf#page=9',
    guideUrl: 'https://www.toyota.com/content/dam/toyota/brochures/pdf/2023/tacoma_ebrochure.pdf#page=13',
    questions: ['What is the bed length on this truck, and will my gear fit between the wheel wells?', 'Can I park it comfortably and get into the back seat in my usual parking space?'],
  },
  {
    id: 'cr-v', name: 'Honda CR-V', shortName: 'CR-V', year: 2015, trim: 'EX-L', style: 'SUV',
    engine: '2.4L four-cylinder', seats: 5, cargoAccess: 'Rear liftgate', cargo: '35.2 cu ft behind rear seats',
    description: 'The liftgate opens into the cabin. Folding the rear seatbacks expands the cargo area to 70.9 cubic feet for larger loads.',
    photoAlt: { front: 'Gray 2015 Honda CR-V EX-L viewed from the front right.', rear: 'The same gray CR-V from the rear left, showing its liftgate.' },
    cabinUrl: 'https://cdn.dealereprocess.org/cdn/brochures/honda/2015-crv.pdf#page=8',
    guideUrl: 'https://hondanews.com/en-US/releases/2015-cr-v-specifications-features',
    questions: ['Can I load my stroller, luggage or work gear with the rear seats up?', 'Can I fold the rear seats and reach the liftgate comfortably?'],
  },
] as const

export type Vehicle = typeof vehicles[number]
export type View = 'front' | 'rear'
export const vehiclePath = (vehicle: Vehicle) => `${showroomPath}/${vehicle.id}`
export const vehicleImage = (vehicle: Vehicle, view: View) => `${photoPath}/showroom-${vehicle.id}-${view}.webp`
