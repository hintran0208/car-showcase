import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { cars } from '@/data/cars'
import { Badge } from '@/components/Badge'
import { ArrowLeft, Zap, Gauge, Car as CarIcon, Calendar, Settings, Check } from 'lucide-react'

interface CarDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function CarDetailPage({ params }: CarDetailPageProps) {
  const { id } = await params
  const car = cars.find(c => c.id === id)

  if (!car) {
    notFound()
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'electric':
        return <Zap className="h-5 w-5" />
      case 'sports':
        return <Gauge className="h-5 w-5" />
      default:
        return <CarIcon className="h-5 w-5" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'electric':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'sports':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'luxury':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'suv':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'sold':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'coming-soon':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link 
          href="/cars" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-200">
              <Image
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge 
                  variant="secondary" 
                  className={getCategoryColor(car.category)}
                >
                  {getCategoryIcon(car.category)}
                  {car.category}
                </Badge>
                <Badge 
                  variant="secondary" 
                  className={getAvailabilityColor(car.availability)}
                >
                  {car.availability}
                </Badge>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {car.brand} {car.model}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-bold text-gray-900">
                  {formatPrice(car.price)}
                </span>
                <div className="flex items-center gap-1 text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <span>{car.year}</span>
                </div>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                {car.description}
              </p>
            </div>

            {/* Key Specs */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Gauge className="h-5 w-5 text-gray-700" />
                  </div>
                  <span className="font-semibold text-gray-900">Power</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{car.specs.horsepower}</p>
                <p className="text-sm text-gray-500">Horsepower</p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Zap className="h-5 w-5 text-gray-700" />
                  </div>
                  <span className="font-semibold text-gray-900">Acceleration</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {car.specs.acceleration?.split(' ')[0] || 'N/A'}
                </p>
                <p className="text-sm text-gray-500">0-60 mph</p>
              </div>
            </div>

            {/* Full Specifications */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Specifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Engine</span>
                  <span className="font-medium text-gray-900">{car.specs.engine}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Horsepower</span>
                  <span className="font-medium text-gray-900">{car.specs.horsepower} HP</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Transmission</span>
                  <span className="font-medium text-gray-900">{car.specs.transmission}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Fuel Type</span>
                  <span className="font-medium text-gray-900">{car.specs.fuelType}</span>
                </div>
                {car.specs.mpg && (
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Fuel Economy</span>
                    <span className="font-medium text-gray-900">{car.specs.mpg}</span>
                  </div>
                )}
                {car.specs.topSpeed && (
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Top Speed</span>
                    <span className="font-medium text-gray-900">{car.specs.topSpeed}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Key Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {car.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex gap-4">
              <button 
                className="flex-1 bg-gray-900 text-white py-4 px-8 rounded-xl font-semibold text-lg transition-colors duration-200 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={car.availability !== 'available'}
              >
                {car.availability === 'available' ? 'Contact Dealer' : 
                 car.availability === 'sold' ? 'Sold Out' : 'Coming Soon'}
              </button>
              <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold text-lg transition-colors duration-200 hover:border-gray-400">
                Save to Favorites
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}