import { Tractor, Menu, User, LogOut, LayoutDashboard, UserCircle, CreditCard, Settings as SettingsIcon, History, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { useState, useRef, useEffect } from 'react';

interface HeaderProps {
  currentUser: { name: string; role: 'farmer' | 'owner' } | null;
  onLogin: () => void;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
  t: any;
}

export function Header({ currentUser, onLogin, onLogout, onNavigate, currentPage, t }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-green-600 p-2 rounded-lg">
              <Tractor className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-lg text-gray-900">FarmShare</h1>
              <p className="text-xs text-gray-500">Equipment Rental Platform</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm font-medium transition-colors ${currentPage === 'home' ? 'text-green-600' : 'text-gray-600 hover:text-green-600'
                }`}
            >
              {t.browse}
            </button>
            <button
              onClick={() => onNavigate('about')}
              className={`text-sm font-medium transition-colors ${currentPage === 'about' ? 'text-green-600' : 'text-gray-600 hover:text-green-600'
                }`}
            >
              {t.howItWorks}
            </button>
          </nav>

          {/* User Menu & Mobile Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="relative" ref={dropdownRef}>
              {currentUser ? (
                <Button
                  variant="outline"
                  className="flex items-center space-x-2"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">{currentUser.name}</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                    {currentUser.role}
                  </span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </Button>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button onClick={onLogin} className="hidden sm:flex bg-green-600 hover:bg-green-700">
                    {t.login}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </div>
              )}

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border rounded-lg shadow-xl z-50 py-2 origin-top-right overflow-hidden">
                  {currentUser ? (
                    <>
                      <div className="px-4 py-3 border-b bg-gray-50/50">
                        <p className="text-sm font-semibold text-gray-900">{currentUser.name}</p>
                        <p className="text-xs text-gray-500 capitalize">{currentUser.role} Account</p>
                      </div>

                      <div className="py-1">
                        {/* Mobile-only nav links */}
                        <div className="md:hidden border-b pb-1 mb-1">
                          <button
                            onClick={() => { onNavigate('home'); setDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 flex items-center"
                          >
                            <Tractor className="h-4 w-4 mr-2" />
                            {t.browse}
                          </button>
                          <button
                            onClick={() => { onNavigate('about'); setDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 flex items-center"
                          >
                            <History className="h-4 w-4 mr-2" />
                            {t.howItWorks}
                          </button>
                        </div>

                        <button
                          onClick={() => { onNavigate('dashboard'); setDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                        >
                          <LayoutDashboard className="h-4 w-4 mr-2" />
                          {t.dashboard}
                        </button>

                        <button
                          onClick={() => { onNavigate('bookings'); setDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                        >
                          <History className="h-4 w-4 mr-2" />
                          {t.bookings}
                        </button>

                        <button
                          onClick={() => { onNavigate('profile'); setDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                        >
                          <UserCircle className="h-4 w-4 mr-2" />
                          {t.profile}
                        </button>

                        <button
                          onClick={() => { onNavigate('payments'); setDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                        >
                          <CreditCard className="h-4 w-4 mr-2" />
                          {t.payments}
                        </button>

                        <button
                          onClick={() => { onNavigate('settings'); setDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                        >
                          <SettingsIcon className="h-4 w-4 mr-2" />
                          {t.settings}
                        </button>
                      </div>

                      <div className="border-t pt-1">
                        <button
                          onClick={() => { onLogout(); setDropdownOpen(false); }}
                          className="w-full text-left px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 flex items-center"
                        >
                          <LogOut className="h-4 w-4 mr-2" />
                          {t.logout}
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="py-1">
                      <button
                        onClick={() => { onNavigate('home'); setDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                      >
                        <Tractor className="h-4 w-4 mr-2" />
                        {t.browse}
                      </button>
                      <button
                        onClick={() => { onNavigate('about'); setDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                      >
                        <History className="h-4 w-4 mr-2" />
                        {t.howItWorks}
                      </button>
                      <div className="border-t mt-1 pt-1 sm:hidden">
                        <button
                          onClick={() => { onLogin(); setDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-green-50 flex items-center font-medium"
                        >
                          <User className="h-4 w-4 mr-2" />
                          {t.login}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
