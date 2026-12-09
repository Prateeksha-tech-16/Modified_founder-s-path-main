
import { useAuth } from '../context/AuthContext';
import { useNavigate, NavLink } from 'react-router-dom';
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const navItems = [
    {
      id: 'home',
      path: '/',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    {
      id: 'builder',
      path: '/builder',
      label: 'My Startup',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      )
    },
    {
      id: 'workspace',
      path: '/workspace',
      label: 'Workspace',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5h16v14H4zM8 9h8M8 13h5" />
        </svg>
      )
    },
    {
      id: 'break-even',
      path: '/break-even',
      label: 'Break-even Calculator',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 19h16M7 16V9m5 7V5m5 11v-4" />
        </svg>
      )
    },
    {
      id: 'cac-ltv',
      path: '/cac-ltv',
      label: 'CAC & LTV Calculator',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.12-4 2.5S9.79 13 12 13s4 1.12 4 2.5S14.21 18 12 18m0-10V6m0 12v-2m9-4a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
  id: 'financial-projection',
  path: '/financial-projection',
  label: '3-Year Financial Projection',
  icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3v18h18M8 16v-4m4 4V8m4 8v-7m4 7V5" />
    </svg>
  )
},
{
  id: 'founder-matching',
  path: '/founder-matching',
  label: 'Founder Matching Quiz',
  icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.196-2.04M17 20H7m10 0v-2c0-.693-.14-1.354-.392-1.954M7 20H2v-2a3 3 0 015.196-2.04M7 20v-2c0-.693.14-1.354.392-1.954m0 0a5.002 5.002 0 019.216 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  )
},
    {
      id: 'research',
      path: '/companies',
      label: 'Company Data',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      id: 'founders',
      path: '/founders',
      label: 'Founders',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      id: 'guide',
      path: '/guide',
      label: 'Founder Guide',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      )
    },
    {
      id: 'advisor',
      path: '/advisor',
      label: 'AI Consultant',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-earth-200 flex flex-col md:flex-row font-sans text-taupe-900">
      {/* Mobile Header */}
      <div className="md:hidden bg-earth-100 border-b border-earth-300 p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-2 font-bold text-taupe-900 text-xl font-serif">
          <div className="w-8 h-8 bg-taupe-900 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-earth-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span>Founder&apos;s Path</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-taupe-800">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-taupe-900 text-earth-100 border-r border-taupe-800 transform transition-transform duration-300 ease-in-out
        md:translate-x-0 md:static md:h-screen sticky top-0
        ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="h-20 flex items-center px-6 border-b border-taupe-800">
            <div className="w-8 h-8 bg-earth-100 rounded-lg flex items-center justify-center mr-3 shadow-lg">
              <svg className="w-5 h-5 text-taupe-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-2xl font-serif tracking-tight text-earth-50">Founder&apos;s Path</span>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
            <div className="text-xs font-semibold text-taupe-200 uppercase tracking-widest mb-6 px-2 opacity-60">
              Menu
            </div>
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) => `w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${isActive
                  ? 'bg-earth-100 text-taupe-900 shadow-md'
                  : 'text-earth-200 hover:bg-taupe-800 hover:text-white'
                  }`}
              >
                {({ isActive }) => (
                  <>
                    <div className={`mr-3 transition-colors ${isActive ? 'text-taupe-900' : 'text-earth-400 group-hover:text-earth-100'}`}>
                      {item.icon}
                    </div>
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* User Profile / Footer */}
          <div className="p-6 border-t border-taupe-800">
            <div className="flex items-center p-3 rounded-xl bg-taupe-800 border border-taupe-700">
              <div className="w-10 h-10 rounded-full bg-earth-200 text-taupe-900 flex items-center justify-center font-bold text-sm mr-3 font-serif">
                FD
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-earth-50 truncate">Founder Account</p>
                <p className="text-xs text-earth-400 truncate">Pro Plan Active</p>
              </div>
            </div>
          </div>

          {user && (
            <button
              onClick={handleLogout}
              className="w-full mt-4 px-4 py-3 rounded-xl text-sm font-medium text-earth-100 bg-red-700 hover:bg-red-800 transition-colors"
            >
              Logout
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-[calc(100vh-64px)] md:h-screen w-full relative bg-earth-200 text-taupe-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
          {children}
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-taupe-900/50 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};
