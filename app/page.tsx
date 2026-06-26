import IndiaMap from "../components/IndiaMap";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#071A24] px-5 py-8 sm:px-6 sm:py-12 md:px-8 md:py-16 lg:px-16 lg:py-10 flex items-center justify-center">
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-16">
        {/* Left Content */}
        <div className="flex-1 w-full lg:max-w-2xl">
          <p className="text-[#00CFFF] font-semibold tracking-widest text-xs sm:text-sm uppercase mb-3 sm:mb-4">
            PAN INDIA PRESENCE
          </p>

          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 md:mb-6">
            Our Presence in India
          </h1>

          <p className="text-[#9FB3C8] text-base sm:text-lg md:text-xl leading-relaxed max-w-md">
            We stepped into 20+ locations across India, delivering reliable
            energy solutions with operational excellence and industry-leading
            expertise.
          </p>
        </div>

        {/* Right Map */}
        <div className="flex-1 w-full flex justify-center items-center">
          <IndiaMap />
        </div>
      </div>
    </main>
  );
}