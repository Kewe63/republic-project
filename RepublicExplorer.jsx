import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  TrendingUp, 
  Users, 
  Github, 
  Twitter, 
  Globe, 
  MessageCircle,
  Star,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Activity,
  Zap,
  Database,
  Code,
  Sparkles
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function RepublicExplorer() {
  const [activeTab, setActiveTab] = useState('discover');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('trending');
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'DeFi',
    website: '',
    github: '',
    twitter: '',
    discord: '',
  });

  // Mock Data
  const projects = [
    {
      id: 1,
      name: 'RepubliDAO',
      category: 'DeFi',
      description: 'Decentralized lending protocol on Republic blockchain',
      logo: '🏦',
      status: 'approved',
      verified: true,
      tvl: 245000000,
      activeUsers: 12500,
      volume24h: 1200000,
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      website: 'https://republidad.io',
      discord: 'https://discord.gg',
      trending: 8.5,
      score: 92,
      metrics: [
        { date: 'Mon', value: 2400 },
        { date: 'Tue', value: 2210 },
        { date: 'Wed', value: 2290 },
        { date: 'Thu', value: 2000 },
        { date: 'Fri', value: 2181 },
        { date: 'Sat', value: 2500 },
        { date: 'Sun', value: 2100 }
      ]
    },
    {
      id: 2,
      name: 'AgentalIntel',
      category: 'AI Agents',
      description: 'Autonomous AI agents for Republic ecosystem',
      logo: '🤖',
      status: 'approved',
      verified: true,
      tvl: 128000000,
      activeUsers: 8900,
      volume24h: 890000,
      trending: 7.2,
      score: 88,
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      website: 'https://agental.ai',
      discord: 'https://discord.gg',
      metrics: [
        { date: 'Mon', value: 1400 },
        { date: 'Tue', value: 1510 },
        { date: 'Wed', value: 1890 },
        { date: 'Thu', value: 1390 },
        { date: 'Fri', value: 1480 },
        { date: 'Sat', value: 1600 },
        { date: 'Sun', value: 1700 }
      ]
    },
    {
      id: 3,
      name: 'DataVault',
      category: 'Data Markets',
      description: 'Privacy-preserving data marketplace',
      logo: '📊',
      status: 'approved',
      verified: false,
      tvl: 89000000,
      activeUsers: 4200,
      volume24h: 450000,
      trending: 6.1,
      score: 78,
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      website: 'https://datavault.io',
      discord: 'https://discord.gg',
      metrics: [
        { date: 'Mon', value: 900 },
        { date: 'Tue', value: 1200 },
        { date: 'Wed', value: 1100 },
        { date: 'Thu', value: 1390 },
        { date: 'Fri', value: 1480 },
        { date: 'Sat', value: 1600 },
        { date: 'Sun', value: 1700 }
      ]
    },
    {
      id: 4,
      name: 'RepliSwap',
      category: 'DeFi',
      description: 'High-speed decentralized exchange',
      logo: '⚡',
      status: 'approved',
      verified: true,
      tvl: 512000000,
      activeUsers: 35600,
      volume24h: 45600000,
      trending: 9.8,
      score: 95,
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      website: 'https://repliswap.io',
      discord: 'https://discord.gg',
      metrics: [
        { date: 'Mon', value: 3400 },
        { date: 'Tue', value: 3810 },
        { date: 'Wed', value: 3890 },
        { date: 'Thu', value: 4390 },
        { date: 'Fri', value: 4480 },
        { date: 'Sat', value: 4600 },
        { date: 'Sun', value: 5700 }
      ]
    },
    {
      id: 5,
      name: 'ModelHub',
      category: 'Model Hosting',
      description: 'Decentralized ML model hosting platform',
      logo: '🧠',
      status: 'pending',
      verified: false,
      tvl: 0,
      activeUsers: 1200,
      volume24h: 0,
      trending: 4.5,
      score: 65,
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      website: 'https://modelhub.io',
      discord: 'https://discord.gg',
      metrics: [
        { date: 'Mon', value: 100 },
        { date: 'Tue', value: 210 },
        { date: 'Wed', value: 290 },
        { date: 'Thu', value: 200 },
        { date: 'Fri', value: 181 },
        { date: 'Sat', value: 250 },
        { date: 'Sun', value: 100 }
      ]
    },
    {
      id: 6,
      name: 'ResearchLab',
      category: 'Research Labs',
      description: 'Collaborative blockchain research',
      logo: '🔬',
      status: 'approved',
      verified: false,
      tvl: 15000000,
      activeUsers: 450,
      volume24h: 50000,
      trending: 3.2,
      score: 72,
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      website: 'https://research.io',
      discord: 'https://discord.gg',
      metrics: [
        { date: 'Mon', value: 200 },
        { date: 'Tue', value: 310 },
        { date: 'Wed', value: 290 },
        { date: 'Thu', value: 300 },
        { date: 'Fri', value: 281 },
        { date: 'Sat', value: 350 },
        { date: 'Sun', value: 300 }
      ]
    }
  ];

  const categories = [
    { id: 'all', name: 'Tümü', icon: '🌍', count: projects.length },
    { id: 'DeFi', name: 'DeFi', icon: '💰', count: projects.filter(p => p.category === 'DeFi').length },
    { id: 'AI Agents', name: 'AI Agents', icon: '🤖', count: projects.filter(p => p.category === 'AI Agents').length },
    { id: 'Model Hosting', name: 'Model Hosting', icon: '🧠', count: projects.filter(p => p.category === 'Model Hosting').length },
    { id: 'Data Markets', name: 'Data Markets', icon: '📊', count: projects.filter(p => p.category === 'Data Markets').length },
    { id: 'Research Labs', name: 'Research Labs', icon: '🔬', count: projects.filter(p => p.category === 'Research Labs').length },
    { id: 'Dev Tools', name: 'Dev Tools', icon: '🛠️', count: projects.filter(p => p.category === 'Dev Tools').length },
  ];

  const filteredProjects = useMemo(() => {
    let filtered = projects.filter(p => {
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'trending') {
      filtered.sort((a, b) => b.trending - a.trending);
    } else if (sortBy === 'tvl') {
      filtered.sort((a, b) => b.tvl - a.tvl);
    } else if (sortBy === 'users') {
      filtered.sort((a, b) => b.activeUsers - a.activeUsers);
    }

    return filtered;
  }, [selectedCategory, searchTerm, sortBy]);

  const stats = {
    totalProjects: projects.length,
    totalTvl: projects.reduce((sum, p) => sum + p.tvl, 0),
    totalUsers: projects.reduce((sum, p) => sum + p.activeUsers, 0),
    verifiedProjects: projects.filter(p => p.verified).length,
  };

  const categoryData = categories.slice(1, 6).map(cat => ({
    name: cat.name,
    value: cat.count,
    color: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'][categories.indexOf(cat) - 1]
  }));

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch('/api/v1/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-wallet-address': 'demo-wallet',
        },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          category: formData.category,
          website_url: formData.website || undefined,
          github_url: formData.github || undefined,
          twitter_url: formData.twitter || undefined,
          discord_url: formData.discord || undefined,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        alert('Hata: ' + (err.error || JSON.stringify(err.errors)));
        return;
      }

      alert('Proje başarıyla gönderildi! Onay için bekleyiniz.');
      setFormData({ name: '', description: '', category: 'DeFi', website: '', github: '', twitter: '', discord: '' });
      setShowSubmitForm(false);
    } catch {
      alert('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-700/50 backdrop-blur-md bg-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-lg">R</div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Republic Explorer
            </h1>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('discover')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeTab === 'discover' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              Keşfet
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeTab === 'analytics' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setShowSubmitForm(true)}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition flex items-center gap-2"
            >
              <Plus size={18} /> Proje Ekle
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      {activeTab === 'discover' ? (
        <>
          {/* Hero Section */}
          <div className="border-b border-slate-700/50 bg-gradient-to-b from-slate-800 to-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="max-w-2xl">
                <h2 className="text-5xl font-bold mb-4">Republic Ekosistemini Keşfet</h2>
                <p className="text-xl text-slate-300 mb-8">
                  DeFi projelerinden AI ajanlarına kadar, Republic blok zincirinin tüm projelerini bir yerde bulun.
                </p>
              </div>

              {/* Search & Filters */}
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
                  <input
                    type="text"
                    placeholder="Proje ara..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Category Pills */}
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-full font-medium transition ${
                        selectedCategory === cat.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {cat.icon} {cat.name} ({cat.count})
                    </button>
                  ))}
                </div>

                {/* Sort Options */}
                <div className="flex gap-2">
                  {[
                    { id: 'trending', label: '📈 Trending', icon: <TrendingUp size={16} /> },
                    { id: 'tvl', label: '💰 TVL', icon: <BarChart3 size={16} /> },
                    { id: 'users', label: '👥 Users', icon: <Users size={16} /> },
                  ].map(sort => (
                    <button
                      key={sort.id}
                      onClick={() => setSortBy(sort.id)}
                      className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition ${
                        sortBy === sort.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {sort.icon} {sort.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Projects', value: stats.totalProjects, icon: <Code size={24} />, color: 'from-blue-600 to-blue-400' },
                { label: 'Total TVL', value: `$${(stats.totalTvl / 1e9).toFixed(2)}B`, icon: <BarChart3 size={24} />, color: 'from-purple-600 to-purple-400' },
                { label: 'Active Users', value: `${(stats.totalUsers / 1000).toFixed(1)}K`, icon: <Users size={24} />, color: 'from-pink-600 to-pink-400' },
                { label: 'Verified', value: stats.verifiedProjects, icon: <CheckCircle size={24} />, color: 'from-green-600 to-green-400' },
              ].map((stat, idx) => (
                <div key={idx} className={`bg-gradient-to-br ${stat.color} rounded-lg p-6 text-white shadow-lg`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">{stat.label}</p>
                      <p className="text-3xl font-bold mt-2">{stat.value}</p>
                    </div>
                    <div className="opacity-50">{stat.icon}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <h2 className="text-2xl font-bold mb-6">Projeler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(project => (
                <div
                  key={project.id}
                  className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition group cursor-pointer"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{project.logo}</div>
                      <div>
                        <h3 className="font-bold text-lg">{project.name}</h3>
                        <p className="text-xs text-slate-400 uppercase tracking-wide">{project.category}</p>
                      </div>
                    </div>
                    {project.status === 'approved' && project.verified && (
                      <CheckCircle size={20} className="text-green-500" />
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm mb-4 line-clamp-2">{project.description}</p>

                  {/* Mini Chart */}
                  <div className="h-16 mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={project.metrics}>
                        <defs>
                          <linearGradient id={`gradient-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill={`url(#gradient-${project.id})`} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-slate-700">
                    <div>
                      <p className="text-xs text-slate-400">TVL</p>
                      <p className="font-bold">${(project.tvl / 1e6).toFixed(0)}M</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Active Users</p>
                      <p className="font-bold">{(project.activeUsers / 1000).toFixed(1)}K</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Volume 24h</p>
                      <p className="font-bold">${(project.volume24h / 1e6).toFixed(1)}M</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Score</p>
                      <p className="font-bold">{project.score}/100</p>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    <a href={project.website} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition">
                      <Globe size={16} />
                    </a>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition">
                      <Github size={16} />
                    </a>
                    <a href={project.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition">
                      <Twitter size={16} />
                    </a>
                    <a href={project.discord} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition">
                      <MessageCircle size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* Analytics Tab */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold mb-8">Ekosistem Analytics</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* TVL Trends */}
            <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <TrendingUp size={20} /> TVL Trendi (7 Gün)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={projects[0].metrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  />
                  <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Category Distribution */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap size={20} /> Kategoriler
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Projects Table */}
          <div className="mt-8 bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Activity size={20} /> Top 10 Projeler (TVL'ye göre)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 font-bold">Proje</th>
                    <th className="text-left py-3 px-4 font-bold">Kategori</th>
                    <th className="text-right py-3 px-4 font-bold">TVL</th>
                    <th className="text-right py-3 px-4 font-bold">Kullanıcılar</th>
                    <th className="text-right py-3 px-4 font-bold">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {[...projects].sort((a, b) => b.tvl - a.tvl).map(project => (
                    <tr key={project.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                      <td className="py-3 px-4 flex items-center gap-2">
                        <span className="text-2xl">{project.logo}</span>
                        {project.name}
                      </td>
                      <td className="py-3 px-4">{project.category}</td>
                      <td className="text-right py-3 px-4 font-mono">${(project.tvl / 1e6).toFixed(0)}M</td>
                      <td className="text-right py-3 px-4 font-mono">{project.activeUsers.toLocaleString()}</td>
                      <td className="text-right py-3 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                          project.score >= 85 ? 'bg-green-900 text-green-300' :
                          project.score >= 70 ? 'bg-yellow-900 text-yellow-300' :
                          'bg-red-900 text-red-300'
                        }`}>
                          {project.score}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Submit Project Modal */}
      {showSubmitForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Plus size={28} /> Yeni Proje Ekle
              </h2>
              <button
                onClick={() => setShowSubmitForm(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Proje Adı *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., MyProject"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Açıklama *</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="4"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Projenizi açıklayın..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Kategori *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>DeFi</option>
                    <option>AI Agents</option>
                    <option>Model Hosting</option>
                    <option>Data Markets</option>
                    <option>Research Labs</option>
                    <option>Dev Tools</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">Website</label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">GitHub</label>
                  <input
                    type="url"
                    value={formData.github}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://github.com/..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">Twitter/X</label>
                  <input
                    type="url"
                    value={formData.twitter}
                    onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://twitter.com/..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">Discord</label>
                  <input
                    type="url"
                    value={formData.discord}
                    onChange={(e) => setFormData({ ...formData, discord: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://discord.gg/..."
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-6 border-t border-slate-700">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-bold transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Gönderiliyor...' : 'Gönder'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSubmitForm(false)}
                  className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-bold transition"
                >
                  İptal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900 text-center py-8 text-slate-400 text-sm">
        <p>© 2026 Republic Explorer. Designed for the Republic Ecosystem</p>
      </footer>
    </div>
  );
}