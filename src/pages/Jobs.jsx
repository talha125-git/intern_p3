import { useState } from 'react';

function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen pb-20 font-sans">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container flex justify-between mx-auto p-4">
          <a className="navbar-brand font-bold text-primary text-2xl" href="#">
            iyou<span className="text-orange-500">work</span>
          </a>
          <button
            className="navbar-toggler border-0 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >

          </button>



          <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block font-semibold`} id="navmenu">
            <ul className="navbar-nav ms-auto flex flex-col md:flex-row md:space-x-8">
              <li className="nav-item relative group">
                <a
                  className="nav-link text-gray-700 hover:text-blue-500 py-2 inline-block transition-colors duration-200"
                  href="#jobs"
                >
                  Jobs
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300 ease-out"></span>
                </a>
              </li>
              <li className="nav-item relative group">
                <a
                  className="nav-link text-gray-700 hover:text-blue-500 py-2 inline-block transition-colors duration-200"
                  href="#sectors"
                >
                  Sectors
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300 ease-out"></span>
                </a>
              </li>
              <li className="nav-item relative group">
                <a
                  className="nav-link text-gray-700 hover:text-blue-500 py-2 inline-block transition-colors duration-200"
                  href="#how"
                >
                  How it works
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300 ease-out"></span>
                </a>
              </li>
            </ul>
          </div>
          <button className="nav-item md:ml-3">
            <a className="btn btn-primary bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors" href="#">
              Sign Up
            </a>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-12 md:py-20 text-center bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Find flexible jobs on iyouwork
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Download the iyouwork Jobs App and discover flexible jobs that match your skills.
          </p>
          <a href="#" className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors">
            Get the App
          </a>
        </div>
      </section>

      {/* Sectors Section */}
      <section id="sectors" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Explore Job Sectors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Retail Card */}
            <div className="text-center">
              <div className="sector-card p-4">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Retail"
                  className="w-full h-48 object-cover rounded-xl mb-4"
                />
                <h5 className="text-xl font-bold text-blue-500 mb-2">Retail</h5>
                <p className="text-gray-600">Cashiers, Sales Assistants, Shelf Stockers</p>
              </div>
            </div>

            {/* Hospitality Card */}
            <div className="text-center">
              <div className="sector-card p-4">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Hospitality"
                  className="w-full h-48 object-cover rounded-xl mb-4"
                />
                <h5 className="text-xl font-bold text-blue-500 mb-2">Hospitality</h5>
                <p className="text-gray-600">Service Staff, Bartenders, Kitchen Help</p>
              </div>
            </div>

            {/* Logistics Card */}
            <div className="text-center">
              <div className="sector-card p-4">
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Logistics"
                  className="w-full h-48 object-cover rounded-xl mb-4"
                />
                <h5 className="text-xl font-bold text-blue-500 mb-2">Logistics</h5>
                <p className="text-gray-600">Warehouse, Delivery & Packing Jobs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how" className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="p-6 border border-gray-200 rounded-xl bg-white hover:shadow-lg transition-shadow">
                <div className="text-3xl font-bold text-blue-500 mb-4">1</div>
                <h5 className="text-xl font-bold text-blue-500 mb-3">Create your profile</h5>
                <p className="text-gray-600">Sign up, fill out your skills and availability.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="p-6 border border-gray-200 rounded-xl bg-white hover:shadow-lg transition-shadow">
                <div className="text-3xl font-bold text-blue-500 mb-4">2</div>
                <h5 className="text-xl font-bold text-blue-500 mb-3">Browse jobs</h5>
                <p className="text-gray-600">Find flexible jobs tailored to you.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="p-6 border border-gray-200 rounded-xl bg-white hover:shadow-lg transition-shadow">
                <div className="text-3xl font-bold text-blue-500 mb-4">3</div>
                <h5 className="text-xl font-bold text-blue-500 mb-3">Apply & work</h5>
                <p className="text-gray-600">Apply in the app, get hired, and start working.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 text-center text-white bg-blue-500">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Get Work That Fits Your Life</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            With iyouwork, choose when and where you want to work.
          </p>
          <a href="#" className="inline-block bg-white text-blue-500 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg text-lg transition-colors">
            Download App
          </a>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            {/* Testimonial 1 */}
            <div className="md:w-1/2 lg:w-1/3">
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <p className="text-gray-700 text-lg italic mb-6">
                  "Thanks to iyouwork, I can choose shifts near me and earn quickly!"
                </p>
                <p className="font-bold text-gray-900 mb-0">— Alex T.</p>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="md:w-1/2 lg:w-1/3">
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <p className="text-gray-700 text-lg italic mb-6">
                  "Super easy to find jobs that fit my schedule."
                </p>
                <p className="font-bold text-gray-900 mb-0">— Sara K.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-center text-white">
        <div className="container mx-auto px-4">
          <p className="mb-0">© 2025 iyouwork.com — All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;