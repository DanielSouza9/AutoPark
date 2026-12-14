const API_BASE = '/api/estacionamento';

const $ = (id) => document.getElementById(id);
const statusBox = document.querySelector('.api-status');
let toastTimer;

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[char]);
}

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const raw = await response.text();
  let data = null;
  if (raw) {
    try { data = JSON.parse(raw); } catch { data = raw; }
  }
  if (!response.ok) {
    const message = data && typeof data === 'object'
      ? (data.erro || data.message || data.error || `Erro HTTP ${response.status}`)
      : (data || `Erro HTTP ${response.status}`);
    throw new Error(message);
  }
  return data;
}

function showToast(message, isError = false) {
  const toast = $('toast');
  toast.textContent = message;
  toast.className = `toast show${isError ? ' error' : ''}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.className = 'toast', 3500);
}

function setApiStatus(online) {
  statusBox.classList.toggle('online', online);
  statusBox.classList.toggle('offline', !online);
  $('status-text').textContent = online ? 'API conectada' : 'API indisponível';
}

function getVehicle(ticket) {
  // O endpoint atual retorna tickets; os dados do veículo ficam em ticket.veiculo.
  return ticket?.veiculo || ticket?.vehicle || ticket || {};
}

function formatDate(value) {
  if (!value) return '—';
  const date = Array.isArray(value)
    ? new Date(value[0], (value[1] || 1) - 1, value[2] || 1, value[3] || 0, value[4] || 0, value[5] || 0)
    : new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}

function formatMoney(value) {
  if (value === null || value === undefined || value === '') return '—';
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

async function loadDashboard() {
  try {
    const [vacancies, vehicles, tickets] = await Promise.all([
      api('/vagas'), api('/veiculos'), api('/tickets')
    ]);
    setApiStatus(true);
    const capacity = Number(vacancies?.capacidadeTotal ?? 0);
    const available = Number(vacancies?.vagasDisponiveis ?? 0);
    const occupied = Math.max(0, capacity - available);
    const percentage = capacity > 0 ? Math.round((occupied / capacity) * 100) : 0;

    $('capacity').textContent = capacity;
    $('available').textContent = available;
    $('occupied').textContent = occupied;
    $('occupancy').textContent = `${percentage}%`;
    $('occupancy-bar').style.width = `${percentage}%`;

    renderVehicles(Array.isArray(vehicles) ? vehicles : []);
    renderHistory(Array.isArray(tickets) ? tickets : []);
  } catch (error) {
    setApiStatus(false);
    $('vehicles-list').innerHTML = `<div class="empty-state">Não foi possível carregar os veículos.<br>${escapeHtml(error.message)}</div>`;
    $('history-body').innerHTML = `<tr><td colspan="6" class="empty-state">Não foi possível carregar o histórico.</td></tr>`;
    showToast(`Falha ao consultar a API: ${error.message}`, true);
  }
}

function renderVehicles(tickets) {
  const list = $('vehicles-list');
  if (!tickets.length) {
    list.innerHTML = '<div class="empty-state">Nenhum veículo estacionado no momento.</div>';
    return;
  }
  list.innerHTML = tickets.map(ticket => {
    const vehicle = getVehicle(ticket);
    const plate = vehicle.placa ?? ticket.placa ?? '';
    const type = String(vehicle.tipo ?? vehicle.tipoVeiculo ?? vehicle.constructor?.name ?? 'Veículo');
    const name = [vehicle.marca, vehicle.modelo].filter(Boolean).join(' ');
    const entry = ticket.entrada ?? ticket.dataEntrada ?? ticket.horarioEntrada;
    const icon = /moto/i.test(type) ? '🏍' : '🚗';
    return `<div class="vehicle-card">
      <div class="vehicle-main"><span class="vehicle-icon">${icon}</span>
        <div class="vehicle-info"><strong>${escapeHtml(name || type)}</strong>
        <small>${escapeHtml(type)} · Entrada: ${escapeHtml(formatDate(entry))}</small></div>
      </div>
      <span class="plate">${escapeHtml(plate)}</span>
      <button class="exit-button" data-exit="${escapeHtml(plate)}">Registrar saída</button>
    </div>`;
  }).join('');
}

function renderHistory(tickets) {
  const body = $('history-body');
  if (!tickets.length) {
    body.innerHTML = '<tr><td colspan="6" class="empty-state">Nenhum ticket registrado.</td></tr>';
    return;
  }
  body.innerHTML = [...tickets].reverse().map(ticket => {
    const vehicle = getVehicle(ticket);
    const plate = vehicle.placa ?? ticket.placa ?? '—';
    const name = [vehicle.marca, vehicle.modelo].filter(Boolean).join(' ') || vehicle.tipo || 'Veículo';
    const entry = ticket.entrada ?? ticket.dataEntrada ?? ticket.horarioEntrada;
    const exit = ticket.saida ?? ticket.dataSaida ?? ticket.horarioSaida;
    const value = ticket.valor ?? ticket.valorTarifa;
    const active = !exit;
    return `<tr>
      <td>${escapeHtml(name)}</td><td>${escapeHtml(plate)}</td>
      <td>${escapeHtml(formatDate(entry))}</td><td>${escapeHtml(formatDate(exit))}</td>
      <td>${escapeHtml(formatMoney(value))}</td>
      <td><span class="badge ${active ? 'active' : 'done'}">${active ? 'Em aberto' : 'Finalizado'}</span></td>
    </tr>`;
  }).join('');
}

$('entry-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = $('entry-button');
  const message = $('form-message');
  const body = {
    tipo: $('tipo').value,
    placa: $('placa').value.trim().toUpperCase(),
    marca: $('marca').value.trim(),
    modelo: $('modelo').value.trim()
  };
  button.disabled = true;
  message.textContent = 'Enviando dados...';
  message.classList.remove('error');
  try {
    await api('/entrada', { method: 'POST', body: JSON.stringify(body) });
    $('entry-form').reset();
    message.textContent = 'Entrada registrada com sucesso.';
    showToast(`Entrada registrada: ${body.placa}`);
    await loadDashboard();
  } catch (error) {
    message.textContent = error.message;
    message.classList.add('error');
  } finally {
    button.disabled = false;
  }
});

$('vehicles-list').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-exit]');
  if (!button) return;
  const plate = button.dataset.exit;
  if (!confirm(`Deseja registrar a saída do veículo ${plate}?`)) return;
  button.disabled = true;
  try {
    await api(`/saida/${encodeURIComponent(plate)}`, { method: 'POST' });
    showToast(`Saída registrada: ${plate}`);
    await loadDashboard();
  } catch (error) {
    showToast(`Não foi possível registrar a saída: ${error.message}`, true);
    button.disabled = false;
  }
});

$('refresh-button').addEventListener('click', loadDashboard);
loadDashboard();
setInterval(loadDashboard, 15000);
