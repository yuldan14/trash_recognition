const Rewards = () => {
  return (
    <section id="rewards" className="py-16 bg-gradient-to-b from-green-100 to-green-200">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-4">Reward System</h2>
        <p className="text-green-700 mb-8">Kumpulkan poin dari laporan valid dan tukarkan dengan kebutuhan pokok.</p>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-white rounded-2xl shadow-md p-6">🎁 <p className="mt-2">Paket Sembako</p></div>
          <div className="bg-white rounded-2xl shadow-md p-6">🥬 <p className="mt-2">Sayuran Segar</p></div>
          <div className="bg-white rounded-2xl shadow-md p-6">🍚 <p className="mt-2">Beras 5kg</p></div>
        </div>
      </div>
    </section>
  );
};

export default Rewards;
