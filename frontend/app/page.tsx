import { mockJobs } from './mockData';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 text-slate-800">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-bold text-blue-600">PCKLANG</h1>
          <nav className="space-x-4 text-sm font-medium">
            <button className="hover:text-blue-600">Career Seeker View</button>
            <button className="text-gray-400 hover:text-blue-600">Recruiter Dashboard</button>
          </nav>
        </header>

        {/* Mock AI Semantic Search */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4">Semantic Matchmaking</h2>
          <div className="flex gap-4">
            <input 
              type="text" 
              disabled
              value="Portuguese speaker with hospitality experience looking to relocate..."
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-500"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700">
              Match
            </button>
          </div>
          <p className="text-sm text-green-600 mt-3 flex items-center gap-2">
            <span>✓ Resume embedded</span>
            <span>✓ 3 highly relevant global roles found outside the US</span>
          </p>
        </section>

        {/* Job Feed */}
        <div className="space-y-4">
          {mockJobs.map((job) => (
            <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between gap-4">
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold">{job.title}</h3>
                  {job.culturalBadge && (
                    <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full font-medium border border-purple-200">
                      🌍 Cultural Bridge Verified
                    </span>
                  )}
                </div>
                <p className="text-gray-600 font-medium mb-1">{job.company} • {job.location}</p>
                <p className="text-sm text-gray-500 mb-4">{job.description}</p>
                <div className="flex gap-2">
                  {job.tags.map(tag => (
                    <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-end justify-between min-w-[120px]">
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{job.matchScore}%</div>
                  <div className="text-xs text-gray-400 uppercase font-semibold">Match Score</div>
                </div>
                <button className="w-full bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800">
                  Apply Now
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
