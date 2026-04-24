import { useEffect } from "react"

export default function BMWDetails() {

  return (
    <div className="mt-8 p-5 bg-blue-50 rounded-lg border-t-4 border-blue-900">
      <h2 className="text-blue-900 text-2xl font-bold mb-4">🌟 More About BMW M5</h2>
      
      <p className="leading-relaxed mb-4 text-black">
        BMW M5 me powerful V8 engine hota hai, advanced technology ke saath,
        aur yeh 0-100 km/h sirf kuch seconds me achieve kar leti hai.
      </p>

      {/* Added more nice details */}
      <div className="mt-4">
        <h3 className="text-blue-900 font-semibold mb-2 text-lg">🎯 Amazing Features:</h3>
        <ul className="space-y-1 leading-relaxed mb-5 text-black">
          <li>🎨 <strong>M Design:</strong> Aggressive front bumper, side skirts, aur rear diffuser</li>
          <li>📱 <strong>iDrive System:</strong> 14.9-inch curved display with latest tech</li>
          <li>🎵 <strong>Sound System:</strong> Bowers & Wilkins diamond surround sound</li>
          <li>🛞 <strong>Wheels:</strong> 20-inch M light alloy wheels</li>
          <li>🎮 <strong>Driving Modes:</strong> Comfort, Sport, Sport Plus, aur Track mode</li>
        </ul>

        <h3 className="text-blue-900 font-semibold mb-2 text-lg">💎 Luxury Interior:</h3>
        <ul className="space-y-1 leading-relaxed mb-5 text-black">
          <li>🪑 <strong>Seats:</strong> Premium leather M sport seats with heating & cooling</li>
          <li>✨ <strong>Ambient Lighting:</strong> Customizable 3D LED lights with 12+ colors</li>
          <li>📊 <strong>Digital Display:</strong> 12.3-inch fully digital instrument cluster</li>
          <li>🔊 <strong>Exhaust Sound:</strong> Iconic M performance exhaust note</li>
        </ul>

        <h3 className="text-blue-900 font-semibold mb-2 text-lg">🏆 Why People Love M5:</h3>
        <p className="leading-relaxed italic">
          "BMW M5 ek perfect combination hai luxury aur performance ka. 
          Yeh ek family car bhi hai aur jab chahe track monster bhi ban sakti hai! 
          Isme comfort bhi hai aur jab accelerator dabao, toh rocket ki speed!" 🚀
        </p>
      </div>
    </div>
  )
}