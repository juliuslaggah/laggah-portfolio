export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-emerald-800 to-teal-800 text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center md:text-left md:flex md:justify-between md:items-center">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold">
              Julius Laggah
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Software Engineer & AI Researcher
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                MSc Software Engineering
              </span>
              <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                Multimodal AI
              </span>
              <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                Healthcare AI
              </span>
            </div>
          </div>
          <div className="mt-8 md:mt-0">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-left">
              <p className="text-blue-100 mb-2">📍 Location</p>
              <p className="font-medium">Tianjin, China / Sierra Leone</p>
              <p className="text-blue-100 mt-3 mb-2">📧 Email</p>
              <p className="font-medium">laggahjulius@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}