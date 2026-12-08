const STORAGE_KEY = 'jj_septic_central_leads_v1'

/**
 * Simulates auto-populating J&J Septic Services' central customer & lead database.
 * Persists submissions in localStorage and dispatches a browser custom event so any
 * admin/database preview panel updates live. Also structured cleanly for easy webhook/CRM POST.
 */
export function saveLeadToDatabase(leadType, payload) {
  const record = {
    id: `JJ-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
    leadType, // 'inspection' | 'maintenance_reminder' | 'service_request'
    createdAt: new Date().toISOString(),
    status: 'Synced to Central CRM',
    ...payload,
  }

  try {
    const existing = getAllLeads()
    const updated = [record, ...existing].slice(0, 50)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    window.dispatchEvent(new CustomEvent('jj-lead-added', { detail: record }))
  } catch {
    // Graceful fallback if storage is restricted
  }

  return record
}

export function getAllLeads() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function clearLeads() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new CustomEvent('jj-lead-added', { detail: null }))
  } catch {
    // ignore
  }
}
