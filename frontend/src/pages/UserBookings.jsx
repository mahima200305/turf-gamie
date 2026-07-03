import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Calendar, MapPin, Clock, FileText, ArrowRight, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function UserBookings() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchUserBookings = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/bookings/user/${user._id}`);
        if (res.data && res.data.success) {
          setBookings(res.data.data);
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to load your booking history.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserBookings();
  }, [user]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center flex-grow">
        <Loader2 className="animate-spin text-blue-600 h-10 w-10 mb-4" />
        <p className="text-slate-550 dark:text-slate-400 text-sm font-semibold">Loading bookings...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow flex flex-col justify-start">
      
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          My Bookings
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-semibold">
          Check your upcoming games, turf schedules, and booking details.
        </p>
      </div>

      {bookings.length === 0 ? (
        /* Empty bookings view */
        <div className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-8 max-w-xl mx-auto w-full shadow-sm">
          <Calendar className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-700 mb-4 animate-pulse" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">No Bookings Yet</h3>
          <p className="text-sm text-slate-500 dark:text-slate-450 mt-2 max-w-sm mx-auto font-semibold leading-relaxed">
            You haven't booked any turf slots yet. Start checking out the premium pitches near you!
          </p>
          <button
            onClick={() => navigate('/turfs')}
            className="mt-6 inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-bold py-3 px-5 rounded-xl shadow-md active:scale-[0.98] transition-premium text-xs cursor-pointer border-0"
          >
            Explore Turfs <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        /* Bookings list */
        <div className="space-y-4 max-w-4xl">
          {bookings.map((booking) => {
            const turf = booking.turfId;
            if (!turf) return null; // Turf deleted or missing

            const isCancelled = booking.status === 'cancelled';

            return (
              <div
                key={booking._id}
                className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-premium flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
              >
                
                {/* Left side: details */}
                <div className="space-y-3 flex-grow">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {turf.name}
                    </h3>
                    {isCancelled ? (
                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-600 dark:text-rose-400 px-2.5 py-0.5 rounded-full border border-rose-500/20">
                        <AlertTriangle size={10} /> Cancelled
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                        <CheckCircle2 size={10} /> Confirmed
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-blue-500" />
                      <span>{turf.location}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-emerald-500" />
                      <span>{booking.date}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-emerald-500" />
                      <span>{booking.timeSlot}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <FileText size={14} className="text-slate-400" />
                      <span>ID: #{booking._id.substring(booking._id.length - 8).toUpperCase()}</span>
                    </div>
                  </div>
                </div>

                {/* Right side: Paid amount and print confirmation */}
                <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                  <div className="text-left sm:text-right">
                    <p className="text-[9px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Paid Amount</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">₹{booking.amount}</p>
                  </div>
                  
                  {!isCancelled && (
                    <button
                      onClick={() => {
                        toast.success(`Booking ticket #${booking._id.substring(0,8).toUpperCase()} download started!`);
                      }}
                      className="px-4 py-2 text-xs font-bold bg-slate-50 hover:bg-slate-100 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-750 dark:text-slate-300 border border-slate-200 dark:border-slate-750 rounded-xl active:scale-[0.98] transition-premium cursor-pointer"
                    >
                      Ticket details
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
