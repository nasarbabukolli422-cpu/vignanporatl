/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Utensils, 
  Bus, 
  ExternalLink, 
  LogOut, 
  User, 
  FileText, 
  GraduationCap, 
  Database, 
  Sparkles,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WEEKLY_MENU, BUS_ROUTES, PORTAL_LINKS, FoodItem, BusRoute, PortalLink } from './constants';

type View = 'dashboard' | 'menu' | 'bus' | 'links';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState('');
  const [userType, setUserType] = useState<'student' | 'employee'>('student');
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [menuData, setMenuData] = useState<FoodItem[]>([]);
  const [busData, setBusData] = useState<BusRoute[]>([]);
  const [portalData, setPortalData] = useState<PortalLink[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [menuRes, busRes, portalRes] = await Promise.all([
          fetch('/api/menu'),
          fetch('/api/bus-routes'),
          fetch('/api/portals')
        ]);
        
        const [menu, bus, portals] = await Promise.all([
          menuRes.json(),
          busRes.json(),
          portalRes.json()
        ]);

        setMenuData(menu);
        setBusData(bus);
        setPortalData(portals);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userId.trim()) {
      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, userType })
        });
        const data = await response.json();
        if (data.success) {
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error("Login failed:", error);
      }
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserId('');
    setCurrentView('dashboard');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-vignan-burgundy p-8 text-center">
              <div className="w-20 h-20 bg-white/10 rounded-2xl mx-auto flex items-center justify-center mb-4 backdrop-blur-sm border border-white/20">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Vignan University</h1>
              <p className="text-white/70 text-sm mt-1">Campus Digital Portal</p>
            </div>
            
            <form onSubmit={handleLogin} className="p-8 space-y-6">
              <div className="flex p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setUserType('student')}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${userType === 'student' ? 'bg-white shadow-sm text-vignan-burgundy' : 'text-slate-500'}`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setUserType('employee')}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${userType === 'employee' ? 'bg-white shadow-sm text-vignan-burgundy' : 'text-slate-500'}`}
                >
                  Employee
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">
                  {userType === 'student' ? 'Student ID' : 'Employee ID'}
                </label>
                <input
                  type="text"
                  required
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder={userType === 'student' ? 'e.g. 211FA04000' : 'e.g. EMP1234'}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-vignan-burgundy/20 focus:border-vignan-burgundy outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-vignan-burgundy hover:bg-red-900 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-vignan-burgundy/20 active:scale-[0.98]"
              >
                Sign In
              </button>

              <p className="text-center text-xs text-slate-400">
                By signing in, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-slate-200 flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-vignan-burgundy rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 leading-tight">Vignan</h2>
              <p className="text-xs text-slate-500">University Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <SidebarLink 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={currentView === 'dashboard'} 
            onClick={() => setCurrentView('dashboard')} 
          />
          <SidebarLink 
            icon={<Utensils size={20} />} 
            label="Hostel Food Menu" 
            active={currentView === 'menu'} 
            onClick={() => setCurrentView('menu')} 
          />
          <SidebarLink 
            icon={<Bus size={20} />} 
            label="Bus Timings" 
            active={currentView === 'bus'} 
            onClick={() => setCurrentView('bus')} 
          />
          <SidebarLink 
            icon={<ExternalLink size={20} />} 
            label="Portal Links" 
            active={currentView === 'links'} 
            onClick={() => setCurrentView('links')} 
          />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 bg-vignan-burgundy/10 rounded-full flex items-center justify-center">
                <User size={16} className="text-vignan-burgundy" />
              </div>
              <span className="text-sm font-semibold text-slate-700 truncate">{userId}</span>
            </div>
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 ml-11">{userType}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all font-medium"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-slate-200 z-50 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-vignan-burgundy rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-slate-900">Vignan Portal</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-slate-600"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-white z-50 lg:hidden flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-vignan-burgundy rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-bold text-slate-900">Vignan</h2>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400">
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 p-4 space-y-2">
                <SidebarLink 
                  icon={<LayoutDashboard size={20} />} 
                  label="Dashboard" 
                  active={currentView === 'dashboard'} 
                  onClick={() => { setCurrentView('dashboard'); setIsSidebarOpen(false); }} 
                />
                <SidebarLink 
                  icon={<Utensils size={20} />} 
                  label="Hostel Food Menu" 
                  active={currentView === 'menu'} 
                  onClick={() => { setCurrentView('menu'); setIsSidebarOpen(false); }} 
                />
                <SidebarLink 
                  icon={<Bus size={20} />} 
                  label="Bus Timings" 
                  active={currentView === 'bus'} 
                  onClick={() => { setCurrentView('bus'); setIsSidebarOpen(false); }} 
                />
                <SidebarLink 
                  icon={<ExternalLink size={20} />} 
                  label="Portal Links" 
                  active={currentView === 'links'} 
                  onClick={() => { setCurrentView('links'); setIsSidebarOpen(false); }} 
                />
              </nav>
              <div className="p-4 border-t border-slate-100">
                <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-red-600 bg-red-50 font-medium">
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:p-8 p-4 pt-20 lg:pt-8 max-w-6xl mx-auto w-full">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vignan-burgundy"></div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {currentView === 'dashboard' && <DashboardView key="dashboard" setView={setCurrentView} userId={userId} portalData={portalData} />}
            {currentView === 'menu' && <FoodMenuView key="menu" menuData={menuData} />}
            {currentView === 'bus' && <BusTimingsView key="bus" busData={busData} />}
            {currentView === 'links' && <PortalLinksView key="links" portalData={portalData} />}
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-vignan-burgundy text-white shadow-lg shadow-vignan-burgundy/20' 
          : 'text-slate-600 hover:bg-slate-100'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function DashboardView({ setView, userId, portalData }: { setView: (v: View) => void, userId: string, portalData: PortalLink[], key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Welcome back,</h1>
        <p className="text-slate-500 mt-1">Here's what's happening at Vignan University today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="Hostel Menu" 
          subtitle="Today's Special" 
          value="Veg Biryani" 
          icon={<Utensils className="text-orange-500" />} 
          color="bg-orange-50"
          onClick={() => setView('menu')}
        />
        <StatCard 
          title="Next Bus" 
          subtitle="Route 102 - Vijayawada" 
          value="04:45 PM" 
          icon={<Bus className="text-blue-500" />} 
          color="bg-blue-50"
          onClick={() => setView('bus')}
        />
        <StatCard 
          title="Academic Links" 
          subtitle="Quick Access" 
          value={`${portalData.length} Portals`} 
          icon={<ExternalLink className="text-purple-500" />} 
          color="bg-purple-50"
          onClick={() => setView('links')}
        />
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {portalData.slice(0, 4).map((link) => (
            <a 
              key={link.name} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-200 hover:border-vignan-burgundy hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-vignan-burgundy/5 transition-colors">
                  {getIcon(link.icon)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{link.name}</h3>
                  <p className="text-xs text-slate-500">{link.description}</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-slate-300 group-hover:text-vignan-burgundy transition-colors" />
            </a>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

function StatCard({ title, subtitle, value, icon, color, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all text-left group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${color}`}>
          {icon}
        </div>
        <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
      </div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
      <p className="text-xs text-slate-400 mt-2">{subtitle}</p>
    </button>
  );
}

function FoodMenuView({ menuData }: { menuData: FoodItem[], key?: string }) {
  const [selectedDay, setSelectedDay] = useState(menuData[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1]?.day || 'Monday');

  const currentMenu = menuData.find(m => m.day === selectedDay) || menuData[0];

  if (!currentMenu) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Hostel Food Menu</h1>
        <p className="text-slate-500 mt-1">Weekly mess schedule for Vignan Hostels.</p>
      </header>

      <div className="flex overflow-x-auto pb-2 gap-2 no-scrollbar">
        {menuData.map((item) => (
          <button
            key={item.day}
            onClick={() => setSelectedDay(item.day)}
            className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition-all ${
              selectedDay === item.day 
                ? 'bg-vignan-burgundy text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {item.day}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MenuSection title="Breakfast" time="07:30 AM - 09:00 AM" items={currentMenu.breakfast} />
        <MenuSection title="Lunch" time="12:30 PM - 02:00 PM" items={currentMenu.lunch} />
        <MenuSection title="Snacks" time="04:30 PM - 05:30 PM" items={currentMenu.snacks} />
        <MenuSection title="Dinner" time="07:30 PM - 09:00 PM" items={currentMenu.dinner} />
      </div>
    </motion.div>
  );
}

function MenuSection({ title, time, items }: { title: string, time: string, items: string }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
          <Clock size={12} />
          {time}
        </div>
      </div>
      <div className="space-y-3">
        {items.split(',').map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-vignan-burgundy" />
            <span className="text-slate-700">{item.trim()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BusTimingsView({ busData }: { busData: BusRoute[], key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Bus Timings</h1>
        <p className="text-slate-500 mt-1">University transport schedule and routes.</p>
      </header>

      <div className="space-y-4">
        {busData.map((route) => (
          <div key={route.routeNo} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-xl">
                  {route.routeNo}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{route.destination}</h3>
                  <div className="flex items-center gap-4 mt-1">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock size={14} />
                      Morning: {route.morningTime}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock size={14} />
                      Evening: {route.eveningTime}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {route.stops.map((stop, i) => (
                  <span key={i} className="flex items-center gap-1 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                    <MapPin size={10} />
                    {stop}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
        <h4 className="font-bold text-blue-900 mb-2">Important Note</h4>
        <p className="text-sm text-blue-700">
          Buses depart strictly on time. Students are advised to be at their respective stops 5 minutes early. 
          For any transport-related queries, contact the Transport In-charge at +91 863 2344700.
        </p>
      </div>
    </motion.div>
  );
}

function PortalLinksView({ portalData }: { portalData: PortalLink[], key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Portal Links</h1>
        <p className="text-slate-500 mt-1">Direct access to all Vignan University online services.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portalData.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white p-6 rounded-3xl border border-slate-200 hover:border-vignan-burgundy hover:shadow-lg transition-all flex items-start gap-5"
          >
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-vignan-burgundy/5 transition-colors">
              {getIcon(link.icon, 28)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-vignan-burgundy transition-colors">{link.name}</h3>
                <ExternalLink size={18} className="text-slate-300 group-hover:text-vignan-burgundy transition-colors" />
              </div>
              <p className="text-sm text-slate-500 mt-1 leading-relaxed">{link.description}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-vignan-burgundy uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                Visit Portal <ChevronRight size={14} />
              </div>
            </div>
          </a>
        ))}
      </div>
    </motion.div>
  );
}

function getIcon(name: string, size = 24) {
  switch (name) {
    case 'User': return <User size={size} className="text-blue-500" />;
    case 'FileText': return <FileText size={size} className="text-orange-500" />;
    case 'GraduationCap': return <GraduationCap size={size} className="text-vignan-burgundy" />;
    case 'Database': return <Database size={size} className="text-purple-500" />;
    case 'Sparkles': return <Sparkles size={size} className="text-yellow-500" />;
    default: return <ExternalLink size={size} />;
  }
}

