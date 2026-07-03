import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../App';
import { TurfGamieLogo } from '../components/Navbar';
import { 
  User, Phone, Calendar, ArrowRight, Mail, Lock, Sparkles, 
  CheckCircle2, Star, Shield, Trophy, Zap, MapPin, 
  PhoneCall, Users, Send, X, ChevronRight, Award
} from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Home() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Modal control
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Check URL query parameters for ?login=true
  useEffect(() => {
    if (searchParams.get('login') === 'true') {
      setShowAuthModal(true);
      // Clean query params so it doesn't reopen on refresh
      setSearchParams({});
    }
  }, [searchParams]);

  // Quick Login State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Male');
  const [loading, setLoading] = useState(false);

  // Standard Auth State
  const [isStandard, setIsStandard] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [sendingMessage, setSendingMessage] = useState(false);

  // Static items for landing page sections
  const sports = [
    { name: 'Football', icon: '⚽', description: 'FIFA approved 7v7 and 11v11 astroturf fields.' },
    { name: 'Cricket', icon: '🏏', description: 'Box cricket nets with bowling machines.' },
    { name: 'Badminton', icon: '🏸', description: 'Indoor wooden court arenas with professional lighting.' },
    { name: 'Volleyball', icon: '🏐', description: 'Championship clay and synthetic floor courts.' },
    { name: 'Tennis', icon: '🎾', description: 'Premium clay surface tennis arenas.' }
  ];

  const featuredPitches = [
    {
      name: 'TurfGamie Arena - Pitch A (Football)',
      location: 'Gachibowli, Hyderabad',
      sport: 'Football',
      priceMorning: 1200,
      priceEvening: 1800,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'TurfGamie Box Cricket Arena',
      location: 'Gachibowli, Hyderabad',
      sport: 'Cricket',
      priceMorning: 1400,
      priceEvening: 2000,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'TurfGamie Smash Court (Badminton)',
      location: 'Madhapur, Hyderabad',
      sport: 'Badminton',
      priceMorning: 600,
      priceEvening: 1000,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const testimonials = [
    {
      name: 'Aditya Sen',
      role: 'Corporate Team Lead',
      feedback: 'Booking box cricket slots for our weekend corporate match was incredibly smooth. TurfGamie prevents any double booking issues and the turf quality was top notch!',
      rating: 5
    },
    {
      name: 'Rohan Sharma',
      role: 'Amateur Football Club captain',
      feedback: 'We play weekly 7v7 football. The floodlights at TurfGamie Gachibowli are easily the best in the city. Registering with just phone number is very convenient.',
      rating: 5
    },
    {
      name: 'Megha Reddy',
      role: 'Badminton Enthusiast',
      feedback: 'The indoor court floor is shock-absorbing and clean. Excellent changing rooms. Customer support handles cancellations and refunds instantly.',
      rating: 4.8
    }
  ];

  const handleQuickLogin = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !dob || !gender) {
      toast.error('Please fill in all fields');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/quick-login', {
        name,
        phone: phoneDigits,
        dob,
        gender
      });

      if (res.data && res.data.success) {
        loginUser(res.data, res.data.token);
        toast.success(`Welcome back, ${res.data.name}!`);
        setShowAuthModal(false);
        navigate('/turfs');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStandardAuth = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        if (!name.trim() || !phone.trim()) {
          toast.error('Name and Phone are required for registration');
          setLoading(false);
          return;
        }

        const res = await api.post('/auth/register', {
          name,
          email,
          password,
          phone,
          dob: dob || '1995-01-01',
          gender: gender || 'Male',
          role: 'user'
        });

        if (res.data && res.data.success) {
          loginUser(res.data, res.data.token);
          toast.success(`Account created! Welcome, ${res.data.name}!`);
          setShowAuthModal(false);
          navigate('/turfs');
        }
      } else {
        const res = await api.post('/auth/login', { email, password });
        if (res.data && res.data.success) {
          loginUser(res.data, res.data.token);
          toast.success(`Welcome back, ${res.data.name}!`);
          setShowAuthModal(false);
          navigate('/turfs');
        }
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      toast.error('Please fill in all contact fields');
      return;
    }
    setSendingMessage(true);
    setTimeout(() => {
      toast.success('Your message has been sent successfully! Our support staff will contact you shortly.');
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setSendingMessage(false);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-24 sm:py-32 bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1500&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 brand-gradient-animated opacity-30 mix-blend-color-dodge"></div>
        
        {/* Glow Effects */}
        <div className="absolute -top-40 -right-40 w-96 h-96 ambient-glow-blue opacity-50"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 ambient-glow-green opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white/5 backdrop-blur-md rounded-full text-xs font-bold text-emerald-400 border border-white/10 mb-8 tracking-wider uppercase">
            <Sparkles size={14} className="animate-pulse" /> The Premium Turf Booking Hub
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight max-w-4xl text-white font-sans">
            Play Harder. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-emerald-400 to-lime-300">
              Book Instantly.
            </span>
          </h1>
          
          <p className="mt-8 text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            Discover and reserve top-tier sports arenas in Hyderabad. Simple verification, zero phone coordination, and guaranteed double-booking prevention.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setShowAuthModal(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/25 active:scale-[0.98] transition-all duration-300 text-base flex items-center gap-2 cursor-pointer"
            >
              Book Turf Slots <ArrowRight size={18} />
            </button>
            <a
              href="#about"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl backdrop-blur-md border border-white/10 transition-all duration-300 text-base cursor-pointer"
            >
              Explore Mission
            </a>
          </div>

          {/* Stats Bar */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 bg-slate-900/60 backdrop-blur-md border border-white/5 rounded-3xl p-8 w-full max-w-4xl shadow-2xl">
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-400">18+</p>
              <p className="text-xs text-slate-450 font-bold uppercase tracking-wider mt-1">Verified Arenas</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400">7k+</p>
              <p className="text-xs text-slate-450 font-bold uppercase tracking-wider mt-1">Active Players</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-lime-400">100%</p>
              <p className="text-xs text-slate-450 font-bold uppercase tracking-wider mt-1">Slot Lock Guarantee</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-400">4.9 ★</p>
              <p className="text-xs text-slate-450 font-bold uppercase tracking-wider mt-1">Player Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POPULAR SPORTS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase font-extrabold tracking-widest text-blue-600 dark:text-blue-450">Choose Your Game</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">Popular Sports Categories</h3>
          <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {sports.map((sport) => (
            <div
              key={sport.name}
              onClick={() => setShowAuthModal(true)}
              className="group glass-card rounded-2xl p-6 text-center hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <span className="text-5xl block mb-4 group-hover:scale-110 transition-transform duration-300">{sport.icon}</span>
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{sport.name}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed font-semibold">
                {sport.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED TURFS */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
            <div>
              <h2 className="text-xs uppercase font-extrabold tracking-widest text-blue-605 dark:text-blue-400">Elite Facilities</h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">Featured Turf Listings</h3>
            </div>
            <button
              onClick={() => setShowAuthModal(true)}
              className="self-start sm:self-auto inline-flex items-center gap-1 text-sm font-extrabold text-blue-600 dark:text-emerald-400 hover:underline cursor-pointer group"
            >
              View all listings <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPitches.map((pitch, idx) => (
              <div
                key={idx}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-premium flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={pitch.image}
                    alt={pitch.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-450 border border-emerald-500/20">
                    ₹{pitch.priceMorning} - ₹{pitch.priceEvening} / hr
                  </div>
                  <div className="absolute bottom-4 left-4 bg-gradient-to-r from-blue-600 to-emerald-500 px-3 py-1 rounded-lg text-[10px] font-black uppercase text-white tracking-wider">
                    {pitch.sport}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors line-clamp-1">
                        {pitch.name}
                      </h4>
                      <div className="flex items-center gap-0.5 text-xs text-amber-500 font-extrabold shrink-0">
                        <Star size={14} className="fill-amber-500 text-amber-500" />
                        <span>{pitch.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-slate-450 dark:text-slate-500 text-xs mt-3 font-semibold">
                      <MapPin size={13} className="text-blue-500" />
                      <span>{pitch.location}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="w-full mt-8 flex items-center justify-center gap-1 py-3 text-xs font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/20 dark:hover:bg-blue-950/40 dark:text-blue-400 rounded-xl transition-premium cursor-pointer border border-blue-100/50 dark:border-blue-900/30"
                  >
                    Check Availability <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-blue-600 dark:text-blue-400">Next-Gen Turf Tech</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Why Sports Clubs Trust TurfGamie
            </h3>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
              We eliminate complex telephonic coordination and deposit verification. Get instant access to top sport fields through our automated booking framework.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-xl text-blue-600 dark:text-blue-400 h-fit">
                  <Zap size={20} />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-950 dark:text-white">Real-Time Confirmation</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-semibold">
                    Reserve schedules and trigger instant bookings. Live visual receipt tracking in your customer profile.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl text-emerald-600 dark:text-emerald-400 h-fit">
                  <Shield size={20} />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-950 dark:text-white">Double Booking Lockout</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-semibold">
                    Enforced index levels on the database layer make conflicting reservation slots physically impossible.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-xl text-blue-600 dark:text-blue-450 h-fit">
                  <Trophy size={20} />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-950 dark:text-white">Elite Standard Layouts</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-semibold">
                    Play on verified fields featuring professional-grade LED floodlights, changing rooms, and spectators areas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-3xl blur-2xl opacity-15"></div>
            <img
              src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80"
              alt="Athletes grouping up"
              className="relative rounded-2xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-blue-600 dark:text-blue-400">Player Reviews</h2>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">What Sports Communities Say</h3>
            <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-lg transition-premium"
              >
                <div>
                  <div className="flex gap-0.5 text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed font-semibold">
                    "{test.feedback}"
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <div className="h-10 w-10 bg-blue-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-blue-600 dark:text-emerald-450 font-extrabold text-sm border border-slate-200 dark:border-slate-700">
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-sm font-extrabold text-slate-950 dark:text-white">{test.name}</h5>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT SECTION */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 rounded-3xl text-white p-8 sm:p-14 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="absolute inset-0 brand-gradient opacity-15 mix-blend-color-dodge"></div>
          
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 backdrop-blur-md rounded-full text-xs font-bold text-emerald-400 border border-white/10">
              <Award size={14} /> Our Mission
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-extrabold">Bridging the Sports Accessibility Gap</h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-semibold">
              TurfGamie was engineered in 2026 to simplify the local sports venue booking lifecycle. We connect elite private arenas and municipal complexes into a unified scheduling platform, enabling groups and teams to secure slots transparently.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-semibold">
              Whether you are locking a casual 5v5 football scrimmage or organizing a major corporate cricket tournament, TurfGamie eliminates coordination overhead with instant slot verification and secure check-outs.
            </p>

            <button
              onClick={() => setShowAuthModal(true)}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-500/10 active:scale-[0.98] transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              Secure Your Slot <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col md:flex-row gap-12 transition-colors duration-300">
            
            {/* Direct Contacts */}
            <div className="md:w-2/5 space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Get in Touch</h3>
                <p className="text-xs text-slate-400 font-semibold mt-2 leading-relaxed">Need help with custom bookings, corporate packages, or tournament organizations?</p>
              </div>

              <div className="space-y-5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-blue-500" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Support Email</p>
                    <a href="mailto:support@turfgamie.com" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                      support@turfgamie.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <PhoneCall size={18} className="text-blue-500" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Helpline</p>
                    <p className="text-slate-800 dark:text-white font-bold">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-blue-500" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Headquarters</p>
                    <p className="leading-relaxed mt-1 font-bold text-slate-800 dark:text-white">
                      TurfGamie HQ, Gachibowli Area, Hyderabad, India.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <form onSubmit={handleContactSubmit} className="flex-grow space-y-4">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Send a Message</h4>
              
              <div>
                <label className="block text-[10px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-455 dark:text-slate-500 uppercase tracking-wider mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-855 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-455 dark:text-slate-500 uppercase tracking-wider mb-1">Message</label>
                <textarea
                  rows={3}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="How can we assist you with bookings or facilities?"
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-855 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                />
              </div>

              <button
                type="submit"
                disabled={sendingMessage}
                className="w-full flex items-center justify-center gap-1.5 py-3 px-4 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-bold rounded-xl text-xs transition-all active:scale-[0.98] cursor-pointer shadow-md shadow-blue-500/10"
              >
                {sendingMessage ? 'Sending...' : (
                  <>
                    <Send size={12} /> Send message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 8. AUTH MODAL OVERLAY */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 transition-all animate-scaleIn">
            
            {/* Close button */}
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 p-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 rounded-full text-slate-500 dark:text-slate-400 transition-colors cursor-pointer border border-slate-200/50 dark:border-slate-700/50"
            >
              <X size={16} />
            </button>

            {/* Logo */}
            <div className="flex justify-center mb-6">
              <TurfGamieLogo className="h-12 w-12" />
            </div>

            {!isStandard ? (
              /* QUICK LOGIN FORM */
              <>
                <div className="text-center mb-6">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Quick booking verification</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">
                    Sign in with name and mobile number to book slots immediately
                  </p>
                </div>

                <form onSubmit={handleQuickLogin} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <User size={14} />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="block w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <div className="flex rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-850">
                      <span className="inline-flex items-center px-3.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-700 text-xs font-semibold select-none">
                        +91
                      </span>
                      <div className="relative flex-grow">
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="9876543210"
                          maxLength={10}
                          className="block w-full px-3 py-2.5 bg-transparent text-xs text-slate-800 dark:text-white focus:outline-none transition-all font-semibold"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="block w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                        Gender
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="block w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg active:scale-[0.98] transition-all text-xs cursor-pointer mt-4"
                  >
                    {loading ? 'Logging in...' : (
                      <>
                        Verify & Login <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </form>
              </>
            ) : (
              /* STANDARD AUTH FORM */
              <>
                <div className="text-center mb-6">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {isRegister ? 'Register Account' : 'Standard Sign In'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">
                    Enter email and password details to continue
                  </p>
                </div>

                <form onSubmit={handleStandardAuth} className="space-y-4">
                  {isRegister && (
                    <>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                          Full Name
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <User size={14} />
                          </div>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                            className="block w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                          Phone Number
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Phone size={14} />
                          </div>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="9876543210"
                            className="block w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Mail size={14} />
                      </div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="block w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Lock size={14} />
                      </div>
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="block w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
                      />
                    </div>
                  </div>

                  {isRegister && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                          Date of Birth
                        </label>
                        <input
                          type="date"
                          value={dob}
                          onChange={(e) => setDob(e.target.value)}
                          className="block w-full px-3 py-2 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                          Gender
                        </label>
                        <select
                          value={gender}
                          onChange={(e) => setGender(e.target.value)}
                          className="block w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg active:scale-[0.98] transition-all text-xs cursor-pointer mt-4"
                  >
                    {loading ? 'Authenticating...' : (
                      <>
                        {isRegister ? 'Register' : 'Sign In'} <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-4 text-center">
                  <button
                    onClick={() => setIsRegister(!isRegister)}
                    className="text-xs text-blue-600 dark:text-emerald-450 hover:underline font-bold transition-all"
                  >
                    {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
                  </button>
                </div>
              </>
            )}

            {/* Separator / Portal Switch links */}
            <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col gap-2.5 text-center">
              <button
                onClick={() => setIsStandard(!isStandard)}
                className="text-xs text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-emerald-400 font-semibold transition-all hover:underline"
              >
                {isStandard ? 'Back to Quick Login (Phone/Name)' : 'Use Email & Password Auth'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
