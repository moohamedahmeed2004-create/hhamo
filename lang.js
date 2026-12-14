const I18N = {
  en: {
    brandTitle: 'Office Desk',
    navDashboard: 'Dashboard',
    navEmployees: 'Employees & Payroll',
    navAttendance: 'Attendance & Closing',
    navLogout: 'Logout',

    // Dashboard (index.html)
    pageTitle: 'Financial Control & Client CRM',
    pageSubtitle: 'Live operations, commissions, payout dates, and client pipeline',
    btnAddWithdrawal: 'Add Withdrawal / App',
    btnAman: 'Aman Financing',
    btnCalc: 'Installment Calc',
    btnAttendance: 'Attendance',
    btnAddClient: 'Add Client',
    btnExportExcel: 'Export Excel',
    searchPlaceholder: 'Quick search client name or phone...',
    statTodayVolume: "Today's Volume",
    statMonthVolume: 'Monthly Volume',
    statTodayDeals: "Today's Deals",
    statMonthDeals: 'Monthly Deals',
    txTableTitle: 'Transactions & Merchant Payout Tracker (+14 Days)',
    colSales: 'Sales Rep',
    colType: 'Type',
    colProvider: 'App / Entity',
    colAmount: 'Amount',
    colRate: 'Rate',
    colCommission: 'Commission',
    colPayout: 'Merchant Payout',
    colStatus: 'Status',
    colDateTime: 'Date & Time',
    colActions: 'Actions',
    attTableTitle: 'Daily Attendance Log',
    btnLogEntry: 'Log Entry',
    colDate: 'Date',
    colEmployee: 'Employee',
    colCheckIn: 'Check-In',
    colCheckOut: 'Check-Out',
    colAction: 'Action',
    clientsTableTitle: 'Client Database & Follow-Ups',
    btnExportClients: 'Export Clients',
    colClientName: 'Client Name',
    colPhone: 'Phone',
    colAssignedSales: 'Assigned Sales',
    colFollowUp: 'Next Follow-Up',
    colNotes: 'Notes',
    salesTeamTitle: 'Sales Team',
    modalTxTitle: 'New Withdrawal / App',
    modalTxSub: 'Select transaction type, pick or add a provider name, and review live commission.',
    lblSalesRep: 'Sales Representative:',
    lblTxType: 'Transaction Type:',
    optWithdrawal: 'Withdrawal / App',
    optFunding: 'Funding',
    lblAppProvider: 'App / Provider Name:',
    lblFundingProvider: 'Funding Provider / Entity:',
    lblNewProvider: 'New Provider / App Name:',
    phNewProvider: 'Enter new name (e.g. Tru, Forsa, Blnk)...',
    btnAddInline: 'Add',
    lblAmountEgp: 'Amount (EGP):',
    lblRatePct: 'Commission Rate (%):',
    lblReqStatus: 'Request Status:',
    optPending: 'Pending Review',
    optApproved: 'Approved / Disbursed',
    optRejected: 'Rejected',
    lblCalcCommission: 'Calculated Commission:',
    btnSaveTx: 'Save Transaction',

    // Employees (employees.html)
    empPageTitle: 'Payroll, Leaves & Financial Adjustments',
    empPageSubtitle: 'Manage salaries, commissions, advances, deductions, and leave balances',
    btnMonthlyClosing: 'Monthly Closing',
    btnAddEmployee: 'Add Employee',
    colBaseSalary: 'Base Salary',
    colLeaveBalance: 'Leave Balance',
    colAdvances: 'Advances',
    colDeductions: 'Deductions',
    colCommissions: 'Commissions',
    colNetPayable: 'Net Payable',
    modalLeaveTitle: 'Record Employee Leave',
    lblLeaveType: 'Leave Calculation Type:',
    optLeaveBalance: 'Deduct from Leave Balance (No Salary Cut)',
    optLeaveDeduction: 'Deduct Day Value from Salary',
    lblLeaveDays: 'Number of Days:',
    lblReasonNotes: 'Reason / Notes:',
    phLeaveNotes: 'Annual leave, personal reason...',
    btnSaveLeave: 'Save Leave',
    modalAdjTitle: 'Record Adjustment',
    phReason: 'Reason...',
    btnSaveAdj: 'Save Adjustment',
    modalHistoryTitle: 'Employee History',
    modalAddEmpTitle: 'Add New Employee',
    lblEmpName: 'Employee Name:',
    phEmpName: 'Full name',
    lblBaseSalary: 'Base Salary (EGP):',
    lblDefaultLeave: 'Default Leave Balance (Days):',
    btnSaveEmp: 'Save Employee',

    // Attendance & Closing (attendance.html)
    attPageTitle: 'Monthly Attendance & Operations Report',
    attPageSubtitle: 'Filter by employee and month/year to review attendance, late deductions, and commissions',
    shiftSettingsTitle: 'Shift & Late Deduction Settings',
    lblShiftStart: 'Official Shift Start:',
    lblLateCutoff: 'Late Cutoff Time:',
    btnSaveSchedule: 'Save Schedule',
    lblSelectEmp: 'Select Employee:',
    lblSelectMonth: 'Select Month & Year:',
    statAttDays: 'Attendance Days',
    statLateDays: 'Late Days',
    statLateCuts: 'Late Deductions',
    statCommEarned: 'Commissions Earned',
    repOpsTitle: 'Operations & Deals in Selected Month',
    colTypeRep: 'Type & Rep',
    repAttDetailsTitle: 'Attendance Details in Selected Month',
    colDateEmp: 'Date & Employee',
    closingSecTitle: 'Monthly Closing by Employee',
    closingSecSub: 'Close each employee monthly production and payout snapshot without wiping or deleting historical data.',
    lblEmpToClose: 'Employee to Close:',
    lblClosingMonth: 'Closing Month:',
    lblClosingNotes: 'Closing Notes:',
    phClosingNotes: 'Optional note...',
    btnCloseEmpMonth: 'Close Employee Month',
    lblFilterMonth: 'Filter Closings by Month:',
    btnShowAllMonths: 'Show All Months',
    colMonth: 'Month',
    colDealsVol: 'Deals & Volume',
    colAdvCuts: 'Advances & Cuts',
    colStatusNotes: 'Status & Notes',
    allAttTitle: 'All Attendance Logs',
    btnManualAtt: 'Manual Attendance',
    modalAttTitle: 'Manual Attendance',
    lblActionType: 'Action Type:',
    optCheckIn: 'Check-In',
    optCheckOut: 'Check-Out',
    lblDateTimeOpt: 'Date & Time (optional):',
    btnSaveEntry: 'Save Entry',

    // Common dynamic labels
    egp: 'EGP',
    days: 'Days',
    allEmployees: 'All Employees',
    closedBadge: 'Closed',
    noTx: 'No transactions recorded yet.',
    noAtt: 'No attendance records yet.',
    noClients: 'No customers added yet.',
    noClosings: 'No monthly closings recorded yet.',
    onTime: 'On Time',
    late: 'Late'
  },
  ar: {
    brandTitle: 'نظام المكتب',
    navDashboard: 'الرئيسية',
    navEmployees: 'الموظفين والرواتب',
    navAttendance: 'الحضور وتقفيل الشهر',
    navLogout: 'تسجيل الخروج',

    // Dashboard (index.html)
    pageTitle: 'لوحة التحكم المالية وقاعدة العملاء',
    pageSubtitle: 'متابعة العمليات والعمولات ومواعيد قبض التاجر والعملاء',
    btnAddWithdrawal: 'إضافة سحبة / أبليكشن',
    btnAman: 'تمويل أمان',
    btnCalc: 'حاسبة الأقساط',
    btnAttendance: 'الحضور',
    btnAddClient: 'إضافة عميل',
    btnExportExcel: 'تصدير إكسيل',
    searchPlaceholder: 'بحث سريع عن اسم العميل أو رقمه...',
    statTodayVolume: 'مبلغ اليوم',
    statMonthVolume: 'مبلغ الشهر',
    statTodayDeals: 'عمليات اليوم',
    statMonthDeals: 'عمليات الشهر',
    txTableTitle: 'سجل المعاملات ومواعيد قبض التاجر (+14 يوم)',
    colSales: 'السيلز',
    colType: 'نوع الحركة',
    colProvider: 'التطبيق / الجهة',
    colAmount: 'المبلغ',
    colRate: 'النسبة',
    colCommission: 'العمولة',
    colPayout: 'قبض التاجر',
    colStatus: 'الحالة',
    colDateTime: 'التاريخ والوقت',
    colActions: 'إجراءات',
    attTableTitle: 'سجل الحضور اليومي',
    btnLogEntry: 'تسجيل حضور',
    colDate: 'التاريخ',
    colEmployee: 'الموظف',
    colCheckIn: 'وقت الحضور',
    colCheckOut: 'وقت الخروج',
    colAction: 'إجراء',
    clientsTableTitle: 'قاعدة بيانات العملاء والمتابعات',
    btnExportClients: 'تصدير العملاء',
    colClientName: 'اسم العميل',
    colPhone: 'رقم الهاتف',
    colAssignedSales: 'السيلز المتابع',
    colFollowUp: 'المتابعة القادمة',
    colNotes: 'ملاحظات',
    salesTeamTitle: 'فريق السيلز',
    modalTxTitle: 'إضافة سحبة / أبليكشن',
    modalTxSub: 'اختر نوع الحركة، واختر أو أضف اسم جهة أو تطبيق جديد، وشاهد العمولة فوراً.',
    lblSalesRep: 'مسؤول المبيعات (السيلز):',
    lblTxType: 'نوع المعاملة:',
    optWithdrawal: 'سحبة / أبليكشن',
    optFunding: 'تمويل',
    lblAppProvider: 'اسم التطبيق / الجهة:',
    lblFundingProvider: 'جهة التمويل:',
    lblNewProvider: 'اسم تطبيق أو جهة جديدة:',
    phNewProvider: 'اكتب الاسم الجديد (مثال: Tru، Forsa، Blnk)...',
    btnAddInline: 'إضافة',
    lblAmountEgp: 'المبلغ (ج.م):',
    lblRatePct: 'نسبة العمولة (%):',
    lblReqStatus: 'حالة الطلب:',
    optPending: 'قيد المراجعة',
    optApproved: 'تم الصرف / مقبول',
    optRejected: 'مرفوض',
    lblCalcCommission: 'العمولة المحسوبة:',
    btnSaveTx: 'حفظ العملية',

    // Employees (employees.html)
    empPageTitle: 'الرواتب والإجازات والتسويات المالية',
    empPageSubtitle: 'إدارة الرواتب والعمولات والسلف والخصومات وأرصدة الإجازات',
    btnMonthlyClosing: 'تقفيل الشهر',
    btnAddEmployee: 'إضافة موظف',
    colBaseSalary: 'الراتب الأساسي',
    colLeaveBalance: 'رصيد الإجازات',
    colAdvances: 'السلف',
    colDeductions: 'الخصومات',
    colCommissions: 'العمولات',
    colNetPayable: 'صافي المستحق',
    modalLeaveTitle: 'تسجيل إجازة للموظف',
    lblLeaveType: 'نوع حساب الإجازة:',
    optLeaveBalance: 'خصم من رصيد الإجازات (بدون خصم من الراتب)',
    optLeaveDeduction: 'خصم قيمة اليوم من الراتب',
    lblLeaveDays: 'عدد الأيام:',
    lblReasonNotes: 'السبب / ملاحظات:',
    phLeaveNotes: 'إجازة سنوية، ظرف خاص...',
    btnSaveLeave: 'حفظ الإجازة',
    modalAdjTitle: 'تسجيل تسوية مالية',
    phReason: 'السبب...',
    btnSaveAdj: 'حفظ التسوية',
    modalHistoryTitle: 'سجل الموظف',
    modalAddEmpTitle: 'إضافة موظف جديد',
    lblEmpName: 'اسم الموظف:',
    phEmpName: 'الاسم الكامل',
    lblBaseSalary: 'الراتب الأساسي (ج.م):',
    lblDefaultLeave: 'رصيد الإجازات الافتراضي (يوم):',
    btnSaveEmp: 'حفظ الموظف',

    // Attendance & Closing (attendance.html)
    attPageTitle: 'تقرير الحضور والعمليات الشهري',
    attPageSubtitle: 'اختر الموظف والشهر والسنة لمراجعة الحضور وخصم التأخير والعمولات',
    shiftSettingsTitle: 'إعدادات مواعيد الشيفت وخصم التأخير',
    lblShiftStart: 'بداية الشيفت الرسمية:',
    lblLateCutoff: 'حد التأخير المسموح:',
    btnSaveSchedule: 'حفظ المواعيد',
    lblSelectEmp: 'اختر الموظف:',
    lblSelectMonth: 'اختر الشهر والسنة:',
    statAttDays: 'أيام الحضور',
    statLateDays: 'أيام التأخير',
    statLateCuts: 'خصومات التأخير',
    statCommEarned: 'إجمالي العمولات',
    repOpsTitle: 'عمليات وصفقات الشهر المختار',
    colTypeRep: 'النوع والسيلز',
    repAttDetailsTitle: 'تفاصيل الحضور خلال الشهر المختار',
    colDateEmp: 'التاريخ والموظف',
    closingSecTitle: 'تقفيل الشهر لكل موظف',
    closingSecSub: 'قفل حساب وإنتاج كل موظف حسب الشهر والسنة مع الاحتفاظ بجميع السجلات التاريخية دون حذف.',
    lblEmpToClose: 'الموظف المراد تقفيله:',
    lblClosingMonth: 'شهر التقفيل:',
    lblClosingNotes: 'ملاحظات التقفيل:',
    phClosingNotes: 'ملاحظة اختيارية...',
    btnCloseEmpMonth: 'تقفيل شهر الموظف',
    lblFilterMonth: 'فلترة التقفيلات بالشهر:',
    btnShowAllMonths: 'عرض كل الشهور',
    colMonth: 'الشهر',
    colDealsVol: 'العمليات والحجم',
    colAdvCuts: 'السلف والخصومات',
    colStatusNotes: 'الحالة والملاحظات',
    allAttTitle: 'كل سجلات الحضور',
    btnManualAtt: 'تسجيل حضور يدوي',
    modalAttTitle: 'تسجيل حضور يدوي',
    lblActionType: 'نوع الحركة:',
    optCheckIn: 'تسجيل حضور',
    optCheckOut: 'تسجيل انصراف',
    lblDateTimeOpt: 'التاريخ والوقت (اختياري):',
    btnSaveEntry: 'حفظ السجل',

    // Common dynamic labels
    egp: 'ج.م',
    days: 'يوم',
    allEmployees: 'كل الموظفين',
    closedBadge: 'مقفل',
    noTx: 'لا توجد معاملات مسجلة حتى الآن.',
    noAtt: 'لا توجد سجلات حضور حتى الآن.',
    noClients: 'لا يوجد عملاء مسجلون حتى الآن.',
    noClosings: 'لا توجد تقفيلات شهرية مسجلة حتى الآن.',
    onTime: 'في الميعاد',
    late: 'متأخر'
  }
};

function getCurrentLang() {
  return localStorage.getItem('office_lang') === 'ar' ? 'ar' : 'en';
}

function t(key) {
  const lang = getCurrentLang();
  return (I18N[lang] && I18N[lang][key]) || (I18N.en[key]) || key;
}

function applyLanguage(lang) {
  const safeLang = lang === 'ar' ? 'ar' : 'en';
  localStorage.setItem('office_lang', safeLang);

  document.documentElement.lang = safeLang;
  document.documentElement.dir = safeLang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = safeLang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (I18N[safeLang][k]) {
      el.textContent = I18N[safeLang][k];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.getAttribute('data-i18n-placeholder');
    if (I18N[safeLang][k]) {
      el.placeholder = I18N[safeLang][k];
    }
  });

  const btn = document.getElementById('langToggleBtn');
  if (btn) {
    btn.innerHTML = `<i class="fas fa-language" style="color:var(--gold)"></i> ${safeLang === 'ar' ? 'EN' : 'عربي'}`;
  }

  if (typeof loadSalesData === 'function') loadSalesData();
  if (typeof renderProvidersDropdown === 'function') renderProvidersDropdown();
  if (typeof renderTransactions === 'function') renderTransactions();
  if (typeof renderStats === 'function') renderStats();
  if (typeof renderAttendanceLogs === 'function') renderAttendanceLogs();
  if (typeof renderCustomers === 'function') renderCustomers();
  if (typeof renderEmployees === 'function') renderEmployees();
  if (typeof generateMonthlyReport === 'function') generateMonthlyReport();
  if (typeof renderMonthlyClosings === 'function') renderMonthlyClosings();
}

function toggleLanguage() {
  const next = getCurrentLang() === 'ar' ? 'en' : 'ar';
  applyLanguage(next);
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(getCurrentLang());
});