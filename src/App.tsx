import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import AdminPage from './pages/AdminPage'
import UserPage from './pages/UserPage'
import { createId, futureDates, initialBarbers, services, translations } from './content'
import type { Barber, Booking, Language, Page, Theme } from './types'

const App = () => {
  const [page, setPage] = useState<Page>('user')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('barber-language')
    return saved === 'uz' || saved === 'ru' || saved === 'en' ? saved : 'uz'
  })
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('barber-theme')
    return saved === 'light' || saved === 'dark' ? saved : 'dark'
  })
  const [barbers, setBarbers] = useState<Barber[]>(() => {
    const saved = localStorage.getItem('barber-list')
    return saved ? (JSON.parse(saved) as Barber[]) : initialBarbers
  })
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('barber-bookings')
    return saved ? (JSON.parse(saved) as Booking[]) : []
  })
  const [selectedBarberId, setSelectedBarberId] = useState<string>(() => initialBarbers[0]?.id ?? '')
  const [search, setSearch] = useState('')
  const [bookingMessage, setBookingMessage] = useState('')
  const [adminMessage, setAdminMessage] = useState('')
  const [bookingForm, setBookingForm] = useState({
    clientName: '',
    phone: '',
    service: services[0],
    date: futureDates[0],
    time: '09:00',
    notes: '',
  })
  const [adminForm, setAdminForm] = useState({
    name: '',
    title: '',
    experience: '4',
    specialty: '',
    bio: '',
    price: '15',
    slots: '09:00, 11:00, 14:00, 17:00',
  })

  const copy = translations[language]
  const selectedBarber = barbers.find((barber) => barber.id === selectedBarberId) ?? barbers[0]

  useEffect(() => {
    localStorage.setItem('barber-language', language)
  }, [language])

  useEffect(() => {
    localStorage.setItem('barber-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    localStorage.setItem('barber-list', JSON.stringify(barbers))
    if (!barbers.some((barber) => barber.id === selectedBarberId) && barbers[0]) {
      setSelectedBarberId(barbers[0].id)
    }
  }, [barbers, selectedBarberId])

  useEffect(() => {
    localStorage.setItem('barber-bookings', JSON.stringify(bookings))
  }, [bookings])

  useEffect(() => {
    if (selectedBarber && !selectedBarber.slots.includes(bookingForm.time)) {
      setBookingForm((current) => ({ ...current, time: selectedBarber.slots[0] ?? '' }))
    }
  }, [selectedBarber, bookingForm.time])

  useEffect(() => {
    setSidebarOpen(false)
  }, [page, language, theme])

  const handleBookingSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selectedBarber || !bookingForm.clientName || !bookingForm.phone || !bookingForm.date || !bookingForm.time) {
      setBookingMessage(copy.bookingError)
      return
    }

    const newBooking: Booking = {
      id: createId(),
      barberId: selectedBarber.id,
      clientName: bookingForm.clientName,
      phone: bookingForm.phone,
      service: bookingForm.service,
      date: bookingForm.date,
      time: bookingForm.time,
      notes: bookingForm.notes,
      createdAt: new Date().toISOString(),
    }

    setBookings((current) =>
      [...current, newBooking].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)),
    )
    setBookingForm({
      clientName: '',
      phone: '',
      service: services[0],
      date: futureDates[0],
      time: selectedBarber.slots[0] ?? '',
      notes: '',
    })
    setBookingMessage(copy.bookingSuccess)
  }

  const handleAdminSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const parsedSlots = adminForm.slots.split(',').map((slot) => slot.trim()).filter(Boolean)
    if (!adminForm.name || !adminForm.title || !adminForm.specialty || !adminForm.bio || parsedSlots.length === 0) {
      setAdminMessage(copy.bookingError)
      return
    }

    const newBarber: Barber = {
      id: createId(),
      name: adminForm.name,
      title: adminForm.title,
      experience: Number(adminForm.experience) || 1,
      rating: 4.9,
      specialty: adminForm.specialty,
      bio: adminForm.bio,
      price: Number(adminForm.price) || 10,
      slots: parsedSlots,
    }

    setBarbers((current) => [newBarber, ...current])
    setSelectedBarberId(newBarber.id)
    setAdminForm({
      name: '',
      title: '',
      experience: '4',
      specialty: '',
      bio: '',
      price: '15',
      slots: '09:00, 11:00, 14:00, 17:00',
    })
    setAdminMessage(copy.adminSuccess)
  }

  const removeBarber = (barberId: string) => {
    setBarbers((current) => current.filter((barber) => barber.id !== barberId))
    setBookings((current) => current.filter((booking) => booking.barberId !== barberId))
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar app-header">
        <div className="brand app-brand">
          <div className="brand-mark">BS</div>
          <div className="brand-copy">
            <strong className="brand-title">Barber Studio</strong>
            <p className="brand-subtitle">{page === 'user' ? 'User Page' : 'Admin Page'}</p>
          </div>
        </div>

        <div className="topbar-center">
          <div className="status-badge">
            <span className="status-dot" />
            {page === 'user' ? 'Booking Experience' : 'Control Center'}
          </div>
        </div>

        <div className="page-switcher desktop-switcher">
          <button type="button" className={page === 'user' ? 'active' : ''} onClick={() => setPage('user')}>
            User Page
          </button>
          <button type="button" className={page === 'admin' ? 'active' : ''} onClick={() => setPage('admin')}>
            Admin Page
          </button>
        </div>

        <div className="toolbar desktop-toolbar">
          <div className="lang-switcher" aria-label={copy.langLabel}>
            {(['en', 'uz', 'ru'] as Language[]).map((item) => (
              <button key={item} type="button" className={language === item ? 'active' : ''} onClick={() => setLanguage(item)}>
                {item.toUpperCase()}
              </button>
            ))}
          </div>

          <button type="button" className="theme-toggle" onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}>
            {theme === 'dark' ? copy.themeLight : copy.themeDark}
          </button>
        </div>

        <button
          type="button"
          className={`hamburger ${sidebarOpen ? 'is-open' : ''}`}
          aria-label="Open menu"
          aria-expanded={sidebarOpen}
          onClick={() => setSidebarOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className={`mobile-overlay ${sidebarOpen ? 'active' : ''}`} onClick={() => setSidebarOpen(false)} />

      <aside className={`mobile-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-head">
          <div>
            <strong>Navigation</strong>
            <p>Barber Studio</p>
          </div>
          <button type="button" className="sidebar-close" onClick={() => setSidebarOpen(false)}>
            Close
          </button>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-label">Pages</span>
          <div className="page-switcher mobile-switcher">
            <button type="button" className={page === 'user' ? 'active' : ''} onClick={() => setPage('user')}>
              User Page
            </button>
            <button type="button" className={page === 'admin' ? 'active' : ''} onClick={() => setPage('admin')}>
              Admin Page
            </button>
          </div>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-label">{copy.langLabel}</span>
          <div className="lang-switcher sidebar-lang" aria-label={copy.langLabel}>
            {(['en', 'uz', 'ru'] as Language[]).map((item) => (
              <button key={item} type="button" className={language === item ? 'active' : ''} onClick={() => setLanguage(item)}>
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-label">Appearance</span>
          <button type="button" className="theme-toggle sidebar-theme" onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}>
            {theme === 'dark' ? copy.themeLight : copy.themeDark}
          </button>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-label">Quick Access</span>
          <div className="sidebar-links">
            <button type="button" className="sidebar-link" onClick={() => setPage('user')}>
              Bookings
            </button>
            <button type="button" className="sidebar-link" onClick={() => setPage('admin')}>
              Team Admin
            </button>
          </div>
        </div>
      </aside>

      {page === 'user' ? (
        <UserPage
          copy={copy}
          language={language}
          barbers={barbers}
          bookings={bookings}
          search={search}
          setSearch={setSearch}
          selectedBarberId={selectedBarberId}
          setSelectedBarberId={setSelectedBarberId}
          bookingForm={bookingForm}
          setBookingForm={setBookingForm}
          bookingMessage={bookingMessage}
          onBookingSubmit={handleBookingSubmit}
        />
      ) : (
        <AdminPage
          copy={copy}
          barbers={barbers}
          bookings={bookings}
          adminForm={adminForm}
          setAdminForm={setAdminForm}
          adminMessage={adminMessage}
          onAdminSubmit={handleAdminSubmit}
          onRemoveBarber={removeBarber}
        />
      )}

      <footer className="footer panel app-footer">
        <div className="footer-copy">
          <strong className="footer-title">Barber Studio</strong>
          <p className="footer-text">{copy.footerText}</p>
        </div>
        <div className="footer-tags">
          <span>User Page</span>
          <span>Admin Page</span>
          <span>Dark Mode</span>
          <span>Language Switcher</span>
        </div>
      </footer>
    </div>
  )
}

export default App;