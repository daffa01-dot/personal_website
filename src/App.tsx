
export default function HomePage() {
  return (
    <>
      <div className="flex flex-col w-full min-h-screen bg-amber-700 relative">
        {/* NAVBAR */}
        <div className="navbar bg-amber-900 shadow-sm w-full z-10">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl text-white">
              SAID MUHAMMAD DAFFA
            </a>
            <a className="btn btn-ghost text-xl text-white/80">Web Developer</a>
          </div>
          <div className="flex-none">
            <div className="dropdown dropdown-end"></div>
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt="Tailwind CSS Navbar component"
                    src="/images/formal.jpeg"
                  />
                </div>
                <div className="stack w-48">
                  <img src="/images/formal.jpeg" className="rounded-box" />
                  <img src="/images/wisuda.jpeg" className="rounded-box" />
                  <img src="/images/informal.jpeg" className="rounded-box" />
                </div>
              </div>
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              ></ul>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        
        <div className="w-full flex justify-start items-start mt-10 px-4 pb-20">
          <div className="w-full max-w-2xl flex flex-col items-start gap-6 mx-auto md:mx-0">
            {/* HOVER GALLERY */}
            <figure className="hover-gallery max-w-60">
              <img src="/images/formal.jpeg" />
              <img src="/images/informal.jpeg" />
              <img src="/images/bebas.jpeg" />
              <img src="/images/formal.jpeg" />
            </figure>

            {/* TENTANG SAYA */}
            <section className="text-white text-left space-y-3 max-w-xl">
              <div className="space-y-1">
                <span className="text-lg uppercase tracking-widest font-semibold text-sky-400">
                  TENTANG SAYA
                </span>
                <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                  Menjembatani Kode dan Desain Visual
                </h2>
              </div>

              <p className="text-sm md:text-base text-stone-200 leading-relaxed">
                Halo! Saya Said Muhammad Daffa, seorang Student Web Developer.
                Saya lulusan Sistem Informasi pada UPI YPTK PADANG. Saya
                memiliki kecintaan mendalam pada pembuatan antarmuka web yang
                tidak hanya fungsional, tetapi juga memberikan pengalaman visual
                yang memikat dan inklusif bagi pengguna.
              </p>

              <p className="text-sm md:text-base text-stone-200 leading-relaxed">
                Fokus saya saat ini adalah menguasai teknologi frontend modern
                untuk mengubah ide desain yang kompleks menjadi kode yang
                bersih, responsif, dan teroptimasi dengan baik.
              </p>
            </section>

            {/* SKILLS */}
            <section className="text-white text-left space-y-3 max-w-xl">
              <div className="space-y-1">
                <span className="text-lg uppercase tracking-widest font-semibold text-sky-400">
                  Skill
                </span>
                <h2 className="text-lg md:text-2xl font-bold tracking-tight">
                  Front-End Skills
                </h2>
                <h3 className="text-stone-300">
                  Technologies like HTML, CSS, JavaScript, React, Angular, etc.
                </h3>
              </div>

              <div className="space-y-1">
                <h2 className="text-lg md:text-2xl font-bold tracking-tight">
                  Back-End Skills
                </h2>
                <h3 className="text-stone-300">
                  Frameworks and languages like Node.js, Express, Django, or
                  Ruby on Rails
                </h3>
              </div>

              <div className="space-y-1">
                <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                  DevOps & Tools
                </h2>
                <h3 className="text-stone-300">
                  Docker, Git, Jenkins, AWS, or CI/CD solutions.
                </h3>
              </div>
            </section>

            {/* CONTACT TAGS */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/20 text-white backdrop-blur-xs">
                Contact me
              </span>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/20 text-white backdrop-blur-xs">
                IG = Saiddaffa
              </span>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/20 text-white backdrop-blur-xs">
                e-mail : saiddaffa123@gmail.com
              </span>
            </div>

            {/* EXPERIENCE */}
            <div className="space-y-1 text-white">
              <span className="text-lg uppercase tracking-widest font-semibold text-sky-400">
                Experience
              </span>
            </div>

            <p className="text-sm md:text-base text-stone-200 leading-relaxed ">
              Saya lulus dari perkuliahan pada tahun 2025 dari fakultas ilmu
              Komputer dan sekarang sedang menjadi student pada purwadhika
              dengan program web development
            </p>

            <div className="space-y-1 text-white">
              <span className="text-lg uppercase tracking-widest font-semibold text-sky-400">
                Portofolio
              </span>
            </div>

            <p className="text-sm md:text-base text-stone-200 leading-relaxed ">
              Situation:
              TechStart AI, sebuah perusahaan rintisan di bidang
              teknologi, memiliki blog yang jarang diperbarui. Trafik organik
              bulanan mereka stagnan di angka 500 pengunjung. Mereka membutuhkan
              konten edukatif yang mendalam untuk menarik minat para pendiri
              startup (bukan teknis) agar menggunakan alat otomatisasi AI
              mereka.
            </p>
            <p className="text-sm md:text-base text-stone-200 leading-relaxed ">
              Task:
              Saya bertanggung jawab penuh untuk menyusun strategi,
              melakukan riset kata kunci, dan menulis 8 artikel blog pilar dalam
              waktu dua bulan. Target utamanya adalah meningkatkan trafik
              organik sebesar 40% dan mengedukasi pembaca tentang efisiensi AI
              tanpa menggunakan istilah teknis yang rumit.
            </p>
           <p className="text-sm md:text-base text-stone-200 leading-relaxed ">
              Action:
              Saya melakukan riset kompetitor menggunakan SEO Surf untuk
              menemukan celah konten. Saya menulis artikel panduan dengan gaya
              bahasa yang santai namun otoritatif, mengubah konsep AI yang rumit
              menjadi analogi bisnis sehari-hari. Selain itu, saya membuat
              infografis sederhana menggunakan Canva untuk meningkatkan
              visualisasi data dan menyisipkan panggilan aksi (CTA) yang
              persuasif di setiap akhir artikel.
            </p>
            <p className="text-sm md:text-base text-stone-200 leading-relaxed ">
              Result:
              Dalam waktu tiga bulan setelah penerbitan, trafik blog organik
              melonjak sebesar 55%, melampaui target awal. Tiga dari artikel
              pilar berhasil masuk ke halaman pertama hasil pencarian Google
              untuk kata kunci utama. Klien juga melaporkan adanya peningkatan
              sebesar 12% pada pendaftaran uji coba gratis produk mereka
              langsung dari tautan di dalam blog.
            </p>

            {/* MOBILE FILTER */}
            <div className="flex items-center gap-3 md:hidden bg-white mt-3 rounded-sm justify-center p-1 text-gray-600 text-xs font-medium w-full">
              <h6 className="text-orange-600 font-bold">All</h6>
              <h6>Active</h6>
              <h6>Completed</h6>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
