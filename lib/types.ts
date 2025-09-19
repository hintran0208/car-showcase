export interface Car {
  id: string
  brand: string
  model: string
  year: number
  price: number
  image: string
  description: string
  features: string[]
  specs: {
    engine: string
    horsepower: number
    transmission: string
    fuelType: string
    mpg?: string
    topSpeed?: string
    acceleration?: string
  }
  category: 'luxury' | 'sports' | 'suv' | 'electric' | 'classic'
  availability: 'available' | 'sold' | 'coming-soon'
}