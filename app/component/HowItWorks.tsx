import React from "react";
import { FaCamera, FaMapMarkedAlt, FaCheckCircle, FaGift } from "react-icons/fa";

const steps = [
  {
    icon: <FaCamera className="text-green-700 text-3xl" />,
    title: "Ambil Foto",
    desc: "Foto titik sampah yang ingin dilaporkan menggunakan smartphone.",
  },
  {
    icon: <FaMapMarkedAlt className="text-green-700 text-3xl" />,
    title: "Kirim Lokasi",
    desc: "Sistem otomatis mendeteksi lokasi GPS dari laporan sampah.",
  },
  {
    icon: <FaCheckCircle className="text-green-700 text-3xl" />,
    title: "Validasi",
    desc: "Laporan diverifikasi dan diteruskan ke pemerintah setempat.",
  },
  {
    icon: <FaGift className="text-green-700 text-3xl" />,
    title: "Dapatkan Poin",
    desc: "Setiap laporan valid memberi poin yang bisa ditukar sembako.",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="mt-30 w-full py-16 bg-gradient-to-b from-green-100 to-green-200"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-4">
          Cara Kerja Garbage Recognition
        </h2>
        <p className="text-green-800/80 mb-12 max-w-2xl mx-auto">
          Laporkan sampah dengan mudah hanya dalam empat langkah sederhana.
        </p>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition"
            >
              <div className="p-4 bg-green-100 rounded-full mb-4">
                {step.icon}
              </div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                {step.title}
              </h3>
              <p className="text-green-700 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
