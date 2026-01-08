import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';

import Dashboard from './pages/hirer_dashboard.jsx';
import History from './pages/History';
import Jobs from './pages/Jobs';
import Services from './pages/Services';
import PostAJob from './pages/Post_a_Job.jsx';
import Settings from './pages/Settings';
import Spendings from './pages/Spendings.jsx';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Footer />
       
        <main className="">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/history" element={<History />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/post-a-job" element={<PostAJob />} />
            <Route path="/spendings" element={<Spendings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;