import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function SofaSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 text-gray-800">
      {/* Header */}
      <header className="sticky top-0 bg-white shadow z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold tracking-wide">
            ソファーーーーーーーーーーーーーーーーーーーー
          </h1>
          <nav className="space-x-6 text-lg">
            <a href="#about" className="hover:underline">About</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#concept" className="hover:underline">Concept</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center bg-black text-white overflow-hidden">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold text-center"
        >
          Endless Sofa, Endless World.
        </motion.h2>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto py-20 px-6 text-center">
        <h3 className="text-3xl font-semibold mb-6">About</h3>
        <p className="text-lg leading-relaxed text-gray-700">
          ソファーーーーーーーーーーーーーーーーーーーーは、ただの家具ではありません。<br />
          空間を超え、概念として広がり続ける、現代アート的存在です。<br />
          部屋に、宇宙に、田んぼに、体育館に。どこにでも伸びていくソファ。<br />
          その長さは、見る人の想像力に委ねられています。
        </p>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-semibold text-center mb-12">Gallery</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "/sofa-room.png",
              "/sofa-mirror.png",
              "/sofa-space.png",
              "/sofa-ricefield.png",
              "/sofa-grass.png",
              "/sofa-cloud.png",
              "/sofa-gym.png",
              "/sofa-desert.png",
              "/sofa-road.png"
            ].map((src, i) => (
              <Card key={i} className="overflow-hidden">
                <CardContent className="p-0">
                  <img src={src} alt={`Sofa scene ${i+1}`} className="w-full h-64 object-cover" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Concept */}
      <section id="concept" className="max-w-5xl mx-auto py-20 px-6 text-center">
        <h3 className="text-3xl font-semibold mb-6">Concept</h3>
        <p className="text-lg leading-relaxed text-gray-700">
          ソファーーーーーーーーーーーーーーーーーーーーは「長さ」という単純な概念を<br />
          極限まで引き伸ばすことで、場所や文脈を揺らす試みです。<br />
          それは単なるギャグでもあり、詩でもあり、風景に溶け込む不条理です。
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 text-center">
        <p>© 2025 ソファーーーーーーーーーーーーーーーーーーーー公式サイト</p>
      </footer>
    </div>
  );
}
