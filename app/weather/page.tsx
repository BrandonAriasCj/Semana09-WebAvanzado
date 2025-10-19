import axios from 'axios'
import ClientWeatherWidget from './ClientWeatherWidget'

interface WeatherData {
  current_weather: {
    temperature: number
    windspeed: number
    weathercode: number
  }
}

async function getWeatherServer() {
  // Lima, Perú
  const response = await axios.get(
    'https://api.open-meteo.com/v1/forecast?latitude=-12.04&longitude=-77.03&current_weather=true'
  )
  return response.data as WeatherData
}

export default async function WeatherDashboard() {
  const serverWeather = await getWeatherServer()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">
          ☁️ Dashboard del Clima
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          {/* SSR Card */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-900">Lima - SSR</h2>
            </div>
            <div className="text-5xl font-bold text-blue-600 mb-2">
              {serverWeather.current_weather.temperature}°C
            </div>
            <p className="text-gray-600">
              Viento: {serverWeather.current_weather.windspeed} km/h
            </p>
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                ✅ Datos obtenidos en el servidor - SEO friendly
              </p>
            </div>
          </div>

          {/* CSR Card */}
          <ClientWeatherWidget />
        </div>

        {/* Tabla comparativa */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-gray-900 text-xl font-bold mb-4">📊 Comparación SSR vs CSR</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-gray-900 px-4 py-3 text-left font-semibold">Característica</th>
                  <th className="text-gray-900 px-4 py-3 text-left font-semibold">SSR</th>
                  <th className="text-gray-900 px-4 py-3 text-left font-semibold">CSR</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-200">
                  <td className="text-gray-700 px-4 py-3 font-medium">SEO</td>
                  <td className="px-4 py-3 text-green-600">✅ Excelente</td>
                  <td className="px-4 py-3 text-red-600">❌ Limitado</td>
                </tr>
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td className="text-gray-700 px-4 py-3 font-medium">Tiempo inicial</td>
                  <td className="px-4 py-3 text-green-600">✅ Rápido</td>
                  <td className="px-4 py-3 text-yellow-600">⚠️ Más lento</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="text-gray-700 px-4 py-3 font-medium">Interactividad</td>
                  <td className="px-4 py-3 text-yellow-600">⚠️ Recarga página</td>
                  <td className="px-4 py-3 text-green-600">✅ Dinámica</td>
                </tr>
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td className="text-gray-700 px-4 py-3 font-medium">Carga del servidor</td>
                  <td className="px-4 py-3 text-red-600">❌ Alta</td>
                  <td className="px-4 py-3 text-green-600">✅ Baja</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
