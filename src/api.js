const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function createReport(payload) {
  // payload = { title, description, reporterEmail }
  const response = await fetch(`${API_BASE}/api/reports`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error("Failed to create report");
  }
  return response.json();
}

// --- NEW: Fetch reports by user email ---
export async function getReportsByUser(email) {
  const response = await fetch(`${API_BASE}/api/reports/user/${encodeURIComponent(email)}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch reports for user");
  }
  return response.json(); // { ok: true, reports: [...] }
}

// --- NEW: Fetch a single report by its ID ---
// This function is required for the IssueDetailPage
export async function getReportById(reportId) {
    const response = await fetch(`${API_BASE}/api/reports/${reportId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });
    if (!response.ok) {
        throw new Error("Failed to fetch report details");
    }
    return response.json(); // Expected: { ok: true, report: {...} }
}