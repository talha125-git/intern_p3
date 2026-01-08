import { useState } from 'react';
import {
  FaRegBell,
  FaBars,
} from 'react-icons/fa';

function Services() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'web', name: 'Web Development' },
    { id: 'mobile', name: 'Mobile App' },
    { id: 'design', name: 'Design' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'writing', name: 'Writing' },
  ];

  const services = [
    { 
      id: 1, 
      title: 'Website Development', 
      category: 'web',
      provider: 'Tech Solutions Inc.',
      rating: 4.8,
      reviews: 124,
      price: '$500 - $2000',
      description: 'Custom website development with modern frameworks',
      featured: true 
    },
    { 
      id: 2, 
      title: 'Mobile App Design', 
      category: 'design',
      provider: 'Design Studio Pro',
      rating: 4.9,
      reviews: 89,
      price: '$1000 - $5000',
      description: 'UI/UX design for iOS and Android apps',
      featured: true 
    },
    { 
      id: 3, 
      title: 'SEO Optimization', 
      category: 'marketing',
      provider: 'Digital Boosters',
      rating: 4.7,
      reviews: 210,
      price: '$300 - $1500',
      description: 'Improve your website search ranking',
      featured: false 
    },
    { 
      id: 4, 
      title: 'Content Writing', 
      category: 'writing',
      provider: 'Content Masters',
      rating: 4.6,
      reviews: 156,
      price: '$50 - $500',
      description: 'Professional articles and blog posts',
      featured: false 
    },
    { 
      id: 5, 
      title: 'React Native Development', 
      category: 'mobile',
      provider: 'App Builders',
      rating: 4.8,
      reviews: 98,
      price: '$1500 - $8000',
      description: 'Cross-platform mobile app development',
      featured: false 
    },
    { 
      id: 6, 
      title: 'Logo Design', 
      category: 'design',
      provider: 'Branding Experts',
      rating: 4.5,
      reviews: 178,
      price: '$100 - $500',
      description: 'Professional logo design for your brand',
      featured: false 
    },
    { 
      id: 7, 
      title: 'Social Media Marketing', 
      category: 'marketing',
      provider: 'Social Growth',
      rating: 4.7,
      reviews: 132,
      price: '$400 - $2000',
      description: 'Boost your social media presence',
      featured: false 
    },
    { 
      id: 8, 
      title: 'E-commerce Website', 
      category: 'web',
      provider: 'Shop Builders',
      rating: 4.9,
      reviews: 205,
      price: '$1000 - $10000',
      description: 'Complete online store solutions',
      featured: true 
    },
  ];

  // Filter services based on category and search
  const filteredServices = services.filter(service => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen px-3 bg-gray-50 pb-20">
      {/* Header */}
      <div className="relative bg-white rounded-b-[50px] shadow-lg overflow-hidden">
         <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500 rounded-full"></div>
        
        <div className="relative z-10 px-4 py-6">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-8">
            <FaBars className="ml-7 text-xl" />
            <div className="h-8 font-bold text-xl">Services</div>
           <span className="text-lg text-white"> <FaRegBell /> </span>
          </div>

          {/* Welcome Text */}
          <div className="mb-8 ml-7">
            <h1 className="text-3xl font-bold">Find Services</h1>
            <p className="text-gray-500">Hire professionals for your needs</p>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Search services..."
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                🔍
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-4 bg-white shadow-sm">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-3 rounded-lg whitespace-nowrap transition-colors ${
                activeCategory === category.id
                  ? 'bg-orange-500 text-white font-semibold'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-4 py-6 pb-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">
            {filteredServices.length} Services Found
          </h2>
          <button className="text-orange-500 font-medium">Filters ⚙️</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-xl shadow-sm border ${
                service.featured ? 'border-orange-300' : 'border-gray-200'
              } overflow-hidden hover:shadow-md transition-shadow`}
            >
              {service.featured && (
                <div className="bg-orange-500 text-white text-xs font-bold px-3 py-1">
                  ⭐ FEATURED
                </div>
              )}
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{service.title}</h3>
                    <p className="text-gray-500 text-sm">{service.provider}</p>
                  </div>
                  <span className="text-lg font-bold text-orange-500">
                    {service.price}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span className="font-medium">{service.rating}</span>
                    <span className="text-gray-500 text-sm ml-1">
                      ({service.reviews} reviews)
                    </span>
                  </div>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No services found
            </h3>
            <p className="text-gray-500">
              Try a different search term or category
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Services;