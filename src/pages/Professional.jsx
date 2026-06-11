export default function Professional() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 scroll-mt-20">Professional Experience</h1>
      
      <div className="space-y-6">
        
        {/* Data Analyst */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <div className="flex flex-wrap justify-between items-start mb-3">
            <h2 className="text-xl font-bold text-gray-800">Data Analyst</h2>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">Oct 2024 - Present</span>
          </div>
          <p className="text-gray-600 font-medium mb-3">Innovative Technology Research & Entrepreneurship, Makeni</p>
          <ul className="space-y-2 text-gray-600">
            <li>• Data collection, cleaning, and preprocessing</li>
            <li>• Digital transformation and database management</li>
            <li>• Reporting and data visualization</li>
          </ul>
        </div>

        {/* Bank Manager */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <div className="flex flex-wrap justify-between items-start mb-3">
            <h2 className="text-xl font-bold text-gray-800">Bank Manager</h2>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">Oct 2023 - Aug 2024</span>
          </div>
          <p className="text-gray-600 font-medium mb-3">LAPO Microfinance Company Ltd, Sierra Leone</p>
          <ul className="space-y-2 text-gray-600">
            <li>• Led branch operations and ensured compliance</li>
            <li>• Supervised staff and improved service delivery</li>
            <li>• Monitored transactions and enforced internal controls</li>
          </ul>
        </div>

        {/* Branch Manager (ICT) */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-600 hover:shadow-md transition-shadow">
          <div className="flex flex-wrap justify-between items-start mb-3">
            <h2 className="text-xl font-bold text-gray-800">Branch Manager (ICT)</h2>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">2019 - 2021</span>
          </div>
          <p className="text-gray-600 font-medium mb-3">LAPO Microfinance Company Ltd, Sierra Leone</p>
          <ul className="space-y-2 text-gray-600">
            <li>• Managed branch IT operations and system reliability</li>
            <li>• Oversaw financial transaction systems and data accuracy</li>
            <li>• Supervised IT staff across multiple branches</li>
          </ul>
        </div>

        {/* Skills Card */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl shadow-sm p-6 border-l-4 border-emerald-600">
          <h2 className="text-xl font-bold text-gray-800 mb-4">⚡ Technical Skills</h2>
          <div className="flex flex-wrap gap-2">
            {['Software Development', 'Backend Systems & API', 'Data Processing', 'Machine Learning', 'Python', 'SQL', 'Managerial & Leadership'].map((skill) => (
              <span key={skill} className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 shadow-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}