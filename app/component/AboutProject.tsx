import React from "react";
import Image from "next/image";

const AboutProject = () => {
  return (
    <div className=" w-full h-max md:flex">
      <div className="w-full flex justify-center">
        <Image
          src="/garbage.jpg"
          width={200}
          height={200}
          alt="garbage"
          className=""
        />
      </div>
      <div className="text-justify px-5 font-sans">
        <b>Garbage Recognition</b> adalah solusi digital untuk mengatasi
        penumpukan sampah di berbagai titik kota. Dengan melibatkan partisipasi
        aktif masyarakat, kami menciptakan sistem pelaporan berbasis gambar dan
        lokasi yang memudahkan warga melaporkan titik-titik sampah secara
        langsung kepada pemerintah setempat. Setiap laporan yang valid akan
        ditindaklanjuti, dan sebagai bentuk apresiasi, pelapor akan mendapatkan
        poin yang dapat ditukar dengan kebutuhan pokok seperti sembako. Bersama,
        kita wujudkan lingkungan yang bersih dan sehat melalui teknologi dan
        kolaborasi warga.
      </div>
      <div className="w-full flex justify-center mt-5">
        <button
          className="px-6 py-2 bg-green-600 text-white rounded-md shadow-md transition-colors duration-300"
        >
          Mulai Laporkan
        </button>
      </div>
    </div>
  );
};

export default AboutProject;
