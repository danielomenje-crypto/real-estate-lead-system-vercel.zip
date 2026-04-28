const app = {
  state: { leads: [], currentView: 'dashboard', chart: null },

  async init() {
    this.setupEventListeners();
    await this.loadDashboard();
  },

  setupEventListeners() {
    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.setActiveView(btn.dataset.view);
      });
    });
    document.getElementById('scrapeBtn').addEventListener('click', () => this.runScrape());
    document.getElementById('searchInput')?.addEventListener('input', () => this.filterLeads());
    document.getElementById('scoreFilter')?.addEventListener('change', () => this.filterLeads());
  },

  async loadDashboard() {
    try {
      this.showLoading(true);
      const stats = await api.getStats();
      this.renderKPIs(stats);
      const leads = await api.getLeads({ limit: 10 });
      this.renderRecentLeads(leads);
      this.renderActivityChart(leads);
      this.state.leads = await api.getLeads();
      this.populateStateFilter();
    } catch (error) {
      this.showToast('Failed to load dashboard', 'error');
    } finally {
      this.showLoading(false);
    }
  },

  renderKPIs(stats) {
    const container = document.getElementById('kpiCards');
    if (!container) return;
    container.innerHTML = `
      <div class="col-md-4"><div class="kpi-card"><div class="kpi-value">${stats.total || 0}</div><div class="kpi-label">Total Leads</div></div></div>
      <div class="col-md-4"><div class="kpi-card"><div class="kpi-value">${(stats.avgScore || 0).toFixed(1)}</div><div class="kpi-label">Avg Score</div></div></div>
      <div class="col-md-4"><div class="kpi-card"><div class="kpi-value">${stats.cities || 0}</div><div class="kpi-label">Cities</div></div></div>
    `;
  },

  renderRecentLeads(leads) {
    const container = document.getElementById('recentLeads');
    if (!container) return;
    if (!leads.length) { container.innerHTML = '<p>No leads yet</p>'; return; }
    container.innerHTML = `<ul class="list-group">${leads.map(l => `<li class="list-group-item">${l.name || 'Unknown'} - Score: ${l.score || 0}</li>`).join('')}</ul>`;
  },

  renderActivityChart(leads) {
    const ctx = document.getElementById('activityChart')?.getContext('2d');
    if (!ctx) return;
    const counts = { VERY_ACTIVE: 0, ACTIVE: 0, MODERATE: 0, INACTIVE: 0 };
    leads.forEach(l => counts[l.activity_level] = (counts[l.activity_level] || 0) + 1);
    if (this.chart) this.chart.destroy();
    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: { labels: Object.keys(counts), datasets: [{ data: Object.values(counts), backgroundColor: ['#6d7eab', '#76baa2', '#f5576c', '#e2e8f0'] }] }
    });
  },

  async setActiveView(view) {
    this.state.currentView = view;
    document.querySelectorAll('.view-container').forEach(el => el.classList.add('hidden'));
    document.getElementById(`${view}View`)?.classList.remove('hidden');
    document.querySelectorAll('[data-view]').forEach(btn => btn.classList.toggle('active', btn.dataset.view === view));
    if (view === 'leads') await this.loadLeadsTable();
    if (view === 'analytics') await this.loadAnalytics();
  },

  async loadLeadsTable() {
    const leads = await api.getLeads();
    this.state.leads = leads;
    this.renderLeadsTable(leads);
  },

  renderLeadsTable(leads) {
    const tbody = document.getElementById('leadsBody');
    if (!tbody) return;
    if (!leads.length) { tbody.innerHTML = '<tr><td colspan="6" class="text-center">No leads found</td></tr>'; return; }
    tbody.innerHTML = leads.map(lead => `
      <tr>
        <td>${lead.name || 'N/A'}</td>
        <td>${lead.email || 'N/A'}</td>
        <td>${lead.city || ''} ${lead.state || ''}</td>
        <td><span class="badge bg-primary">${lead.score || 0}/10</span></td>
        <td>${lead.activity_level || 'INACTIVE'}</td>
      </tr>
    `).join('');
  },

  filterLeads() {
    const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const score = parseInt(document.getElementById('scoreFilter')?.value) || 0;
    const filtered = this.state.leads.filter(lead => 
      (lead.name?.toLowerCase().includes(search) || lead.email?.toLowerCase().includes(search)) &&
      (!score || lead.score >= score)
    );
    this.renderLeadsTable(filtered);
  },

  populateStateFilter() {
    const states = [...new Set(this.state.leads.map(l => l.state).filter(Boolean))];
    const select = document.getElementById('stateFilter');
    if (select) states.forEach(s => { const opt = document.createElement('option'); opt.value = s; opt.textContent = s; select.appendChild(opt); });
  },

  async runScrape() {
    try {
      this.showLoading(true, 'Scraping leads...');
      const result = await api.triggerScrape();
      this.showToast(`Scrape complete: ${result.saved} new leads`, 'success');
      await this.loadDashboard();
      if (this.state.currentView === 'leads') await this.loadLeadsTable();
    } catch (error) {
      this.showToast('Scrape failed', 'error');
    } finally {
      this.showLoading(false);
    }
  },

  async loadAnalytics() {
    const stats = await api.getStats();
    const container = document.getElementById('analyticsStats');
    if (container) {
      container.innerHTML = `
        <div class="col-md-4"><div class="kpi-card"><div class="kpi-value">${stats.total || 0}</div><div class="kpi-label">Total Leads</div></div></div>
        <div class="col-md-4"><div class="kpi-card"><div class="kpi-value">${stats.cities || 0}</div><div class="kpi-label">Unique Cities</div></div></div>
        <div class="col-md-4"><div class="kpi-card"><div class="kpi-value">${stats.last24Hours || 0}</div><div class="kpi-label">Last 24h</div></div></div>
      `;
    }
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast alert alert-${type === 'error' ? 'danger' : type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  },

  showLoading(show) {
    const modal = document.getElementById('loadingModal');
    if (modal) modal.classList.toggle('hidden', !show);
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());