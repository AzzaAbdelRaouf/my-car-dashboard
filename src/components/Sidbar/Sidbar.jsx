import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const navItems = [
  { to: '/dashboard', icon: 'fas fa-home', label: 'Dashboard' },
  { to: '/drivers', icon: 'fas fa-car', label: 'Drivers' },
  { to: '/bookings', icon: 'fas fa-calendar-check', label: 'Bookings' },
  { to: '/notifications', icon: 'fas fa-bell', label: 'Notifications' },
  { to: '/settings', icon: 'fas fa-cog', label: 'Settings' },
]

const reportItems = [
  { to: '/paymentDetails', icon: 'fas fa-credit-card', label: 'Payment Details' },
  { to: '/transactions', icon: 'fas fa-exchange-alt', label: 'Transactions' },
  { to: '/CarReport', icon: 'fas fa-file-alt', label: 'Car Report' },
]

export default function Sidbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinkClass =
    'flex items-center gap-3 hover:bg-blue-600 transition-all duration-300 p-2 rounded-lg'

  const closeMenu = () => setIsOpen(false)

  const NavLinks = () => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className={navLinkClass}
          onClick={closeMenu}
        >
          <i className={item.icon}></i>
          {item.label}
        </Link>
      ))}
      <div className="mt-2 pt-3 border-t border-gray-700">
        <p className="px-1 text-xs font-semibold text-gray-500 tracking-widest mb-2">
          Report
        </p>
      </div>
      {reportItems.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className={navLinkClass}
          onClick={closeMenu}
        >
          <i className={item.icon}></i>
          {item.label}
        </Link>
      ))}
    </>
  )

  const LogoutButton = () => (
    <button
      type="button"
      className="flex w-full items-center justify-center space-x-3 bg-blue-700/20 text-white p-3 rounded-xl hover:bg-blue-700/40 transition"
    >
      <i className="fas fa-sign-out-alt text-lg"></i>
      <span className="font-medium">Logout</span>
    </button>
  )

  const Brand = () => (
    <div className="flex items-center gap-2">
      <div className="font-black text-3xl text-white rounded-lg py-1.5 px-3 bg-blue-600">
        V
      </div>
      <h2 className="text-xl tracking-wider font-bold text-white">CAR RENT</h2>
    </div>
  )

  return (
    <>
      <header className="lg:hidden sticky top-0 z-50 bg-slate-900 text-white">
        <div className="flex items-center justify-between p-4">
          <Brand />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-blue-600 transition"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>

        <nav
          className={`flex flex-col gap-2 px-4 overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-[80vh] pb-4 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <NavLinks />
          <div className="mt-2 px-1">
            <LogoutButton />
          </div>
        </nav>
      </header>

      {isOpen && (
        <button
          type="button"
          aria-label="Close menu overlay"
          className="lg:hidden fixed inset-0 top-[72px] z-40 bg-black/40"
          onClick={closeMenu}
        />
      )}

      <aside className="hidden lg:flex w-64 min-h-screen bg-slate-900 text-white p-6 flex-col shrink-0">
        <div className="mb-8 px-4">
          <Brand />
        </div>
        <div className="flex flex-col gap-4">
          <NavLinks />
        </div>
        <div className="mt-40 px-4">
          <LogoutButton />
        </div>
      </aside>
    </>
  )
}
