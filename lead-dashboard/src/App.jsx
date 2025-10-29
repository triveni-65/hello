import React, { useState, useEffect, useRef } from 'react';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';
import { 
  Search, Plus, X, Edit2, Trash2, Save, Mail, Bell, TrendingUp, 
  Users, Zap, Target, Activity, Download, RefreshCw, Filter,
  Star, Crown, Flame, Snowflake, Sun, Calendar, Clock, BarChart3,
  Smartphone, Globe, MessageCircle, Eye, MousePointer, UserCheck
} from 'lucide-react';

const API_URL = 'http://127.0.0.1:5000';

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '0',
    width: '100vw',
    boxSizing: 'border-box',
    overflowX: 'hidden'
  },
  mainContent: {
    padding: '24px',
    width: '100%',
    maxWidth: '100%',
    boxSizing: 'border-box'
  },
  header: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    marginBottom: '24px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    border: '1px solid rgba(255,255,255,0.3)',
    width: '100%'
  },
  headerContent: {
    padding: '28px 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '20px',
    width: '100%',
    boxSizing: 'border-box'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  logo: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '16px',
    borderRadius: '16px',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
    position: 'relative',
    overflow: 'hidden'
  },
  logoPulse: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '60px',
    height: '60px',
    background: 'radial-gradient(circle, rgba(102,126,234,0.3) 0%, transparent 70%)',
    borderRadius: '50%',
    animation: 'pulse 2s infinite'
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: 0,
    letterSpacing: '-0.5px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#64748b',
    margin: '4px 0 0 0',
    fontWeight: 500
  },
  buttonGroup: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap'
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 24px',
    borderRadius: '14px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '15px',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
    position: 'relative',
    overflow: 'hidden'
  },
  buttonHover: {
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
    transition: 'left 0.5s'
  },
  addButton: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: 'white'
  },
  predictButton: {
    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    color: 'white'
  },
  exportButton: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: 'white'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
    marginBottom: '24px',
    width: '100%'
  },
  statCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '28px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
    border: '1px solid rgba(255,255,255,0.3)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden'
  },
  statCardHover: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(102,126,234,0.05) 0%, rgba(118,75,162,0.05) 100%)',
    opacity: 0,
    transition: 'opacity 0.3s'
  },
  statHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px'
  },
  statIcon: {
    padding: '14px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
  },
  statBadge: {
    fontSize: '12px',
    fontWeight: 700,
    padding: '6px 12px',
    borderRadius: '8px',
    backdropFilter: 'blur(10px)'
  },
  statValue: {
    fontSize: '42px',
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: '6px',
    background: 'linear-gradient(135deg, #0f172a 0%, #475569 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  statLabel: {
    fontSize: '15px',
    color: '#64748b',
    fontWeight: 500
  },
  statTrend: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '14px',
    fontWeight: 600,
    marginTop: '8px'
  },
  card: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '28px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
    border: '1px solid rgba(255,255,255,0.3)',
    marginBottom: '24px',
    width: '100%',
    boxSizing: 'border-box'
  },
  cardTitle: {
    fontSize: '22px',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  searchBar: {
    display: 'flex',
    gap: '16px',
    marginBottom: '24px',
    flexWrap: 'wrap',
    width: '100%'
  },
  searchInput: {
    flex: 1,
    minWidth: '300px',
    padding: '14px 20px 14px 48px',
    border: '2px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.3s',
    boxSizing: 'border-box',
    background: 'rgba(255,255,255,0.8)',
    backdropFilter: 'blur(10px)'
  },
  filterButtons: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  },
  filterButton: {
    padding: '12px 20px',
    borderRadius: '12px',
    border: 'none',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backdropFilter: 'blur(10px)'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    borderRadius: '12px',
    overflow: 'hidden'
  },
  tableHeader: {
    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    borderRadius: '12px'
  },
  tableHeaderCell: {
    textAlign: 'left',
    padding: '20px',
    fontSize: '13px',
    fontWeight: 700,
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  tableRow: {
    borderBottom: '1px solid #e2e8f0',
    transition: 'all 0.2s',
    background: 'white'
  },
  tableCell: {
    padding: '20px',
    fontSize: '15px'
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: 700,
    border: '2px solid',
    backdropFilter: 'blur(10px)'
  },
  scoreBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    fontWeight: 'bold',
    fontSize: '18px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
    border: '3px solid white',
    position: 'relative'
  },
  scoreGlow: {
    position: 'absolute',
    top: '-3px',
    left: '-3px',
    right: '-3px',
    bottom: '-3px',
    borderRadius: '50%',
    filter: 'blur(8px)',
    opacity: 0.6
  },
  modal: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
    animation: 'fadeIn 0.3s ease-out'
  },
  modalContent: {
    background: 'white',
    borderRadius: '24px',
    padding: '36px',
    maxWidth: '700px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 40px 80px rgba(0,0,0,0.3)',
    boxSizing: 'border-box',
    animation: 'scaleIn 0.3s ease-out'
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '28px',
    width: '100%'
  },
  modalTitle: {
    fontSize: '26px',
    fontWeight: 'bold',
    color: '#0f172a',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '20px',
    width: '100%'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  label: {
    fontSize: '15px',
    fontWeight: 600,
    color: '#334155',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  input: {
    padding: '14px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.3s',
    width: '100%',
    boxSizing: 'border-box',
    background: 'rgba(255,255,255,0.8)'
  },
  toast: {
    position: 'fixed',
    top: '24px',
    right: '24px',
    padding: '18px 26px',
    borderRadius: '14px',
    color: 'white',
    fontWeight: 600,
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    zIndex: 1000,
    animation: 'slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.2)'
  },
  chartsContainer: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '24px',
    marginBottom: '24px',
    width: '100%'
  },
  insightGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginBottom: '24px'
  },
  insightCard: {
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(15px)',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
    border: '1px solid rgba(255,255,255,0.2)',
    transition: 'all 0.3s'
  }
};

const LeadScoringDashboard = () => {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('All');
  const [selectedLead, setSelectedLead] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPredictModal, setShowPredictModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  
  const [newLead, setNewLead] = useState({
    name: '',
    email: '',
    visits: 0,
    email_opens: 0,
    age: 25,
    company: '',
    phone: '',
    source: 'Website',
    budget: 0
  });

  // Refs for input focus management
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Focus management for modals
  useEffect(() => {
    if (showAddModal || showPredictModal) {
      setTimeout(() => {
        if (nameInputRef.current) {
          nameInputRef.current.focus();
        }
      }, 100);
    }
  }, [showAddModal, showPredictModal]);

  // Enhanced prediction with more factors
  const predictLead = async (leadData) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData)
      });
      
      if (!res.ok) throw new Error('API request failed');
      
      const data = await res.json();
      
      // Enhanced auto-actions based on category
      if (data.category === 'Hot') {
        data.auto_action = '🔥 Priority Email & Sales Alert';
        data.priority = 'High';
        showToast(`🚀 ${data.name} is HOT LEAD! Immediate action required!`, 'hot');
      } else if (data.category === 'Warm') {
        data.auto_action = '📧 Nurture Sequence Started';
        data.priority = 'Medium';
        showToast(`🌤️ ${data.name} added to nurture campaign`, 'warm');
      } else {
        data.auto_action = '📊 Monitor & Re-engage';
        data.priority = 'Low';
        showToast(`❄️ ${data.name} marked for follow-up`, 'cold');
      }
      
      return data;
    } catch (error) {
      showToast('⚡ Using AI Demo Mode', 'info');
      // Enhanced demo calculation
      const score = Math.min(100, 
        (leadData.visits * 12) + 
        (leadData.email_opens * 18) + 
        (leadData.age > 30 ? 15 : 8) +
        (leadData.budget > 50000 ? 25 : 10) +
        (leadData.source === 'Referral' ? 20 : 0)
      );
      const category = score >= 75 ? 'Hot' : score >= 45 ? 'Warm' : 'Cold';
      return {
        ...leadData,
        score: score,
        category: category,
        priority: category === 'Hot' ? 'High' : category === 'Warm' ? 'Medium' : 'Low',
        auto_action: category === 'Hot' ? 'Priority Email & Sales Alert' : 
                    category === 'Warm' ? 'Nurture Sequence Started' : 'Monitor & Re-engage'
      };
    } finally {
      setLoading(false);
    }
  };

  const handleAddLead = async () => {
    if (!newLead.name || !newLead.email) {
      showToast('Please fill in Name and Email', 'error');
      return;
    }

    const prediction = await predictLead(newLead);
    
    const leadToAdd = {
      id: Date.now() + Math.random(),
      ...newLead,
      score: prediction.score,
      category: prediction.category,
      priority: prediction.priority,
      auto_action: prediction.auto_action,
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    };

    setLeads([leadToAdd, ...leads].sort((a, b) => b.score - a.score));
    
    setNewLead({
      name: '',
      email: '',
      visits: 0,
      email_opens: 0,
      age: 25,
      company: '',
      phone: '',
      source: 'Website',
      budget: 0
    });
    
    setShowAddModal(false);
  };

  const handleQuickPredict = async () => {
    if (!newLead.name || !newLead.email) {
      showToast('Please fill in Name and Email', 'error');
      return;
    }

    const prediction = await predictLead(newLead);
    setSelectedLead(prediction);
    setShowPredictModal(false);
  };

  const handleDeleteLead = (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      setLeads(leads.filter(l => l.id !== id));
      setSelectedLead(null);
      showToast('Lead deleted successfully', 'success');
    }
  };

  const exportLeads = () => {
    if (leads.length === 0) {
      showToast('No leads to export', 'error');
      return;
    }

    const csv = [
      ['Name', 'Email', 'Score', 'Category', 'Priority', 'Company', 'Source', 'Budget', 'Last Activity'],
      ...leads.map(lead => [
        lead.name,
        lead.email,
        lead.score,
        lead.category,
        lead.priority,
        lead.company || 'N/A',
        lead.source,
        `$${lead.budget}`,
        new Date(lead.lastActivity).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Leads exported successfully!', 'success');
  };

  useEffect(() => {
    let filtered = leads;
    if (searchTerm) {
      filtered = filtered.filter(lead => 
        lead.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.company?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (segmentFilter !== 'All') {
      filtered = filtered.filter(lead => lead.category === segmentFilter);
    }
    setFilteredLeads(filtered);
  }, [searchTerm, segmentFilter, leads]);

  // Enhanced stats with trends
  const stats = {
    totalLeads: leads.length,
    hotLeads: leads.filter(l => l.category === 'Hot').length,
    avgScore: leads.length > 0 ? Math.round(leads.reduce((s, l) => s + (l.score || 0), 0) / leads.length) : 0,
    automated: leads.filter(l => l.auto_action && l.auto_action !== 'No action').length,
    conversionRate: leads.length > 0 ? Math.round((leads.filter(l => l.category === 'Hot').length / leads.length) * 100) : 0
  };

  // Enhanced chart data with real lead data
  const chartData = [
    { month: 'Jan', hot: 0, warm: 0, cold: 0, revenue: 0 },
    { month: 'Feb', hot: 0, warm: 0, cold: 0, revenue: 0 },
    { month: 'Mar', hot: 0, warm: 0, cold: 0, revenue: 0 },
    { month: 'Apr', hot: 0, warm: 0, cold: 0, revenue: 0 },
    { month: 'May', hot: 0, warm: 0, cold: 0, revenue: 0 },
    { month: 'Jun', hot: stats.hotLeads || 0, warm: leads.filter(l => l.category === 'Warm').length || 0, 
      cold: leads.filter(l => l.category === 'Cold').length || 0, revenue: 0 }
  ];

  const segmentData = [
    { name: '🔥 Hot', value: stats.hotLeads, color: '#ef4444' },
    { name: '🌤️ Warm', value: leads.filter(l => l.category === 'Warm').length, color: '#f59e0b' },
    { name: '❄️ Cold', value: leads.filter(l => l.category === 'Cold').length, color: '#3b82f6' }
  ];

  const sourceData = [
    { name: 'Website', value: leads.filter(l => l.source === 'Website').length, color: '#8b5cf6' },
    { name: 'Referral', value: leads.filter(l => l.source === 'Referral').length, color: '#06b6d4' },
    { name: 'Social', value: leads.filter(l => l.source === 'Social').length, color: '#84cc16' },
    { name: 'Paid', value: leads.filter(l => l.source === 'Paid').length, color: '#f97316' }
  ];

  const performanceData = leads.map(lead => ({
    subject: lead.name.split(' ')[0],
    score: lead.score,
    fullMark: 100
  }));

  const getScoreStyle = (score) => {
    if (score >= 75) return { color: '#dc2626', background: '#fee2e2', glow: 'rgba(220, 38, 38, 0.4)' };
    if (score >= 45) return { color: '#ea580c', background: '#ffedd5', glow: 'rgba(234, 88, 12, 0.4)' };
    return { color: '#2563eb', background: '#dbeafe', glow: 'rgba(37, 99, 235, 0.4)' };
  };

  const getSegmentStyle = (category) => {
    const styles = {
      Hot: { background: 'linear-gradient(135deg, #fee2e2, #fecaca)', color: '#991b1b', borderColor: '#ef4444', icon: <Flame size={14} /> },
      Warm: { background: 'linear-gradient(135deg, #ffedd5, #fed7aa)', color: '#9a3412', borderColor: '#f59e0b', icon: <Sun size={14} /> },
      Cold: { background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)', color: '#1e40af', borderColor: '#3b82f6', icon: <Snowflake size={14} /> }
    };
    return styles[category] || styles.Cold;
  };

  const getPriorityStyle = (priority) => {
    const styles = {
      High: { background: '#fee2e2', color: '#dc2626', icon: <Crown size={12} /> },
      Medium: { background: '#fef3c7', color: '#d97706', icon: <Star size={12} /> },
      Low: { background: '#d1fae5', color: '#059669', icon: <Clock size={12} /> }
    };
    return styles[priority] || styles.Low;
  };

  const LeadForm = ({ lead, onChange, showPredict = false }) => (
    <div style={{ width: '100%' }}>
      <div style={styles.formGrid}>
        <div style={styles.formGroup}>
          <label style={styles.label}><UserCheck size={16} /> Name *</label>
          <input
            ref={nameInputRef}
            style={styles.input}
            value={lead.name}
            onChange={(e) => onChange({ ...lead, name: e.target.value })}
            placeholder="John Doe"
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}><Mail size={16} /> Email *</label>
          <input
            ref={emailInputRef}
            type="email"
            style={styles.input}
            value={lead.email}
            onChange={(e) => onChange({ ...lead, email: e.target.value })}
            placeholder="john@example.com"
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
      </div>
      
      <div style={styles.formGrid}>
        <div style={styles.formGroup}>
          <label style={styles.label}><Globe size={16} /> Company</label>
          <input
            style={styles.input}
            value={lead.company}
            onChange={(e) => onChange({ ...lead, company: e.target.value })}
            placeholder="Company Name"
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}><Smartphone size={16} /> Phone</label>
          <input
            type="tel"
            style={styles.input}
            value={lead.phone}
            onChange={(e) => onChange({ ...lead, phone: e.target.value })}
            placeholder="+1 (555) 000-0000"
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
      </div>

      <div style={styles.formGrid}>
        <div style={styles.formGroup}>
          <label style={styles.label}><MousePointer size={16} /> Website Visits</label>
          <input
            type="number"
            min="0"
            style={styles.input}
            value={lead.visits}
            onChange={(e) => onChange({ ...lead, visits: parseInt(e.target.value) || 0 })}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}><Eye size={16} /> Email Opens</label>
          <input
            type="number"
            min="0"
            style={styles.input}
            value={lead.email_opens}
            onChange={(e) => onChange({ ...lead, email_opens: parseInt(e.target.value) || 0 })}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
      </div>

      <div style={styles.formGrid}>
        <div style={styles.formGroup}>
          <label style={styles.label}><Calendar size={16} /> Age</label>
          <input
            type="number"
            min="18"
            max="100"
            style={styles.input}
            value={lead.age}
            onChange={(e) => onChange({ ...lead, age: parseInt(e.target.value) || 25 })}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}><TrendingUp size={16} /> Budget ($)</label>
          <input
            type="number"
            min="0"
            style={styles.input}
            value={lead.budget}
            onChange={(e) => onChange({ ...lead, budget: parseInt(e.target.value) || 0 })}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}><MessageCircle size={16} /> Source</label>
        <select
          style={styles.input}
          value={lead.source}
          onChange={(e) => onChange({ ...lead, source: e.target.value })}
        >
          <option value="Website">Website</option>
          <option value="Referral">Referral</option>
          <option value="Social">Social Media</option>
          <option value="Paid">Paid Ads</option>
          <option value="Event">Event</option>
        </select>
      </div>

      {showPredict && (
        <div style={{ padding: '20px', background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', border: '2px solid #3b82f6', borderRadius: '16px', marginTop: '20px', textAlign: 'center', width: '100%', boxSizing: 'border-box' }}>
          <p style={{ fontSize: '15px', fontWeight: 600, color: '#1e40af', margin: 0 }}>
            🚀 Click "Get Prediction" to see AI-powered lead scoring and insights!
          </p>
        </div>
      )}
    </div>
  );

  // Top performing leads
  const topLeads = leads.slice(0, 5);

  return (
    <div style={styles.container}>
      {toast && (
        <div style={{
          ...styles.toast,
          background: toast.type === 'hot' ? 'linear-gradient(135deg, #ef4444, #dc2626)' :
                     toast.type === 'warm' ? 'linear-gradient(135deg, #f59e0b, #d97706)' :
                     toast.type === 'cold' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' :
                     toast.type === 'error' ? 'linear-gradient(135deg, #dc2626, #991b1b)' :
                     toast.type === 'info' ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)' :
                     'linear-gradient(135deg, #10b981, #059669)'
        }}>
          {toast.message}
        </div>
      )}

      <div style={styles.mainContent}>
        {/* Enhanced Header */}
        <header style={styles.header}>
          <div style={styles.headerContent}>
            <div style={styles.logoContainer}>
              <div style={styles.logo}>
                <div style={styles.logoPulse}></div>
                <Target size={32} color="white" />
              </div>
              <div>
                <h1 style={styles.title}>NeuroLead AI Dashboard</h1>
                <p style={styles.subtitle}>Intelligent Lead Scoring & Conversion Platform</p>
              </div>
            </div>
            <div style={styles.buttonGroup}>
              <button
                style={{ ...styles.button, ...styles.exportButton }}
                onClick={exportLeads}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                  e.currentTarget.querySelector('.button-hover').style.left = '100%';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.querySelector('.button-hover').style.left = '-100%';
                }}
              >
                <div className="button-hover" style={styles.buttonHover}></div>
                <Download size={18} />
                Export CSV
              </button>
              <button
                style={{ ...styles.button, ...styles.predictButton }}
                onClick={() => setShowPredictModal(true)}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                  e.currentTarget.querySelector('.button-hover').style.left = '100%';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.querySelector('.button-hover').style.left = '-100%';
                }}
              >
                <div className="button-hover" style={styles.buttonHover}></div>
                <Zap size={18} />
                Quick Predict
              </button>
              <button
                style={{ ...styles.button, ...styles.addButton }}
                onClick={() => setShowAddModal(true)}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                  e.currentTarget.querySelector('.button-hover').style.left = '100%';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.querySelector('.button-hover').style.left = '-100%';
                }}
              >
                <div className="button-hover" style={styles.buttonHover}></div>
                <Plus size={18} />
                Add Lead
              </button>
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', width: '100%' }}>
          {['overview', 'analytics', 'performance', 'insights'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                background: activeTab === tab ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'rgba(255,255,255,0.1)',
                color: activeTab === tab ? 'white' : '#64748b',
                fontWeight: 600,
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s',
                textTransform: 'capitalize'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Enhanced Stats Grid */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
              e.currentTarget.querySelector('.stat-hover').style.opacity = '1';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.querySelector('.stat-hover').style.opacity = '0';
            }}
          >
            <div className="stat-hover" style={styles.statCardHover}></div>
            <div style={styles.statHeader}>
              <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)' }}>
                <Users size={28} color="#2563eb" />
              </div>
              <span style={{ ...styles.statBadge, background: 'rgba(220, 252, 231, 0.8)', color: '#166534' }}>Live</span>
            </div>
            <h3 style={styles.statValue}>{stats.totalLeads}</h3>
            <p style={styles.statLabel}>Total Leads</p>
            <div style={{ ...styles.statTrend, color: '#059669' }}>
              <TrendingUp size={16} />
              +0% this month
            </div>
          </div>

          <div style={styles.statCard}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
              e.currentTarget.querySelector('.stat-hover').style.opacity = '1';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.querySelector('.stat-hover').style.opacity = '0';
            }}
          >
            <div className="stat-hover" style={styles.statCardHover}></div>
            <div style={styles.statHeader}>
              <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #fee2e2, #fecaca)' }}>
                <Flame size={28} color="#dc2626" />
              </div>
              <span style={{ ...styles.statBadge, background: 'rgba(254, 226, 226, 0.8)', color: '#991b1b' }}>🔥 Hot</span>
            </div>
            <h3 style={styles.statValue}>{stats.hotLeads}</h3>
            <p style={styles.statLabel}>Hot Leads</p>
            <div style={{ ...styles.statTrend, color: '#dc2626' }}>
              <TrendingUp size={16} />
              +0% this week
            </div>
          </div>

          <div style={styles.statCard}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
              e.currentTarget.querySelector('.stat-hover').style.opacity = '1';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.querySelector('.stat-hover').style.opacity = '0';
            }}
          >
            <div className="stat-hover" style={styles.statCardHover}></div>
            <div style={styles.statHeader}>
              <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #f3e8ff, #e9d5ff)' }}>
                <Activity size={28} color="#9333ea" />
              </div>
              <span style={{ ...styles.statBadge, background: 'rgba(243, 232, 255, 0.8)', color: '#6b21a8' }}>AI</span>
            </div>
            <h3 style={styles.statValue}>{stats.avgScore}</h3>
            <p style={styles.statLabel}>Avg AI Score</p>
            <div style={{ ...styles.statTrend, color: '#9333ea' }}>
              <TrendingUp size={16} />
              +0 pts avg
            </div>
          </div>

          <div style={styles.statCard}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
              e.currentTarget.querySelector('.stat-hover').style.opacity = '1';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.querySelector('.stat-hover').style.opacity = '0';
            }}
          >
            <div className="stat-hover" style={styles.statCardHover}></div>
            <div style={styles.statHeader}>
              <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)' }}>
                <Zap size={28} color="#059669" />
              </div>
              <span style={{ ...styles.statBadge, background: 'rgba(220, 252, 231, 0.8)', color: '#166534' }}>Auto</span>
            </div>
            <h3 style={styles.statValue}>{stats.conversionRate}%</h3>
            <p style={styles.statLabel}>Conversion Rate</p>
            <div style={{ ...styles.statTrend, color: '#059669' }}>
              <TrendingUp size={16} />
              +0% target
            </div>
          </div>
        </div>

        {/* Quick Insights */}
        <div style={styles.insightGrid}>
          <div style={styles.insightCard}>
            <h4 style={{ margin: '0 0 16px 0', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Crown size={18} color="#f59e0b" />
              Top Performers
            </h4>
            {topLeads.length > 0 ? topLeads.map((lead, index) => (
              <div key={lead.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #f1f5f9' }}>
                <div>
                  <p style={{ fontWeight: 600, margin: 0, color: '#0f172a' }}>{lead.name}</p>
                  <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0 0 0' }}>{lead.company || 'No company'}</p>
                </div>
                <span style={{ ...styles.scoreBadge, ...getScoreStyle(lead.score) }}>
                  <div style={{ ...styles.scoreGlow, background: getScoreStyle(lead.score).glow }}></div>
                  {lead.score}
                </span>
              </div>
            )) : (
              <p style={{ color: '#64748b', textAlign: 'center', margin: '20px 0' }}>No leads yet. Add your first lead to see top performers!</p>
            )}
          </div>

          <div style={styles.insightCard}>
            <h4 style={{ margin: '0 0 16px 0', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart3 size={18} color="#3b82f6" />
              Lead Sources
            </h4>
            {leads.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p style={{ color: '#64748b', textAlign: 'center', margin: '40px 0' }}>No data available</p>
            )}
          </div>

          <div style={styles.insightCard}>
            <h4 style={{ margin: '0 0 16px 0', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={18} color="#8b5cf6" />
              Performance Radar
            </h4>
            {leads.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={performanceData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Leads" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <p style={{ color: '#64748b', textAlign: 'center', margin: '40px 0' }}>No leads to display</p>
            )}
          </div>
        </div>

        {/* Enhanced Charts Container */}
        <div style={styles.chartsContainer}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>
              <TrendingUp size={24} color="#667eea" />
              Lead Performance Trends
            </h3>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorHot" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorWarm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorCold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="hot" stroke="#ef4444" fillOpacity={1} fill="url(#colorHot)" name="Hot Leads" />
                <Area type="monotone" dataKey="warm" stroke="#f59e0b" fillOpacity={1} fill="url(#colorWarm)" name="Warm Leads" />
                <Area type="monotone" dataKey="cold" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCold)" name="Cold Leads" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>
              <Target size={24} color="#667eea" />
              Lead Distribution
            </h3>
            {leads.length > 0 ? (
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={segmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    innerRadius={60}
                    dataKey="value"
                  >
                    {segmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} leads`, 'Count']} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64748b' }}>
                <Target size={48} color="#cbd5e1" style={{ marginBottom: '16px' }} />
                <p style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 8px 0' }}>No leads yet</p>
                <p style={{ fontSize: '14px', margin: 0 }}>Add leads to see distribution</p>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Lead Table */}
        <div style={styles.card}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
            <h3 style={styles.cardTitle}>
              <Users size={24} color="#667eea" />
              Lead Intelligence Table
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: '#64748b' }}>
              <Filter size={16} />
              <span>{filteredLeads.length} leads</span>
            </div>
          </div>
          
          <div style={styles.searchBar}>
            <div style={{ position: 'relative', flex: 1, minWidth: '300px' }}>
              <Search size={20} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                style={styles.searchInput}
                placeholder="Search leads by name, email, or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
            
            <div style={styles.filterButtons}>
              {['All', 'Hot', 'Warm', 'Cold'].map(seg => (
                <button
                  key={seg}
                  style={{
                    ...styles.filterButton,
                    background: segmentFilter === seg ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'rgba(241, 245, 249, 0.8)',
                    color: segmentFilter === seg ? 'white' : '#334155'
                  }}
                  onClick={() => setSegmentFilter(seg)}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {seg === 'Hot' ? <Flame size={16} /> : seg === 'Warm' ? <Sun size={16} /> : seg === 'Cold' ? <Snowflake size={16} /> : <Users size={16} />}
                  {seg}
                </button>
              ))}
            </div>
          </div>

          <div style={{ overflowX: 'auto', width: '100%', borderRadius: '12px' }}>
            <table style={styles.table}>
              <thead style={styles.tableHeader}>
                <tr>
                  <th style={styles.tableHeaderCell}>Lead</th>
                  <th style={styles.tableHeaderCell}>Score</th>
                  <th style={styles.tableHeaderCell}>Category</th>
                  <th style={styles.tableHeaderCell}>Priority</th>
                  <th style={styles.tableHeaderCell}>Source</th>
                  <th style={styles.tableHeaderCell}>Auto Action</th>
                  <th style={styles.tableHeaderCell}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ ...styles.tableCell, textAlign: 'center', padding: '60px', color: '#64748b' }}>
                      <div>
                        <Users size={56} color="#cbd5e1" style={{ margin: '0 auto 20px' }} />
                        <p style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 12px 0' }}>No leads found</p>
                        <p style={{ fontSize: '15px', margin: 0 }}>Add your first lead or try a different search</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map(lead => (
                    <tr
                      key={lead.id}
                      style={styles.tableRow}
                      onMouseOver={(e) => e.currentTarget.style.background = '#f8fafc'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'white'}
                    >
                      <td style={styles.tableCell} onClick={() => setSelectedLead(lead)}>
                        <div style={{ cursor: 'pointer' }}>
                          <p style={{ fontWeight: 600, color: '#0f172a', margin: 0 }}>{lead.name}</p>
                          <p style={{ fontSize: '14px', color: '#64748b', margin: '4px 0 0 0' }}>{lead.email}</p>
                          {lead.company && (
                            <p style={{ fontSize: '13px', color: '#94a3b8', margin: '2px 0 0 0' }}>{lead.company}</p>
                          )}
                        </div>
                      </td>
                      <td style={styles.tableCell}>
                        <span style={{ ...styles.scoreBadge, ...getScoreStyle(lead.score) }}>
                          <div style={{ ...styles.scoreGlow, background: getScoreStyle(lead.score).glow }}></div>
                          {lead.score}
                        </span>
                      </td>
                      <td style={styles.tableCell}>
                        <span style={{ ...styles.badge, ...getSegmentStyle(lead.category) }}>
                          {getSegmentStyle(lead.category).icon}
                          {lead.category}
                        </span>
                      </td>
                      <td style={styles.tableCell}>
                        <span style={{ ...styles.badge, ...getPriorityStyle(lead.priority), padding: '6px 12px', fontSize: '12px' }}>
                          {getPriorityStyle(lead.priority).icon}
                          {lead.priority}
                        </span>
                      </td>
                      <td style={{ ...styles.tableCell, color: '#64748b', fontSize: '14px' }}>
                        {lead.source}
                      </td>
                      <td style={{ ...styles.tableCell, color: '#64748b', fontSize: '13px', maxWidth: '200px' }}>
                        {lead.auto_action}
                      </td>
                      <td style={styles.tableCell}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => setSelectedLead(lead)}
                            style={{ padding: '10px', background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', color: '#2563eb', border: 'none', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' }}
                            title="View Details"
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                          >
                            <Activity size={18} />
                          </button>
                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            style={{ padding: '10px', background: 'linear-gradient(135deg, #fef2f2, #fee2e2)', color: '#dc2626', border: 'none', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' }}
                            title="Delete"
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Enhanced Quick Predict Modal */}
      {showPredictModal && (
        <div style={styles.modal} onClick={() => setShowPredictModal(false)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>🎯 AI Quick Predict</h2>
                <p style={{ color: '#64748b', margin: '6px 0 0 0', fontSize: '15px' }}>Get instant AI-powered lead scoring and insights</p>
              </div>
              <button
                onClick={() => setShowPredictModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '8px', borderRadius: '8px', transition: 'all 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.background = '#f1f5f9'}
                onMouseOut={(e) => e.currentTarget.style.background = 'none'}
              >
                <X size={24} />
              </button>
            </div>
            <LeadForm lead={newLead} onChange={setNewLead} showPredict={true} />
            <div style={{ display: 'flex', gap: '16px', marginTop: '28px', width: '100%' }}>
              <button
                onClick={handleQuickPredict}
                disabled={loading}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  padding: '16px',
                  background: loading ? '#cbd5e1' : 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '14px',
                  fontWeight: 600,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseOut={(e) => !loading && (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <div className="button-hover" style={styles.buttonHover}></div>
                {loading ? <RefreshCw size={20} style={{ animation: 'spin 1s linear infinite' }} /> : <Zap size={20} />}
                {loading ? 'Predicting...' : 'Get AI Prediction'}
              </button>
              <button
                onClick={() => setShowPredictModal(false)}
                style={{
                  padding: '16px 28px',
                  background: '#f1f5f9',
                  color: '#334155',
                  border: 'none',
                  borderRadius: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
                onMouseOut={(e) => e.currentTarget.style.background = '#f1f5f9'}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Add Lead Modal */}
      {showAddModal && (
        <div style={styles.modal} onClick={() => setShowAddModal(false)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>➕ Add New Lead</h2>
                <p style={{ color: '#64748b', margin: '6px 0 0 0', fontSize: '15px' }}>Lead will be automatically scored by AI intelligence</p>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '8px', borderRadius: '8px', transition: 'all 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.background = '#f1f5f9'}
                onMouseOut={(e) => e.currentTarget.style.background = 'none'}
              >
                <X size={24} />
              </button>
            </div>
            <LeadForm lead={newLead} onChange={setNewLead} />
            <div style={{ display: 'flex', gap: '16px', marginTop: '28px', width: '100%' }}>
              <button
                onClick={handleAddLead}
                disabled={loading}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  padding: '16px',
                  background: loading ? '#cbd5e1' : 'linear-gradient(135deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '14px',
                  fontWeight: 600,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseOut={(e) => !loading && (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <div className="button-hover" style={styles.buttonHover}></div>
                {loading ? <RefreshCw size={20} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={20} />}
                {loading ? 'Adding...' : 'Add Lead & Score'}
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                style={{
                  padding: '16px 28px',
                  background: '#f1f5f9',
                  color: '#334155',
                  border: 'none',
                  borderRadius: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
                onMouseOut={(e) => e.currentTarget.style.background = '#f1f5f9'}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Lead Detail Modal */}
      {selectedLead && (
        <div style={styles.modal} onClick={() => setSelectedLead(null)}>
          <div style={{ ...styles.modalContent, maxWidth: '600px', width: '100%' }} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>{selectedLead.name}</h2>
                <p style={{ color: '#64748b', margin: '4px 0 0 0' }}>{selectedLead.email}</p>
                {selectedLead.company && (
                  <p style={{ color: '#94a3b8', margin: '2px 0 0 0', fontSize: '14px' }}>{selectedLead.company}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '8px', borderRadius: '8px', transition: 'all 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.background = '#f1f5f9'}
                onMouseOut={(e) => e.currentTarget.style.background = 'none'}
              >
                <X size={24} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px', width: '100%' }}>
              <div style={{ background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', padding: '24px', borderRadius: '16px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)' }}></div>
                <p style={{ fontSize: '15px', color: '#1e40af', margin: '0 0 12px 0', fontWeight: 600 }}>AI Score</p>
                <p style={{ fontSize: '42px', fontWeight: 'bold', color: '#2563eb', margin: 0 }}>{selectedLead.score}</p>
                <div style={{ marginTop: '12px', padding: '8px 16px', background: 'rgba(255,255,255,0.6)', borderRadius: '20px', display: 'inline-block' }}>
                  <span style={{ ...styles.badge, ...getSegmentStyle(selectedLead.category), border: 'none', background: 'transparent', padding: 0 }}>
                    {getSegmentStyle(selectedLead.category).icon}
                    {selectedLead.category}
                  </span>
                </div>
              </div>
              <div style={{ background: 'linear-gradient(135deg, #fef3c7, #fde68a)', padding: '24px', borderRadius: '16px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 70% 20%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)' }}></div>
                <p style={{ fontSize: '15px', color: '#92400e', margin: '0 0 12px 0', fontWeight: 600 }}>Priority</p>
                <div style={{ marginBottom: '16px' }}>
                  <span style={{ ...styles.badge, ...getPriorityStyle(selectedLead.priority), fontSize: '16px', padding: '12px 20px', border: 'none' }}>
                    {getPriorityStyle(selectedLead.priority).icon}
                    {selectedLead.priority} Priority
                  </span>
                </div>
                <p style={{ fontSize: '14px', color: '#92400e', margin: 0, opacity: 0.8 }}>{selectedLead.auto_action}</p>
              </div>
            </div>

            <div style={{ marginBottom: '28px', width: '100%' }}>
              <h4 style={{ margin: '0 0 16px 0', color: '#0f172a', fontSize: '18px' }}>Lead Details</h4>
              {[
                ['Website Visits', selectedLead.visits, <MousePointer size={16} />],
                ['Email Opens', selectedLead.email_opens, <Eye size={16} />],
                ['Age', selectedLead.age, <Calendar size={16} />],
                ['Budget', `$${selectedLead.budget}`, <TrendingUp size={16} />],
                ['Source', selectedLead.source, <MessageCircle size={16} />],
                ['Phone', selectedLead.phone || 'N/A', <Smartphone size={16} />]
              ].map(([label, value, icon]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #e2e8f0', width: '100%' }}>
                  <span style={{ color: '#64748b', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {icon}
                    {label}:
                  </span>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>{value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
              <button
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  padding: '14px',
                  background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.querySelector('.button-hover').style.left = '100%';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.querySelector('.button-hover').style.left = '-100%';
                }}
              >
                <div className="button-hover" style={styles.buttonHover}></div>
                <Mail size={18} />
                Send Email
              </button>
              <button
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  padding: '14px',
                  background: 'linear-gradient(135deg, #059669, #047857)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.querySelector('.button-hover').style.left = '100%';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.querySelector('.button-hover').style.left = '-100%';
                }}
              >
                <div className="button-hover" style={styles.buttonHover}></div>
                <Bell size={18} />
                Notify Sales
              </button>
            </div>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          @keyframes scaleIn {
            from {
              transform: scale(0.9);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes pulse {
            0% {
              transform: translate(-50%, -50%) scale(0.8);
              opacity: 0.8;
            }
            50% {
              transform: translate(-50%, -50%) scale(1.2);
              opacity: 0.4;
            }
            100% {
              transform: translate(-50%, -50%) scale(0.8);
              opacity: 0.8;
            }
          }
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            padding: 0;
            overflow-x: hidden;
          }
        `}
      </style>
    </div>
  );
};

export default LeadScoringDashboard;