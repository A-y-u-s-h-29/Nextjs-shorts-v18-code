'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'

// ✅ Dynamic import (important)
const BMWDetails = dynamic(() => import('./components/BMWDetails'))

export default function Page() {
  const [show, setShow] = useState(false)

  return (
    <div className="p-5 font-sans max-w-4xl mx-auto">
      <h1 className="text-blue-900 text-5xl font-bold">
        BMW M5 
      </h1>
      
      <div className="my-5">
        <Image 
          src="/c.avif" 
          alt="BMW M5 Car" 
          width={800} 
          height={500}
          className="rounded-lg w-full h-auto"
        />
      </div>
      
      <p className="text-lg leading-relaxed">
        BMW M5 ek high-performance luxury sedan hai jo speed aur comfort dono
        provide karti hai. Yeh duniya ki sabse fastest sedans mein se ek hai.
      </p>

      {/* Added nice car details */}
      <div className="bg-gray-50 p-4 rounded-lg my-5 border-l-4 border-blue-900">
        <h3 className="text-blue-900 font-semibold mb-2 text-lg">✨ Key Highlights:</h3>
        <ul className="space-y-1 leading-relaxed text-black">
          <li>🏎️ 0-100 km/h: Sirf 3.4 seconds</li>
          <li>⚡ Top Speed: 305 km/h (limited)</li>
          <li>🔧 Engine: 4.4L Twin-Turbo V8</li>
          <li>💪 Horsepower: 617 bhp</li>
          <li>🎮 Drivetrain: M xDrive AWD System</li>
        </ul>
      </div>

      <button 
        onClick={() => setShow(true)}
        className="px-6 py-3 bg-blue-900 text-white rounded-lg cursor-pointer mt-2 font-bold transition-all duration-300 hover:bg-blue-600"
      >
        View More Details 🔍
      </button>

      {/* 👇 Load only when clicked */}
      {show && <BMWDetails />}
    </div>
  )
}