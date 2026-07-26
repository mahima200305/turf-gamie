import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Calendar, MapPin, Clock, Shield, Plus, Edit, Trash2, Users, FileText, LayoutGrid, X, Loader2, Save, IndianRupee, RotateCw } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const PRESET_SLOTS = [
  '06:00 AM - 07:00 AM',
  '07:00 AM - 08:00 AM',
  '08:00 AM - 09:00 AM',
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
  '05:00 PM - 06:00 PM',
  '06:00 PM - 07:00 PM',
  '07:00 PM - 08:00 PM',
  '08:00 PM - 09:00 PM',
  '09:00 PM - 10:00 PM',
  '10:00 PM - 11:00 PM',
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('turfs'); // 'turfs', 'bookings', 'users', 'manualBooking'

  // Data states
  const [turfs, setTurfs] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTurfId, setCurrentTurfId] = useState(null);
  
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [sport, setSport] = useState('Football');
  const [priceMorning, setPriceMorning] = useState('');
  const [priceEvening, setPriceEvening] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrls, setImageUrls] = useState('');
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [rating, setRating] = useState('4.5');
  const [formLoading, setFormLoading] = useState(false);

  // Offline / Manual Booking states
  const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const [selectedTurfId, setSelectedTurfId] = useState('');
  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const [showManualBookingModal, setShowManualBookingModal] = useState(false);
  const [manualBookingSlot, setManualBookingSlot] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedOffer, setSelectedOffer] = useState('NONE');
  const [bookingInProgress, setBookingInProgress] = useState(false);

  // Fetch all data
  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'turfs') {
        const res = await api.get('/turfs');
        if (res.data && res.data.success) {
          setTurfs(res.data.data);
        }
      } else if (activeTab === 'bookings') {
        const res = await api.get('/bookings');
        if (res.data && res.data.success) {
          setBookings(res.data.data);
        }
      } else if (activeTab === 'users') {
        const res = await api.get('/auth/users');
        if (res.data && res.data.success) {
          setUsers(res.data.data);
        }
      } else if (activeTab === 'manualBooking') {
        const [turfsRes, bookingsRes] = await Promise.all([
          api.get('/turfs'),
          api.get('/bookings')
        ]);
        if (turfsRes.data && turfsRes.data.success) {
          setTurfs(turfsRes.data.data);
          if (turfsRes.data.data.length > 0 && !selectedTurfId) {
            setSelectedTurfId(turfsRes.data.data[0]._id);
          }
        }
        if (bookingsRes.data && bookingsRes.data.success) {
          setBookings(bookingsRes.data.data);
        }
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  const handleOfflineBookingSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      toast.error('Please enter customer name and phone');
      return;
    }

    const phoneDigits = customerPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    const currentTurf = turfs.find(t => t._id === selectedTurfId);
    if (!currentTurf) {
      toast.error('Selected turf not found');
      return;
    }

    // Calculate discounted amount
    const startTime = manualBookingSlot.split('-')[0].trim().toLowerCase();
    const isMorning = startTime.includes('am');
    const basePrice = Number(isMorning ? currentTurf.priceMorning : currentTurf.priceEvening);
    let finalAmount = basePrice;
    let saving = 0;
    if (selectedOffer === 'FLAT100') saving = 100;
    else if (selectedOffer === 'FLAT200') saving = 200;
    else if (selectedOffer === 'FLAT300') saving = 300;
    else if (selectedOffer === 'CORP10') saving = Math.round(finalAmount * 0.1);
    else if (selectedOffer === 'EARLY20') saving = Math.round(finalAmount * 0.2);

    finalAmount = Math.max(0, finalAmount - saving);

    setBookingInProgress(true);
    try {
      const res = await api.post('/bookings', {
        turfId: selectedTurfId,
        date: selectedDate,
        timeSlot: manualBookingSlot,
        amount: finalAmount,
        customerName: customerName.trim(),
        customerPhone: phoneDigits
      });

      if (res.data && res.data.success) {
        toast.success('Offline booking confirmed successfully!');
        setCustomerName('');
        setCustomerPhone('');
        setSelectedOffer('NONE');
        setShowManualBookingModal(false);
        fetchData();
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to record booking');
    } finally {
      setBookingInProgress(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const handleOpenCreateForm = () => {
    setName('');
    setLocation('');
    setSport('Football');
    setPriceMorning('');
    setPriceEvening('');
    setDescription('');
    setImageUrls('');
    setSelectedSlots([...PRESET_SLOTS]); // default select all
    setRating('4.5');
    setIsEditing(false);
    setShowForm(true);
  };

  const handleOpenEditForm = (turf) => {
    if (!turf) return;
    setName(turf.name || '');
    setLocation(turf.location || '');
    setSport(turf.sport || 'Football');
    
    const pm = turf.priceMorning ?? turf.price ?? '';
    const pe = turf.priceEvening ?? turf.price ?? '';
    setPriceMorning(pm !== undefined && pm !== null ? pm.toString() : '');
    setPriceEvening(pe !== undefined && pe !== null ? pe.toString() : '');
    
    setDescription(turf.description || '');
    setImageUrls(Array.isArray(turf.images) ? turf.images.join(', ') : '');
    setSelectedSlots(Array.isArray(turf.availableSlots) ? turf.availableSlots : []);
    setRating((turf.rating || 4.5).toString());
    setCurrentTurfId(turf._id);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleToggleSlot = (slot) => {
    if (selectedSlots.includes(slot)) {
      setSelectedSlots(prev => prev.filter(s => s !== slot));
    } else {
      setSelectedSlots(prev => [...prev, slot]);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !location.trim() || !priceMorning || !priceEvening || !description.trim()) {
      toast.error('Please fill in all standard details.');
      return;
    }

    if (Number(priceMorning) >= Number(priceEvening)) {
      toast.error('Morning slot rate must be less than the evening slot rate.');
      return;
    }

    if (selectedSlots.length === 0) {
      toast.error('Please select at least one available slot.');
      return;
    }

    const images = imageUrls
      ? imageUrls.split(',').map(url => url.trim()).filter(url => url !== '')
      : [];

    setFormLoading(true);
    try {
      if (isEditing) {
        // Edit
        const res = await api.put(`/turfs/${currentTurfId}`, {
          name,
          location,
          sport,
          priceMorning: Number(priceMorning),
          priceEvening: Number(priceEvening),
          description,
          images,
          availableSlots: selectedSlots,
          rating: Number(rating)
        });
        if (res.data && res.data.success) {
          toast.success('Turf listing updated successfully!');
          fetchData();
          setShowForm(false);
        }
      } else {
        // Create
        const res = await api.post('/turfs', {
          name,
          location,
          sport,
          priceMorning: Number(priceMorning),
          priceEvening: Number(priceEvening),
          description,
          images,
          availableSlots: selectedSlots,
          rating: Number(rating)
        });
        if (res.data && res.data.success) {
          toast.success('New turf listing added successfully!');
          fetchData();
          setShowForm(false);
        }
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save turf');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteTurf = async (id) => {
    if (!window.confirm('Are you sure you want to delete this turf? This cannot be undone.')) {
      return;
    }

    try {
      const res = await api.delete(`/turfs/${id}`);
      if (res.data && res.data.success) {
        toast.success('Turf deleted successfully.');
        setTurfs(prev => prev.filter(t => t._id !== id));
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete turf.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow flex flex-col justify-start">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="text-orange-500" /> Admin Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-semibold">
            Manage your listings, review bookings, and monitor registered players.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold py-2.5 px-4 rounded-lg shadow-sm active:scale-[0.98] transition-all text-xs cursor-pointer border border-slate-200 dark:border-slate-700 font-sans"
            title="Refresh Data"
          >
            <RotateCw size={14} className={loading ? 'animate-spin text-orange-500' : ''} /> Refresh
          </button>

          {activeTab === 'turfs' && !showForm && (
            <button
              onClick={handleOpenCreateForm}
              className="inline-flex items-center gap-1.5 bg-[#f97316] hover:bg-orange-600 text-white font-extrabold py-2.5 px-5 rounded-lg shadow-md active:scale-[0.98] transition-all text-xs cursor-pointer uppercase tracking-wider font-sans"
            >
              <Plus size={16} /> Add New Turf
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6 gap-2">
        <button
          onClick={() => { setActiveTab('turfs'); setShowForm(false); }}
          className={`flex items-center gap-1.5 px-4 py-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'turfs'
              ? 'border-orange-500 text-orange-655 dark:border-orange-400 dark:text-orange-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-350'
          }`}
        >
          <LayoutGrid size={16} /> Turfs ({activeTab === 'turfs' ? turfs.length : '...'})
        </button>
        <button
          onClick={() => { setActiveTab('bookings'); setShowForm(false); }}
          className={`flex items-center gap-1.5 px-4 py-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'bookings'
              ? 'border-orange-500 text-orange-655 dark:border-orange-400 dark:text-orange-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-350'
          }`}
        >
          <FileText size={16} /> Bookings ({activeTab === 'bookings' ? bookings.length : '...'})
        </button>
        <button
          onClick={() => { setActiveTab('users'); setShowForm(false); }}
          className={`flex items-center gap-1.5 px-4 py-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'users'
              ? 'border-orange-500 text-orange-655 dark:border-orange-400 dark:text-orange-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-350'
          }`}
        >
          <Users size={16} /> Users ({activeTab === 'users' ? users.length : '...'})
        </button>
        <button
          onClick={() => { setActiveTab('manualBooking'); setShowForm(false); }}
          className={`flex items-center gap-1.5 px-4 py-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'manualBooking'
              ? 'border-orange-500 text-orange-655 dark:border-orange-400 dark:text-orange-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-350'
          }`}
        >
          <Calendar size={16} /> Manual Booking ({activeTab === 'manualBooking' ? bookings.length : '...'})
        </button>
      </div>

      {/* Main content grid */}
      <div className="flex-grow">
        
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-orange-500 h-10 w-10 mb-4" />
            <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold">Retrieving dashboard records...</p>
          </div>
        ) : showForm ? (
          
          /* ADD/EDIT TURF FORM */
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8 max-w-4xl transition-colors duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {isEditing ? `Edit Listing: ${name}` : 'Add New Pitch Listing'}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Turf Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. TurfGamie Arena - Pitch C"
                    className="block w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Morning Hourly Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={priceMorning}
                    onChange={(e) => setPriceMorning(e.target.value)}
                    placeholder="e.g. 1200"
                    className="block w-full px-3 py-2 bg-slate-55 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Evening Hourly Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={priceEvening}
                    onChange={(e) => setPriceEvening(e.target.value)}
                    placeholder="e.g. 1800"
                    className="block w-full px-3 py-2 bg-slate-55 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Sport Category
                  </label>
                  <select
                    value={sport}
                    onChange={(e) => setSport(e.target.value)}
                    className="block w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-bold"
                  >
                    <option value="Football">Football</option>
                    <option value="Cricket">Cricket</option>
                    <option value="Badminton">Badminton</option>
                    <option value="Volleyball">Volleyball</option>
                    <option value="Tennis">Tennis</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Rating (out of 5)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    required
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    placeholder="4.5"
                    className="block w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Location Address
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Madhapur, Hyderabad"
                    className="block w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Image URLs (Comma separated)
                  </label>
                  <textarea
                    rows={2}
                    value={imageUrls}
                    onChange={(e) => setImageUrls(e.target.value)}
                    placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                    className="block w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Description Details
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details about the turf quality, seating, floodlights etc."
                    className="block w-full px-3 py-2 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                  />
                </div>

                {/* Slots selection checkbox array */}
                <div className="sm:col-span-2 space-y-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Manage Available Time Slots
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {PRESET_SLOTS.map(slot => {
                      const isChecked = selectedSlots.includes(slot);
                      return (
                        <label
                          key={slot}
                          className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-xs font-bold cursor-pointer select-none transition-all ${
                            isChecked
                              ? 'bg-orange-50 border-orange-200 text-[#f97316] dark:bg-orange-950/20 dark:border-orange-900/40 dark:text-orange-400'
                              : 'bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-800/40 dark:border-slate-700/60 dark:text-slate-400'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleSlot(slot)}
                            className="text-orange-600 focus:ring-orange-500 rounded h-3.5 w-3.5"
                          />
                          <span>{slot}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Submit */}
              <div className="pt-4 flex justify-end gap-2 border-t border-slate-100 dark:border-slate-850">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 text-xs font-bold rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="inline-flex items-center gap-1.5 bg-[#f97316] hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-lg shadow-md active:scale-[0.98] transition-all text-sm cursor-pointer uppercase tracking-wider"
                >
                  {formLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Saving...
                    </>
                  ) : (
                    <>
                      <Save size={16} /> Save Turf
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

        ) : activeTab === 'turfs' ? (
          
          /* TURFS TABLE */
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm overflow-x-auto transition-colors duration-300">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-extrabold uppercase text-[10px] tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                  <th className="py-4 px-6">Name</th>
                  <th className="py-4 px-6">Sport</th>
                  <th className="py-4 px-6">Location</th>
                  <th className="py-4 px-6">Price</th>
                  <th className="py-4 px-6">Slots Count</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 dark:divide-slate-850 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-semibold">
                {turfs.map(turf => (
                  <tr key={turf._id} className="hover:bg-slate-50/30 dark:hover:bg-slate-900/30 transition-all">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{turf.name}</td>
                    <td className="py-4 px-6 text-emerald-600 dark:text-lime-400 uppercase text-xs font-black">{turf.sport || 'Football'}</td>
                    <td className="py-4 px-6 font-medium text-slate-500 dark:text-slate-400">{turf.location}</td>
                    <td className="py-4 px-6 font-bold text-orange-650 dark:text-orange-400">
                      <span className="block text-xs">M: ₹{turf.priceMorning}/hr</span>
                      <span className="block text-xs text-indigo-500">E: ₹{turf.priceEvening}/hr</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-650 dark:text-slate-400">{turf.availableSlots.length} slots</td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditForm(turf)}
                          className="p-2 bg-slate-50 hover:bg-orange-50 hover:text-orange-600 dark:bg-slate-800 dark:hover:bg-orange-950/30 dark:hover:text-orange-400 text-slate-500 dark:text-slate-400 rounded-lg transition-colors cursor-pointer border border-slate-200/50 dark:border-slate-700/50"
                          title="Edit"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteTurf(turf._id)}
                          className="p-2 bg-slate-50 hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-800 dark:hover:bg-rose-950/30 dark:hover:text-rose-400 text-slate-500 dark:text-slate-400 rounded-lg transition-colors cursor-pointer border border-slate-200/50 dark:border-slate-700/50"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        ) : activeTab === 'bookings' ? (
          
          /* BOOKINGS TABLE */
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm overflow-x-auto transition-colors duration-300">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-extrabold uppercase text-[10px] tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                  <th className="py-4 px-6">ID</th>
                  <th className="py-4 px-6">User Details</th>
                  <th className="py-4 px-6">Turf</th>
                  <th className="py-4 px-6">Date & Slot</th>
                  <th className="py-4 px-6">Amount</th>
                  <th className="py-4 px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 dark:divide-slate-850 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-semibold">
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-400 dark:text-slate-500 font-semibold">
                      No bookings recorded yet. New customer bookings will appear here instantly.
                    </td>
                  </tr>
                ) : (
                  bookings.map(booking => (
                    <tr key={booking._id} className="hover:bg-slate-50/30 dark:hover:bg-slate-900/30 transition-all">
                      <td className="py-4 px-6 font-bold text-slate-400">
                        #{booking._id.substring(booking._id.length - 8).toUpperCase()}
                      </td>
                      <td className="py-4 px-6">
                        {booking.userId ? (
                          <div className="space-y-0.5">
                            <p className="font-bold text-slate-900 dark:text-white">{booking.userId.name}</p>
                            <p className="text-[10px] text-slate-450 dark:text-slate-500 font-bold">{booking.userId.phone}</p>
                          </div>
                        ) : (
                          <span className="text-slate-400">Deleted User</span>
                        )}
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-800 dark:text-slate-250">
                        {booking.turfId ? booking.turfId.name : 'Unknown Turf'}
                      </td>
                      <td className="py-4 px-6 font-medium">
                        <div className="flex flex-col gap-0.5 text-xs">
                          <span className="font-bold text-slate-700 dark:text-slate-350">{booking.date}</span>
                          <span className="text-slate-450 font-bold text-[10px]">{booking.timeSlot}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">₹{booking.amount}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-0.5 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
                          booking.status === 'cancelled'
                            ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                            : 'bg-emerald-500/10 text-emerald-600 dark:text-lime-400 border-emerald-500/20'
                        }`}>
                          {booking.status || 'confirmed'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        ) : activeTab === 'users' ? (
          
          /* USERS TABLE */
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm overflow-x-auto transition-colors duration-300">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-extrabold uppercase text-[10px] tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                  <th className="py-4 px-6">Name</th>
                  <th className="py-4 px-6">Contact Info</th>
                  <th className="py-4 px-6">DOB & Gender</th>
                  <th className="py-4 px-6">Role</th>
                  <th className="py-4 px-6">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 dark:divide-slate-850 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-semibold">
                {users.map(u => (
                  <tr key={u._id} className="hover:bg-slate-50/30 dark:hover:bg-slate-900/30 transition-all">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{u.name}</td>
                    <td className="py-4 px-6">
                      <div className="space-y-0.5 text-xs font-semibold">
                        <p className="text-slate-650 dark:text-slate-350">{u.email}</p>
                        <p className="text-slate-455 dark:text-slate-500 text-[10px]">{u.phone}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col gap-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span>DOB: {u.dob || 'N/A'}</span>
                        <span>Gender: {u.gender || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex text-[10px] uppercase font-black px-2 py-0.5 rounded border ${
                        u.role === 'admin'
                          ? 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20'
                          : 'bg-slate-500/10 text-slate-600 dark:text-slate-455 border-slate-500/20'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-400 dark:text-slate-500 font-bold text-[11px]">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        ) : (
          /* MANUAL BOOKING PANEL */
          <div className="space-y-8 animate-fadeIn">
            {/* Control Bar: Selector of Turf and Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <div>
                <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 uppercase tracking-wider mb-2">
                  Select Sports Venue / Turf
                </label>
                <select
                  value={selectedTurfId}
                  onChange={(e) => setSelectedTurfId(e.target.value)}
                  className="block w-full px-4 py-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-bold"
                >
                  {turfs.map(t => (
                    <option key={t._id} value={t._id}>
                      {t.name} ({t.sport})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 uppercase tracking-wider mb-2">
                  Select Booking Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="block w-full px-4 py-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-bold"
                />
              </div>
            </div>

            {/* Selected Turf details & grid */}
            {selectedTurfId && (() => {
              const currentTurf = turfs.find(t => t._id === selectedTurfId);
              if (!currentTurf) return null;

              return (
                <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-4">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{currentTurf.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-450 mt-1 font-semibold flex items-center gap-1">
                        <MapPin size={13} className="text-blue-500" /> {currentTurf.location}
                      </p>
                    </div>
                    <div className="bg-orange-50 dark:bg-orange-950/20 px-4.5 py-2.5 rounded-xl border border-orange-100 dark:border-orange-900/30 text-right">
                      <span className="block text-[10px] uppercase font-black text-orange-550 tracking-wider">Morning / Evening Rates</span>
                      <span className="text-xs font-bold text-orange-655 dark:text-orange-400 block">M: ₹{currentTurf.priceMorning}</span>
                      <span className="text-xs font-bold text-indigo-550 dark:text-indigo-400 block">E: ₹{currentTurf.priceEvening}</span>
                    </div>
                  </div>

                  {/* Slots Grid */}
                  <div>
                    <h4 className="text-xs uppercase font-extrabold text-slate-400 dark:text-slate-500 tracking-widest mb-4">
                      Schedules & Slots availability
                    </h4>
                    
                    {currentTurf.availableSlots.length === 0 ? (
                      <p className="text-slate-500 text-sm py-4">No available slots configured for this turf.</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {currentTurf.availableSlots.map(slot => {
                          const existingBooking = bookings.find(b => 
                            b.status !== 'cancelled' && 
                            b.turfId && 
                            b.turfId._id === selectedTurfId && 
                            b.date === selectedDate && 
                            b.timeSlot === slot
                          );

                          if (existingBooking) {
                            return (
                              <div
                                key={slot}
                                className="flex flex-col justify-between p-4 bg-rose-50/70 border border-rose-250 dark:bg-rose-955/15 dark:border-rose-900/40 rounded-2xl text-rose-900 dark:text-rose-350 transition-premium relative overflow-hidden group hover:shadow-md"
                              >
                                <div className="absolute top-0 right-0 bg-rose-500 text-[9px] font-black tracking-widest text-white uppercase px-2.5 py-0.5 rounded-bl-lg">
                                  Booked
                                </div>
                                <div className="flex items-center gap-1.5 font-extrabold text-sm mb-2.5 text-rose-800 dark:text-rose-400">
                                  <Clock size={15} />
                                  <span>{slot}</span>
                                </div>
                                <div className="text-xs font-semibold space-y-1">
                                  <p className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                                    Player: {existingBooking.userId?.name || 'Offline Guest'}
                                  </p>
                                  <p className="text-[10px] text-slate-500 dark:text-slate-450 font-bold">
                                    Phone: {existingBooking.userId?.phone || 'N/A'}
                                  </p>
                                  <p className="text-[10px] text-orange-600 dark:text-orange-400 font-bold">
                                    Paid: ₹{existingBooking.amount}
                                  </p>
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div
                              key={slot}
                              className="flex flex-col justify-between p-4 bg-emerald-50/70 border border-emerald-250 dark:bg-emerald-955/15 dark:border-emerald-900/35 rounded-2xl text-emerald-900 dark:text-emerald-350 transition-premium group hover:shadow-md"
                            >
                              <div className="flex items-center gap-1.5 font-extrabold text-sm text-emerald-805 dark:text-emerald-400 mb-4">
                                <Clock size={15} />
                                <span>{slot}</span>
                              </div>
                              
                              <button
                                onClick={() => {
                                  setManualBookingSlot(slot);
                                  setCustomerName('');
                                  setCustomerPhone('');
                                  setSelectedOffer('NONE');
                                  setShowManualBookingModal(true);
                                }}
                                className="w-full flex items-center justify-center gap-1 py-2 text-xs font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-all active:scale-[0.98]"
                              >
                                Book Slot <Plus size={12} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Total Revenue Achieved display */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-slate-900/60 dark:to-slate-900/60 border border-slate-800 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between shadow-lg text-white">
              <div className="space-y-1 text-center sm:text-left mb-4 sm:mb-0">
                <h4 className="text-xs uppercase font-extrabold text-indigo-400 tracking-widest">
                  Daily Accounting Overview
                </h4>
                <p className="text-xl font-bold text-slate-105">
                  Total revenue achieved on <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">{selectedDate}</span>
                </p>
              </div>
              <div className="text-center sm:text-right bg-white/5 border border-white/10 px-6 py-3.5 rounded-2xl backdrop-blur-md">
                <span className="block text-[10px] uppercase font-black text-emerald-450 tracking-wider">Revenue Locked</span>
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-300 flex items-center justify-center sm:justify-end gap-0.5">
                  ₹{bookings
                    .filter(b => b.date === selectedDate && b.status !== 'cancelled')
                    .reduce((sum, b) => sum + (b.amount || 0), 0)
                  }
                </span>
              </div>
            </div>

            {/* 5. MANUAL BOOKING MODAL */}
            {showManualBookingModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
                <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 w-full max-w-md shadow-2xl rounded-3xl p-6 sm:p-8 relative">
                  <button
                    onClick={() => setShowManualBookingModal(false)}
                    className="absolute top-4 right-4 p-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-full text-slate-500 dark:text-slate-400 transition-colors cursor-pointer border border-transparent"
                  >
                    <X size={16} />
                  </button>

                  <div className="mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 dark:bg-orange-950/20 rounded-full text-[10px] font-black text-orange-505 border border-orange-200/30 uppercase tracking-wider mb-2">
                      Offline Registration
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Record Manual Booking</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                      Slot: <span className="text-orange-550 font-bold">{manualBookingSlot}</span> on {selectedDate}
                    </p>
                  </div>

                  <form onSubmit={handleOfflineBookingSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                        Customer Name
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter full name"
                        className="block w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                        Customer Phone Number
                      </label>
                      <div className="flex rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-55 dark:bg-slate-850">
                        <span className="inline-flex items-center px-3.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-700 text-xs font-bold select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="9876543210"
                          maxLength={10}
                          className="block w-full px-3.5 py-2.5 bg-transparent text-xs text-slate-800 dark:text-white focus:outline-none font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                        Apply Offer / Promo Code
                      </label>
                      <select
                        value={selectedOffer}
                        onChange={(e) => setSelectedOffer(e.target.value)}
                        className="block w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-bold"
                      >
                        <option value="NONE">None (No Discount)</option>
                        <option value="FLAT100">Flat ₹100 Off - Promotional Discount</option>
                        <option value="FLAT200">Flat ₹200 Off - Special Weekend Discount</option>
                        <option value="FLAT300">Flat ₹300 Off - Monsoon Deal</option>
                        <option value="CORP10">Corporate Tier - 10% Discount</option>
                        <option value="EARLY20">Early Bird Special - 20% Discount</option>
                      </select>
                    </div>

                    {/* Display Price Preview */}
                    {(() => {
                      const currentTurf = turfs.find(t => t._id === selectedTurfId);
                      if (!currentTurf) return null;
                      
                      const startTime = manualBookingSlot.split('-')[0].trim().toLowerCase();
                      const isMorning = startTime.includes('am');
                      const basePrice = Number(isMorning ? currentTurf.priceMorning : currentTurf.priceEvening);
                      let finalPrice = basePrice;
                      let saving = 0;
                      if (selectedOffer === 'FLAT100') saving = 100;
                      else if (selectedOffer === 'FLAT200') saving = 200;
                      else if (selectedOffer === 'FLAT300') saving = 300;
                      else if (selectedOffer === 'CORP10') saving = Math.round(finalPrice * 0.1);
                      else if (selectedOffer === 'EARLY20') saving = Math.round(finalPrice * 0.2);
                      
                      finalPrice = Math.max(0, finalPrice - saving);

                      return (
                        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs font-semibold my-2">
                          <div className="space-y-0.5">
                            <span className="text-slate-450 dark:text-slate-550 text-[10px] font-bold uppercase block font-sans">Price Breakdown</span>
                            <span className="text-slate-500 dark:text-slate-400 block font-sans">Original: ₹{basePrice} ({isMorning ? 'Morning' : 'Evening'})</span>
                            {saving > 0 && <span className="text-emerald-600 dark:text-emerald-450 block font-sans">Discount: -₹{saving}</span>}
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wide block font-sans">Final Charge</span>
                            <span className="text-xl font-black text-emerald-600 dark:text-emerald-450">₹{finalPrice}</span>
                          </div>
                        </div>
                      );
                    })()}

                    <button
                      type="submit"
                      disabled={bookingInProgress}
                      className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg active:scale-[0.98] transition-all text-xs cursor-pointer mt-4 uppercase tracking-wider border-none"
                    >
                      {bookingInProgress ? (
                        <>
                          <Loader2 size={14} className="animate-spin" /> Recording Booking...
                        </>
                      ) : (
                        <>
                          Confirm Booking <Plus size={14} />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
