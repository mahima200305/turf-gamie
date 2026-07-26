import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Clock, ChevronLeft, ChevronRight, Loader2, CreditCard, Star } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function TurfDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [turf, setTurf] = useState(null);
  const [loading, setLoading] = useState(true);

  // Date selection (default to today)
  const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const [bookingDate, setBookingDate] = useState(getTodayString());
  const [busySlots, setBusySlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  // Carousel Image State
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Load Turf details
  useEffect(() => {
    const fetchTurfDetails = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/turfs/${id}`);
        if (res.data && res.data.success) {
          setTurf(res.data.data);
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to load turf details.');
      } finally {
        setLoading(false);
      }
    };
    fetchTurfDetails();
  }, [id]);

  // Load busy slots for the selected date
  useEffect(() => {
    if (!id || !bookingDate) return;

    const fetchBusySlots = async () => {
      try {
        const res = await api.get(`/bookings?turfId=${id}&date=${bookingDate}`);
        if (res.data && res.data.success) {
          // Extract time slots that are booked
          const booked = res.data.data.map(b => b.timeSlot);
          setBusySlots(booked);
          // Clear selected slot if it's now booked
          if (booked.includes(selectedSlot)) {
            setSelectedSlot('');
          }
        }
      } catch (err) {
        console.error('Error fetching booked slots:', err);
      }
    };

    fetchBusySlots();
  }, [id, bookingDate]);

  const handleNextImage = () => {
    if (!turf || !turf.images.length) return;
    setCurrentImageIndex((prev) => (prev + 1) % turf.images.length);
  };

  const handlePrevImage = () => {
    if (!turf || !turf.images.length) return;
    setCurrentImageIndex((prev) => (prev - 1 + turf.images.length) % turf.images.length);
  };

  const handleBookSlot = async () => {
    if (!selectedSlot) {
      toast.error('Please select a time slot first');
      return;
    }

    setBookingLoading(true);
    try {
      const startTime = selectedSlot.split('-')[0].trim().toLowerCase();
      const isMorning = startTime.includes('am');
      const priceMorning = turf.priceMorning ?? turf.price ?? 0;
      const priceEvening = turf.priceEvening ?? turf.price ?? 0;
      const rate = Number(isMorning ? priceMorning : priceEvening);

      const res = await api.post('/bookings', {
        turfId: turf._id,
        date: bookingDate,
        timeSlot: selectedSlot,
        amount: rate
      });

      if (res.data && res.data.success) {
        toast.success('Booking confirmed successfully!');
        setBusySlots(prev => [...prev, selectedSlot]);
        setSelectedSlot('');
        navigate('/bookings');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to complete booking');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-24">
        <Loader2 className="animate-spin text-blue-600 h-10 w-10 mb-4" />
        <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold">Loading details...</p>
      </div>
    );
  }

  if (!turf) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Turf Not Found</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">The requested sports facility does not exist.</p>
        <button
          onClick={() => navigate('/turfs')}
          className="mt-6 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-emerald-500 text-white rounded-xl font-bold text-sm cursor-pointer border-0 shadow-md"
        >
          Back to Listings
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow">
      
      {/* Back button */}
      <button
        onClick={() => navigate('/turfs')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-emerald-450 mb-6 group cursor-pointer"
      >
        <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" /> Back to Listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Images & Info */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Image Carousel */}
          <div className="relative h-[300px] sm:h-[420px] bg-slate-100 dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm group">
            {turf.images && turf.images.length > 0 ? (
              <>
                <img
                  src={turf.images[currentImageIndex]}
                  alt={`${turf.name} ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />

                {/* Left/Right Carousel buttons */}
                {turf.images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-slate-950/60 hover:bg-slate-950/80 text-white rounded-full transition-all border border-slate-700/50 cursor-pointer"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-slate-950/60 hover:bg-slate-950/80 text-white rounded-full transition-all border border-slate-700/50 cursor-pointer"
                      aria-label="Next image"
                    >
                      <ChevronRight size={20} />
                    </button>

                    {/* Image indicator dots */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-slate-950/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
                      {turf.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === currentImageIndex ? 'w-4 bg-emerald-400' : 'w-1.5 bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-600 font-bold">
                No images available
              </div>
            )}
          </div>

          {/* Turf details */}
          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase px-2.5 py-0.5 rounded tracking-wide border border-blue-500/20">
                  {turf.sport || 'Football'}
                </span>
                {turf.rating && (
                  <div className="flex items-center gap-0.5 text-xs text-amber-500 font-extrabold bg-amber-550/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                    <Star size={12} className="fill-amber-500 text-amber-500" />
                    <span>{turf.rating} Rating</span>
                  </div>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-sans">
                {turf.name}
              </h1>
              
              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm mt-3 font-semibold">
                <MapPin size={15} className="text-blue-550" />
                <span>{turf.location}</span>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-5 mt-5">
              <h2 className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                About Venue
              </h2>
              <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed font-semibold">
                {turf.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Slot Selection & Booking card */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl shadow-sm p-6 space-y-6 sticky top-24">
            
            <div className="flex flex-col gap-1 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">Morning Rate (AM)</span>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-450">₹{turf.priceMorning ?? turf.price ?? 0} / hr</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">Evening Rate (PM)</span>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-450">₹{turf.priceEvening ?? turf.price ?? 0} / hr</span>
              </div>
            </div>

            {/* Date Picker */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar size={14} className="text-blue-500" /> Choose Date
              </label>
              <input
                type="date"
                min={getTodayString()}
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
              />
            </div>

            {/* Slots selector */}
            <div className="space-y-3">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Clock size={14} className="text-blue-500" /> Select Time Slot
              </label>
              
              {turf.availableSlots && turf.availableSlots.length > 0 ? (
                <div className="grid grid-cols-1 gap-2 max-h-[240px] overflow-y-auto pr-1">
                  {turf.availableSlots.map((slot) => {
                    const isBooked = busySlots.includes(slot);
                    const isSelected = selectedSlot === slot;
                    
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setSelectedSlot(slot)}
                        className={`w-full px-4 py-3 rounded-xl text-left text-xs font-bold border flex justify-between items-center transition-premium cursor-pointer ${
                          isBooked
                            ? 'bg-slate-100 dark:bg-slate-800/40 text-slate-400 dark:text-slate-600 border-slate-100 dark:border-slate-800 cursor-not-allowed line-through'
                            : isSelected
                            ? 'bg-gradient-to-r from-blue-600 to-emerald-500 border-0 text-white shadow-md shadow-blue-500/10'
                            : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <span>{slot}</span>
                        {isBooked ? (
                          <span className="text-[9px] uppercase font-black bg-rose-500/10 text-rose-500 px-2 py-0.5 rounded">
                            Booked
                          </span>
                        ) : isSelected ? (
                          <span className="text-[9px] uppercase font-black bg-white/20 text-white px-2 py-0.5 rounded">
                            Selected
                          </span>
                        ) : (
                          <span className="text-[9px] uppercase font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 px-2 py-0.5 rounded">
                            Available
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-medium">No slots configured for this turf.</p>
              )}
            </div>

            {/* Booking confirmation panel */}
            {selectedSlot && (
              <div className="bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/10 rounded-xl p-4 space-y-2.5 text-xs">
                <p className="text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[9px]">Booking Details:</p>
                <div className="flex justify-between text-slate-650 dark:text-slate-350 font-semibold">
                  <span>Date:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{bookingDate}</span>
                </div>
                <div className="flex justify-between text-slate-650 dark:text-slate-350 font-semibold">
                  <span>Slot:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{selectedSlot}</span>
                </div>
                <div className="flex justify-between text-slate-850 dark:text-white font-extrabold text-sm border-t border-slate-100 dark:border-slate-800 pt-2.5">
                  <span>Total Amount:</span>
                  <span className="text-emerald-600 dark:text-emerald-450">₹{selectedSlot.toLowerCase().includes('am') ? turf.priceMorning : turf.priceEvening}</span>
                </div>
              </div>
            )}

            {/* CTA action button */}
            <button
              onClick={handleBookSlot}
              disabled={bookingLoading || !selectedSlot}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-[0.98] transition-premium text-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-4 uppercase tracking-wider border-0"
            >
              {bookingLoading ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Confirming...
                </>
              ) : (
                <>
                  <CreditCard size={15} /> Pay & Book Now
                </>
              )}
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}
