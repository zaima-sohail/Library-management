async function loadDashboard() {
  try {
    const response = await fetch('/dashboard');
    const data = await response.json();

    // Cards (use data-stat attributes)
    const totalBooksEl = document.querySelector('[data-stat="total-books"]');
    const studentsEl = document.querySelector('[data-stat="students"]');
    const issuedEl = document.querySelector('[data-stat="issued"]');
    const overdueEl = document.querySelector('[data-stat="overdue"]');
    const returnedEl = document.querySelector('[data-stat="returned"]');
    const fineEl = document.querySelector('[data-stat="fine"]');

    if (totalBooksEl) totalBooksEl.textContent = data.totalBooks ?? '--';
    if (studentsEl) studentsEl.textContent = data.totalStudents ?? '--';
    if (issuedEl) issuedEl.textContent = data.issuedBooks ?? '--';
    if (overdueEl) overdueEl.textContent = data.overdueBooks ?? '--';

    if (returnedEl) returnedEl.textContent = data.returnedBooks ?? '--';
    if (fineEl) {
      if (typeof data.totalFine === 'number') fineEl.textContent = `Rs. ${data.totalFine}`;
      else fineEl.textContent = data.totalFine ?? '--';
    }
  } catch (e) {
    console.error('Dashboard load error:', e);
  }
}

function attachSearch() {
  const search = document.getElementById('adminSearch');
  if (!search) return;

  search.addEventListener('input', (e) => {
    const q = (e.target.value || '').trim().toLowerCase();
    const searchable = document.querySelectorAll('.sidebar-links h4, .actions-row .action-btn');
    searchable.forEach((node) => {
      const text = (node.textContent || '').toLowerCase();
      node.style.display = !q || text.includes(q) ? '' : 'none';
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
  attachSearch();
  loadDashboard();
});

