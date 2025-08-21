const ContactHelp = () => {
  return (
    <section id="contact" className="py-16 bg-gradient-to-b from-green-100 to-green-200">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-4">Kontak Bantuan</h2>
        <p className="text-green-700 mb-6">Butuh bantuan? Hubungi kami melalui form berikut.</p>
        <form className="bg-white p-6 rounded-2xl shadow-md flex flex-col gap-4">
          <input type="text" placeholder="Nama" className="border p-2 rounded-md" />
          <input type="email" placeholder="Email" className="border p-2 rounded-md" />
          <textarea placeholder="Pesan" className="border p-2 rounded-md"></textarea>
          <button className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition">Kirim</button>
        </form>
      </div>
    </section>
  );
};

export default ContactHelp;
