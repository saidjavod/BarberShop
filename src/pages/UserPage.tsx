import type { Dispatch, FormEvent, SetStateAction } from 'react'
import { faqs, formatDate, futureDates, services, testimonials } from '../content'
import type { Barber, Booking, Copy, Language } from '../types'

type BookingForm = {
  clientName: string
  phone: string
  service: string
  date: string
  time: string
  notes: string
}

type UserPageProps = {
  copy: Copy
  language: Language
  barbers: Barber[]
  bookings: Booking[]
  search: string
  setSearch: (value: string) => void
  selectedBarberId: string
  setSelectedBarberId: (value: string) => void
  bookingForm: BookingForm
  setBookingForm: Dispatch<SetStateAction<BookingForm>>
  bookingMessage: string
  onBookingSubmit: (event: FormEvent<HTMLFormElement>) => void
}

const UserPage = ({
  copy,
  language,
  barbers,
  bookings,
  search,
  setSearch,
  selectedBarberId,
  setSelectedBarberId,
  bookingForm,
  setBookingForm,
  bookingMessage,
  onBookingSubmit,
}: UserPageProps) => {
  const selectedBarber = barbers.find((barber) => barber.id === selectedBarberId) ?? barbers[0]
  const availableTimes = selectedBarber?.slots ?? []
  const filteredBarbers = barbers.filter((barber) => {
    const query = search.trim().toLowerCase()
    return (
      query.length === 0 ||
      barber.name.toLowerCase().includes(query) ||
      barber.specialty.toLowerCase().includes(query) ||
      barber.title.toLowerCase().includes(query)
    )
  })
  const totalRevenue = bookings.reduce((sum, booking) => {
    const barber = barbers.find((item) => item.id === booking.barberId)
    return sum + (barber?.price ?? 0)
  }, 0)
  const averagePrice =
    barbers.length > 0 ? Math.round(barbers.reduce((sum, barber) => sum + barber.price, 0) / barbers.length) : 0

  return (
    <main className="page user-page">
      <section className="experience-ribbon panel">
        <div className="ribbon-track">
          <span>Precision fades</span>
          <span>VIP atmosphere</span>
          <span>Instant booking</span>
          <span>Barber curation</span>
          <span>Dark mode identity</span>
          <span>ENG / UZ / RU</span>
          <span>Precision fades</span>
          <span>VIP atmosphere</span>
          <span>Instant booking</span>
        </div>
      </section>

      <section className="hero panel user-hero" id="home">
        <div className="hero-copy">
          <span className="eyebrow">{copy.heroBadge}</span>
          <h1 className="hero-title">
            {copy.heroTitle} <span>{copy.heroAccent}</span>
          </h1>
          <p className="hero-description">{copy.heroDesc}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#booking">
              {copy.primaryCta}
            </a>
            <a className="button button-secondary" href="#barbers">
              {copy.navBarbers}
            </a>
          </div>

          <div className="metric-row">
            <div className="metric-chip">{copy.heroMetric1}</div>
            <div className="metric-chip">{copy.heroMetric2}</div>
            <div className="metric-chip">{copy.heroMetric3}</div>
          </div>
        </div>

        <div className="hero-card hero-showcase-card">
          <div className="hero-card-top">
            <div className="hero-card-copy">
              <span className="eyebrow">Studio pulse</span>
              <h3 className="hero-card-title">{copy.heroCardTitle}</h3>
            </div>
            <span className="pill">Live</span>
          </div>
          <p className="hero-card-description">{copy.heroCardSubtitle}</p>

          <div className="schedule-list">
            {barbers.slice(0, 3).map((barber) => (
              <div className="schedule-item" key={barber.id}>
                <div className="schedule-copy">
                  <strong className="schedule-title">{barber.name}</strong>
                  <span className="schedule-subtitle">{barber.specialty}</span>
                </div>
                <b className="schedule-time">{barber.slots[0] ?? '--:--'}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dashboard-grid">
        <article className="panel stat-card">
          <span>{copy.dashboardTitle}</span>
          <strong>{barbers.length}</strong>
          <p>{copy.dashboardStat1}</p>
        </article>
        <article className="panel stat-card">
          <span>{copy.dashboardDesc}</span>
          <strong>{bookings.length}</strong>
          <p>{copy.dashboardStat2}</p>
        </article>
        <article className="panel stat-card">
          <span>{copy.availabilityTitle}</span>
          <strong>${averagePrice}</strong>
          <p>{copy.dashboardStat3}</p>
        </article>
        <article className="panel stat-card">
          <span>Projected</span>
          <strong>${totalRevenue}</strong>
          <p>Booked value</p>
        </article>
      </section>

      <section className="content-grid" id="barbers">
        <div className="section-heading">
          <span className="eyebrow">{copy.sectionBarbers}</span>
          <h2>{copy.availabilityTitle}</h2>
          <p>{copy.sectionBarbersDesc}</p>
        </div>

        <div className="search-panel panel">
          <label className="search-label">
            {copy.labelSearch}
            <input
              className="search-input"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`${copy.labelSearch}...`}
            />
          </label>
          <p>{copy.availabilityDesc}</p>
        </div>

        <div className="barber-grid">
          {filteredBarbers.length === 0 ? (
            <div className="panel empty-state">{copy.noBarbers}</div>
          ) : (
            filteredBarbers.map((barber) => (
              <article key={barber.id} className={`panel barber-card ${selectedBarberId === barber.id ? 'selected' : ''}`}>
                <div className="barber-card-head">
                  <div className="avatar">{barber.name.slice(0, 2).toUpperCase()}</div>
                  <div className="barber-card-copy">
                    <h3 className="barber-name">{barber.name}</h3>
                    <p className="barber-role">{barber.title}</p>
                  </div>
                </div>

                <div className="barber-meta">
                  <span>
                    {barber.experience} {copy.labelYears}
                  </span>
                  <span>
                    {copy.labelRating}: {barber.rating}
                  </span>
                  <span>
                    {copy.labelPriceFrom} ${barber.price}
                  </span>
                </div>

                <div className="specialty-tag">{barber.specialty}</div>
                <p className="barber-bio">{barber.bio}</p>

                <div className="slot-wrap">
                  {barber.slots.map((slot) => (
                    <span className="slot-pill" key={`${barber.id}-${slot}`}>
                      {slot}
                    </span>
                  ))}
                </div>

                <div className="card-actions">
                  <button type="button" className="button button-primary" onClick={() => setSelectedBarberId(barber.id)}>
                    {copy.buttonBook}
                  </button>
                  <button type="button" className="button button-ghost" onClick={() => setSelectedBarberId(barber.id)}>
                    {copy.buttonFocus}
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="dual-grid" id="booking">
        <div className="panel booking-panel">
          <div className="section-heading left">
            <span className="eyebrow">{copy.sectionBooking}</span>
            <h2>{copy.bookTitle}</h2>
            <p>{copy.bookDesc}</p>
          </div>

          <form className="form-grid booking-form" onSubmit={onBookingSubmit}>
            <label className="full form-field">
              {copy.chooseBarber}
              <select className="form-control" value={selectedBarberId} onChange={(event) => setSelectedBarberId(event.target.value)}>
                {barbers.map((barber) => (
                  <option key={barber.id} value={barber.id}>
                    {barber.name} - {barber.specialty}
                  </option>
                ))}
              </select>
              <small className="field-help">{copy.chooseBarberHelp}</small>
            </label>

            <label className="form-field">
              {copy.labelClientName}
              <input
                className="form-control"
                type="text"
                value={bookingForm.clientName}
                onChange={(event) => setBookingForm((current) => ({ ...current, clientName: event.target.value }))}
              />
            </label>

            <label className="form-field">
              {copy.labelPhone}
              <input
                className="form-control"
                type="tel"
                value={bookingForm.phone}
                onChange={(event) => setBookingForm((current) => ({ ...current, phone: event.target.value }))}
              />
            </label>

            <label className="form-field">
              {copy.labelService}
              <select
                className="form-control"
                value={bookingForm.service}
                onChange={(event) => setBookingForm((current) => ({ ...current, service: event.target.value }))}
              >
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              {copy.labelDate}
              <select
                className="form-control"
                value={bookingForm.date}
                onChange={(event) => setBookingForm((current) => ({ ...current, date: event.target.value }))}
              >
                {futureDates.map((date) => (
                  <option key={date} value={date}>
                    {formatDate(date, language)}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              {copy.labelTime}
              <select
                className="form-control"
                value={bookingForm.time}
                onChange={(event) => setBookingForm((current) => ({ ...current, time: event.target.value }))}
              >
                {availableTimes.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>

            <label className="full form-field">
              {copy.labelNotes}
              <textarea
                className="form-control form-textarea"
                rows={4}
                value={bookingForm.notes}
                onChange={(event) => setBookingForm((current) => ({ ...current, notes: event.target.value }))}
                placeholder={copy.placeholderNotes}
              />
            </label>

            <div className="full form-footer">
              <button type="submit" className="button button-primary">
                {copy.submitBooking}
              </button>
              {bookingMessage ? <p className="status success">{bookingMessage}</p> : null}
            </div>
          </form>
        </div>

        <div className="panel booking-side booking-queue-panel">
          <div className="section-heading left">
            <span className="eyebrow">{copy.upcomingTitle}</span>
            <h2>{copy.bookingQueue}</h2>
            <p>{copy.sectionBookingDesc}</p>
          </div>

          <div className="queue-list">
            {bookings.length === 0 ? (
              <div className="empty-state">{copy.noBookings}</div>
            ) : (
              bookings.slice(0, 6).map((booking) => {
                const barber = barbers.find((item) => item.id === booking.barberId)
                return (
                  <div className="queue-item" key={booking.id}>
                    <div className="queue-copy">
                      <strong className="queue-name">{booking.clientName}</strong>
                      <span className="queue-meta">
                        {barber?.name ?? 'Unknown'} | {booking.service}
                      </span>
                    </div>
                    <b className="queue-time">
                      {formatDate(booking.date, language)} {booking.time}
                    </b>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </section>

      <section className="three-col">
        <article className="panel info-card feature-card">
          <span className="eyebrow">{copy.servicesTitle}</span>
          <h3>Visual identity</h3>
          <p>Layered gradients, glass panels, sharp cards, and bold contrast keep the site from looking generic.</p>
        </article>
        <article className="panel info-card feature-card">
          <span className="eyebrow">System</span>
          <h3>Admin + client flow</h3>
          <p>One interface controls team onboarding and one-touch appointment capture without external setup.</p>
        </article>
        <article className="panel info-card feature-card">
          <span className="eyebrow">Responsive</span>
          <h3>Desktop to mobile</h3>
          <p>Grids collapse cleanly, controls stay readable, and all high-value sections remain usable on small screens.</p>
        </article>
      </section>

      <section className="creative-grid">
        <article className="panel spotlight-card">
          <span className="eyebrow">Signature Mood</span>
          <h3>Studio energy built like a premium campaign</h3>
          <p>Warm metallic accents, glass panels, motion layers, and sharp spacing make the product feel branded, not templated.</p>
          <div className="spotlight-stack">
            <span>Luxury</span>
            <span>Clean</span>
            <span>Fast</span>
          </div>
        </article>

        <article className="panel timeline-card">
          <span className="eyebrow">Flow</span>
          <h3>Three-step client journey</h3>
          <div className="timeline-list">
            <div className="timeline-item">
              <b>01</b>
              <div className="timeline-copy">
                <strong className="timeline-title">Pick the right barber</strong>
                <p className="timeline-description">Style, price, experience, and time windows are visible instantly.</p>
              </div>
            </div>
            <div className="timeline-item">
              <b>02</b>
              <div className="timeline-copy">
                <strong className="timeline-title">Reserve in seconds</strong>
                <p className="timeline-description">The form stays fast, direct, and focused on conversion.</p>
              </div>
            </div>
            <div className="timeline-item">
              <b>03</b>
              <div className="timeline-copy">
                <strong className="timeline-title">Admin controls the floor</strong>
                <p className="timeline-description">Team management and booking oversight stay separated but connected.</p>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="three-col">
        <div className="section-heading full-width">
          <span className="eyebrow">{copy.testimonialsTitle}</span>
          <h2>{copy.testimonialsDesc}</h2>
        </div>
        {testimonials.map((item) => (
          <article className="panel quote-card" key={item.name}>
            <p className="quote-text">"{item.quote}"</p>
            <strong className="quote-name">{item.name}</strong>
            <span className="quote-role">{item.role}</span>
          </article>
        ))}
      </section>

      <section className="faq-grid">
        <div className="section-heading left">
          <span className="eyebrow">{copy.faqTitle}</span>
          <h2>{copy.faqDesc}</h2>
        </div>
        {faqs.map((item) => (
          <article className="panel faq-card" key={item.q}>
            <h3 className="faq-title">{item.q}</h3>
            <p className="faq-description">{item.a}</p>
          </article>
        ))}
      </section>
    </main>
  )
}

export default UserPage;
