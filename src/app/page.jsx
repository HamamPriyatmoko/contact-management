import Link from 'next/link';
import Image from 'next/image'; // Opsional, jika Anda punya gambar/ilustrasi

// Komponen ikon sederhana (SVG) untuk bagian fitur
const FeatureIcon = ({ children }) => (
  <div className="flex items-center justify-center w-16 h-16 mb-6 bg-indigo-100 rounded-full">
    {children}
  </div>
);

export default function LandingPage() {
  return (
    <div className="bg-white text-gray-800">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <Link href="/" className="text-2xl font-bold text-indigo-600">
                ContactFlow
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link
                  href="/login"
                  className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-md text-sm font-medium transition-colors">
                  Get Started Free
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gray-50">
          <div className="max-w-7xl mx-auto py-24 px-6 sm:py-32 sm:px-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              <span className="block">Manajemen Kontak Lebih Mudah</span>
              <span className="block text-indigo-600 mt-2">dengan ContactFlow</span>
            </h1>
            <p className="mt-6 max-w-lg mx-auto text-xl text-gray-500">
              Simpan, kelola, dan akses semua kontak penting Anda di satu tempat yang aman dan mudah
              dijangkau. Ucapkan selamat tinggal pada kontak yang berantakan.
            </p>
            <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
              <Link
                href="/register"
                className="w-full sm:w-auto px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10">
                Daftar Sekarang
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">Semua yang Anda Butuhkan</h2>
              <p className="mt-4 text-lg text-gray-500">
                Fitur canggih untuk membuat hidup Anda lebih terorganisir.
              </p>
            </div>

            <div className="mt-16 grid gap-12 md:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <FeatureIcon>
                  <svg
                    className="w-8 h-8 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </FeatureIcon>
                <h3 className="text-xl font-bold">Kontak Terpusat</h3>
                <p className="mt-2 text-gray-500">
                  Simpan semua kontak Anda—dari klien hingga teman—di satu database yang aman dan
                  terorganisir.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <FeatureIcon>
                  <svg
                    className="w-8 h-8 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </FeatureIcon>
                <h3 className="text-xl font-bold">Pencarian Cepat</h3>
                <p className="mt-2 text-gray-500">
                  Temukan kontak yang Anda butuhkan dalam hitungan detik dengan fitur pencarian dan
                  filter yang canggih.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <FeatureIcon>
                  <svg
                    className="w-8 h-8 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </FeatureIcon>
                <h3 className="text-xl font-bold">Akses Kapan Saja</h3>
                <p className="mt-2 text-gray-500">
                  Aplikasi berbasis web memungkinkan Anda mengakses kontak dari perangkat apa pun,
                  di mana pun Anda berada.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-50">
          <div className="max-w-4xl mx-auto text-center py-16 px-6 sm:py-20 sm:px-8">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              <span className="block">Siap Mengorganisir Kontak Anda?</span>
            </h2>
            <p className="mt-4 text-lg leading-6 text-gray-500">
              Mulai kelola kontak Anda secara efisien hari ini. Gratis untuk memulai.
            </p>
            <Link
              href="/register"
              className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 sm:w-auto">
              Buat Akun Gratis
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800">
        <div className="max-w-7xl mx-auto py-6 px-6 sm:px-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} ContactFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
