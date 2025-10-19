export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-2xl mx-auto mb-6">
            🎬
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Películas Populares
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Descubre las películas más populares del momento
          </p>
        </div>

        {/* Características */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl mx-auto mb-4">
              ⚡
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">SSR & CSR</h3>
            <p className="text-gray-600 text-sm">
              Implementación correcta de Server Side Rendering y Client Side Rendering
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-xl mx-auto mb-4">
              🎨
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Diseño Limpio</h3>
            <p className="text-gray-600 text-sm">
              UI minimalista y moderna con Tailwind CSS
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-xl mx-auto mb-4">
              🔍
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">OMDB API</h3>
            <p className="text-gray-600 text-sm">
              Integración con OMDB API para datos reales de películas
            </p>
          </div>
        </div>

        {/* Botón principal */}
        <div className="text-center">
          <a
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-white font-medium transition-colors inline-flex items-center gap-2"
            href="/movies"
          >
            🎬 Ver Películas Populares
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Tecnologías */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm mb-4">Construido con:</p>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="bg-gray-100 px-3 py-1 rounded-full text-gray-700 text-sm">Next.js 15</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full text-gray-700 text-sm">TypeScript</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full text-gray-700 text-sm">Tailwind CSS</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full text-gray-700 text-sm">OMDB API</span>
          </div>
        </div>
      </main>
    </div>
  );
}
