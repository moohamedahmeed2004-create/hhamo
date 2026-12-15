const FIREBASE_DB_URL = 'https://officedeskapp-default-rtdb.firebaseio.com';
const DEFAULT_EMP_PASS = '1234';
const DEFAULT_PROVIDERS = ['Tru', 'Forsa', 'Blnk', 'ValU', 'Aman', 'Souhoola', 'Contact'];

let employees = [];
let attendanceLogs = [];
let transactions = [];
let customersList = [];
let monthlyClosings = [];
let providersList = [...DEFAULT_PROVIDERS];
let shiftConfig = { startTime: '12:00', lateTime: '12:30' };

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function tr(key, fallback) {
  if (typeof t === 'function') {
    const res = t(key);
    if (res && res !== key) return res;
  }
  return fallback;
}

function normalizeList(raw) {
  if (!raw) return [];
  const arr = Array.isArray(raw) ? raw : Object.values(raw);
  return arr.filter(item => item && typeof item === 'object');
}

function todayYMD() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function currentYM() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function plus14Days(dateStr) {
  const base = dateStr ? new Date(`${dateStr}T12:00:00`) : new Date();
  if (isNaN(base.getTime())) return '';
  base.setDate(base.getDate() + 14);
  return `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, '0')}-${String(base.getDate()).padStart(2, '0')}`;
}

function normEmp(e, i) {
  const p = String(e?.password ?? e?.pin ?? DEFAULT_EMP_PASS).trim() || DEFAULT_EMP_PASS;
  return {
    id: e?.id ?? (Date.now() + i),
    name: String(e?.name ?? '').trim() || `Employee ${i + 1}`,
    password: p,
    pin: p,
    salary: Number(e?.salary ?? 0) || 0,
    vacationBalance: Number(e?.vacationBalance ?? 21),
    advances: Number(e?.advances ?? 0) || 0,
    deductions: Number(e?.deductions ?? 0) || 0,
    commissions: Number(e?.commissions ?? 0) || 0,
    history: Array.isArray(e?.history) ? e.history : []
  };
}

function loadSalesData() {
  try {
    const r = normalizeList(JSON.parse(localStorage.getItem('office_employees')));
    employees = r.length ? r.map(normEmp) : [
      normEmp({ id: 1, name: 'Ahmed', password: '1111', salary: 5000 }, 0),
      normEmp({ id: 2, name: 'Mohamed', password: '2222', salary: 5000 }, 1)
    ];
  } catch {
    employees = [
      normEmp({ id: 1, name: 'Ahmed', password: '1111', salary: 5000 }, 0),
      normEmp({ id: 2, name: 'Mohamed', password: '2222', salary: 5000 }, 1)
    ];
  }

  try { attendanceLogs = normalizeList(JSON.parse(localStorage.getItem('office_attendance'))); } catch { attendanceLogs = []; }
  try { transactions = normalizeList(JSON.parse(localStorage.getItem('office_transactions'))); } catch { transactions = []; }
  try { customersList = normalizeList(JSON.parse(localStorage.getItem('office_customers'))); } catch { customersList = []; }
  try { monthlyClosings = normalizeList(JSON.parse(localStorage.getItem('office_monthly_closings'))); } catch { monthlyClosings = []; }

  try {
    const rp = JSON.parse(localStorage.getItem('office_providers'));
    const cleanRp = normalizeList(rp).map(x => String(x)).filter(Boolean);
    providersList = cleanRp.length ? Array.from(new Set([...DEFAULT_PROVIDERS, ...cleanRp])) : [...DEFAULT_PROVIDERS];
  } catch { providersList = [...DEFAULT_PROVIDERS]; }

  try {
    const rs = JSON.parse(localStorage.getItem('office_shift_config'));
    if (rs && typeof rs === 'object') {
      shiftConfig = { startTime: rs.startTime || '12:00', lateTime: rs.lateTime || '12:30' };
    }
  } catch {}
}

function firebaseStateUrl() {
  const clean = String(FIREBASE_DB_URL || '').trim().replace(/\/+$/, '');
  return `${clean}/office_desk_state.json`;
}

async function syncSheetUp() {
  if (!FIREBASE_DB_URL || !FIREBASE_DB_URL.startsWith('https://')) return;
  try {
    await fetch(firebaseStateUrl(), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        employees,
        transactions,
        attendance: attendanceLogs,
        customers: customersList,
        monthlyClosings,
        providers: providersList,
        shift_config: shiftConfig,
        updatedAt: Date.now()
      })
    });
  } catch (err) {
    console.error(err);
  }
}

function saveData() {
  localStorage.setItem('office_employees', JSON.stringify(employees));
  localStorage.setItem('office_attendance', JSON.stringify(attendanceLogs));
  localStorage.setItem('office_transactions', JSON.stringify(transactions));
  localStorage.setItem('office_customers', JSON.stringify(customersList));
  localStorage.setItem('office_monthly_closings', JSON.stringify(monthlyClosings));
  localStorage.setItem('office_providers', JSON.stringify(providersList));
  localStorage.setItem('office_shift_config', JSON.stringify(shiftConfig));
  syncSheetUp();
}

function mergeById(localArr, cloudArr) {
  const map = new Map();
  normalizeList(localArr).forEach((item, idx) => map.set(String(item?.id ?? `l_${idx}`), item));
  normalizeList(cloudArr).forEach((item, idx) => map.set(String(item?.id ?? `c_${idx}`), item));
  return Array.from(map.values()).sort((a, b) => Number(b?.id || 0) - Number(a?.id || 0));
}

async function syncSheetDown() {
  if (!FIREBASE_DB_URL || !FIREBASE_DB_URL.startsWith('https://')) return;
  try {
    const res = await fetch(`${firebaseStateUrl()}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const d = await res.json();
    if (!d || typeof d !== 'object') return;
    let changed = false;

    const cloudEmps = normalizeList(d.employees);
    if (cloudEmps.length) {
      employees = cloudEmps.map(normEmp);
      localStorage.setItem('office_employees', JSON.stringify(employees));
      changed = true;
    }

    const cloudAtt = normalizeList(d.attendance);
    if (cloudAtt.length) {
      attendanceLogs = mergeById(attendanceLogs, cloudAtt);
      localStorage.setItem('office_attendance', JSON.stringify(attendanceLogs));
      changed = true;
    }

    const cloudTx = normalizeList(d.transactions);
    if (cloudTx.length) {
      transactions = mergeById(transactions, cloudTx);
      localStorage.setItem('office_transactions', JSON.stringify(transactions));
      changed = true;
    }

    const cloudCust = normalizeList(d.customers);
    if (cloudCust.length) {
      customersList = mergeById(customersList, cloudCust);
      localStorage.setItem('office_customers', JSON.stringify(customersList));
      changed = true;
    }

    const cloudClosings = normalizeList(d.monthlyClosings);
    if (cloudClosings.length) {
      monthlyClosings = mergeById(monthlyClosings, cloudClosings);
      localStorage.setItem('office_monthly_closings', JSON.stringify(monthlyClosings));
      changed = true;
    }

    const cloudProviders = normalizeList(d.providers).map(x => String(x)).filter(Boolean);
    if (cloudProviders.length) {
      providersList = Array.from(new Set([...DEFAULT_PROVIDERS, ...cloudProviders]));
      localStorage.setItem('office_providers', JSON.stringify(providersList));
      changed = true;
    }

    if (d.shift_config && typeof d.shift_config === 'object') {
      shiftConfig = {
        startTime: d.shift_config.startTime || shiftConfig.startTime || '12:00',
        lateTime: d.shift_config.lateTime || shiftConfig.lateTime || '12:30'
      };
      localStorage.setItem('office_shift_config', JSON.stringify(shiftConfig));
      changed = true;
    }

    if (changed) renderAll();
  } catch (err) {
    console.error(err);
  }
}

function logout() {
  sessionStorage.removeItem('isLoggedIn');
  window.location.href = 'login.html';
}

function populateSelects() {
  const ids = ['salesSelect', 'amanSalesSelect', 'customerSalesSelect', 'attendanceEmpName', 'closingEmpSelect'];
  ids.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = employees.map(e => `<option value="${esc(e.name)}">${esc(e.name)}</option>`).join('');
    if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
  });
}

function renderSalesSidebar() {
  const ul = document.getElementById('salesList');
  if (!ul) return;
  ul.innerHTML = employees.map(e => `<li><i class="fas fa-user-circle" style="color:var(--gold)"></i> <span>${esc(e.name)}</span></li>`).join('');
}

function renderStats() {
  const tAmt = document.getElementById('todayAmount');
  const mAmt = document.getElementById('monthAmount');
  const tCnt = document.getElementById('todayCount');
  const mCnt = document.getElementById('monthCount');
  if (!tAmt && !mAmt && !tCnt && !mCnt) return;

  const day = todayYMD();
  const mon = currentYM();
  const cur = tr('egp', 'EGP');
  let sDay = 0, sMon = 0, cDay = 0, cMon = 0;

  transactions.forEach(tx => {
    if (tx.status === 'Rejected') return;
    const a = Number(tx.amount || 0) || 0;
    const dt = String(tx.date || '');
    if (dt.startsWith(day)) { sDay += a; cDay++; }
    if (dt.startsWith(mon)) { sMon += a; cMon++; }
  });

  if (tAmt) tAmt.textContent = `${sDay.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${cur}`;
  if (mAmt) mAmt.textContent = `${sMon.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${cur}`;
  if (tCnt) tCnt.textContent = String(cDay);
  if (mCnt) mCnt.textContent = String(cMon);
}

function renderTransactions() {
  const tb = document.getElementById('transactionsTable');
  if (!tb) return;
  if (!transactions.length) {
    tb.innerHTML = `<tr><td colspan="10" style="text-align:center;color:var(--text-secondary)">${esc(tr('noTx', 'No transactions recorded yet.'))}</td></tr>`;
    return;
  }
  const cur = tr('egp', 'EGP');
  tb.innerHTML = transactions.map((tx, i) => {
    const amt = Number(tx.amount || 0) || 0;
    const rate = Number(tx.rate || 0) || 0;
    const comm = Number(tx.commission ?? ((amt * rate) / 100)) || 0;
    return `
      <tr>
        <td>${esc(tx.salesRep)}</td>
        <td>${esc(tx.type)}</td>
        <td>${esc(tx.provider)}</td>
        <td>${amt.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
        <td>${rate}%</td>
        <td style="color:var(--gold-bright);font-weight:700;">${comm.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
        <td>${esc(tx.payoutDate || plus14Days(tx.date) || '-')}</td>
        <td>${esc(tx.status || 'Pending')}</td>
        <td>${esc(tx.dateTime || tx.date || '-')}</td>
        <td>
          <button type="button" class="btn-icon btn-edit" onclick="openModal(${i})"><i class="fas fa-edit"></i></button>
          <button type="button" class="btn-icon btn-delete" onclick="deleteTransaction(${i})"><i class="fas fa-trash"></i></button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderProvidersDropdown() {
  const sel = document.getElementById('appSelect');
  if (!sel) return;
  const prev = sel.value;
  sel.innerHTML = providersList.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('') + `<option value="__custom__">+ ${esc(tr('lblNewProvider', 'New Provider'))}</option>`;
  if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
  handleAppChange();
}

function handleTypeChange() {
  const lbl = document.getElementById('appSelectLabel');
  const val = document.getElementById('typeSelect')?.value;
  if (lbl) lbl.textContent = val === 'Funding' ? tr('lblFundingProvider', 'Funding Provider:') : tr('lblAppProvider', 'App / Provider Name:');
}

function handleAppChange() {
  const grp = document.getElementById('customAppGroup');
  if (grp) grp.style.display = document.getElementById('appSelect')?.value === '__custom__' ? 'block' : 'none';
}

function addProviderInline() {
  const inp = document.getElementById('customAppName');
  const name = String(inp?.value ?? '').trim();
  if (!name) return;
  if (!providersList.includes(name)) providersList.push(name);
  saveData();
  renderProvidersDropdown();
  const sel = document.getElementById('appSelect');
  if (sel) sel.value = name;
  handleAppChange();
  if (inp) inp.value = '';
}

function calculateCommission() {
  const amt = Number(document.getElementById('amountInput')?.value || 0) || 0;
  const rate = Number(document.getElementById('rateInput')?.value || 0) || 0;
  const out = document.getElementById('calculatedCommission');
  if (out) out.textContent = `${((amt * rate) / 100).toFixed(2)} ${tr('egp', 'EGP')}`;
}

function openModal(idx = -1) {
  populateSelects();
  renderProvidersDropdown();
  handleTypeChange();
  const m = document.getElementById('transactionModal');
  const ei = document.getElementById('editIndex');
  if (ei) ei.value = String(idx);
  if (idx >= 0 && transactions[idx]) {
    const tx = transactions[idx];
    if (document.getElementById('salesSelect')) document.getElementById('salesSelect').value = tx.salesRep || '';
    if (document.getElementById('typeSelect')) document.getElementById('typeSelect').value = tx.type || 'Withdrawal / App';
    if (document.getElementById('appSelect')) document.getElementById('appSelect').value = tx.provider || providersList[0] || '';
    if (document.getElementById('amountInput')) document.getElementById('amountInput').value = tx.amount ?? '';
    if (document.getElementById('rateInput')) document.getElementById('rateInput').value = tx.rate ?? '';
    if (document.getElementById('statusSelect')) document.getElementById('statusSelect').value = tx.status || 'Pending';
  } else {
    document.getElementById('transactionForm')?.reset();
    if (ei) ei.value = '-1';
  }
  calculateCommission();
  if (m) m.style.display = 'flex';
}

function closeModal() {
  const m = document.getElementById('transactionModal');
  if (m) m.style.display = 'none';
}

function deleteTransaction(idx) {
  if (idx < 0 || idx >= transactions.length) return;
  transactions.splice(idx, 1);
  saveData();
  renderTransactions();
  renderStats();
}

function openAmanModal() {
  populateSelects();
  document.getElementById('amanForm')?.reset();
  calculateAmanCommission();
  const m = document.getElementById('amanModal');
  if (m) m.style.display = 'flex';
}

function closeAmanModal() {
  const m = document.getElementById('amanModal');
  if (m) m.style.display = 'none';
}

function calculateAmanCommission() {
  const amt = Number(document.getElementById('amanAmountInput')?.value || 0) || 0;
  const rate = Number(document.getElementById('amanRateInput')?.value || 0) || 0;
  const el = document.getElementById('amanCalculatedCommission');
  if (el) el.textContent = `${((amt * rate) / 100).toFixed(2)} ${tr('egp', 'EGP')}`;
}

function openInstallmentModal() {
  calculateAdvancedInstallment();
  const m = document.getElementById('installmentModal');
  if (m) m.style.display = 'flex';
}

function closeInstallmentModal() {
  const m = document.getElementById('installmentModal');
  if (m) m.style.display = 'none';
}

function calculateAdvancedInstallment() {
  const refAmt = Number(document.getElementById('refAmount')?.value || 10000) || 10000;
  const refMonths = Number(document.getElementById('refMonths')?.value || 24) || 24;
  const refInst = Number(document.getElementById('refInstallment')?.value || 500) || 500;
  const targetAmt = Number(document.getElementById('targetAmount')?.value || 0) || 0;
  const targetMonths = Number(document.getElementById('targetMonths')?.value || 36) || 36;
  const disp = document.getElementById('displayTargetMonths');
  if (disp) disp.textContent = String(targetMonths);
  const total = targetAmt * ((refInst * refMonths) / (refAmt * refMonths));
  const monthly = targetMonths > 0 ? total / targetMonths : 0;
  const cur = tr('egp', 'EGP');
  if (document.getElementById('targetMonthlyResult')) document.getElementById('targetMonthlyResult').textContent = `${monthly.toFixed(2)} ${cur}`;
  if (document.getElementById('targetTotalResult')) document.getElementById('targetTotalResult').textContent = `${total.toFixed(2)} ${cur}`;
}

function openCustomerModal() {
  populateSelects();
  document.getElementById('customerForm')?.reset();
  const m = document.getElementById('customerModal');
  if (m) m.style.display = 'flex';
}

function closeCustomerModal() {
  const m = document.getElementById('customerModal');
  if (m) m.style.display = 'none';
}

function deleteCustomer(idx) {
  if (idx < 0 || idx >= customersList.length) return;
  customersList.splice(idx, 1);
  saveData();
  renderCustomers();
}

function renderCustomers() {
  const tb = document.getElementById('customersTable');
  if (!tb) return;
  if (!customersList.length) {
    tb.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--text-secondary)">${esc(tr('noClients', 'No customers added yet.'))}</td></tr>`;
    return;
  }
  tb.innerHTML = customersList.map((c, i) => `
    <tr>
      <td>${esc(c.name)}</td>
      <td>${esc(c.phone)}</td>
      <td>${esc(c.assignedSales)}</td>
      <td>${esc(c.nextFollowUp || '-')}</td>
      <td>${esc(c.status || '-')}</td>
      <td>${esc(c.notes || '-')}</td>
      <td><button type="button" class="btn-icon btn-delete" onclick="deleteCustomer(${i})"><i class="fas fa-trash"></i></button></td>
    </tr>
  `).join('');
}

function searchCustomerDetails() {
  const inp = document.getElementById('customerSearchInput');
  const box = document.getElementById('customerSearchResult');
  if (!inp || !box) return;
  const q = String(inp.value || '').trim().toLowerCase();
  if (!q) { box.style.display = 'none'; return; }
  const hits = customersList.filter(c => String(c.name || '').toLowerCase().includes(q) || String(c.phone || '').toLowerCase().includes(q));
  box.style.display = 'block';
  box.innerHTML = hits.length
    ? hits.slice(0, 6).map(c => `<div style="padding:6px 2px;border-bottom:1px solid var(--border-subtle);font-size:0.85rem;"><b>${esc(c.name)}</b> — <span style="color:var(--gold-bright)">${esc(c.phone)}</span></div>`).join('')
    : `<div style="color:var(--text-secondary);font-size:0.84rem;">${esc(tr('noClients', 'No matches'))}</div>`;
}

function exportToExcel(mode) {
  if (typeof XLSX === 'undefined') return;
  const rows = mode === 'customers' ? customersList : transactions;
  const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{}]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, mode === 'customers' ? 'Customers' : 'Transactions');
  XLSX.writeFile(wb, `${mode}_${todayYMD()}.xlsx`);
}

function openEmpModal() {
  document.getElementById('empForm')?.reset();
  if (document.getElementById('empVacationBalance')) document.getElementById('empVacationBalance').value = '21';
  const m = document.getElementById('empModal');
  if (m) m.style.display = 'flex';
}

function closeEmpModal() {
  const m = document.getElementById('empModal');
  if (m) m.style.display = 'none';
}

function openPasswordModal(id) {
  const emp = employees.find(e => String(e.id) === String(id));
  if (!emp) return;
  if (document.getElementById('passEmpId')) document.getElementById('passEmpId').value = String(emp.id);
  if (document.getElementById('passEmpNameDisplay')) document.getElementById('passEmpNameDisplay').value = emp.name;
  if (document.getElementById('newEmpPasswordInput')) document.getElementById('newEmpPasswordInput').value = emp.password || DEFAULT_EMP_PASS;
  const m = document.getElementById('passwordModal');
  if (m) m.style.display = 'flex';
}

function closePasswordModal() {
  const m = document.getElementById('passwordModal');
  if (m) m.style.display = 'none';
}

function openVacationModal(id) {
  document.getElementById('vacationForm')?.reset();
  if (document.getElementById('vacationEmpId')) document.getElementById('vacationEmpId').value = String(id);
  const m = document.getElementById('vacationModal');
  if (m) m.style.display = 'flex';
}

function closeVacationModal() {
  const m = document.getElementById('vacationModal');
  if (m) m.style.display = 'none';
}

function openActionModal(id, type) {
  document.getElementById('actionForm')?.reset();
  if (document.getElementById('actionEmpId')) document.getElementById('actionEmpId').value = String(id);
  if (document.getElementById('actionType')) document.getElementById('actionType').value = type;
  if (document.getElementById('actionModalTitle')) document.getElementById('actionModalTitle').textContent = type;
  const m = document.getElementById('actionModal');
  if (m) m.style.display = 'flex';
}

function closeActionModal() {
  const m = document.getElementById('actionModal');
  if (m) m.style.display = 'none';
}

function openHistoryModal(id) {
  const emp = employees.find(e => String(e.id) === String(id));
  if (!emp) return;
  if (document.getElementById('historyEmpName')) document.getElementById('historyEmpName').textContent = emp.name;
  const tb = document.getElementById('historyTableBody');
  const hist = Array.isArray(emp.history) ? emp.history : [];
  if (tb) {
    tb.innerHTML = hist.length
      ? hist.map((h, i) => `<tr><td>${esc(h.type)}</td><td>${esc(h.amount)}</td><td>${esc(h.note || '-')}</td><td>${esc(h.date || '-')}</td><td><button type="button" class="btn-icon btn-delete" onclick="deleteHist('${emp.id}', ${i})"><i class="fas fa-trash"></i></button></td></tr>`).join('')
      : '<tr><td colspan="5" style="text-align:center;color:var(--text-secondary)">No history</td></tr>';
  }
  const m = document.getElementById('historyModal');
  if (m) m.style.display = 'flex';
}

function closeHistoryModal() {
  const m = document.getElementById('historyModal');
  if (m) m.style.display = 'none';
}

function deleteHist(id, i) {
  const emp = employees.find(e => String(e.id) === String(id));
  if (!emp || !Array.isArray(emp.history)) return;
  emp.history.splice(i, 1);
  saveData();
  openHistoryModal(id);
  renderEmployees();
}

function deleteEmployee(id) {
  employees = employees.filter(e => String(e.id) !== String(id));
  saveData();
  renderEmployees();
  populateSelects();
  renderSalesSidebar();
}

function renderEmployees() {
  const tb = document.getElementById('employeesTable');
  if (!tb) return;
  const cur = tr('egp', 'EGP');
  const dWord = tr('days', 'Days');
  tb.innerHTML = employees.map(emp => {
    const autoComm = transactions.filter(x => x.salesRep === emp.name && x.status !== 'Rejected').reduce((s, x) => s + (Number(x.commission || 0) || 0), 0);
    const comm = (Number(emp.commissions || 0) || 0) + autoComm;
    const net = (Number(emp.salary || 0) || 0) + comm - (Number(emp.advances || 0) || 0) - (Number(emp.deductions || 0) || 0);
    return `
      <tr>
        <td><b>${esc(emp.name)}</b></td>
        <td><span style="font-family:monospace;color:var(--gold-bright);margin-inline-end:6px;">${esc(emp.password)}</span><button type="button" class="btn-action" onclick="openPasswordModal('${emp.id}')">تعديل</button></td>
        <td>${Number(emp.salary || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
        <td>${Number(emp.vacationBalance ?? 21)} ${esc(dWord)}</td>
        <td>${Number(emp.advances || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
        <td>${Number(emp.deductions || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
        <td>${comm.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
        <td style="color:var(--emerald);font-weight:800;">${net.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
        <td>
          <button type="button" class="btn-action btn-advance" onclick="openActionModal('${emp.id}','advance')">+ Advance</button>
          <button type="button" class="btn-action" onclick="openActionModal('${emp.id}','deduction')">- Cut</button>
          <button type="button" class="btn-action" onclick="openActionModal('${emp.id}','commission')">+ Comm</button>
          <button type="button" class="btn-action" onclick="openVacationModal('${emp.id}')">Leave</button>
          <button type="button" class="btn-action btn-history" onclick="openHistoryModal('${emp.id}')">History</button>
          <button type="button" class="btn-icon btn-delete" onclick="deleteEmployee('${emp.id}')"><i class="fas fa-trash"></i></button>
        </td>
      </tr>
    `;
  }).join('');
}

function openManualAttendanceModal() {
  populateSelects();
  document.getElementById('manualAttendanceForm')?.reset();
  const m = document.getElementById('manualAttendanceModal');
  if (m) m.style.display = 'flex';
}

function closeManualAttendanceModal() {
  const m = document.getElementById('manualAttendanceModal');
  if (m) m.style.display = 'none';
}

function deleteAttendanceLog(i) {
  if (i < 0 || i >= attendanceLogs.length) return;
  attendanceLogs.splice(i, 1);
  saveData();
  renderAttendanceLogs();
}

function renderAttendanceLogs() {
  const tb = document.getElementById('attendanceLogsTable');
  if (!tb) return;
  if (!attendanceLogs.length) {
    tb.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-secondary)">${esc(tr('noAtt', 'No attendance records yet.'))}</td></tr>`;
    return;
  }
  tb.innerHTML = attendanceLogs.map((l, i) => `
    <tr>
      <td>${esc(l.date)}</td>
      <td>${esc(l.empName)}</td>
      <td>${esc(l.checkIn || '-')}</td>
      <td>${esc(l.checkOut || '-')}</td>
      <td>${l.isLate ? `<span style="color:#f87171;font-weight:700;">${esc(tr('late', 'Late'))}</span>` : `<span style="color:#4ade80;font-weight:700;">${esc(tr('onTime', 'On Time'))}</span>`}</td>
      <td><button type="button" class="btn-icon btn-delete" onclick="deleteAttendanceLog(${i})"><i class="fas fa-trash"></i></button></td>
    </tr>
  `).join('');
}

function saveShiftConfig() {
  shiftConfig = {
    startTime: document.getElementById('shiftStartTime')?.value || '12:00',
    lateTime: document.getElementById('lateThresholdTime')?.value || '12:30'
  };
  saveData();
}

function getScanDefaultUrl() {
  return localStorage.getItem('office_scan_url') || (window.location.href.replace(/[^/]*$/, '') + 'scan.html');
}

function generateScanQr() {
  const inp = document.getElementById('scanPageUrlInput');
  const prev = document.getElementById('scanQrPreview');
  const url = String(inp?.value || getScanDefaultUrl()).trim();
  if (!url) return;
  localStorage.setItem('office_scan_url', url);
  if (prev) prev.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(url)}" alt="QR" style="width:180px;height:180px;border-radius:8px;"><div style="margin-top:8px;font-size:0.78rem;direction:ltr;word-break:break-all;">${esc(url)}</div>`;
}

function copyScanUrl() {
  const url = String(document.getElementById('scanPageUrlInput')?.value || getScanDefaultUrl()).trim();
  localStorage.setItem('office_scan_url', url);
  navigator.clipboard?.writeText?.(url).catch(() => {});
}

function printScanQr() {
  const prev = document.getElementById('scanQrPreview');
  if (prev && !prev.innerHTML.trim()) generateScanQr();
  const w = window.open('', '_blank', 'width=420,height=520');
  if (!w) { window.print(); return; }
  w.document.write(`<html dir="rtl" lang="ar"><body style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:Tahoma,sans-serif;"><div>${prev ? prev.innerHTML : ''}</div><script>window.onload=function(){window.print();};<\/script></body></html>`);
  w.document.close();
}

function changeScanQr() {
  const base = getScanDefaultUrl().split('?')[0];
  const nextUrl = `${base}?qr=${Date.now()}`;
  if (document.getElementById('scanPageUrlInput')) document.getElementById('scanPageUrlInput').value = nextUrl;
  localStorage.setItem('office_scan_url', nextUrl);
  generateScanQr();
}

function closeEmployeeForMonth(e) {
  if (e) e.preventDefault();
  const empName = document.getElementById('closingEmpSelect')?.value || employees[0]?.name || '';
  const month = document.getElementById('closingMonthSelect')?.value || currentYM();
  const notes = String(document.getElementById('closingNotesInput')?.value ?? '').trim();
  if (!empName) return;
  const emp = employees.find(x => x.name === empName) || { salary: 0, advances: 0, deductions: 0, commissions: 0 };
  const mTx = transactions.filter(x => x.salesRep === empName && String(x.date || '').startsWith(month) && x.status !== 'Rejected');
  const comm = (Number(emp.commissions || 0) || 0) + mTx.reduce((s, x) => s + (Number(x.commission || 0) || 0), 0);
  const cuts = (Number(emp.advances || 0) || 0) + (Number(emp.deductions || 0) || 0);
  const net = (Number(emp.salary || 0) || 0) + comm - cuts;
  monthlyClosings.unshift({ id: Date.now(), month, empName, txCount: mTx.length, baseSalary: emp.salary || 0, commissions: comm, deductionsAndAdv: cuts, netPayable: net, notes, status: 'Closed' });
  saveData();
  if (document.getElementById('closingNotesInput')) document.getElementById('closingNotesInput').value = '';
  renderMonthlyClosings();
}

function deleteMonthlyClosing(i) {
  if (i < 0 || i >= monthlyClosings.length) return;
  monthlyClosings.splice(i, 1);
  saveData();
  renderMonthlyClosings();
}

function renderMonthlyClosings() {
  const tb = document.getElementById('monthlyClosingsTable');
  if (!tb) return;
  if (!monthlyClosings.length) {
    tb.innerHTML = `<tr><td colspan="9" style="text-align:center;color:var(--text-secondary)">${esc(tr('noClosings', 'No monthly closings recorded yet.'))}</td></tr>`;
    return;
  }
  const cur = tr('egp', 'EGP');
  tb.innerHTML = monthlyClosings.map((c, i) => `
    <tr>
      <td>${esc(c.month)}</td>
      <td><b>${esc(c.empName)}</b></td>
      <td>${Number(c.txCount || 0)}</td>
      <td>${Number(c.baseSalary || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
      <td>${Number(c.commissions || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
      <td>${Number(c.deductionsAndAdv || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
      <td style="color:var(--emerald);font-weight:800;">${Number(c.netPayable || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${esc(cur)}</td>
      <td><span class="badge-closed">${esc(c.status || 'Closed')}</span></td>
      <td><button type="button" class="btn-icon btn-delete" onclick="deleteMonthlyClosing(${i})"><i class="fas fa-trash"></i></button></td>
    </tr>
  `).join('');
}

function renderAll() {
  populateSelects();
  renderSalesSidebar();
  renderStats();
  renderTransactions();
  renderCustomers();
  renderEmployees();
  renderAttendanceLogs();
  renderMonthlyClosings();
  if (document.getElementById('shiftStartTime')) document.getElementById('shiftStartTime').value = shiftConfig.startTime || '12:00';
  if (document.getElementById('lateThresholdTime')) document.getElementById('lateThresholdTime').value = shiftConfig.lateTime || '12:30';
  if (document.getElementById('closingMonthSelect') && !document.getElementById('closingMonthSelect').value) document.getElementById('closingMonthSelect').value = currentYM();
  if (document.getElementById('scanPageUrlInput') && !document.getElementById('scanPageUrlInput').value) document.getElementById('scanPageUrlInput').value = getScanDefaultUrl();
  if (document.getElementById('scanQrPreview')) generateScanQr();
}

document.addEventListener('DOMContentLoaded', () => {
  loadSalesData();
  renderAll();

  document.getElementById('transactionForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const idx = Number(document.getElementById('editIndex')?.value ?? -1);
    const salesRep = document.getElementById('salesSelect')?.value || '';
    const type = document.getElementById('typeSelect')?.value || 'Withdrawal / App';
    let provider = document.getElementById('appSelect')?.value || '';
    if (provider === '__custom__') {
      const cp = String(document.getElementById('customAppName')?.value ?? '').trim();
      if (cp) { provider = cp; if (!providersList.includes(cp)) providersList.push(cp); }
    }
    const amount = Number(document.getElementById('amountInput')?.value || 0) || 0;
    const rate = Number(document.getElementById('rateInput')?.value || 0) || 0;
    const status = document.getElementById('statusSelect')?.value || 'Pending';
    const day = todayYMD();
    const rec = {
      id: idx >= 0 && transactions[idx]?.id ? transactions[idx].id : Date.now(),
      salesRep, type, provider, amount, rate,
      commission: (amount * rate) / 100,
      payoutDate: plus14Days(day),
      status, date: day,
      dateTime: `${day} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    };
    if (idx >= 0 && transactions[idx]) transactions[idx] = rec;
    else transactions.unshift(rec);
    saveData();
    closeModal();
    renderTransactions();
    renderStats();
  });

  document.getElementById('amanForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const salesRep = document.getElementById('amanSalesSelect')?.value || '';
    const amount = Number(document.getElementById('amanAmountInput')?.value || 0) || 0;
    const rate = Number(document.getElementById('amanRateInput')?.value || 0) || 0;
    const status = document.getElementById('amanStatusSelect')?.value || 'Approved / Disbursed';
    const day = todayYMD();
    transactions.unshift({
      id: Date.now(), salesRep, type: 'Aman Financing', provider: 'Aman',
      amount, rate, commission: (amount * rate) / 100, payoutDate: plus14Days(day),
      status, date: day, dateTime: `${day} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    });
    saveData();
    closeAmanModal();
    renderTransactions();
    renderStats();
  });

  document.getElementById('customerForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = String(document.getElementById('customerName')?.value ?? '').trim();
    if (!name) return;
    customersList.unshift({
      id: Date.now(),
      name,
      phone: String(document.getElementById('customerPhone')?.value ?? '').trim(),
      assignedSales: document.getElementById('customerSalesSelect')?.value || '',
      nextFollowUp: document.getElementById('nextFollowUpDate')?.value || '',
      status: document.getElementById('customerStatusSelect')?.value || 'Hot Lead',
      notes: String(document.getElementById('customerNotes')?.value ?? '').trim()
    });
    saveData();
    closeCustomerModal();
    renderCustomers();
  });

  document.getElementById('empForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = String(document.getElementById('empName')?.value ?? '').trim();
    if (!name) return;
    const p = String(document.getElementById('empPassword')?.value ?? DEFAULT_EMP_PASS).trim() || DEFAULT_EMP_PASS;
    employees.push(normEmp({
      id: Date.now(),
      name,
      password: p,
      salary: Number(document.getElementById('empSalary')?.value || 0) || 0,
      vacationBalance: Number(document.getElementById('empVacationBalance')?.value ?? 21)
    }, employees.length));
    saveData();
    closeEmpModal();
    renderEmployees();
    populateSelects();
    renderSalesSidebar();
  });

  document.getElementById('passwordForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('passEmpId')?.value;
    const np = String(document.getElementById('newEmpPasswordInput')?.value ?? '').trim() || DEFAULT_EMP_PASS;
    const emp = employees.find(x => String(x.id) === String(id));
    if (!emp) return;
    emp.password = np;
    emp.pin = np;
    saveData();
    closePasswordModal();
    renderEmployees();
  });

  document.getElementById('vacationForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('vacationEmpId')?.value;
    const vt = document.getElementById('vacationType')?.value || 'balance';
    const days = Math.max(1, Number(document.getElementById('vacationDays')?.value || 1) || 1);
    const note = String(document.getElementById('vacationNote')?.value ?? '').trim() || 'Leave';
    const emp = employees.find(x => String(x.id) === String(id));
    if (!emp) return;
    emp.history.unshift({ type: vt === 'balance' ? 'Leave (Balance)' : 'Leave (Cut)', amount: `${days}d`, note, date: todayYMD() });
    if (vt === 'balance') emp.vacationBalance = Number(emp.vacationBalance ?? 21) - days;
    else emp.deductions = (Number(emp.deductions || 0) || 0) + ((Number(emp.salary || 0) / 30) * days);
    saveData();
    closeVacationModal();
    renderEmployees();
  });

  document.getElementById('actionForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('actionEmpId')?.value;
    const type = document.getElementById('actionType')?.value || 'advance';
    const amt = Number(document.getElementById('actionAmount')?.value || 0) || 0;
    const note = String(document.getElementById('actionNote')?.value ?? '').trim();
    const emp = employees.find(x => String(emp.id) === String(id));
    if (!emp || amt <= 0) return;
    emp.history.unshift({ type, amount: amt, note, date: todayYMD() });
    if (type === 'advance') emp.advances = (Number(emp.advances || 0) || 0) + amt;
    else if (type === 'deduction') emp.deductions = (Number(emp.deductions || 0) || 0) + amt;
    else if (type === 'commission') emp.commissions = (Number(emp.commissions || 0) || 0) + amt;
    saveData();
    closeActionModal();
    renderEmployees();
  });

  document.getElementById('manualAttendanceForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const empName = String(document.getElementById('attendanceEmpName')?.value ?? '').trim();
    if (!empName) return;
    const attType = document.getElementById('attendanceType')?.value || 'checkIn';
    const cTime = document.getElementById('attendanceCustomTime')?.value;
    const dt = cTime ? new Date(cTime) : new Date();
    const valid = isNaN(dt.getTime()) ? new Date() : dt;
    const dateStr = `${valid.getFullYear()}-${String(valid.getMonth() + 1).padStart(2, '0')}-${String(valid.getDate()).padStart(2, '0')}`;
    const timeStr = valid.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    const [lh, lm] = String(shiftConfig.lateTime || '12:30').split(':').map(Number);
    const isLate = attType === 'checkIn' && (valid.getHours() * 60 + valid.getMinutes()) > ((lh || 12) * 60 + (lm || 30));
    let log = attendanceLogs.find(x => x.empName === empName && x.date === dateStr);
    if (!log) { log = { id: Date.now(), empName, date: dateStr, checkIn: '-', checkOut: '-', isLate: false }; attendanceLogs.unshift(log); }
    if (attType === 'checkIn') { log.checkIn = timeStr; log.isLate = isLate; }
    else log.checkOut = timeStr;
    saveData();
    closeManualAttendanceModal();
    renderAttendanceLogs();
  });

  syncSheetDown();
  setInterval(syncSheetDown, 8000);
});
