import React from "react";
import { FaRecycle, FaMapMarkerAlt, FaGift } from "react-icons/fa";

const Features = () => {
  return (
    <section id="features" className="py-16 bg-gradient-to-b from-green-50 to-green-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-4">Fitur Utama</h2>
        <p className="text-green-700 mb-10">Solusi digital untuk melaporkan, memantau, dan mengelola sampah secara kolaboratif.</p>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
            <FaRecycle className="text-green-600 text-4xl mx-auto mb-4" />
            <h3 className="font-semibold text-lg">Pengenalan Sampah</h3>
            <p className="text-green-700 text-sm">Upload foto dan sistem mengenali jenis sampah.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
            <FaMapMarkerAlt className="text-green-600 text-4xl mx-auto mb-4" />
            <h3 className="font-semibold text-lg">Laporan Lokasi</h3>
            <p className="text-green-700 text-sm">Sampah terdeteksi dengan GPS dan dikirim ke pemerintah setempat.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
            <FaGift className="text-green-600 text-4xl mx-auto mb-4" />
            <h3 className="font-semibold text-lg">Reward System</h3>
            <p className="text-green-700 text-sm">Dapatkan poin dari laporan valid untuk ditukar sembako.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
