const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

async function listPersonas() {
  const res = await fetch(`${API_BASE}/personas`)
  if (!res.ok) throw new Error('Failed to fetch personas')
  return res.json()
}

async function startSession(persona, metadata = {}) {
  const res = await fetch(`${API_BASE}/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ persona, metadata }),
  })
  if (!res.ok) throw new Error('Failed to start session')
  return res.json()
}

async function sendMessage(session_id, message) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id, message }),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(err || 'Failed to send message')
  }
  return res.json()
}

async function getHistory(session_id) {
  const res = await fetch(`${API_BASE}/session/${session_id}/history`)
  if (!res.ok) throw new Error('Failed to fetch history')
  return res.json()
}

async function deleteSession(session_id) {
  const res = await fetch(`${API_BASE}/session/${session_id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete session')
  return res.json()
}

export { listPersonas, startSession, sendMessage, getHistory, deleteSession }
