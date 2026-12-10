
import { useEffect, useRef, useState } from 'react'
import './ProjectSubmission.css'

function ProjectSubmission() {
  const formRef = useRef(null)

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Restore saved draft when the page opens
  useEffect(() => {
    const savedDraft = localStorage.getItem(
      'fundtrack_project_draft'
    )

    if (savedDraft && formRef.current) {
      try {
        const draftData = JSON.parse(savedDraft)

        Object.entries(draftData).forEach(([key, value]) => {
          const field = formRef.current.elements.namedItem(key)

          if (field) {
            field.value = value
          }
        })

        setMessage('Your saved draft has been restored.')
        setMessageType('success')
      } catch (error) {
        setMessage('Unable to restore the saved draft.')
        setMessageType('error')
      }
    }
  }, [])

  // Validate uploaded PDF
  const handleFileChange = (event) => {
    const file = event.target.files[0]

    setMessage('')

    if (!file) return

    if (file.type !== 'application/pdf') {
      setMessage('Please upload a PDF file only.')
      setMessageType('error')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('PDF file size must not exceed 5 MB.')
      setMessageType('error')
      event.target.value = ''
      return
    }

    setMessage('PDF uploaded successfully.')
    setMessageType('success')
  }

  // Submit project to backend
  const handleSubmit = async (event) => {
    event.preventDefault()

    const token = localStorage.getItem('accessToken')

    if (!token) {
      setMessage('Please log in before submitting your project.')
      setMessageType('error')
      return
    }

    const formData = new FormData(formRef.current)

    // Send each project detail separately to the backend
    const requestData = {
      project_title: formData.get('projectTitle'),
      problem_statement: formData.get('problemStatement'),
      project_description: formData.get('projectDescription'),

      domain: formData.get('projectDomain'),
      technologies: formData.get('technologiesUsed'),

      // Additional project information
      proposed_solution: formData.get('proposedSolution'),
      innovation: formData.get('innovation'),
      expected_outcome: formData.get('expectedOutcome'),
      academic_year: formData.get('academicYear'),
      project_type: formData.get('projectType'),
      team_members: Number(formData.get('teamMembers')),

      // Project guide information
      guide_name: formData.get('guideName'),
      guide_email: formData.get('guideEmail'),
      guide_department: formData.get('guideDepartment'),
    }

    try {
      setIsSubmitting(true)
      setMessage('')

      const response = await fetch(
        'http://127.0.0.1:8000/student-projects/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(requestData),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : JSON.stringify(
                data.detail || 'Project submission failed.'
              )
        )
      }

      setMessage('Project submitted successfully!')
      setMessageType('success')

      // Remove saved draft after successful submission
      localStorage.removeItem('fundtrack_project_draft')

      // Clear the form
      formRef.current.reset()

    } catch (error) {
      setMessage(
        error.message || 'Unable to submit project. Please try again.'
      )
      setMessageType('error')

    } finally {
      setIsSubmitting(false)
    }
  }

  // Save draft
  const handleSaveDraft = () => {
    const formData = new FormData(formRef.current)

    const draftData = Object.fromEntries(
      [...formData.entries()].filter(
        ([key, value]) =>
          key !== 'proposalFile' &&
          typeof value === 'string'
      )
    )

    try {
      localStorage.setItem(
        'fundtrack_project_draft',
        JSON.stringify(draftData)
      )

      setMessage('Project draft saved successfully!')
      setMessageType('success')

    } catch (error) {
      setMessage('Unable to save draft in this browser.')
      setMessageType('error')
    }
  }

  // Clear saved draft
  const handleClearDraft = () => {
    localStorage.removeItem('fundtrack_project_draft')

    formRef.current.reset()

    setMessage('Saved draft cleared successfully!')
    setMessageType('success')
  }

  return (
    <div className="submission-page">

      <div className="submission-container">

        <h1>Project Submission</h1>

        <p className="submission-description">
          Enter your major project details for government
          funding eligibility assessment.
        </p>

        <form
          ref={formRef}
          className="submission-form"
          onSubmit={handleSubmit}
        >

          {/* Project Information */}
          <h2>Project Information</h2>

          <div className="submission-form-group">
            <label>Project Title</label>
            <input
              type="text"
              name="projectTitle"
              placeholder="Enter your project title"
              required
            />
          </div>

          <div className="submission-form-group">
            <label>Project Domain</label>
            <select
              name="projectDomain"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select project domain
              </option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="Machine Learning">Machine Learning</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Environment">Environment</option>
              <option value="Education">Education</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="IoT">Internet of Things</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="submission-form-group">
            <label>Academic Year</label>
            <select
              name="academicYear"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select academic year
              </option>
              <option value="2026-27">2026-2027</option>
              <option value="2027-28">2027-2028</option>
            </select>
          </div>

          <div className="submission-form-group">
            <label>Project Description</label>
            <textarea
              name="projectDescription"
              rows="4"
              placeholder="Describe your project..."
              required
            />
          </div>

          {/* Problem and Solution */}
          <h2>Problem and Proposed Solution</h2>

          <div className="submission-form-group">
            <label>Problem Statement</label>
            <textarea
              name="problemStatement"
              rows="4"
              placeholder="Explain the problem your project addresses..."
              required
            />
          </div>

          <div className="submission-form-group">
            <label>Proposed Solution</label>
            <textarea
              name="proposedSolution"
              rows="4"
              placeholder="Explain how your project solves the problem..."
              required
            />
          </div>

          {/* Innovation Details */}
          <h2>Innovation and Expected Outcomes</h2>

          <div className="submission-form-group">
            <label>Innovation / Uniqueness of the Project</label>
            <textarea
              name="innovation"
              rows="4"
              placeholder="Explain what makes your project unique or innovative..."
              required
            />
          </div>

          <div className="submission-form-group">
            <label>Expected Project Outcome</label>
            <textarea
              name="expectedOutcome"
              rows="4"
              placeholder="Describe the expected results and benefits..."
              required
            />
          </div>

          {/* Technical Details */}
          <h2>Technical Details</h2>

          <div className="submission-form-group">
            <label>Technologies Used</label>
            <textarea
              name="technologiesUsed"
              rows="3"
              placeholder="Enter programming languages, frameworks and tools..."
              required
            />
          </div>

          <div className="submission-form-group">
            <label>Project Type</label>
            <select
              name="projectType"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select project type
              </option>
              <option value="Software">Software</option>
              <option value="Hardware">Hardware</option>
              <option value="Research">Research</option>
              <option value="Software and Hardware">
                Software and Hardware
              </option>
            </select>
          </div>

          {/* Team Details */}
          <h2>Team Details</h2>

          <div className="submission-form-group">
            <label>Number of Team Members</label>
            <input
              type="number"
              name="teamMembers"
              min="1"
              placeholder="Enter number of team members"
              required
            />
          </div>

          <div className="submission-form-group">
            <label>Project Guide Name</label>
            <input
              type="text"
              name="guideName"
              placeholder="Enter your project guide name"
              required
            />
          </div>

          <div className="submission-form-group">
            <label>Project Guide Email</label>
            <input
              type="email"
              name="guideEmail"
              placeholder="Enter project guide email"
              required
            />
          </div>

          <div className="submission-form-group">
            <label>Project Guide Department</label>
            <input
              type="text"
              name="guideDepartment"
              placeholder="Enter guide department"
              required
            />
          </div>

          {/* Document Upload */}
          <h2>Project Proposal Document</h2>

          <div className="submission-form-group">
            <label>Upload Project Proposal (PDF)</label>
            <input
              type="file"
              name="proposalFile"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
            />

            <small>
              PDF only. Maximum file size: 5 MB. Upload is optional.
            </small>
          </div>

          {/* Feedback */}
          {message && (
            <p className={`form-message ${messageType}`}>
              {message}
            </p>
          )}

          {/* Form Buttons */}
          <div className="submission-actions">

            <button
              type="button"
              className="draft-button"
              onClick={handleSaveDraft}
            >
              Save as Draft
            </button>

            <button
              type="button"
              className="clear-draft-button"
              onClick={handleClearDraft}
            >
              Clear Draft
            </button>

            <button
              type="submit"
              className="submission-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Project'}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default ProjectSubmission
