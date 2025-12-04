import React from 'react'
import { Link } from 'react-router-dom'
interface ProductCardProps {
  id: string
  name: string
  description: string
  price: number
  image: string
}
export function ProductCard({
  id,
  name,
  description,
  price,
  image,
}: ProductCardProps) {
  return (
    <Link to={`/product/${id}`} className="group">
      <div className="bg-[#3E1A00] rounded-lg overflow-hidden border border-[#F47C0F]/20 hover:border-[#F47C0F] transition-all duration-300 hover:shadow-lg hover:shadow-[#F47C0F]/20">
        <div className="aspect-square overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-[#FFF042] mb-2">{name}</h3>
          <p className="text-gray-300 text-sm mb-4 line-clamp-2">
            {description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-[#F47C0F]">
              Rp{price.toLocaleString('id-ID')}
            </span>
            <button className="bg-[#F47C0F] hover:bg-[#FFF042] text-white hover:text-[#2B1B0E] px-4 py-2 rounded-lg font-semibold transition-all duration-200">
              Lihat Detail
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
