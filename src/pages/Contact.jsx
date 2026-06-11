export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Contact</h1>

      {/* Contact Info Card */}
      <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Get in touch</h2>
        <div className="space-y-3 text-gray-600">
          <p>
            <span className="font-bold text-gray-800">Email:</span>{' '}
            <a href="mailto:laggahjulius@gmail.com" className="text-emerald-600 hover:underline">
              laggahjulius@gmail.com
            </a>
          </p>
          <p>
            <span className="font-bold text-gray-800">Phone:</span> +23277753360
          </p>
          <p>
            <span className="font-bold text-gray-800">GitHub:</span>{' '}
            <a href="https://github.com/juliuslaggah" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">
              github.com/juliuslaggah
            </a>
          </p>
          <p>
            <span className="font-bold text-gray-800">Location:</span> Tianjin, China / Sierra Leone
          </p>
        </div>
      </div>

      {/* References Card */}
      <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">References</h2>
        <div className="space-y-4 text-gray-600">
          <div>
            <p className="font-bold text-gray-800">Professor Wei Wan</p>
            <p className="text-sm">Thesis Supervisor</p>
            <p>Nankai University, College of Software</p>
            <p className="text-emerald-600">weiwangorg@163.com</p>
          </div>
          <div className="border-t border-gray-100 pt-3">
            <p className="font-bold text-gray-800">Professor XuDong Li</p>
            <p className="text-sm">Nankai University, College of Software</p>
            <p className="text-emerald-600">leexudong@nankai.edu.cn</p>
          </div>
          <div className="border-t border-gray-100 pt-3">
            <p className="font-bold text-gray-800">Mr. Ishaq KaiKai</p>
            <p className="text-sm">Bank of Sierra Leone</p>
            <p className="text-emerald-600">ishaqkaikai06@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}