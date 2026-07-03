import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ShieldAlert, Truck, Mail, CornerUpLeft, BookOpen, CircleDollarSign } from 'lucide-react';

export default function Policies({ page }) {
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll to top when page changes
    window.scrollTo(0, 0);
  }, [page]);

  const renderContent = () => {
    switch (page) {
      case 'terms':
        return {
          title: 'Terms & Conditions',
          subtitle: 'Rules and guidelines for booking and venue usage',
          icon: <FileText className="text-emerald-600 dark:text-emerald-400" size={32} />,
          body: (
            <div className="space-y-4">
              <p>Welcome to TurfGamie. By accessing or using our website and services, you agree to comply with and be bound by the following terms and conditions.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">1. Booking & Reservations</h3>
              <p>All bookings are made subject to slot availability. Booking confirmation is sent instantly via email/SMS. You must present this confirmation when checking in at the venue.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">2. Venue Rules</h3>
              <p>Punctuality is essential. Slots start exactly at the scheduled time. Players must wear appropriate sports shoes (non-marking soles for indoor grids; studs are restricted to artificial grass pitches). Any property damage caused by negligence will be charged to the booking contact person.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">3. Liability Disclaimer</h3>
              <p>TurfGamie is not responsible for any personal injuries, loss of property, or accidents that occur at our facilities. Players participate in sports activities at their own risk.</p>
            </div>
          )
        };

      case 'privacy':
        return {
          title: 'Privacy Policy',
          subtitle: 'How we collect, use, and protect your information',
          icon: <ShieldAlert className="text-emerald-600 dark:text-emerald-400" size={32} />,
          body: (
            <div className="space-y-4">
              <p>At TurfGamie, we value your privacy. This policy explains what information we collect and how we use it to provide booking services.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">1. Data We Collect</h3>
              <p>We collect details you enter when registering or making reservations, including: name, phone number, email address, date of birth, gender, and booking transaction logs.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">2. Use of Information</h3>
              <p>Your details are used strictly for processing bookings, sending transaction receipts, managing your profile, preventing double reservations, and contacting you regarding slot schedule changes.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">3. Security</h3>
              <p>We implement secure database storage protocols and hash passwords using bcrypt to prevent unauthorized access. We do not sell or lease user information to third-party marketing companies.</p>
            </div>
          )
        };

      case 'shipping':
        return {
          title: 'Shipping Policy',
          subtitle: 'Digital booking transmission details',
          icon: <Truck className="text-emerald-600 dark:text-emerald-400" size={32} />,
          body: (
            <div className="space-y-4">
              <p>TurfGamie provides digital venue booking and reservation services.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">1. Physical Shipping</h3>
              <p>Since our services are digital and venue-based, there are no physical products shipped or delivered. No shipping fees or courier charges apply.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">2. Booking Delivery</h3>
              <p>Upon completing slot reservation and online check-out, your booking receipt and ticket are immediately delivered to your registered email address and updated in your "My Bookings" dashboard.</p>
            </div>
          )
        };

      case 'contact':
        return {
          title: 'Contact Us',
          subtitle: 'Reach out to the TurfGamie customer assistance team',
          icon: <Mail className="text-emerald-600 dark:text-emerald-400" size={32} />,
          body: (
            <div className="space-y-6">
              <p>Have questions about bookings, corporate slots, or tournaments? Get in touch with our team.</p>
              
              <div className="bg-slate-50 dark:bg-slate-850 p-6 rounded-xl border border-slate-205 dark:border-slate-800 space-y-4 text-sm font-semibold">
                <div>
                  <p className="text-slate-400 uppercase text-[10px] tracking-wider font-extrabold">Support Email</p>
                  <a href="mailto:support@turfgamie.com" className="text-base text-emerald-600 dark:text-emerald-400 hover:underline">
                    support@turfgamie.com
                  </a>
                </div>
                <div>
                  <p className="text-slate-400 uppercase text-[10px] tracking-wider font-extrabold">Phone Helpline</p>
                  <p className="text-base text-slate-800 dark:text-white">+91 98765 43210</p>
                </div>
                <div>
                  <p className="text-slate-400 uppercase text-[10px] tracking-wider font-extrabold">Registered Office Address</p>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-semibold mt-1">
                    TurfGamie Arena, Survey No. 42,<br />
                    Near Financial District, Gachibowli,<br />
                    Hyderabad, Telangana - 500032, India.
                  </p>
                </div>
              </div>
            </div>
          )
        };

      case 'refunds':
        return {
          title: 'Cancellation & Refunds',
          subtitle: 'Policies regarding booking cancellation and fee reversals',
          icon: <ShieldAlert className="text-emerald-600 dark:text-emerald-400" size={32} />,
          body: (
            <div className="space-y-4">
              <p>We understand that schedules change. Here is how cancellation works at TurfGamie Turf.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">1. Cancellation Window</h3>
              <p>Bookings can be cancelled up to 24 hours prior to the scheduled slot start time. Any cancellations made within 24 hours of the slot are non-refundable.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">2. Refund Processing</h3>
              <p>When a booking is cancelled within the allowed window, the refund is automatically initiated to your original payment source (credit card, debit card, UPI, netbanking). Funds typically reflect in your account in 5-7 working days.</p>
            </div>
          )
        };

      case 'about':
        return {
          title: 'About Us',
          subtitle: 'State-of-the-art sports booking technology',
          icon: <BookOpen className="text-emerald-600 dark:text-emerald-400" size={32} />,
          body: (
            <div className="space-y-4">
              <p>TurfGamie is Hyderabad's premier sports community hub, offering state-of-the-art turf surfaces for Football, Cricket, Badminton, and Volleyball.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">Premium Venues</h3>
              <p>Our pitches feature top-tier, shock-absorbing artificial grass turf, pro-LED night floodlights, and premium changing rooms, giving you a professional stadium feel.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">Integrated Booking Technology</h3>
              <p>We leverage advanced scheduling engines and secure Razorpay payment integrations to offer instant slot bookings, ensuring a seamless booking experience for our sports enthusiasts.</p>
            </div>
          )
        };

      case 'pricing':
        return {
          title: 'Pricing Details',
          subtitle: 'Transparent hourly rates and repeating booking offer details',
          icon: <CircleDollarSign className="text-emerald-600 dark:text-emerald-400" size={32} />,
          body: (
            <div className="space-y-4">
              <p>TurfGamie maintains straightforward pricing without hidden fees.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">1. Standard Hourly Rates</h3>
              <p>Our hourly turf rates vary depending on the pitch selected, ranging from ₹1,200 to ₹2,500. Night slots (from 6:00 PM onwards) might feature peak pricing depending on seasonal demand.</p>
              
              <h3 className="text-base font-bold text-slate-800 dark:text-white mt-6">2. Discount Offers</h3>
              <p>We run same-day same-number discount offers. If you book multiple slots in a single calendar day using the same mobile number, a flat 10% cash-back discount is credited to your wallet for next bookings.</p>
            </div>
          )
        };

      default:
        return {
          title: 'Policy Details',
          subtitle: 'TurfGamie administrative policy details',
          icon: <FileText size={32} />,
          body: <p>Information page loading...</p>
        };
    }
  };

  const content = renderContent();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow flex flex-col justify-start">
      
      {/* Back to Home CTA */}
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 mb-8 cursor-pointer group"
      >
        <CornerUpLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> Back to Booking
      </button>

      {/* Main card */}
      <div className="bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-8 sm:p-10 transition-colors duration-300 backdrop-blur-md">
        
        {/* Policy Icon & title heading */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6 mb-8">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-100/50 dark:border-emerald-900/30">
            {content.icon}
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {content.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-semibold mt-1">
              {content.subtitle}
            </p>
          </div>
        </div>

        {/* Content body text */}
        <div className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-semibold">
          {content.body}
        </div>

      </div>
    </div>
  );
}
