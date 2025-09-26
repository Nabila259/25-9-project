 export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-5xl w-full flex items-center justify-between p-10">
        
        {/* Left Side - Name and Intro */}
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Nabila
          </h1>
          <p className="text-lg text-gray-600">
            I am learning and working with Artificial Intelligence (AI).
          </p>
        </div>

        {/* Right Side - Picture */}
        <div>
          <img
            src="/nabila.jpg" // apni image ko public folder me daalna (public/nabila.jpg)
            alt="Nabila"
            className="w-40 h-40 rounded-full object-cover shadow-lg"
          />
        </div>

      </div>
    </main>
  );
}
