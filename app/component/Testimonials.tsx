const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-8">Testimoni Pengguna</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-green-50 p-6 rounded-xl shadow">“Sekarang lebih mudah lapor sampah di sekitar rumah.”</div>
          <div className="bg-green-50 p-6 rounded-xl shadow">“Saya dapat sembako dari poin laporan, sangat membantu.”</div>
          <div className="bg-green-50 p-6 rounded-xl shadow">“Lingkungan jadi bersih berkat partisipasi warga.”</div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
