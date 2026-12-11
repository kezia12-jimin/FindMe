
import { useState, useEffect } from 'react'
import './App.css'
import {
  getMissingPersons,
  submitMissingPerson,
  submitSighting
} from './api'

const API_BASE_URL = 'http://127.0.0.1:8000'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [missingPersons, setMissingPersons] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState('')
  const [selectedPerson, setSelectedPerson] = useState(null)

  const [sightingMessage, setSightingMessage] = useState('')
  const [sightingError, setSightingError] = useState('')
  const [sightingSubmitting, setSightingSubmitting] = useState(false)

  useEffect(() => {
    async function loadMissingPersons() {
      try {
        const data = await getMissingPersons()
        setMissingPersons(data)
      } catch (err) {
        setError('Unable to load missing persons. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    loadMissingPersons()
  }, [])

  const filteredPersons = missingPersons.filter((person) =>
    person.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.last_seen_location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function getPhotoUrl(photo) {
    if (!photo) return ''

    return photo.startsWith('http')
      ? photo
      : `${API_BASE_URL}${photo}`
  }

  function handlePhotoChange(e) {
    const file = e.target.files[0]

    setSelectedPhoto(file || null)

    if (photoPreview) {
      URL.revokeObjectURL(photoPreview)
    }

    if (file) {
      setPhotoPreview(URL.createObjectURL(file))
    } else {
      setPhotoPreview('')
    }
  }

  async function handleReport(e) {
    e.preventDefault()

    setMessage('')
    setError('')
    setSubmitting(true)

    const form = e.target
    const formData = new FormData()

    formData.append('full_name', form.elements.fullName.value)
    formData.append('age', form.elements.age.value)
    formData.append('gender', form.elements.gender.value)
    formData.append('last_seen_location', form.elements.location.value)
    formData.append('last_seen_date', form.elements.date.value)
    formData.append('clothes_worn', form.elements.clothes.value)
    formData.append('physical_description', form.elements.description.value)
    formData.append('contact_person', form.elements.contactPerson.value)
    formData.append('contact_phone', form.elements.contact.value)

    if (selectedPhoto) {
      formData.append('photo', selectedPhoto)
    }

    try {
      await submitMissingPerson(formData)

      setMessage(
        'Your report has been submitted successfully! It is awaiting administrator approval.'
      )

      form.reset()
      setSelectedPhoto(null)

      if (photoPreview) {
        URL.revokeObjectURL(photoPreview)
        setPhotoPreview('')
      }

    } catch (err) {
      console.error(err)
      setError(
        'Your report could not be submitted. Please check your information and try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  async function handleSighting(e) {
    e.preventDefault()

    setSightingMessage('')
    setSightingError('')
    setSightingSubmitting(true)

    const form = e.target
    const formData = new FormData(form)

    const sightingData = {
      missing_person: Number(formData.get('missing_person')),
      location: formData.get('location'),
      date_seen: formData.get('date_seen'),
      time_seen: formData.get('time_seen') || null,
      description: formData.get('description'),
      contact_person: formData.get('contact_person'),
      contact_phone: formData.get('contact_phone')
    }

    try {
      await submitSighting(sightingData)

      setSightingMessage(
        'Your sighting report has been submitted successfully and is awaiting administrator approval.'
      )

      form.reset()

    } catch (err) {
      console.error('Sighting submission error:', err)
      setSightingError(
        'Your sighting could not be submitted. Please check your information and try again.'
      )
    } finally {
      setSightingSubmitting(false)
    }
  }

  return (
    <div className="app">

      <header className="navbar">
        <h2 className="logo">FindMe</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#missing">Missing Persons</a>
          <a href="#report">Report Missing</a>
          <a href="#sightings">Report Sighting</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#report" className="report-btn">
          Report Missing Person
        </a>
      </header>

      <main>

        <section className="hero" id="home">
          <div className="hero-content">
            <p className="welcome">WELCOME TO FINDME</p>

            <h1>
              Help Bring Missing
              <br />
              Loved Ones Home.
            </h1>

            <p className="description">
              A platform that brings people together to help
              find missing individuals through information
              sharing and community support.
            </p>

            <div className="hero-buttons">
              <a href="#missing" className="search-btn">
                Search Missing Persons
              </a>

              <a href="#report" className="secondary-btn">
                Report a Missing Person
              </a>
            </div>
          </div>

          <div className="search-box">
            <h2>Looking for someone?</h2>

            <p>
              Search through approved missing persons reports.
            </p>

            <input
              type="text"
              placeholder="Enter person's name or location"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button
              type="button"
              onClick={() =>
                document.getElementById('missing').scrollIntoView({
                  behavior: 'smooth'
                })
              }
            >
              Search
            </button>
          </div>
        </section>

        <section id="missing" className="missing-section">
          <p className="section-label">HELP US FIND THEM</p>

          <h2>Recently Reported Missing Persons</h2>

          <p className="section-description">
            Browse approved missing-person reports.
          </p>

          {loading && <p>Loading missing-person reports...</p>}

          {error && <p className="no-results">{error}</p>}

          {!loading && !error && (
            <div className="person-container">
              {filteredPersons.length > 0 ? (
                filteredPersons.map((person) => (
                  <div className="person-card" key={person.id}>

                    {person.photo ? (
                      <img
                        src={getPhotoUrl(person.photo)}
                        alt={`Photo of ${person.full_name}`}
                        className="person-image"
                      />
                    ) : (
                      <div className="person-image">
                        No photograph available
                      </div>
                    )}

                    <div className="person-info">
                      <h3>{person.full_name}</h3>

                      <p>Age: {person.age ?? 'Not provided'} years</p>
                      <p>Gender: {person.gender || 'Not provided'}</p>
                      <p>Last seen: {person.last_seen_location}</p>
                      <p>Date last seen: {person.last_seen_date}</p>
                      <p>Status: {person.status}</p>

                      <button
                        type="button"
                        className="view-btn"
                        onClick={() => setSelectedPerson(person)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-results">
                  {searchTerm
                    ? 'No matching missing-person reports found.'
                    : 'There are currently no approved missing-person reports.'}
                </p>
              )}
            </div>
          )}
        </section>

        <section id="report" className="report-section">
          <div className="report-heading">
            <p className="section-label">
              HELP SOMEONE FIND THEIR LOVED ONE
            </p>

            <h2>Report a Missing Person</h2>

            <p>
              Complete the form below with accurate information
              about the missing individual.
            </p>
          </div>

          <form className="report-form" onSubmit={handleReport}>

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter the person's full name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  min="0"
                  placeholder="Enter age"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="gender">Gender</label>
                <select id="gender" name="gender" defaultValue="" required>
                  <option value="" disabled>Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="location">Last Known Location</label>
              <input
                type="text"
                id="location"
                name="location"
                placeholder="Town, county or area"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="date">Date Last Seen</label>
              <input type="date" id="date" name="date" required />
            </div>

            <div className="form-group">
              <label htmlFor="clothes">Clothes Worn</label>
              <input
                type="text"
                id="clothes"
                name="clothes"
                placeholder="Describe the clothes worn"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Physical Description</label>
              <textarea
                id="description"
                name="description"
                rows="4"
                placeholder="Describe the person's appearance and identifying features..."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="photo">Upload Photograph</label>

              <input
                type="file"
                id="photo"
                name="photo"
                accept="image/*"
                onChange={handlePhotoChange}
              />

              {photoPreview && (
                <div className="photo-preview">
                  <p>Selected photograph:</p>

                  <img
                    src={photoPreview}
                    alt="Selected missing person preview"
                    style={{
                      width: '180px',
                      height: '180px',
                      objectFit: 'cover',
                      borderRadius: '8px'
                    }}
                  />
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contactPerson">Your Full Name</label>
              <input
                type="text"
                id="contactPerson"
                name="contactPerson"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact">Your Contact Number</label>
              <input
                type="tel"
                id="contact"
                name="contact"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={submitting}
            >
              {submitting
                ? 'Submitting...'
                : 'Submit Missing Person Report'}
            </button>

            {message && (
              <p className="success-message" role="status">
                {message}
              </p>
            )}

            {error && (
              <p className="no-results" role="alert">
                {error}
              </p>
            )}

            <p className="privacy-note">
              Reports are reviewed by administrators before
              they appear publicly. Contact information is
              kept private from public API responses.
            </p>
          </form>
        </section>

        <section id="sightings" className="report-section">
          <div className="report-heading">
            <p className="section-label">HELP US FIND THEM</p>

            <h2>Report a Possible Sighting</h2>

            <p>
              Have you seen someone listed on FindMe?
              Submit the details below to help their family.
            </p>
          </div>

          <form className="report-form" onSubmit={handleSighting}>

            <div className="form-group">
              <label htmlFor="missing_person">
                Select Missing Person
              </label>

              <select
                id="missing_person"
                name="missing_person"
                defaultValue=""
                required
                disabled={loading || missingPersons.length === 0}
              >
                <option value="" disabled>
                  Select a missing person
                </option>

                {missingPersons.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.full_name}
                  </option>
                ))}
              </select>

              {!loading && missingPersons.length === 0 && (
                <p>No approved missing-person reports are available yet.</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="sighting-location">
                Location Where You Saw Them
              </label>

              <input
                type="text"
                id="sighting-location"
                name="location"
                placeholder="Enter the location"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="date_seen">Date Seen</label>

              <input
                type="date"
                id="date_seen"
                name="date_seen"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="time_seen">Time Seen (Optional)</label>

              <input
                type="time"
                id="time_seen"
                name="time_seen"
              />
            </div>

            <div className="form-group">
              <label htmlFor="sighting-description">
                Describe What You Saw
              </label>

              <textarea
                id="sighting-description"
                name="description"
                rows="4"
                placeholder="Provide details about the sighting..."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sighting-contact-person">
                Your Full Name
              </label>

              <input
                type="text"
                id="sighting-contact-person"
                name="contact_person"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sighting-contact-phone">
                Your Contact Number
              </label>

              <input
                type="tel"
                id="sighting-contact-phone"
                name="contact_phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={sightingSubmitting || loading || missingPersons.length === 0}
            >
              {sightingSubmitting
                ? 'Submitting...'
                : 'Submit Sighting Report'}
            </button>

            {sightingMessage && (
              <p className="success-message" role="status">
                {sightingMessage}
              </p>
            )}

            {sightingError && (
              <p className="no-results" role="alert">
                {sightingError}
              </p>
            )}

            <p className="privacy-note">
              Sighting reports are reviewed by administrators
              before they are approved. Your contact details
              are not displayed in public API responses.
              For urgent concerns, contact the relevant authorities.
            </p>
          </form>
        </section>

        <section id="about" className="about-section">
          <h2>About FindMe</h2>

          <p>
            FindMe connects families and communities to make
            sharing information about missing persons easier.
            The platform encourages public awareness and
            community participation in helping locate missing people.
          </p>
        </section>
      </main>

      <footer id="contact">
        <p>FindMe - Missing Persons Reporting System</p>
        <p>Working together to bring loved ones home.</p>
        <p>Contact: info@findme.com</p>
        <p>© 2026 FindMe. All rights reserved.</p>
      </footer>

      {selectedPerson && (
        <div
          className="details-overlay"
          onClick={() => setSelectedPerson(null)}
        >
          <div
            className="details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="details-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="close-details"
              onClick={() => setSelectedPerson(null)}
              aria-label="Close details"
            >
              ×
            </button>

            {selectedPerson.photo && (
              <img
                src={getPhotoUrl(selectedPerson.photo)}
                alt={`Photo of ${selectedPerson.full_name}`}
                className="details-image"
              />
            )}

            <h2 id="details-title">{selectedPerson.full_name}</h2>

            <div className="details-content">
              <p><strong>Age:</strong> {selectedPerson.age ?? 'Not provided'}</p>
              <p><strong>Gender:</strong> {selectedPerson.gender || 'Not provided'}</p>
              <p><strong>Last known location:</strong> {selectedPerson.last_seen_location}</p>
              <p><strong>Date last seen:</strong> {selectedPerson.last_seen_date}</p>
              <p><strong>Clothes worn:</strong> {selectedPerson.clothes_worn || 'Not provided'}</p>
              <p><strong>Physical description:</strong> {selectedPerson.physical_description || 'Not provided'}</p>
              <p><strong>Status:</strong> {selectedPerson.status}</p>
            </div>

            <button
              type="button"
              className="view-btn"
              onClick={() => setSelectedPerson(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
