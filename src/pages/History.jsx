import { useState } from 'react';
import {
  FaRegBell,
  FaBars,
  FaStar
} from 'react-icons/fa';

function History() {
  const [activeFilter, setActiveFilter] = useState('new');

  const filters = ['New', 'In-Progress', 'Finished'];
  const jobs = [
    { id: 1, title: 'Accounting & Finance', date: '2020-May-03', rate: '£20/hr' },
    { id: 2, title: 'Data Entry Specialist', date: '2020-May-05', rate: '£15/hr' },
  ];

  return (
    <div className="min-h-screen px-3 bg-gray-50">
      {/* Header */}
      <div className="relative bg-white rounded-b-[50px]  shadow-lg overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500 rounded-full"></div>

        <div className="relative z-10 px-4 py-6">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-8">
             <FaBars className="ml-7 text-xl" />
            <div className="h-8 font-bold text-xl">History</div>
            <div className="">
              <span className="text-lg text-white"> <FaRegBell /> </span>
            </div>
          </div>

          <div className="flex items-center mb-6">
            <div className="flex-1 ml-7">
              <h1 className="text-3xl font-bold">Talha</h1>
              <p className="text-gray-500 mb-1">Cinch</p>
              <div className="flex items-center">
                <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <span className="ml-2 font-medium">5/5</span>
              </div>
            </div>

            <div>
              <div className="w-24 h-24 rounded-full border-2 border-orange-500 bg-gray-300 flex items-center justify-center">
                <span className="text-gray-600 text-2xl">T</span>
              </div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-3 mb-8">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter.toLowerCase())}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold ${activeFilter === filter.toLowerCase()
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        
      </div>

      {/* Jobs List */}
      <div className="px-5 pt-16 pb-10">
        <h2 className="text-xl font-bold mb-4">Recent Jobs</h2>
        <div className="space-y-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border-2 border-blue-900 rounded-xl p-5 flex justify-between items-center shadow-sm"
            >
              <div>
                <h3 className="font-bold text-blue-900 mb-1">{job.title}</h3>
                <p className="text-sm text-gray-500 mb-1">Date: {job.date}</p>
                <p className="text-sm text-gray-500">Rate: {job.rate}</p>
              </div>
              <span className="text-gray-400">→</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default History;