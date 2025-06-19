import React, { useState, useEffect, useCallback } from 'react';
import {
  LineChart, XAxis, YAxis, Line, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer
} from 'recharts';
import {
  Clock, Calendar, ChevronDown, Plus, Bell, Settings,
  Search, User, Briefcase, TrendingUp, CheckCircle, RefreshCw,
  MoreHorizontal, Menu, X, ChevronUp
} from 'lucide-react';

// Enhanced Mock API Service
const mockApi = {
  dashboardStats: {
    collections: 3598.45,
    turnover: 12345.67,
    payments: 7890.12,
    cashAtHand: 2456.78,
    openCases: 18,
    settledCases: 42,
    activeClients: 124,
    totalClients: 256
  },
  chartData: {
    weeklyActivity: [
      { day: 'Mon', value: 1200, cases: 5 },
      { day: 'Tue', value: 1350, cases: 8 },
      { day: 'Wed', value: 980, cases: 3 },
      { day: 'Thu', value: 1560, cases: 7 },
      { day: 'Fri', value: 1450, cases: 6 },
      { day: 'Sat', value: 800, cases: 2 },
      { day: 'Sun', value: 1100, cases: 4 }
    ],
    monthlyActivity: [
      { month: 'Jan', value: 45000, cases: 35 },
      { month: 'Feb', value: 52000, cases: 42 },
      { month: 'Mar', value: 48000, cases: 38 },
      { month: 'Apr', value: 61000, cases: 50 },
      { month: 'May', value: 57000, cases: 45 },
      { month: 'Jun', value: 63000, cases: 52 },
      { month: 'Jul', value: 67000, cases: 56 },
      { month: 'Aug', value: 72000, cases: 60 },
      { month: 'Sep', value: 68000, cases: 55 },
      { month: 'Oct', value: 75000, cases: 62 },
      { month: 'Nov', value: 78000, cases: 65 },
      { month: 'Dec', value: 82000, cases: 68 }
    ],
    casesDistribution: [
      { name: 'Open Cases', value: 18, color: '#5B21B6' },
      { name: 'Settled Cases', value: 42, color: '#10B981' }
    ],
    clientSources: [
      { name: 'Referrals', value: 45, color: '#8B5CF6' },
      { name: 'Website', value: 30, color: '#EC4899' },
      { name: 'Direct', value: 25, color: '#06B6D4' }
    ]
  },
  notifications: [
    { id: 1, message: 'Weekly report is ready', read: false, time: '2 hours ago' },
    { id: 2, message: 'New client added: TechCorp', read: false, time: '1 day ago' },
    { id: 3, message: 'Payment received from AlphaInc', read: true, time: '3 days ago' }
  ],
  profile: {
    name: 'Alex Morgan',
    role: 'Senior Financial Analyst',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    clients: 124,
    casesHandled: 256,
    successRate: 87
  }
};

// Types
interface ChartDataPoint {
  day?: string;
  month?: string;
  value: number;
  cases: number;
}

interface PieChartData {
  name: string;
  value: number;
  color: string;
}

interface Notification {
  id: number;
  message: string;
  read: boolean;
  time: string;
}

interface Profile {
  name: string;
  role: string;
  avatar: string;
  clients: number;
  casesHandled: number;
  successRate: number;
}

interface DashboardData {
  collections: number;
  turnover: number;
  payments: number;
  cashAtHand: number;
  openCases: number;
  settledCases: number;
  activeClients: number;
  totalClients: number;
  weeklyActivity: ChartDataPoint[];
  monthlyActivity: ChartDataPoint[];
  casesDistribution: PieChartData[];
  clientSources: PieChartData[];
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number;
    payload?: any;
  }>;
  label?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number;
    payload?: any;
    name?: string;
  }>;
  label?: string;
}

// Utility Functions
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

const formatNumber = (num: number): string => {
  return new Intl.NumberFormat().format(num);
};

// Custom Tooltip Components
const ChartTooltip: React.FC<ChartTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-4 shadow-lg rounded-lg border border-gray-100 dark:border-gray-700">
        <p className="font-medium text-gray-900 dark:text-gray-100">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm text-gray-600 dark:text-gray-300">
            <span className="font-medium">Value:</span> {formatCurrency(entry.value || 0)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CustomPieTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white dark:bg-gray-800 p-4 shadow-lg rounded-lg border border-gray-100 dark:border-gray-700">
        <p className="font-medium text-gray-900 dark:text-gray-100">{data.name}</p>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          <span className="font-medium">Value:</span> {formatNumber(data.value)}
        </p>
      </div>
    );
  }
  return null;
};

// Dashboard Components
const StatCard: React.FC<{
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  subtext?: string;
  subtextColor?: string;
}> = ({ title, value, icon, color, subtext, subtextColor }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{value}</p>
          {subtext && (
            <p className={`text-xs mt-1 ${subtextColor || 'text-gray-500 dark:text-gray-400'}`}>
              {subtext}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

const CaseSummaryCard: React.FC<{
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  subtext?: string;
  subtextColor?: string;
}> = ({ title, value, icon, color, subtext, subtextColor }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{value}</p>
          {subtext && (
            <p className={`text-xs mt-1 ${subtextColor || 'text-gray-500 dark:text-gray-400'}`}>
              {subtext}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

const ClientSummaryCard: React.FC<{
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  subtext?: string;
  subtextColor?: string;
}> = ({ title, value, icon, color, subtext, subtextColor }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{value}</p>
          {subtext && (
            <p className={`text-xs mt-1 ${subtextColor || 'text-gray-500 dark:text-gray-400'}`}>
              {subtext}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

const ChartCard: React.FC<{
  title: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}> = ({ title, children, icon }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center mb-4">
        <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 mr-2">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      </div>
      <div className="h-72">
        {children}
      </div>
    </div>
  );
};

const PieChartCard: React.FC<{
  title: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}> = ({ title, children, icon }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center mb-4">
        <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 mr-2">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      </div>
      <div className="h-64">
        {children}
      </div>
    </div>
  );
};

const ProfileCard: React.FC<{ profile: Profile }> = ({ profile }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center">
        <img
          src={profile.avatar}
          alt="Profile"
          className="w-16 h-16 rounded-full border-2 border-purple-500"
        />
        <div className="ml-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{profile.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{profile.role}</p>
          <div className="flex items-center mt-1">
            <Briefcase className="w-4 h-4 text-purple-600 dark:text-purple-300 mr-1" />
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {formatNumber(profile.clients)} clients · {formatNumber(profile.casesHandled)} cases handled
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const NotificationItem: React.FC<{ notification: Notification; onMarkAsRead: () => void }> = ({
  notification,
  onMarkAsRead,
}) => {
  return (
    <div
      className={`p-4 border-b border-gray-100 dark:border-gray-700 ${
        notification.read ? 'bg-gray-50 dark:bg-gray-750' : 'bg-white dark:bg-gray-800'
      } hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors`}
    >
      <p className="text-sm text-gray-700 dark:text-gray-300">{notification.message}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-gray-500 dark:text-gray-400">{notification.time}</span>
        {!notification.read && (
          <button
            onClick={onMarkAsRead}
            className="text-xs text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-purple-200"
          >
            Mark as read
          </button>
        )}
      </div>
    </div>
  );
};

const DropdownMenu: React.FC<{
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}> = ({ title, children, icon }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
      >
        {icon && <span className="mr-1">{icon}</span>}
        {title}
        <ChevronDown className="w-4 h-4 ml-1" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-10">
          <div className="py-1">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

const NotificationDropdown: React.FC<{
  notifications: Notification[];
  onMarkAsRead: (id: number) => void;
}> = ({ notifications, onMarkAsRead }) => {
  return (
    <DropdownMenu title="" icon={<Bell className="w-5 h-5 text-gray-500 dark:text-gray-400" />}>
      <div className="max-h-80 overflow-y-auto">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onMarkAsRead={() => onMarkAsRead(notification.id)}
          />
        ))}
        {notifications.length === 0 && (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            No notifications
          </div>
        )}
      </div>
    </DropdownMenu>
  );
};

const MobileMenuButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 focus:outline-none lg:hidden"
    >
      <Menu className="w-6 h-6" />
    </button>
  );
};

const CloseButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 focus:outline-none"
    >
      <X className="w-6 h-6" />
    </button>
  );
};

const MobileMenu: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  return (
    <div className={`fixed inset-0 z-50 bg-gray-900 bg-opacity-50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-800 p-4 transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Menu</h2>
          <CloseButton onClick={onClose} />
        </div>
        <nav>
          <ul className="space-y-4">
            <li>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100">
                Dashboard
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100">
                Clients
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100">
                Cases
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100">
                Reports
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100">
                Settings
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

// Main Dashboard Component
const FinancialDashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      setDashboardData({
        collections: mockApi.dashboardStats.collections,
        turnover: mockApi.dashboardStats.turnover,
        payments: mockApi.dashboardStats.payments,
        cashAtHand: mockApi.dashboardStats.cashAtHand,
        openCases: mockApi.dashboardStats.openCases,
        settledCases: mockApi.dashboardStats.settledCases,
        activeClients: mockApi.dashboardStats.activeClients,
        totalClients: mockApi.dashboardStats.totalClients,
        weeklyActivity: mockApi.chartData.weeklyActivity,
        monthlyActivity: mockApi.chartData.monthlyActivity,
        casesDistribution: mockApi.chartData.casesDistribution,
        clientSources: mockApi.chartData.clientSources,
      });
      setNotifications(mockApi.notifications);
      setProfile(mockApi.profile);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  }, []);

  const handleMarkNotificationAsRead = (notificationId: number) => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification
      )
    );
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refreshData = () => {
    fetchData();
  };

  if (!dashboardData || !profile) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
        <RefreshCw className="w-8 h-8 text-purple-600 dark:text-purple-300 animate-spin" />
        <span className="ml-2 text-lg text-gray-700 dark:text-gray-300">Loading dashboard...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-purple-600 dark:text-purple-300">FinTrack Pro</h1>
              <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">| Financial Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={refreshData}
                className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <NotificationDropdown
                notifications={notifications}
                onMarkAsRead={handleMarkNotificationAsRead}
              />
              <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-purple-500">
                <img src={profile.avatar} alt="User" className="w-full h-full object-cover" />
              </div>
              <MobileMenuButton onClick={() => setIsMobileMenuOpen(true)} />
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Collections"
            value={formatCurrency(dashboardData.collections)}
            icon={<TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-300" />}
            color="bg-purple-100 dark:bg-purple-900"
            subtext="Updated today"
          />
          <StatCard
            title="Yearly Turnover"
            value={formatCurrency(dashboardData.turnover)}
            icon={<TrendingUp className="w-6 h-6 text-green-600 dark:text-green-300" />}
            color="bg-green-100 dark:bg-green-900"
            subtext="Annual growth: +12%"
            subtextColor="text-green-600 dark:text-green-300"
          />
          <StatCard
            title="Received Payments"
            value={formatCurrency(dashboardData.payments)}
            icon={<CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-300" />}
            color="bg-blue-100 dark:bg-blue-900"
            subtext="From 124 clients"
          />
          <StatCard
            title="Cash at Hand"
            value={formatCurrency(dashboardData.cashAtHand)}
            icon={<TrendingUp className="w-6 h-6 text-yellow-600 dark:text-yellow-300" />}
            color="bg-yellow-100 dark:bg-yellow-900"
            subtext="Available balance"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <CaseSummaryCard
            title="Open Cases"
            value={formatNumber(dashboardData.openCases)}
            icon={<Clock className="w-6 h-6 text-red-600 dark:text-red-300" />}
            color="bg-red-100 dark:bg-red-900"
            subtext="Pending resolution"
          />
          <CaseSummaryCard
            title="Settled Cases"
            value={formatNumber(dashboardData.settledCases)}
            icon={<CheckCircle className="w-6 h-6 text-green-600 dark:text-green-300" />}
            color="bg-green-100 dark:bg-green-900"
            subtext="Successfully closed"
            subtextColor="text-green-600 dark:text-green-300"
          />
          <ClientSummaryCard
            title="Active Clients"
            value={formatNumber(dashboardData.activeClients)}
            icon={<User className="w-6 h-6 text-purple-600 dark:text-purple-300" />}
            color="bg-purple-100 dark:bg-purple-900"
            subtext="Engaged this month"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <ChartCard
              title="Weekly Financial Activity"
              icon={<TrendingUp className="w-6 h-6" />}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={dashboardData.weeklyActivity}
                  margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, fill: '#8b5cf6', stroke: '#fff', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <div>
            <PieChartCard
              title="Case Distribution"
              icon={<TrendingUp className="w-6 h-6" />}
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dashboardData.casesDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {dashboardData.casesDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center mt-2 space-x-4">
                {dashboardData.casesDistribution.map((entry, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: entry.color }}></div>
                    <span className="text-xs text-gray-600 dark:text-gray-300">{entry.name}</span>
                  </div>
                ))}
              </div>
            </PieChartCard>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <ChartCard
              title="Monthly Revenue Trend"
              icon={<TrendingUp className="w-6 h-6" />}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dashboardData.monthlyActivity}
                  margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar
                    dataKey="value"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                    animationDuration={1500}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <div>
            <PieChartCard
              title="Client Sources"
              icon={<User className="w-6 h-6" />}
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dashboardData.clientSources}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {dashboardData.clientSources.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center mt-2 space-x-4">
                {dashboardData.clientSources.map((entry, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: entry.color }}></div>
                    <span className="text-xs text-gray-600 dark:text-gray-300">{entry.name}</span>
                  </div>
                ))}
              </div>
            </PieChartCard>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProfileCard profile={profile} />
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Recent Activity</h3>
              <button className="text-xs text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-purple-200">
                View All
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-purple-600 dark:text-purple-300">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Weekly report generated</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Today, 9:42 AM</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-green-600 dark:text-green-300">
                  <User className="w-5 h-5" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">New client added: TechCorp</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Yesterday, 2:30 PM</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Payment received from AlphaInc</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">3 days ago, 11:15 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default FinancialDashboard
// Zod Schema
export const Schema = {
    "commentary": "",
    "template": "nextjs-developer",
    "title": "",
    "description": "",
    "additional_dependencies": [],
    "has_additional_dependencies": false,
    "install_dependencies_command": "",
    "port": 3000,
    "file_path": "pages/index.tsx",
    "code": "<see code above>"
}