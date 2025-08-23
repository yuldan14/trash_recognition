"use client";

import { useEffect, useRef, useState } from "react";

const Report = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>("");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Ambil daftar perangkat kamera
  useEffect(() => {
    const getDevices = async () => {
      try {
        const allDevices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = allDevices.filter(
          (device) => device.kind === "videoinput"
        );
        setDevices(videoDevices);
        if (videoDevices.length > 0) {
          setSelectedDevice(videoDevices[0].deviceId);
        }
      } catch (err) {
        console.error("Gagal mengambil daftar perangkat:", err);
      }
    };
    getDevices();
  }, []);

  // Mulai kamera sesuai pilihan
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: selectedDevice ? { exact: selectedDevice } : undefined },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Gagal mengakses kamera:", err);
    }
  };

  // Ambil foto + lokasi
  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0);
        setPreview(canvasRef.current.toDataURL("image/png"));
      }
    }

    // Ambil lokasi GPS
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        (err) => {
          console.error("Gagal mengambil lokasi:", err);
        }
      );
    } else {
      console.error("Geolocation tidak didukung browser ini.");
    }
  };

  return (
    <section id="report" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-4">
          Laporan Sampah
        </h2>
        <p className="text-green-700 mb-8">
          Ambil foto & lokasi untuk melaporkan titik sampah di sekitar Anda.
        </p>

        <form className="bg-green-50 p-6 rounded-2xl shadow-md flex flex-col gap-4">
          {/* Pilih Kamera */}
          {devices.length > 0 && (
            <select
              className="border p-2 rounded-md"
              value={selectedDevice}
              onChange={(e) => setSelectedDevice(e.target.value)}
            >
              {devices.map((device, index) => (
                <option key={device.deviceId} value={device.deviceId}>
                  Kamera {index + 1} - {device.label || "Unknown"}
                </option>
              ))}
            </select>
          )}

          {/* Kamera live */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full rounded-md border"
          />

          {/* Canvas tersembunyi */}
          <canvas ref={canvasRef} style={{ display: "none" }} />

          <div className="flex gap-2 justify-center">
            <button
              type="button"
              onClick={startCamera}
              className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
            >
              Buka Kamera
            </button>
            <button
              type="button"
              onClick={takePhoto}
              className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
            >
              Ambil Foto
            </button>
          </div>

          {/* Preview foto */}
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-4 rounded-md border"
            />
          )}

          {/* Koordinat GPS */}
          {location && (
            <p className="text-sm text-gray-700">
              Lokasi: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
            </p>
          )}

          <input
            type="text"
            placeholder="Tambahkan deskripsi..."
            className="border p-2 rounded-md"
          />
          <button className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition">
            Kirim Laporan
          </button>
        </form>
      </div>
    </section>
  );
};

export default Report;
