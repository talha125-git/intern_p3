import { useState } from 'react';
import {
  FaRegBell,
  FaBars,
} from 'react-icons/fa';

function Spendings() {
  const [activePeriod, setActivePeriod] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [budget, setBudget] = useState(5000);

  const periods = [
    { id: 'week', label: 'Weekly' },
    { id: 'month', label: 'Monthly' },
    { id: 'year', label: 'Yearly' }
  ];

  const categories = [
    { id: 'all', label: 'All', color: 'bg-blue-500' },
    { id: 'development', label: 'Development', color: 'bg-orange-500' },
    { id: 'design', label: 'Design', color: 'bg-purple-500' },
    { id: 'marketing', label: 'Marketing', color: 'bg-green-500' },
    { id: 'content', label: 'Content', color: 'bg-pink-500' }
  ];

  const spendingsData = [
    { id: 1, name: 'Website Redesign', category: 'development', amount: 2500, date: '2024-01-15', vendor: 'Tech Studio', status: 'paid' },
    { id: 2, name: 'Logo Design', category: 'design', amount: 800, date: '2024-01-10', vendor: 'Design Pros', status: 'paid' },
    { id: 3, name: 'SEO Campaign', category: 'marketing', amount: 1200, date: '2024-01-05', vendor: 'Growth Agency', status: 'pending' },
    { id: 4, name: 'Content Writing', category: 'content', amount: 600, date: '2024-01-03', vendor: 'Content Hub', status: 'paid' },
    { id: 5, name: 'App Development', category: 'development', amount: 4500, date: '2024-01-20', vendor: 'Dev Masters', status: 'processing' },
    { id: 6, name: 'Social Media Ads', category: 'marketing', amount: 900, date: '2024-01-18', vendor: 'Ad Experts', status: 'paid' },
  ];

  const monthlyData = [3000, 4500, 3800, 5200, 4200, 4800, 5000, 5500, 6000, 5800, 6200, 6500];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Calculate totals
  const totalSpent = spendingsData.reduce((sum, item) => sum + item.amount, 0);
  const remainingBudget = budget - totalSpent;
  const spentPercentage = Math.min((totalSpent / budget) * 100, 100);

  // Filter spendings by category
  const filteredSpendings = selectedCategory === 'all' 
    ? spendingsData 
    : spendingsData.filter(item => item.category === selectedCategory);

  // Calculate category totals
  const categoryTotals = categories.map(cat => {
    const total = spendingsData
      .filter(item => cat.id === 'all' || item.category === cat.id)
      .reduce((sum, item) => sum + item.amount, 0);
    return { ...cat, total };
  });

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
            <div className="h-8 font-bold text-xl">Spendings</div>
            <span className="text-lg text-white"> <FaRegBell /> </span>
          </div>

          {/* Welcome Text */}
          <div className="mb-8 ml-7">
            <h1 className="text-3xl font-bold">Track Spendings</h1>
            <p className="text-gray-500">Monitor your expenses and budget</p>
          </div>

          {/* Period Selector */}
          <div className="flex mb-6">
            {periods.map((period) => (
              <button
                key={period.id}
                onClick={() => setActivePeriod(period.id)}
                className={`flex-1 py-3 mx-1 rounded-xl font-medium ${
                  activePeriod === period.id
                    ? 'bg-white text-green-600 shadow'
                    : 'text-gray-500'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Budget Overview Card */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Budget Overview</h2>
            <span className="text-gray-500">{activePeriod === 'month' ? 'This Month' : activePeriod === 'week' ? 'This Week' : 'This Year'}</span>
          </div>

          {/* Budget Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Spent: ${totalSpent.toLocaleString()}</span>
              <span className="text-gray-600">Budget: ${budget.toLocaleString()}</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${
                  spentPercentage > 80 ? 'bg-red-500' : 
                  spentPercentage > 50 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${spentPercentage}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>$0</span>
              <span>${budget.toLocaleString()}</span>
            </div>
          </div>

          {/* Remaining Budget */}
          <div className="bg-green-50 rounded-xl p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600 text-sm">Remaining Budget</p>
                <p className="text-2xl font-bold text-green-600">
                  ${remainingBudget.toLocaleString()}
                </p>
              </div>
              <div className="text-4xl">💰</div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="px-4 py-6">
        <div className="mb-4">
          <h3 className="text-lg font-bold mb-3">Categories</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg flex items-center ${
                  selectedCategory === category.id
                    ? 'bg-gray-800 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <div className={`w-3 h-3 ${category.color} rounded-full mr-2`}></div>
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Spending Chart */}
        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Spending Trend</h3>
            <span className="text-sm text-gray-500">Last 6 months</span>
          </div>
          
          <div className="flex items-end h-32 space-x-2">
            {monthlyData.slice(-6).map((amount, index) => {
              const maxAmount = Math.max(...monthlyData);
              const height = (amount / maxAmount) * 80;
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className={`w-full rounded-t ${
                      amount > 5500 ? 'bg-red-500' : 
                      amount > 4500 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ height: `${height}px` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">
                    {months[monthlyData.length - 6 + index]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Recent Transactions</h3>
            <button className="text-green-600 font-medium">View All</button>
          </div>

          <div className="space-y-3">
            {filteredSpendings.map((spending) => (
              <div
                key={spending.id}
                className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center"
              >
                <div className="flex items-center">
                  <div className={`w-10 h-10 ${categories.find(c => c.id === spending.category)?.color || 'bg-gray-500'} rounded-lg flex items-center justify-center mr-3`}>
                    <span className="text-white text-lg">
                      {spending.category === 'development' ? '💻' : 
                       spending.category === 'design' ? '🎨' : 
                       spending.category === 'marketing' ? '📈' : 
                       spending.category === 'content' ? '📝' : '💰'}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium">{spending.name}</h4>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>{spending.vendor}</span>
                      <span className="mx-2">•</span>
                      <span>{spending.date}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-bold text-lg">${spending.amount.toLocaleString()}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(spending.status)}`}>
                    {spending.status.charAt(0).toUpperCase() + spending.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mt-6 bg-white rounded-xl shadow p-4">
          <h3 className="font-bold mb-4">Category Breakdown</h3>
          <div className="space-y-3">
            {categoryTotals.slice(1).map((category) => {
              const percentage = (category.total / totalSpent) * 100;
              return (
                <div key={category.id} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center">
                      <div className={`w-3 h-3 ${category.color} rounded-full mr-2`}></div>
                      {category.label}
                    </span>
                    <span className="font-medium">${category.total.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${category.color} rounded-full`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Spendings;