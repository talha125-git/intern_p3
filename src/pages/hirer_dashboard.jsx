import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaBars,
  FaStar,
  FaRegBell
} from 'react-icons/fa';

function Dashboard() {
  
 

  

  return (
    <div className="min-h-screen  bg-gray-50 px-3 pb-20">
      {/* Profile Header */}
      <div className="relative rounded-b-[50px] shadow-lg overflow-hidden bg-white">
        {/* Orange Circle */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500 rounded-full"></div>

        <div className="relative  z-10 px-4 py-6">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-8">
            {/* humburger  */}
            <FaBars className="ml-7 text-xl" />
            <div className="h-8 font-bold text-xl">Dashboard</div>
            <FaRegBell className="text-lg text-white" />
          </div>

          {/* Profile Info */}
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

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {/* First Row */}
            <div className="text-center py-2">
              <span className="block text-lg font-bold">0</span>
              <span className="text-xs text-gray-500 uppercase">Feedbacks</span>
            </div>
            <div className="text-center py-2">
              <span className="block text-lg font-bold">0</span>
              <span className="text-xs text-gray-500 uppercase">Followers</span>
            </div>
            <div className="text-center py-2">
              <span className="block text-lg font-bold">0</span>
              <span className="text-xs text-gray-500 uppercase">Following</span>
            </div>

            {/* Second Row */}
            <div className="text-center py-2 border-t pt-3">
              <span className="block text-lg font-bold">2</span>
              <span className="text-xs text-gray-500 uppercase">New Work</span>
            </div>
            <div className="text-center py-2 border-t pt-3">
              <span className="block text-lg font-bold">0</span>
              <span className="text-xs text-gray-500 uppercase">In-Progress</span>
            </div>
            <div className="text-center py-2 border-t pt-3">
              <span className="block text-lg font-bold">0</span>
              <span className="text-xs text-gray-500 uppercase">Finished</span>
            </div>
          </div>

          {/* About Me */}
          <p className="text-gray-500">about me text here</p>
        </div>
      </div>

      {/* Skills Card */}
      <div className="px-4 mt-4">
        <div className="bg-orange-500 text-white rounded-2xl p-6 shadow-lg">
          <h4 className="text-xl font-bold mb-4">My Industry & Skills</h4>
          <div className="bg-white text-gray-800 px-5 py-2 rounded-xl inline-block font-medium">
            Accounting & Finance
          </div>
        </div>
      </div>

      
    </div>
  );
}

export default Dashboard;