import { Car } from '@/lib/types'

export const cars: Car[] = [
  {
    id: '1',
    brand: 'Tesla',
    model: 'Model S Plaid',
    year: 2024,
    price: 129990,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&h=600&fit=crop',
    description: 'The quickest accelerating sedan ever built, with a tri-motor all-wheel drive powertrain.',
    features: ['Autopilot', 'Premium Interior', 'Supercharging', 'Over-the-air Updates'],
    specs: {
      engine: 'Tri-Motor Electric',
      horsepower: 1020,
      transmission: 'Single-Speed',
      fuelType: 'Electric',
      mpg: '120 MPGe',
      topSpeed: '200 mph',
      acceleration: '0-60 in 1.99s'
    },
    category: 'electric',
    availability: 'available'
  },
  {
    id: '2',
    brand: 'Porsche',
    model: '911 Turbo S',
    year: 2024,
    price: 230000,
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=800&h=600&fit=crop',
    description: 'The ultimate sports car experience with turbocharged performance and precision engineering.',
    features: ['Sport Chrono Package', 'PASM', 'Ceramic Brakes', 'Sport Exhaust'],
    specs: {
      engine: '3.8L Twin-Turbo Flat-6',
      horsepower: 640,
      transmission: '8-Speed PDK',
      fuelType: 'Gasoline',
      mpg: '18/24',
      topSpeed: '205 mph',
      acceleration: '0-60 in 2.6s'
    },
    category: 'sports',
    availability: 'available'
  },
  {
    id: '3',
    brand: 'BMW',
    model: 'X7 M50i',
    year: 2024,
    price: 98900,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
    description: 'Luxury SUV that combines spacious comfort with dynamic performance.',
    features: ['Panoramic Sunroof', 'Harman Kardon Sound', 'Adaptive Suspension', '7-Seater'],
    specs: {
      engine: '4.4L Twin-Turbo V8',
      horsepower: 523,
      transmission: '8-Speed Automatic',
      fuelType: 'Gasoline',
      mpg: '15/21',
      topSpeed: '155 mph',
      acceleration: '0-60 in 4.5s'
    },
    category: 'suv',
    availability: 'available'
  },
  {
    id: '4',
    brand: 'Mercedes-Benz',
    model: 'S-Class AMG S63',
    year: 2024,
    price: 175000,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
    description: 'The pinnacle of luxury and performance, combining elegance with raw power.',
    features: ['Massage Seats', 'Burmester Sound', 'Air Suspension', 'Executive Package'],
    specs: {
      engine: '4.0L Twin-Turbo V8',
      horsepower: 630,
      transmission: '9-Speed AMG Speedshift',
      fuelType: 'Gasoline',
      mpg: '16/24',
      topSpeed: '186 mph',
      acceleration: '0-60 in 3.5s'
    },
    category: 'luxury',
    availability: 'available'
  },
  {
    id: '5',
    brand: 'Ford',
    model: 'Mustang Shelby GT500',
    year: 2024,
    price: 85000,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&h=600&fit=crop',
    description: 'American muscle car icon with supercharged V8 power and track-focused performance.',
    features: ['Track Package', 'Recaro Seats', 'Carbon Fiber Wheels', 'Launch Control'],
    specs: {
      engine: '5.2L Supercharged V8',
      horsepower: 760,
      transmission: '7-Speed Dual-Clutch',
      fuelType: 'Gasoline',
      mpg: '12/18',
      topSpeed: '180 mph',
      acceleration: '0-60 in 3.3s'
    },
    category: 'sports',
    availability: 'coming-soon'
  },
  {
    id: '6',
    brand: 'Audi',
    model: 'e-tron GT',
    year: 2024,
    price: 107500,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
    description: 'Electric grand tourer that combines sustainability with Audi\'s signature luxury.',
    features: ['Virtual Cockpit', 'Matrix LED', 'Air Suspension', 'Fast Charging'],
    specs: {
      engine: 'Dual Electric Motors',
      horsepower: 469,
      transmission: 'Single-Speed',
      fuelType: 'Electric',
      mpg: '107 MPGe',
      topSpeed: '152 mph',
      acceleration: '0-60 in 3.9s'
    },
    category: 'electric',
    availability: 'available'
  }
]