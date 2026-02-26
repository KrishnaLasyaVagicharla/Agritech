import { useEffect, useState } from 'react';
import { Toaster, toast } from 'sonner';
import { Header } from './components/Header';
import { SearchFilters } from './components/SearchFilters';
import { EquipmentCard } from './components/EquipmentCard';
import { EquipmentDetailModal } from './components/EquipmentDetailModal';
import { BookingModal } from './components/BookingModal';
import { LoginModal } from './components/LoginModal';
import { AIAssistant } from './components/AIAssistant';
import { FarmerDashboard } from './components/FarmerDashboard';
import { OwnerDashboard } from './components/OwnerDashboard';
import { BookingHistory } from './components/BookingHistory';
import { ProfilePage } from './components/ProfilePage';
import { PaymentMethods } from './components/PaymentMethods';
import { Settings } from './components/Settings';
import { equipmentCatalog as initialEquipment, mockBookings, type Equipment, type Booking } from './data/equipmentData';
import { Tractor, CheckCircle, Headphones, Shield } from 'lucide-react';
import * as api from './api';
import { translations, type Language } from './data/translations';

export default function App() {
  // User state
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState<Language>('english');
  const t = translations[language];

  // Modal states
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Equipment');
  const [selectedCropType, setSelectedCropType] = useState('All Crops');
  const [selectedState, setSelectedState] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [availableOnly, setAvailableOnly] = useState(false);

  // Bookings state
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [equipmentList, setEquipmentList] = useState<Equipment[]>(initialEquipment);

  // Fetch equipment
  useEffect(() => {
    const loadEquipment = async () => {
      try {
        // Seed data if needed
        await api.seedInitialData(initialEquipment);

        const data = await api.fetchEquipment();
        if (data && data.length > 0) {
          setEquipmentList(data as Equipment[]);
        }
      } catch (error) {
        console.error("Using mock data as backup:", error);
      }
    };
    loadEquipment();
  }, []);

  // Filter equipment
  const filteredEquipment = equipmentList.filter((equipment) => {
    const matchesSearch = equipment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      equipment.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Equipment' || equipment.category === selectedCategory;
    const matchesCropType = selectedCropType === 'All Crops' || equipment.cropType.includes(selectedCropType);
    const matchesState = selectedState === 'all' || equipment.state === selectedState;
    const matchesPrice = equipment.pricePerDay >= priceRange[0] && equipment.pricePerDay <= priceRange[1];
    const matchesAvailability = !availableOnly || equipment.availability;

    return matchesSearch && matchesCategory && matchesCropType && matchesState && matchesPrice && matchesAvailability;
  });

  const handleLogin = async (userData: any) => {
    try {
      let user;
      if (userData.isRegister) {
        user = await api.registerUser(userData);
        toast.success(`Account created! Welcome ${user.name}`);
      } else {
        user = await api.loginUser(userData);
        toast.success(`Welcome back ${user.name}!`);
      }

      setCurrentUser(user);
      setLoginModalOpen(false);

      // Fetch user bookings
      const userBookings = await api.fetchUserBookings(user.id);
      setBookings(userBookings as Booking[]);
    } catch (error: any) {
      console.error("Login/Register error:", error);
      toast.error(error.message || "Failed to authenticate");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
    toast.success('Logged out successfully');
  };

  const handleViewDetails = (equipment: Equipment) => {
    setSelectedEquipment(equipment);
    setDetailModalOpen(true);
  };

  const handleBookEquipment = (equipment: Equipment) => {
    if (!currentUser) {
      toast.error('Please login to book equipment');
      setLoginModalOpen(true);
      return;
    }

    if (currentUser.role === 'owner') {
      toast.error('Equipment owners cannot book equipment. Please login as a farmer.');
      return;
    }

    setSelectedEquipment(equipment);
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = async (bookingData: any) => {
    const newBookingData = {
      farmerId: currentUser.id || currentUser._id,
      farmerName: currentUser.name,
      ...bookingData,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    try {
      const confirmedBooking = await api.createBooking(newBookingData);
      setBookings([confirmedBooking, ...bookings]);
      setBookingModalOpen(false);

      toast.success('Booking request sent!', {
        description: 'The equipment owner will confirm your booking soon.',
      });
    } catch (error) {
      // Fallback for demo
      const demoBooking: Booking = {
        id: `book${Date.now()}`,
        ...newBookingData
      };
      setBookings([demoBooking, ...bookings]);
      setBookingModalOpen(false);
      toast.success('Booking request sent! (Demo Mode)');
    }
  };

  const handleAddEquipment = () => {
    toast.info('Add Equipment feature', {
      description: 'This would open a form to add new equipment.',
    });
  };

  const handleUpdateProfile = (data: any) => {
    setCurrentUser({ ...currentUser, ...data });
  };

  // Get owner's equipment
  const ownerEquipment = currentUser?.role === 'owner'
    ? equipmentList.filter(e => e.ownerId.includes('owner'))
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentUser={currentUser}
        onLogin={() => setLoginModalOpen(true)}
        onLogout={handleLogout}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
        t={t.nav}
      />

      {/* Home Page - Equipment Catalog */}
      {currentPage === 'home' && (
        <>
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center">
                <h1 className="text-4xl md:text-5xl font-semibold mb-4">
                  {t.hero.title}
                </h1>
                <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
                  {t.hero.subtitle}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur">
                    <CheckCircle className="h-5 w-5" />
                    <span>{t.hero.feature1}</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur">
                    <CheckCircle className="h-5 w-5" />
                    <span>{t.hero.feature2}</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur">
                    <CheckCircle className="h-5 w-5" />
                    <span>{t.hero.feature3}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <SearchFilters
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedCropType={selectedCropType}
                  onCropTypeChange={setSelectedCropType}
                  selectedState={selectedState}
                  onStateChange={setSelectedState}
                  priceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                  availableOnly={availableOnly}
                  onAvailableOnlyChange={setAvailableOnly}
                  totalResults={filteredEquipment.length}
                  t={t.filters}
                />
              </div>

              {/* Equipment Grid */}
              <div className="lg:col-span-3">
                {filteredEquipment.length === 0 ? (
                  <div className="text-center py-16">
                    <Tractor className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {t.common.noResults}
                    </h3>
                    <p className="text-gray-500">
                      {t.common.tryAdjusting}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredEquipment.map((equipment) => (
                      <EquipmentCard
                        key={equipment.id}
                        equipment={equipment}
                        onBook={handleBookEquipment}
                        onViewDetails={handleViewDetails}
                        t={t.common}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* About Page */}
      {currentPage === 'about' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-semibold text-gray-900 mb-8 text-center">
            How FarmShare Works
          </h1>

          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">For Farmers</h3>
                  <p className="text-gray-600">
                    Browse our extensive catalog of farm equipment, filter by crop type, location, and budget.
                    Book equipment for the days you need it, and save up to 80% compared to buying.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Tractor className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">For Equipment Owners</h3>
                  <p className="text-gray-600">
                    List your idle farm equipment and earn passive income. Set your own prices,
                    manage availability, and connect with farmers in your area. Track bookings and earnings in real-time.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Headphones className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">AI-Powered Assistance</h3>
                  <p className="text-gray-600">
                    Get personalized equipment recommendations based on your crop type, land size, and budget.
                    Our AI assistant provides farming advice, cost estimates, and best practices 24/7.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Shield className="h-8 w-8 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Safe & Secure</h3>
                  <p className="text-gray-600">
                    All equipment owners are verified. Transparent pricing with no hidden fees.
                    Secure booking system with owner confirmation. Insurance options available.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Page */}
      {currentPage === 'dashboard' && currentUser && (
        <>
          {currentUser.role === 'farmer' ? (
            <FarmerDashboard
              bookings={bookings.filter(b => b.farmerId === currentUser.id)}
              userName={currentUser.name}
              onNavigate={setCurrentPage}
            />
          ) : (
            <OwnerDashboard
              userName={currentUser.name}
              equipment={ownerEquipment}
              onAddEquipment={handleAddEquipment}
            />
          )}
        </>
      )}

      {/* Booking History Page */}
      {currentPage === 'bookings' && currentUser && (
        <BookingHistory bookings={bookings.filter(b => b.farmerId === currentUser.id)} />
      )}

      {/* Profile Page */}
      {currentPage === 'profile' && currentUser && (
        <ProfilePage user={currentUser} onUpdateProfile={handleUpdateProfile} />
      )}

      {/* Payment Methods Page */}
      {currentPage === 'payments' && currentUser && (
        <PaymentMethods />
      )}

      {/* Settings Page */}
      {currentPage === 'settings' && (
        <Settings currentLanguage={language} onLanguageChange={setLanguage} t={t.settings} />
      )}

      {/* Modals */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLogin={handleLogin}
      />

      <EquipmentDetailModal
        equipment={selectedEquipment}
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        onBook={handleBookEquipment}
      />

      <BookingModal
        equipment={selectedEquipment}
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onConfirmBooking={handleConfirmBooking}
      />

      {/* AI Assistant */}
      <AIAssistant
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(!aiAssistantOpen)}
      />

      {/* Toast Notifications */}
      <Toaster position="top-right" richColors />
    </div>
  );
}
