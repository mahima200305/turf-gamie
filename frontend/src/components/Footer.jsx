import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const policyLinks = [
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Shipping Policy', path: '/shipping-policy' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Cancellation & Refunds', path: '/cancellation-refunds' },
    { name: 'About Us', path: '/about' },
    { name: 'Pricing Details', path: '/pricing-details' }
  ];

  return (
    <footer className="bg-slate-50 dark:bg-slate-900/60 border-t border-slate-205 dark:border-slate-800 transition-colors duration-300 py-8 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Policy Links list */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
          {policyLinks.map((link, index) => (
            <React.Fragment key={link.name}>
              <Link
                to={link.path}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-200"
              >
                {link.name}
              </Link>
              {index < policyLinks.length - 1 && (
                <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Copyright notice */}
        <p className="mt-6 text-xs text-slate-400 dark:text-slate-500 font-extrabold tracking-widest uppercase">
          © 2026 TurfGamie. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
