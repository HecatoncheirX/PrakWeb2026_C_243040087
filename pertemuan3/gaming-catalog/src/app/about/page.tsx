export const metadata = {
  title: "Tentang Kami – ReL GamesStore",
  description: "Kenali lebih dekat ReL GamesStore, spesialis PC gaming custom Indonesia.",
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-5xl font-black mb-4">
          Tentang{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            ReL GamesStore
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Kami adalah tim berpengalaman yang berdedikasi membangun PC gaming terbaik
          untuk komunitas Indonesia.
        </p>
      </div>

      {/* ─── Kisah Kami, Misi Kami, dan Nilai Kami — disatukan ─── */}
      <div className="bg-gray-900 border border-gray-700 rounded-3xl p-10 space-y-10">

        {/* Kisah Kami */}
        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">Kisah Kami</h2>
          <p className="text-gray-400 leading-relaxed">
            Berdiri sejak 2018, ReL GamesStore lahir dari kecintaan terhadap dunia
            gaming dan teknologi. Berawal dari workshop kecil di Bandung, kami kini
            telah melayani lebih dari 2.000 pelanggan di seluruh Indonesia. Setiap unit
            yang kami rakit merupakan hasil dari dedikasi dan komitmen kami terhadap
            kualitas yang tidak pernah kami kompromikan.
          </p>
        </div>

        <hr className="border-gray-700" />

        {/* Misi Kami */}
        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">Misi Kami</h2>
          <p className="text-gray-400 leading-relaxed">
            Menyediakan PC gaming berkualitas tinggi dengan harga yang terjangkau.
            Setiap unit dirakit dengan penuh perhatian, diuji menyeluruh, dan
            dilengkapi garansi resmi 2 tahun. Kami percaya bahwa setiap gamer berhak
            mendapatkan performa terbaik tanpa harus menguras kantong, dan itulah
            yang mendorong kami untuk terus berinovasi setiap harinya.
          </p>
        </div>

        <hr className="border-gray-700" />

        {/* Nilai Kami */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-white">Nilai Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                title: "Performa",
                desc: "Hanya komponen terbaik yang kami gunakan. Setiap build diuji dengan standar performa ketat sebelum sampai ke tangan pelanggan.",
              },
              {
                title: "Kepercayaan",
                desc: "Garansi resmi 2 tahun dan layanan purna jual yang responsif. Kepuasan pelanggan adalah prioritas utama kami.",
              },
              {
                title: "Inovasi",
                desc: "Selalu mengikuti perkembangan teknologi hardware terkini agar produk kami tetap relevan dan kompetitif di kelasnya.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-gray-800 border border-gray-700 rounded-2xl p-6 hover:border-purple-500/40 transition-colors"
              >
                <h3 className="font-bold text-lg text-white mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
