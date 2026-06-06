/**
 * App Component — React Tabs Project
 *
 * This is the main (and only) UI component in the project. It fetches job
 * experience data from a remote API and displays it in a tabbed interface.
 * Clicking a company name in the sidebar switches which job details are shown.
 *
 * Key React concepts used here:
 *   - useState  : stores loading status, the jobs array, and the active tab index
 *   - useEffect : runs fetchJobs once when the component first mounts
 *   - Conditional rendering : shows a loading screen until data arrives
 *   - .map()    : loops over arrays to render buttons and duty items
 */

import React, { useState, useEffect } from 'react'
import { FaAngleDoubleRight } from 'react-icons/fa'

// Remote API endpoint that returns an array of job objects
const url = 'https://www.course-api.com/react-tabs-project'

function App() {
  // --- State ---
  // loading: true while we wait for the API response
  const [loading, setLoading] = useState(true)
  // jobs: array of job objects fetched from the API
  const [jobs, setJobs] = useState([])
  // value: index of the currently selected tab (0 = first job)
  const [value, setValue] = useState(0)

  // Fetches job data from the API and stores it in state
  const fetchJobs = async () => {
    const reponse = await fetch(url)
    const newJobs = await reponse.json()
    setJobs(newJobs)
    setLoading(false)
  }

  // Run fetchJobs once when the component mounts (empty dependency array)
  useEffect(() => {
    fetchJobs()
  }, [])

  // Show a loading message until the API call completes
  if (loading) {
    return (
      <section className="section loading">
        <h1>Loading...</h1>
      </section>
    )
  }

  // Destructure the fields we need from the currently selected job
  const { company, dates, duties, title } = jobs[value]

  return (
    <section className="section">
      {/* Page heading with decorative underline */}
      <div className="title">
        <h2>experience</h2>
        <div className="underline"></div>
      </div>

      <div className="jobs-center">
        {/* Tab buttons — one button per company; clicking sets the active tab */}
        <div className="btn-container">
          {jobs.map((item, index) => {
            return (
              <button
                key={item.id}
                onClick={() => setValue(index)}
                className={`job-btn ${index === value && 'active-btn'}`}
              >
                {item.company}
              </button>
            )
          })}
        </div>

        {/* Job details panel — shows info for the tab selected above */}
        <article className="job-info">
          <h3>{title}</h3>
          <h4>{company}</h4>
          <p className="job-date">{dates}</p>
          {/* Render each duty/responsibility as a list item with an icon */}
          {duties.map((duty, index) => {
            return (
              <div key={index} className="job-desc">
                <FaAngleDoubleRight className="job-icon"></FaAngleDoubleRight>
                <p>{duty}</p>
              </div>
            )
          })}
        </article>
      </div>

      {/* Placeholder button (not wired to any action in this version) */}
      <button type="button" className="btn">
        more info
      </button>
    </section>
  )
}

export default App
