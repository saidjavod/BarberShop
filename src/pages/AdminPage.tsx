import type { Dispatch, FormEvent, SetStateAction } from 'react'
import type { Barber, Booking, Copy } from '../types'

type AdminForm = {
  name: string
  title: string
  experience: string
  specialty: string
  bio: string
  price: string
  slots: string
}

type AdminPageProps = {
  copy: Copy
  barbers: Barber[]
  bookings: Booking[]
  adminForm: AdminForm
  setAdminForm: Dispatch<SetStateAction<AdminForm>>
  adminMessage: string
  onAdminSubmit: (event: FormEvent<HTMLFormElement>) => void
  onRemoveBarber: (barberId: string) => void
}


const AdminPage = ({
  copy,
  barbers,
  bookings,
  adminForm,
  setAdminForm,
  adminMessage,
  onAdminSubmit,
  onRemoveBarber,
}: AdminPageProps) => {
  return (
    <main className="page admin-page">
      <section className="hero panel compact-hero admin-hero">
        <div className="hero-copy">
          <span className="eyebrow">{copy.sectionAdmin}</span>
          <h1 className="hero-title">
            {copy.adminTitle} <span>Dashboard</span>
          </h1>
          <p className="hero-description">{copy.sectionAdminDesc}</p>
        </div>

        <div className="hero-card admin-overview-card">
          <div className="hero-card-top">
            <div className="hero-card-copy">
              <span className="eyebrow">Overview</span>
              <h3 className="hero-card-title">{copy.bookingQueue}</h3>
            </div>
            <span className="pill">{bookings.length}</span>
          </div>
          <p className="hero-card-description">{copy.adminDesc}</p>
          <div className="schedule-list">
            <div className="schedule-item">
              <div className="schedule-copy">
                <strong className="schedule-title">{copy.dashboardStat1}</strong>
                <span className="schedule-subtitle">Team size</span>
              </div>
              <b className="schedule-time">{barbers.length}</b>
            </div>
            <div className="schedule-item">
              <div className="schedule-copy">
                <strong className="schedule-title">{copy.dashboardStat2}</strong>
                <span className="schedule-subtitle">All bookings</span>
              </div>
              <b className="schedule-time">{bookings.length}</b>
            </div>
          </div>
        </div>
      </section>

      <section className="content-grid" id="admin">
        <div className="section-heading">
          <span className="eyebrow">{copy.sectionAdmin}</span>
          <h2>{copy.adminTitle}</h2>
          <p>{copy.sectionAdminDesc}</p>
        </div>

        <div className="dual-grid admin-layout">
          <div className="panel admin-form-panel">
            <form className="form-grid admin-form" onSubmit={onAdminSubmit}>
              <label className="form-field">
                {copy.labelBarberName}
                <input
                  className="form-control"
                  type="text"
                  value={adminForm.name}
                  onChange={(event) => setAdminForm((current) => ({ ...current, name: event.target.value }))}
                />
              </label>
              <label className="form-field">
                {copy.labelBarberTitle}
                <input
                  className="form-control"
                  type="text"
                  value={adminForm.title}
                  onChange={(event) => setAdminForm((current) => ({ ...current, title: event.target.value }))}
                />
              </label>
              <label className="form-field">
                {copy.labelExperience}
                <input
                  className="form-control"
                  type="number"
                  min="1"
                  value={adminForm.experience}
                  onChange={(event) => setAdminForm((current) => ({ ...current, experience: event.target.value }))}
                />
              </label>
              <label className="form-field">
                {copy.labelSpecialty}
                <input
                  className="form-control"
                  type="text"
                  value={adminForm.specialty}
                  onChange={(event) => setAdminForm((current) => ({ ...current, specialty: event.target.value }))}
                />
              </label>
              <label className="form-field">
                {copy.labelPrice}
                <input
                  className="form-control"
                  type="number"
                  min="5"
                  value={adminForm.price}
                  onChange={(event) => setAdminForm((current) => ({ ...current, price: event.target.value }))}
                />
              </label>
              <label className="full form-field">
                {copy.labelSlots}
                <input
                  className="form-control"
                  type="text"
                  value={adminForm.slots}
                  onChange={(event) => setAdminForm((current) => ({ ...current, slots: event.target.value }))}
                  placeholder={copy.placeholderSlots}
                />
              </label>
              <label className="full form-field">
                {copy.labelBio}
                <textarea
                  className="form-control form-textarea"
                  rows={4}
                  value={adminForm.bio}
                  onChange={(event) => setAdminForm((current) => ({ ...current, bio: event.target.value }))}
                />
              </label>
              <div className="full form-footer">
                <button type="submit" className="button button-primary">
                  {copy.submitBarber}
                </button>
                {adminMessage ? <p className="status success">{adminMessage}</p> : null}
              </div>
            </form>
          </div>

          <div className="panel admin-list">
            <div className="section-heading left compact">
              <span className="eyebrow">Admin data</span>
              <h2>{copy.sectionBarbers}</h2>
              <p>{copy.adminDesc}</p>
            </div>
            <div className="mini-list">
                {barbers.map((barber) => (
                  <div className="mini-card" key={barber.id}>
                    <div className="mini-card-copy">
                      <strong className="mini-card-title">{barber.name}</strong>
                      <span className="mini-card-meta">
                        {barber.specialty} | ${barber.price}
                      </span>
                    </div>
                  <button type="button" className="button button-danger" onClick={() => onRemoveBarber(barber.id)}>
                    {copy.adminDelete}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AdminPage
