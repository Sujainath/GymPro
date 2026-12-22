import writeXlsxFile from 'write-excel-file/browser';

const HEADER_STYLE = {
  backgroundColor: '#0C0D11',
  textColor: '#CCFF00',
  fontWeight: 'bold',
  fontSize: 11,
  alignVertical: 'center',
  height: 28,
  borderColor: '#1E293B',
  borderStyle: 'thin',
};

const TITLE_STYLE = {
  backgroundColor: '#050507',
  textColor: '#FFFFFF',
  fontWeight: 'bold',
  fontSize: 15,
  alignVertical: 'center',
  height: 36,
};

const SUBTITLE_STYLE = {
  backgroundColor: '#14161D',
  textColor: '#94A3B8',
  fontSize: 10,
  alignVertical: 'center',
  height: 22,
};

const CELL_STYLE = {
  fontSize: 10,
  alignVertical: 'center',
  height: 22,
  borderColor: '#E2E8F0',
  borderStyle: 'thin',
};

const ALT_ROW_BG = '#F8FAFC';

function cell(value, extra = {}) {
  const type = typeof value === 'number' ? Number : String;
  return { value, type, ...CELL_STYLE, ...extra };
}

export async function exportAdminExcelWorkbook(db) {
  const today = new Date().toISOString().slice(0, 10);
  const generatedLabel = `Generated on ${new Date().toLocaleString('en-IN')} • Currency: INR (₹)`;

  const totalMembers = db.members.length;
  const activeMembers = db.members.filter((m) => m.status === 'Active').length;
  const expiredMembers = db.members.filter((m) => m.status === 'Expired').length;
  const totalPaid = db.payments
    .filter((p) => p.status === 'Paid')
    .reduce((s, p) => s + Number(p.amount || 0), 0);
  const totalPending = db.payments
    .filter((p) => p.status === 'Pending')
    .reduce((s, p) => s + Number(p.amount || 0), 0);

  // Sheet 1: Executive Summary
  const summaryRows = [
    [{ value: 'KINETIX PERFORMANCE LAB — EXECUTIVE CLUB REPORT', type: String, columnSpan: 3, ...TITLE_STYLE }],
    [{ value: generatedLabel, type: String, columnSpan: 3, ...SUBTITLE_STYLE }],
    [],
    [
      { value: 'METRIC', type: String, ...HEADER_STYLE },
      { value: 'VALUE', type: String, ...HEADER_STYLE },
      { value: 'NOTES', type: String, ...HEADER_STYLE },
    ],
    [cell('Total Registered Members', { fontWeight: 'bold' }), cell(totalMembers, { align: 'right' }), cell('All member profiles in system')],
    [cell('Active Memberships', { fontWeight: 'bold', backgroundColor: ALT_ROW_BG }), cell(activeMembers, { align: 'right', backgroundColor: ALT_ROW_BG }), cell('Currently active club access', { backgroundColor: ALT_ROW_BG })],
    [cell('Expired Memberships', { fontWeight: 'bold' }), cell(expiredMembers, { align: 'right' }), cell('Requires renewal follow-up')],
    [cell('Collected Revenue (INR)', { fontWeight: 'bold', backgroundColor: ALT_ROW_BG }), cell(totalPaid, { format: '₹#,##0', align: 'right', backgroundColor: ALT_ROW_BG }), cell('Settled subscription & registration payments', { backgroundColor: ALT_ROW_BG })],
    [cell('Pending Receivables (INR)', { fontWeight: 'bold' }), cell(totalPending, { format: '₹#,##0', align: 'right' }), cell('Open renewal invoices')],
    [cell('Total Floor Check-Ins', { fontWeight: 'bold', backgroundColor: ALT_ROW_BG }), cell(db.attendance.length, { align: 'right', backgroundColor: ALT_ROW_BG }), cell('Recorded biometric visits', { backgroundColor: ALT_ROW_BG })],
    [cell('Website Enquiries / Leads', { fontWeight: 'bold' }), cell((db.websiteLeads || []).length, { align: 'right' }), cell('Protocol & club tour submissions')],
    [],
    [
      { value: 'PLAN TIER', type: String, ...HEADER_STYLE },
      { value: 'TARIFF (₹)', type: String, ...HEADER_STYLE },
      { value: 'ENROLLED MEMBERS', type: String, ...HEADER_STYLE },
    ],
    ...db.plans.map((p, idx) => {
      const bg = idx % 2 === 1 ? ALT_ROW_BG : '#FFFFFF';
      const count = db.members.filter((m) => m.planId === p.id).length;
      return [
        cell(p.name, { fontWeight: 'bold', backgroundColor: bg }),
        cell(Number(p.price || 0), { format: '₹#,##0', align: 'right', backgroundColor: bg }),
        cell(count, { align: 'right', backgroundColor: bg }),
      ];
    }),
  ];

  // Sheet 2: Member Activity
  const memberRows = [
    [{ value: 'KINETIX — MEMBER ACTIVITY & SUBSCRIPTION ROSTER', type: String, columnSpan: 9, ...TITLE_STYLE }],
    [{ value: generatedLabel, type: String, columnSpan: 9, ...SUBTITLE_STYLE }],
    [
      { value: 'Member Name', type: String, ...HEADER_STYLE },
      { value: 'Email', type: String, ...HEADER_STYLE },
      { value: 'Phone', type: String, ...HEADER_STYLE },
      { value: 'Plan', type: String, ...HEADER_STYLE },
      { value: 'Status', type: String, ...HEADER_STYLE },
      { value: 'Expiry Date', type: String, ...HEADER_STYLE },
      { value: 'Workouts', type: String, ...HEADER_STYLE },
      { value: 'Check-Ins', type: String, ...HEADER_STYLE },
      { value: 'Total Paid (₹)', type: String, ...HEADER_STYLE },
    ],
    ...db.members.map((m, idx) => {
      const bg = idx % 2 === 1 ? ALT_ROW_BG : '#FFFFFF';
      const plan = db.plans.find((p) => p.id === m.planId)?.name || 'Unassigned';
      const visits = db.attendance.filter((a) => a.memberId === m.id).length;
      const paid = db.payments
        .filter((p) => p.memberId === m.id && p.status === 'Paid')
        .reduce((s, p) => s + Number(p.amount || 0), 0);
      return [
        cell(m.name, { fontWeight: 'bold', backgroundColor: bg }),
        cell(m.email, { backgroundColor: bg }),
        cell(m.phone || '—', { backgroundColor: bg }),
        cell(plan, { backgroundColor: bg }),
        cell(m.status, { backgroundColor: bg }),
        cell(m.planExpiryDate, { align: 'center', backgroundColor: bg }),
        cell((m.completedWorkouts || []).length, { align: 'right', backgroundColor: bg }),
        cell(visits, { align: 'right', backgroundColor: bg }),
        cell(paid, { format: '₹#,##0', align: 'right', fontWeight: 'bold', backgroundColor: bg }),
      ];
    }),
    [
      cell('TOTAL', { fontWeight: 'bold', backgroundColor: '#E2E8F0', columnSpan: 8 }),
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      cell(totalPaid, { format: '₹#,##0', align: 'right', fontWeight: 'bold', backgroundColor: '#E2E8F0' }),
    ],
  ];

  // Sheet 3: Payment Ledger
  const paymentRows = [
    [{ value: 'KINETIX — OFFICIAL PAYMENT & REVENUE LEDGER', type: String, columnSpan: 7, ...TITLE_STYLE }],
    [{ value: generatedLabel, type: String, columnSpan: 7, ...SUBTITLE_STYLE }],
    [
      { value: 'Receipt #', type: String, ...HEADER_STYLE },
      { value: 'Member Name', type: String, ...HEADER_STYLE },
      { value: 'Subscription / Item', type: String, ...HEADER_STYLE },
      { value: 'Date', type: String, ...HEADER_STYLE },
      { value: 'Payment Method', type: String, ...HEADER_STYLE },
      { value: 'Amount (₹)', type: String, ...HEADER_STYLE },
      { value: 'Status', type: String, ...HEADER_STYLE },
    ],
    ...db.payments.map((p, idx) => {
      const bg = idx % 2 === 1 ? ALT_ROW_BG : '#FFFFFF';
      const mem = db.members.find((m) => m.id === p.memberId);
      return [
        cell(p.receiptNo, { fontWeight: 'bold', backgroundColor: bg }),
        cell(mem?.name || 'Member', { backgroundColor: bg }),
        cell(p.planName, { backgroundColor: bg }),
        cell(p.date, { align: 'center', backgroundColor: bg }),
        cell(p.method, { backgroundColor: bg }),
        cell(Number(p.amount || 0), { format: '₹#,##0', align: 'right', fontWeight: 'bold', backgroundColor: bg }),
        cell(p.status, { align: 'center', backgroundColor: bg }),
      ];
    }),
  ];

  // Sheet 4: Website Enquiries
  const leadRows = [
    [{ value: 'KINETIX — WEBSITE PROTOCOL & TOUR ENQUIRIES', type: String, columnSpan: 5, ...TITLE_STYLE }],
    [{ value: generatedLabel, type: String, columnSpan: 5, ...SUBTITLE_STYLE }],
    [
      { value: 'Applicant Name', type: String, ...HEADER_STYLE },
      { value: 'Mobile / Contact', type: String, ...HEADER_STYLE },
      { value: 'Protocol / Interest', type: String, ...HEADER_STYLE },
      { value: 'Submitted Date', type: String, ...HEADER_STYLE },
      { value: 'Status', type: String, ...HEADER_STYLE },
    ],
    ...(db.websiteLeads || []).map((l, idx) => {
      const bg = idx % 2 === 1 ? ALT_ROW_BG : '#FFFFFF';
      return [
        cell(l.name, { fontWeight: 'bold', backgroundColor: bg }),
        cell(l.mobile, { backgroundColor: bg }),
        cell(l.protocolOrPlan, { backgroundColor: bg }),
        cell(l.createdAt, { align: 'center', backgroundColor: bg }),
        cell(l.status, { align: 'center', backgroundColor: bg }),
      ];
    }),
  ];

  await writeXlsxFile(
    [
      {
        sheet: 'Executive Summary',
        data: summaryRows,
        columns: [{ width: 30 }, { width: 18 }, { width: 42 }],
        stickyRowsCount: 4,
      },
      {
        sheet: 'Member Activity',
        data: memberRows,
        columns: [
          { width: 22 },
          { width: 26 },
          { width: 18 },
          { width: 14 },
          { width: 14 },
          { width: 14 },
          { width: 12 },
          { width: 12 },
          { width: 16 },
        ],
        stickyRowsCount: 3,
      },
      {
        sheet: 'Payment Ledger',
        data: paymentRows,
        columns: [
          { width: 18 },
          { width: 22 },
          { width: 24 },
          { width: 14 },
          { width: 20 },
          { width: 16 },
          { width: 12 },
        ],
        stickyRowsCount: 3,
      },
      {
        sheet: 'Website Requests',
        data: leadRows,
        columns: [
          { width: 24 },
          { width: 22 },
          { width: 32 },
          { width: 16 },
          { width: 14 },
        ],
        stickyRowsCount: 3,
      },
    ],
    { fileName: `KINETIX-Executive-Report-${today}.xlsx` }
  );
}

export function buildInvoiceHtml(payment, member) {
  const total = Number(payment.amount || 0);
  const baseAmount = Math.round(total / 1.18);
  const gstAmount = total - baseAmount;
  const isPaid = payment.status === 'Paid';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>KINETIX Tax Invoice — ${payment.receiptNo}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
      background: #f1f5f9;
      color: #0f172a;
      padding: 32px 16px;
    }
    .sheet {
      max-width: 780px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(15, 23, 42, 0.12);
      border: 1px solid #e2e8f0;
    }
    .header {
      background: #07080c;
      color: #ffffff;
      padding: 32px 36px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 4px solid #ccff00;
    }
    .brand { display: flex; align-items: center; gap: 14px; }
    .logo {
      width: 46px; height: 46px; border-radius: 12px;
      background: #ccff00; color: #050507;
      font-weight: 900; font-size: 24px;
      display: flex; align-items: center; justify-content: center;
    }
    .brand-title { font-size: 20px; font-weight: 800; letter-spacing: 0.14em; }
    .brand-sub { font-size: 11px; color: #ccff00; letter-spacing: 0.2em; margin-top: 2px; }
    .meta-right { text-align: right; }
    .doc-type { font-size: 11px; letter-spacing: 0.2em; color: #94a3b8; text-transform: uppercase; }
    .receipt-no { font-size: 20px; font-weight: 800; margin-top: 4px; color: #ccff00; font-family: monospace; }
    .body { padding: 34px 36px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 28px; }
    .label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: #64748b; font-weight: 700; margin-bottom: 6px; }
    .val-strong { font-size: 16px; font-weight: 700; color: #0f172a; }
    .val-muted { font-size: 13px; color: #475569; margin-top: 3px; line-height: 1.5; }
    .badge {
      display: inline-block; padding: 4px 12px; border-radius: 999px;
      font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase;
      background: ${isPaid ? '#ecfccb' : '#ffedd5'};
      color: ${isPaid ? '#3f6212' : '#c2410c'};
      border: 1px solid ${isPaid ? '#bef264' : '#fdba74'};
    }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th {
      text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;
      color: #475569; background: #f8fafc; padding: 12px 14px; border-bottom: 2px solid #e2e8f0;
    }
    td { padding: 14px; font-size: 14px; border-bottom: 1px solid #f1f5f9; }
    .num { text-align: right; font-variant-numeric: tabular-nums; font-weight: 600; }
    .totals { margin-top: 22px; margin-left: auto; max-width: 310px; }
    .tot-row { display: flex; justify-content: space-between; padding: 7px 0; font-size: 13px; color: #475569; }
    .tot-grand {
      display: flex; justify-content: space-between; padding: 14px 16px; margin-top: 8px;
      background: #07080c; color: #ffffff; border-radius: 10px; font-size: 17px; font-weight: 800;
    }
    .tot-grand span:last-child { color: #ccff00; }
    .footer {
      background: #f8fafc; padding: 20px 36px; border-top: 1px solid #e2e8f0;
      display: flex; justify-content: space-between; align-items: center;
      font-size: 11px; color: #64748b;
    }
    @media print {
      body { background: #ffffff; padding: 0; }
      .sheet { box-shadow: none; border: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div class="brand">
        <div class="logo">K</div>
        <div>
          <div class="brand-title">KINETIX</div>
          <div class="brand-sub">PERFORMANCE & BIOMECHANICS LAB</div>
        </div>
      </div>
      <div class="meta-right">
        <div class="doc-type">Official Tax Invoice / Receipt</div>
        <div class="receipt-no">${payment.receiptNo}</div>
      </div>
    </div>
    <div class="body">
      <div class="grid-2">
        <div>
          <div class="label">Billed To Member</div>
          <div class="val-strong">${member?.name || 'KINETIX Athlete'}</div>
          <div class="val-muted">
            ${member?.email || ''}<br/>
            ${member?.phone || ''}<br/>
            ${member?.planExpiryDate ? `Valid Through: ${member.planExpiryDate}` : ''}
          </div>
        </div>
        <div style="text-align:right">
          <div class="label">Transaction Details</div>
          <div><span class="badge">${payment.status}</span></div>
          <div class="val-muted" style="margin-top:8px">
            <strong>Date:</strong> ${payment.date}<br/>
            <strong>Method:</strong> ${payment.method}<br/>
            <strong>Club GSTIN:</strong> 27AAACK9942L1Z8
          </div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Subscription / Service Description</th>
            <th class="num">SAC Code</th>
            <th class="num">Taxable (₹)</th>
            <th class="num">Total (₹)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>KINETIX ${payment.planName} Membership</strong><br/>
              <span style="font-size:12px;color:#64748b">Biometric club access, 25-exercise 3D lab & recovery privileges</span>
            </td>
            <td class="num">999723</td>
            <td class="num">₹${baseAmount.toLocaleString('en-IN')}</td>
            <td class="num">₹${total.toLocaleString('en-IN')}</td>
          </tr>
        </tbody>
      </table>

      <div class="totals">
        <div class="tot-row"><span>Base Subscription Fee</span><span>₹${baseAmount.toLocaleString('en-IN')}</span></div>
        <div class="tot-row"><span>CGST (9%) + SGST (9%)</span><span>₹${gstAmount.toLocaleString('en-IN')}</span></div>
        <div class="tot-grand"><span>TOTAL PAID</span><span>₹${total.toLocaleString('en-IN')}</span></div>
      </div>
    </div>
    <div class="footer">
      <span>KINETIX Athletics Pvt. Ltd. • Flagship Performance Sanctuary</span>
      <span>Computer-generated receipt — valid without signature</span>
    </div>
  </div>
</body>
</html>`;
}

export function printInvoicePdf(payment, member) {
  const html = buildInvoiceHtml(payment, member);
  const win = window.open('', '_blank', 'width=860,height=900');
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
}

export function downloadInvoiceHtml(payment, member) {
  const html = buildInvoiceHtml(payment, member);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `KINETIX-Receipt-${payment.receiptNo}.html`;
  a.click();
  URL.revokeObjectURL(url);
}

export function printExecutiveReportPdf(db) {
  const today = new Date().toISOString().slice(0, 10);
  const totalPaid = db.payments
    .filter((p) => p.status === 'Paid')
    .reduce((s, p) => s + Number(p.amount || 0), 0);
  const activeCount = db.members.filter((m) => m.status === 'Active').length;

  const memberRowsHtml = db.members
    .map((m) => {
      const plan = db.plans.find((p) => p.id === m.planId)?.name || 'None';
      const visits = db.attendance.filter((a) => a.memberId === m.id).length;
      const paid = db.payments
        .filter((p) => p.memberId === m.id && p.status === 'Paid')
        .reduce((s, p) => s + Number(p.amount || 0), 0);
      return `<tr>
        <td><strong>${m.name}</strong><br/><span style="font-size:11px;color:#64748b">${m.email}</span></td>
        <td>${plan}</td>
        <td>${m.status}</td>
        <td>${m.planExpiryDate}</td>
        <td style="text-align:right">${visits}</td>
        <td style="text-align:right"><strong>₹${paid.toLocaleString('en-IN')}</strong></td>
      </tr>`;
    })
    .join('');

  const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>KINETIX Executive Report — ${today}</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; color: #0f172a; padding: 28px; }
    .top { display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #0f172a; padding-bottom:16px; margin-bottom:22px; }
    .kpis { display:grid; grid-template-columns: repeat(4, 1fr); gap:12px; margin-bottom:24px; }
    .kpi { border:1px solid #cbd5e1; border-radius:10px; padding:12px; background:#f8fafc; }
    .kpi .lbl { font-size:10px; text-transform:uppercase; color:#64748b; font-weight:700; }
    .kpi .val { font-size:20px; font-weight:800; margin-top:4px; }
    table { width:100%; border-collapse:collapse; font-size:13px; }
    th { text-align:left; background:#0f172a; color:#ccff00; padding:10px 12px; font-size:11px; text-transform:uppercase; }
    td { padding:10px 12px; border-bottom:1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="top">
    <div>
      <div style="font-size:22px;font-weight:900;letter-spacing:0.12em">KINETIX PERFORMANCE LAB</div>
      <div style="font-size:12px;color:#475569">Executive Club Operations & Revenue Report</div>
    </div>
    <div style="text-align:right;font-size:12px;color:#475569">Generated: ${today}</div>
  </div>
  <div class="kpis">
    <div class="kpi"><div class="lbl">Total Members</div><div class="val">${db.members.length}</div></div>
    <div class="kpi"><div class="lbl">Active Members</div><div class="val">${activeCount}</div></div>
    <div class="kpi"><div class="lbl">Collected Revenue</div><div class="val">₹${totalPaid.toLocaleString('en-IN')}</div></div>
    <div class="kpi"><div class="lbl">Check-Ins Logged</div><div class="val">${db.attendance.length}</div></div>
  </div>
  <table>
    <thead>
      <tr><th>Member</th><th>Plan</th><th>Status</th><th>Expiry</th><th style="text-align:right">Visits</th><th style="text-align:right">Paid (₹)</th></tr>
    </thead>
    <tbody>${memberRowsHtml}</tbody>
  </table>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=940,height=850');
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
}
