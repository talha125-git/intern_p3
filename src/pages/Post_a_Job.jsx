import { useState } from 'react';
import {
  FaRegBell,
  FaBars,
} from 'react-icons/fa';
function PostAJob() {
  const [jobData, setJobData] = useState({
    title: '',
    category: '',
    description: '',
    budget: '',
    location: '',
    duration: '',
    urgent: false
  });

  const categories = [
    'Web Development',
    'Mobile Development',
    'Graphic Design',
    'Content Writing',
    'Digital Marketing',
    'Data Entry',
    'Customer Service',
    'Accounting'
  ];

  const durations = [
    'Less than 1 week',
    '1-2 weeks',
    '2-4 weeks',
    '1-3 months',
    '3-6 months',
    'More than 6 months'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setJobData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Job posted:', jobData);
    // Here you would typically make an API call
    alert('Job posted successfully!');
    // Reset form
    setJobData({
      title: '',
      category: '',
      description: '',
      budget: '',
      location: '',
      duration: '',
      urgent: false
    });
  };

  return (
    <div className="min-h-screen px-3 pb-20 bg-gray-50">
      {/* Header */}
      <div className="relative bg-white rounded-b-[50px] shadow-lg overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500 rounded-full"></div>

        <div className="relative z-10 px-4 py-6">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-8">
            <FaBars className="ml-7 text-xl" />
            <div className="h-8 font-bold text-xl">Post a Job</div>
            <span className="text-lg text-white"> <FaRegBell /> </span>
          </div>

          {/* Welcome Text */}
          <div className="mb-8 ml-7">
            <h1 className="text-3xl font-bold">Create New Job</h1>
            <p className="text-gray-500">Fill in the details to post your job</p>
          </div>
        </div>
      </div>

      {/* Job Form */}
      <div className="px-5 mt-6 pb-10">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 mb-4">
          <div className="space-y-6">
            {/* Job Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Title *
              </label>
              <input
                type="text"
                name="title"
                value={jobData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="e.g., Senior React Developer"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                name="category"
                value={jobData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Description *
              </label>
              <textarea
                name="description"
                value={jobData.description}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="Describe the job requirements, responsibilities, and expectations..."
              />
            </div>

            {/* Budget and Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget ($) *
                </label>
                <input
                  type="number"
                  name="budget"
                  value={jobData.budget}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="e.g., 5000"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={jobData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="e.g., Remote, New York, etc."
                />
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expected Duration
              </label>
              <select
                name="duration"
                value={jobData.duration}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              >
                <option value="">Select duration</option>
                {durations.map((dur) => (
                  <option key={dur} value={dur}>{dur}</option>
                ))}
              </select>
            </div>

            {/* Urgent Job */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="urgent"
                name="urgent"
                checked={jobData.urgent}
                onChange={handleChange}
                className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
              />
              <label htmlFor="urgent" className="ml-3 text-sm font-medium text-gray-700">
                Mark as Urgent Job ⚡
                <p className="text-xs text-gray-500 mt-1">Urgent jobs get 3x more visibility</p>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <button
              type="submit"
              className="w-full bg-orange-500 text-white font-semibold py-4 rounded-lg hover:bg-orange-600 transition-colors shadow-lg"
            >
              Post Job Now
            </button>
          </div>
        </form>

        {/* Tips Section */}
        <div className="bg-white  rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <span className="mr-2">💡</span>
            Tips for Better Job Posts
          </h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Be specific about skills and experience required</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Include clear deliverables and milestones</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Set a realistic budget based on market rates</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Add relevant keywords for better searchability</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Specify if remote work is allowed</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default PostAJob;