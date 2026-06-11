export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Projects</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Academic Research */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-2">🩺 Multimodal AI for Malaria Diagnosis</h2>
          <p className="text-sm text-emerald-600 font-medium mb-3">Academic Research</p>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li>• Combines symptoms + microscopy images</li>
            <li>• Designed for low-resource settings</li>
            <li>• CNNs, multimodal fusion, explainable AI</li>
          </ul>
        </div>

        {/* GitHub Project 1 */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-2">🩺 Breast Cancer Predictor</h2>
          <p className="text-sm text-emerald-600 font-medium mb-3">Streamlit App</p>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li>• Random Forest model</li>
            <li>• Real-time prediction + batch CSV analysis</li>
            <li>• SHAP-based explanations</li>
          </ul>
        </div>

        {/* GitHub Project 2 */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-2">🎫 Ticketing System</h2>
          <p className="text-sm text-emerald-600 font-medium mb-3">Django E-Ticketing</p>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li>• Event management platform</li>
            <li>• Operational activity enhancement</li>
          </ul>
        </div>

        {/* GitHub Project 3 */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-2">✨ StellarMotion Symphony</h2>
          <p className="text-sm text-emerald-600 font-medium mb-3">Interactive Art Installation</p>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li>• Real-time motion tracking</li>
            <li>• Mediapipe pose + hand tracking</li>
            <li>• Audio-visual effects</li>
          </ul>
        </div>

        {/* GitHub Project 4 */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-2">📷 Seam Carving</h2>
          <p className="text-sm text-emerald-600 font-medium mb-3">Content-Aware Resizing</p>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li>• Python implementation</li>
            <li>• Image retargeting algorithm</li>
          </ul>
        </div>

        {/* Professional Project */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-2">💰 Financial Transaction Analytics</h2>
          <p className="text-sm text-emerald-600 font-medium mb-3">LAPO Microfinance</p>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li>• Multi-branch transaction monitoring</li>
            <li>• Data accuracy + management reporting</li>
          </ul>
        </div>

        {/* Research Project */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow md:col-span-2">
          <h2 className="text-xl font-bold text-gray-800 mb-2">💧 Disease Surveillance Data Pipeline</h2>
          <p className="text-sm text-emerald-600 font-medium mb-3">Ubuntu Research Lab</p>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li>• Waterborne disease data collection + preprocessing</li>
            <li>• Integrated public regional datasets for epidemiological analysis</li>
          </ul>
        </div>
      </div>
    </div>
  );
}