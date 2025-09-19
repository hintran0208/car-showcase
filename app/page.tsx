import { HeroSection } from '@/components/HeroSection'
import { CarCard } from '@/components/CarCard'
import { cars } from '@/data/cars'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  const featuredCars = cars.slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Featured Cars Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Collection
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our hand-picked selection of the most exceptional vehicles
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          
          <div className="text-center">
            <Link 
              href="/cars"
              className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold text-lg transition-all duration-200 hover:bg-gray-800 hover:scale-105 group"
            >
              View All Cars
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
