'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Car } from '@/lib/types'
import { Badge } from '@/components/Badge'
import { Zap, Fuel, Gauge, Car as CarIcon } from 'lucide-react'

interface CarCardProps {
  car: Car
}

export function CarCard({ car }: CarCardProps) {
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
        return <Zap className="h-4 w-4" />
      case 'sports':
        return <Gauge className="h-4 w-4" />
      default:
        return <CarIcon className="h-4 w-4" />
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
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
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
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold">{car.brand}</h3>
          <p className="text-lg opacity-90">{car.model}</p>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(car.price)}
            </span>
            <span className="text-sm text-gray-500">{car.year}</span>
          </div>
          <p className="text-gray-600 text-sm line-clamp-2">{car.description}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <Gauge className="h-4 w-4" />
            <span>{car.specs.horsepower} HP</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Fuel className="h-4 w-4" />
            <span>{car.specs.fuelType}</span>
          </div>
          {car.specs.acceleration && (
            <div className="flex items-center gap-2 text-gray-600 col-span-2">
              <Zap className="h-4 w-4" />
              <span>{car.specs.acceleration}</span>
            </div>
          )}
        </div>
        
        <Link 
          href={`/cars/${car.id}`}
          className="block w-full bg-gray-900 text-white text-center py-3 rounded-xl font-semibold transition-colors duration-200 hover:bg-gray-800"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}