import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, DollarSign, ArrowRight, Loader2, RefreshCw, Star } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function TurfListings() {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sportFilter, setSportFilter] = useState(''); // Sport filtering state
  const [triggerQuery, setTriggerQuery] = useState(0); // Trigger fetch on filter actions
  
  const navigate = useNavigate();

  const sportsCategories = ['All', 'Football', 'Cricket', 'Badminton', 'Volleyball', 'Tennis'];

  useEffect(() => {
    const fetchTurfs = async () => {
      setLoading(true);
      try {
        let url = '/turfs';
        const params = [];
        if (searchTerm) params.push(`search=${encodeURIComponent(searchTerm)}`);
        if (locationFilter) params.push(`location=${encodeURIComponent(locationFilter)}`);
        if (maxPrice) params.push(`maxPrice=${maxPrice}`);
        if (sportFilter && sportFilter !== 'All') params.push(`sport=${encodeURIComponent(sportFilter)}`);

        if (params.length > 0) {
          url += `?${params.join('&')}`;
        }

        const res = await api.get(url);
        if (res.data && res.data.success) {
          setTurfs(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching turfs:', err);
        toast.error('Failed to load turf listings.');
      } finally {
        setLoading(false);
      }
    };

    fetchTurfs();
  }, [triggerQuery, sportFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setTriggerQuery(prev => prev + 1);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setLocationFilter('');
    setMaxPrice('');
    setSportFilter('All');
    setTriggerQuery(prev => prev + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow flex flex-col justify-start">
      {/* Header section */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Reserve Your Slot
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-semibold">
          Select from our premium sports facilities, check real-time availability, and secure your venue instantly.
        </p>
      </div>

      {/* Sport Category Filter Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-8 border-b border-slate-200 dark:border-slate-800 pb-5">
        {sportsCategories.map((sport) => {
          const isSelected = sportFilter === sport || (sport === 'All' && !sportFilter);
          return (
            <button
              key={sport}
              onClick={() => setSportFilter(sport)}
              className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-premium cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white shadow-md shadow-blue-500/10'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {sport}
            </button>
          );
        })}
      </div>

      {/* Search & Filter Controls Card */}
      <div className="glass-card rounded-2xl p-6 mb-10 transition-colors duration-300">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          
          {/* Text/Name search */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Search Turf Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-450">
                <Search size={15} />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="e.g. Arena"
                className="block w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
              />
            </div>
          </div>

          {/* Location search */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Location / Area
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-455">
                <MapPin size={15} />
              </div>
              <input
                type="text"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                placeholder="e.g. Gachibowli"
                className="block w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
              />
            </div>
          </div>

          {/* Price filter */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Max Price (₹ / hr)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-455">
                <DollarSign size={15} />
              </div>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="e.g. 2000"
                className="block w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-grow flex items-center justify-center gap-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-md active:scale-[0.98] transition-premium text-xs cursor-pointer border-0"
            >
              Search
            </button>
            
            <button
              type="button"
              onClick={handleResetFilters}
              className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-350 rounded-xl transition-all active:scale-[0.98] border border-slate-200/50 dark:border-slate-700/50 cursor-pointer"
              title="Reset Filters"
            >
              <RefreshCw size={16} />
            </button>
          </div>

        </form>
      </div>

      {/* Turf Listings Grid */}
      {loading ? (
        <div className="flex-grow flex flex-col items-center justify-center py-24">
          <Loader2 className="animate-spin text-blue-600 h-10 w-10 mb-4" />
          <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold">Retrieving premium grounds...</p>
        </div>
      ) : turfs.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
          <MapPin className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-700 mb-3 animate-bounce" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">No Turfs Found</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto font-medium">
            We couldn't find any turf matching your search criteria. Try removing filters or updating search queries.
          </p>
          <button
            onClick={handleResetFilters}
            className="mt-4 text-xs font-bold text-blue-650 dark:text-emerald-450 hover:underline cursor-pointer"
          >
            Clear Search Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {turfs.map((turf) => (
            <div
              key={turf._id}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-premium flex flex-col"
            >
              {/* Image with hover scaling */}
              <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-850">
                <img
                  src={turf.images[0] || 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=800&q=80'}
                  alt={turf.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Price tag overlay */}
                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-450 border border-emerald-500/20">
                  ₹{turf.priceMorning} - ₹{turf.priceEvening} / hr
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors line-clamp-1">
                      {turf.name}
                    </h3>
                    {turf.rating && (
                      <div className="flex items-center gap-0.5 text-xs text-amber-500 font-extrabold shrink-0 mt-0.5">
                        <Star size={14} className="fill-amber-500 text-amber-500" />
                        <span>{turf.rating}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <span className="bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wide border border-blue-500/20">
                      {turf.sport || 'Football'}
                    </span>
                    <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 text-xs font-semibold">
                      <MapPin size={12} className="text-blue-500" />
                      <span>{turf.location}</span>
                    </div>
                  </div>

                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-3.5 line-clamp-2 leading-relaxed font-semibold">
                    {turf.description}
                  </p>
                </div>

                {/* Slots count & action button */}
                <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-550">
                    {turf.availableSlots.length} Slots Daily
                  </span>
                  
                  <button
                    onClick={() => navigate(`/turfs/${turf._id}`)}
                    className="flex items-center gap-1 px-4 py-2.5 text-xs font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/20 dark:hover:bg-blue-950/40 dark:text-blue-450 rounded-xl active:scale-[0.98] transition-premium cursor-pointer border border-blue-100/50 dark:border-blue-900/30"
                  >
                    Book Now <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
