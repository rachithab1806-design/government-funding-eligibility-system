
import { useEffect, useState } from "react";
import "./AssessmentHistory.css";

const API_BASE = "http://127.0.0.1:8000";

function AssessmentHistory() {
  const [assessments, setAssessments] = useState([]);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleAuthError = () => {
    localStorage.removeItem("accessToken");
    window.location.href = "/student-login";
  };

  const fetchHistory = async () => {
    if (!token) {
      window.location.href = "/student-login";
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_BASE}/assessment-history/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401 || response.status === 403) {
        handleAuthError();
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load assessment history.");
      }

      const data = await response.json();
      setAssessments(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const viewDetails = async (assessmentId) => {
    try {
      setDetailsLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE}/assessment-history/${assessmentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401 || response.status === 403) {
        handleAuthError();
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load assessment details.");
      }

      const data = await response.json();
      setSelectedAssessment(data);
    } catch (err) {
      setError(err.message || "Unable to load assessment details.");
    } finally {
      setDetailsLoading(false);
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "Not available";

    return new Date(dateValue).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const closeDetails = () => {
    setSelectedAssessment(null);
  };

  if (loading) {
    return (
      <div className="assessment-history-page">
        <p className="history-loading">Loading assessment history...</p>
      </div>
    );
  }

  return (
    <div className="assessment-history-page">
      <div className="history-container">
        <div className="history-heading">
          <h1>Assessment History</h1>
          <p>
            View your previous government funding eligibility assessments.
          </p>
        </div>

        {error && <div className="history-error">{error}</div>}

        {assessments.length === 0 ? (
          <div className="history-empty">
            <h2>No Assessment History</h2>
            <p>
              You have not completed any funding eligibility assessments yet.
            </p>
            <a href="/funding-eligibility">
              Check Funding Eligibility
            </a>
          </div>
        ) : (
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Assessment ID</th>
                  <th>Project ID</th>
                  <th>Total Schemes Assessed</th>
                  <th>Assessment Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {assessments.map((assessment) => (
                  <tr key={assessment.id}>
                    <td>#{assessment.id}</td>
                    <td>#{assessment.project_id}</td>
                    <td>{assessment.total_schemes_assessed}</td>
                    <td>{formatDate(assessment.assessed_at)}</td>
                    <td>
                      <button
                        className="history-view-button"
                        onClick={() => viewDetails(assessment.id)}
                        disabled={detailsLoading}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {detailsLoading && (
          <p className="history-loading">Loading assessment details...</p>
        )}

        {selectedAssessment && (
          <div className="history-details">
            <div className="history-details-header">
              <h2>
                Assessment Details #{selectedAssessment.id}
              </h2>
              <button onClick={closeDetails} className="history-close-button">
                Close
              </button>
            </div>

            <div className="history-summary">
              <p>
                <strong>Project ID:</strong>{" "}
                {selectedAssessment.project_id}
              </p>
              <p>
                <strong>Total Schemes Assessed:</strong>{" "}
                {selectedAssessment.total_schemes_assessed}
              </p>
              <p>
                <strong>Assessment Date:</strong>{" "}
                {formatDate(selectedAssessment.assessed_at)}
              </p>
            </div>

            <h3>Funding Scheme Results</h3>

            {Array.isArray(selectedAssessment.results) &&
            selectedAssessment.results.length > 0 ? (
              selectedAssessment.results.map((result, index) => (
                <div
                  className="history-result-card"
                  key={result.scheme_id ?? index}
                >
                  <h4>{result.scheme_name || "Funding Scheme"}</h4>

                  <p>
                    <strong>Matching Percentage:</strong>{" "}
                    {result.matching_percentage ?? 0}%
                  </p>

                  <div className="history-progress">
                    <div
                      className="history-progress-fill"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, Number(result.matching_percentage) || 0)
                        )}%`,
                      }}
                    />
                  </div>

                  <p>
                    <strong>Mandatory Criteria:</strong>{" "}
                    {result.is_eligible
                      ? "Satisfied"
                      : "Not fully satisfied"}
                  </p>

                  <p>{result.message}</p>

                  {result.matched_criteria?.length > 0 && (
                    <div>
                      <strong>Satisfied Criteria</strong>
                      <ul>
                        {result.matched_criteria.map((criterion, i) => (
                          <li key={i}>
                            {criterion.criterion_name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.unmatched_criteria?.length > 0 && (
                    <div>
                      <strong>Missing Criteria</strong>
                      <ul>
                        {result.unmatched_criteria.map((criterion, i) => (
                          <li key={i}>
                            {criterion.criterion_name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p>No scheme results are available for this assessment.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AssessmentHistory;
