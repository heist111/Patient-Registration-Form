// Patient registration front-end logic: save to localStorage and render table
const STORAGE_KEY = 'patients_v1'

function loadPatients() {
  const raw = localStorage.getItem(STORAGE_KEY) || '[]'
  try { return JSON.parse(raw) } catch { return [] }
}

function savePatients(list) { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)) }

function renderTable() {
  const tbody = document.querySelector('#patientsTable tbody')
  tbody.innerHTML = ''
  const patients = loadPatients()
  patients.forEach(p => {
    const tr = document.createElement('tr')
    tr.innerHTML = `
      <td>${p.name}</td>
      <td>${p.email}</td>
      <td>${p.phone || ''}</td>
      <td>${p.dob || ''}</td>
      <td>${p.gender || ''}</td>
      <td>${(p.services||[]).join(', ')}</td>
      <td>${p.residence || ''}</td>`
    tbody.appendChild(tr)
  })
}

function showMessage(text, timeout=3000) {
  const el = document.getElementById('message')
  el.textContent = text
  el.classList.remove('hidden')
  setTimeout(()=> el.classList.add('hidden'), timeout)
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderTable()
  const form = document.getElementById('registrationForm')
  form.addEventListener('submit', e => {
    e.preventDefault()
    const formData = new FormData(form)
    const services = Array.from(form.querySelectorAll('input[name="service"]:checked')).map(i=>i.value)
    const gender = form.querySelector('input[name="gender"]:checked')?.value || ''

    const patient = {
      id: Date.now(),
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      phone: formData.get('phone') || '',
      dob: formData.get('dob') || '',
      gender,
      services,
      residence: formData.get('residence') || '',
      comments: formData.get('comments') || ''
    }

    const patients = loadPatients()
    patients.push(patient)
    savePatients(patients)
    renderTable()
    showMessage('Patient registered successfully')
    form.reset()
  })
})
