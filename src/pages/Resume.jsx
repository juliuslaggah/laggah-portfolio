export default function Resume() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Resume</h1>

      {/* Download Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-2">📄 Academic Resume</h2>
          <p className="text-gray-600 text-sm mb-4">Research, thesis, publications, lab experience</p>
          <a 
            href="/resume-academic.pdf" 
            className="inline-block bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
            download
          >
            Download PDF
          </a>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-2">💼 Professional Resume</h2>
          <p className="text-gray-600 text-sm mb-4">Work history, leadership, technical skills</p>
          <a 
            href="/resume-professional.pdf" 
            className="inline-block bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
            download
          >
            Download PDF
          </a>
        </div>
      </div>

      {/* Quick Summary Card */}
      <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Quick Summary</h2>
        <div className="space-y-3 text-gray-600">
          <p>
            <span className="font-bold text-gray-800">Education:</span> MSc Software Engineering (Nankai University), BSc Computer Science (University of Makeni)
          </p>
          <p>
            <span className="font-bold text-gray-800">Experience:</span> Data Analyst, Bank Manager, Branch Manager (ICT) – 8+ years
          </p>
          <p>
            <span className="font-bold text-gray-800">Research:</span> Multimodal AI, Healthcare AI, Explainable AI
          </p>
          <p>
            <span className="font-bold text-gray-800">Awards:</span> Long Term Service Award (2023), SME Finance Summit (2023), Managerial Skills & Leadership (2021)
          </p>
        </div>
      </div>
    </div>
  );
}