export default function Academic() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 scroll-mt-20">Academic Profile</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Education Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">🎓 Education</h2>
          <div className="space-y-3">
            <div>
              <p className="font-bold text-gray-800">MSc Software Engineering</p>
              <p className="text-gray-600">Nankai University, Tianjin, China</p>
            </div>
            <div>
              <p className="font-bold text-gray-800">BSc Computer Science</p>
              <p className="text-gray-600">University of Makeni, Sierra Leone</p>
            </div>
          </div>
        </div>

        {/* Thesis Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">📖 Thesis</h2>
          <p className="font-bold text-gray-800">Lightweight Multimodal AI for Early Malaria Diagnosis</p>
          <p className="text-gray-600 mt-2">Combining symptoms and microscopy data for low-resource settings</p>
        </div>

        {/* Research Experience Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">🔬 Research Experience</h2>
          <p className="font-bold text-gray-800">Junior Researcher – Ubuntu Research Lab</p>
          <p className="text-gray-600">Feb 2023 - Aug 2024</p>
          <p className="text-gray-600 mt-2">Disease surveillance research focusing on waterborne diseases</p>
        </div>

        {/* Research Interests Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">💡 Research Interests</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Multimodal Machine Learning</li>
            <li>• Lightweight & Efficient AI for Low-Resource Environments</li>
            <li>• Explainable & Trustworthy AI in Healthcare</li>
            <li>• Intelligent Decision-Support Systems</li>
          </ul>
        </div>
      </div>
    </div>
  );
}