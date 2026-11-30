import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { bookingTimeSlots, formatSelectedDate } from '../components/bookingDraft'
import './Admin.css'

export const Route = createFileRoute('/admin')({
  component: Admin,
  head: () => ({ meta: [{ title: 'Admin · Fotoworkshopen' }] }),
})

const workshopTitle = 'Ta kontroll över din kamera'

const dates = bookingTimeSlots.map((slot, index) => {
  const shortLabel = formatSelectedDate(slot, false)

  return {
    id: shortLabel.replaceAll(' ', '-'),
    slot,
    label: `Lördag ${formatSelectedDate(slot)}`,
    shortLabel,
  }
})

const initialBookings = [
  {
    id: 'L101',
    slot: dates[0].slot,
    name: 'Alma Lind',
    email: 'alma.lind@example.com',
    phone: '072 456 89 89',
  },
  {
    id: 'L102',
    slot: dates[0].slot,
    name: 'Robin Berg',
    email: 'robin.berg@example.com',
    phone: '070 123 45 67',
  },
  {
    id: 'L103',
    slot: dates[0].slot,
    name: 'Sam Ek',
    email: 'sam.ek@example.com',
    phone: '070 234 56 78',
  },
  {
    id: 'L104',
    slot: dates[1].slot,
    name: 'Kim Dahl',
    email: 'kim.dahl@example.com',
    phone: '070 345 67 89',
  },
  {
    id: 'L105',
    slot: dates[1].slot,
    name: 'Alex Holm',
    email: 'alex.holm@example.com',
    phone: '070 456 78 90',
  },
  {
    id: 'L106',
    slot: dates[2].slot,
    name: 'Noor Lund',
    email: 'noor.lund@example.com',
    phone: '070 567 89 01',
  },
]

function Admin() {
  const [bookings, setBookings] = useState(initialBookings)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedBookingId, setSelectedBookingId] = useState(null)
  const [editing, setEditing] = useState(false)
  const selectedBooking = bookings.find(({ id }) => id === selectedBookingId)

  function openBooking(id) {
    setSelectedBookingId(id)
    setEditing(false)
  }

  function saveBooking(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const updatedBooking = {
      ...selectedBooking,
      slot: formData.get('slot'),
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      phone: formData.get('phone').trim(),
    }

    setBookings((current) =>
      current.map((booking) => booking.id === updatedBooking.id ? updatedBooking : booking),
    )
    const updatedDate = dates.find(({ slot }) => slot === updatedBooking.slot)
    if (updatedDate) setSelectedDate(updatedDate.id)
    setEditing(false)
  }

  return (
    <div className={`admin-page${selectedBooking ? ' admin-page--detail' : ''}`}>
      {selectedBooking ? (
        <section className="admin-detail" aria-labelledby="admin-detail-title">
          <button
            className="admin-button admin-detail__back"
            type="button"
            onClick={() => {
              setSelectedBookingId(null)
              setEditing(false)
            }}
          >
            Tillbaka till bokningar
          </button>

          <div className="admin-detail__heading">
            <h1 id="admin-detail-title">Bokningsdetaljer</h1>
            <p>Bokning: {selectedBooking.id}</p>
          </div>

          {editing ? (
            <form className="admin-edit-form" onSubmit={saveBooking}>
              <label>
                Workshop
                <input value={workshopTitle} readOnly />
              </label>
              <label>
                Tillfälle
                <select name="slot" defaultValue={selectedBooking.slot}>
                  {dates.map((date) => (
                    <option key={date.id} value={date.slot}>{date.label}</option>
                  ))}
                </select>
              </label>
              <label>
                Namn
                <input name="name" defaultValue={selectedBooking.name} required />
              </label>
              <label>
                E-post
                <input name="email" type="email" defaultValue={selectedBooking.email} required />
              </label>
              <label>
                Mobilnummer
                <input name="phone" type="tel" defaultValue={selectedBooking.phone} required />
              </label>
              <div className="admin-detail__actions">
                <button className="admin-button" type="submit">Spara ändringar</button>
                <button className="admin-button admin-button--secondary" type="button" onClick={() => setEditing(false)}>
                  Avbryt
                </button>
              </div>
            </form>
          ) : (
            <>
              <dl className="admin-detail__fields">
                <div>
                  <dt>Workshop</dt>
                  <dd>{workshopTitle}</dd>
                </div>
                <div>
                  <dt>Tillfälle</dt>
                  <dd>{dates.find(({ slot }) => slot === selectedBooking.slot)?.label}</dd>
                </div>
                <div>
                  <dt>Namn</dt>
                  <dd>{selectedBooking.name}</dd>
                </div>
                <div>
                  <dt>E-post</dt>
                  <dd>{selectedBooking.email}</dd>
                </div>
                <div>
                  <dt>Mobilnummer</dt>
                  <dd>{selectedBooking.phone}</dd>
                </div>
              </dl>
              <button className="admin-button" type="button" onClick={() => setEditing(true)}>
                Ändra bokning
              </button>
            </>
          )}
        </section>
      ) : (
        <>
          <h1 className="admin-page__title">Bokningar</h1>
          <section
            className={`admin-overview${selectedDate ? ' admin-overview--expanded' : ''}`}
            aria-labelledby="admin-workshop-title"
          >
            <h2 className="admin-overview__title" id="admin-workshop-title">
              Workshop: {workshopTitle}
            </h2>
            <div className="admin-date-grid">
              {dates.map((date) => {
                const dateBookings = bookings.filter(({ slot }) => slot === date.slot)
                const isOpen = selectedDate === date.id
                const mobileListId = `booking-cards-${date.id}`

                return (
                  <div className="admin-date-group" key={date.id}>
                    <button
                      className={`admin-date-button${isOpen ? ' admin-date-button--open' : ''}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? `${mobileListId} booking-table-${date.id}` : undefined}
                      onClick={() => setSelectedDate(isOpen ? null : date.id)}
                    >
                      <span className="admin-date-button__label">{date.label}</span>
                      <span className="admin-date-button__count">
                        Antal bokningar: {dateBookings.length}
                      </span>
                      <span className="admin-date-button__chevron" aria-hidden="true" />
                    </button>

                    {isOpen && (
                      <div className="admin-booking-cards" id={mobileListId}>
                        {dateBookings.map((booking) => (
                          <article className="admin-booking-card" key={booking.id}>
                            <div className="admin-booking-card__top">
                              <span className="admin-booking-card__id">{booking.id}</span>
                              <button
                                className="admin-booking-card__action"
                                type="button"
                                onClick={() => openBooking(booking.id)}
                              >
                                Visa bokning <span aria-hidden="true">→</span>
                              </button>
                            </div>
                            <p className="admin-booking-card__name">{booking.name}</p>
                            <p className="admin-booking-card__email">{booking.email}</p>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {selectedDate && (
              <div className="admin-bookings-table-wrap" id={`booking-table-${selectedDate}`}>
                <table className="admin-bookings-table">
                  <caption className="visually-hidden">Bokningar för valt tillfälle</caption>
                  <thead>
                    <tr>
                      <th scope="col">Bokning</th>
                      <th scope="col">Datum</th>
                      <th scope="col">Deltagare</th>
                      <th scope="col">E-post</th>
                      <th scope="col">Detaljer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings
                      .filter(({ slot }) => slot === dates.find(({ id }) => id === selectedDate)?.slot)
                      .map((booking) => (
                        <tr key={booking.id}>
                          <td>{booking.id}</td>
                          <td>{dates.find(({ slot }) => slot === booking.slot)?.shortLabel}</td>
                          <td>{booking.name}</td>
                          <td className="admin-bookings-table__email">{booking.email}</td>
                          <td>
                            <button
                              className="admin-bookings-table__action"
                              type="button"
                              onClick={() => openBooking(booking.id)}
                            >
                              Visa bokning →
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
