const ADMIN_LOGIN = 'admin';
const ADMIN_PASS = 'admin123';

function handleAdminLogin(e) {
  e.preventDefault();
  const loginVal = document.getElementById('admin-login-input').value.trim();
  const passVal = document.getElementById('admin-password-input').value;

  if (loginVal === ADMIN_LOGIN && passVal === ADMIN_PASS) {
    sessionStorage.setItem('travelgo_admin_auth', 'true');
    showDashboard();
  } else {
    document.getElementById('login-error').classList.remove('hidden');
  }
}

function logoutAdmin() {
  sessionStorage.removeItem('travelgo_admin_auth');
  location.reload();
}

function showDashboard() {
  document.getElementById('admin-login-screen').classList.add('hidden');
  document.getElementById('admin-dashboard').classList.remove('hidden');
  renderAdminPanel();
  lucide.createIcons();
}

function getTours() {
  return JSON.parse(localStorage.getItem('travelgo_tours_v3') || '[]');
}

function getBookings() {
  return JSON.parse(localStorage.getItem('travelgo_bookings_v3') || '[]');
}

function saveBookings(list) {
  localStorage.setItem('travelgo_bookings_v3', JSON.stringify(list));
}

function renderAdminPanel() {
  const bookings = getBookings();
  const tours = getTours();

  const confirmedBookings = bookings.filter(b => b.status === 'confirmed');
  const pendingCount = bookings.filter(b => b.status === 'pending_verification').length;

  const totalRev = confirmedBookings.reduce((sum, b) => sum + Number(b.totalPrice), 0);
  const totalComm = confirmedBookings.reduce((sum, b) => sum + Number(b.commission), 0);

  document.getElementById('kpi-revenue').textContent = '$' + totalRev.toLocaleString('en-US');
  document.getElementById('kpi-commission').textContent = '$' + totalComm.toLocaleString('en-US');
  document.getElementById('kpi-pending').textContent = pendingCount;
  document.getElementById('kpi-tours').textContent = tours.length;

  // Bronlar va cheklar jadvali
  const tbody = document.getElementById('admin-bookings-tbody');
  tbody.innerHTML = bookings.length
    ? bookings.map((b, idx) => {
        const isConfirmed = b.status === 'confirmed';
        const isCancelled = b.status === 'cancelled';

        let statusBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">Chek kutilmoqda</span>`;
        if (isConfirmed) {
          statusBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">✓ Tasdiqlangan</span>`;
        } else if (isCancelled) {
          statusBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700">✕ Bekor qilingan</span>`;
        }

        return `
          <tr class="hover:bg-slate-50 ${isCancelled ? 'bg-red-50/30' : ''}">
            <td class="py-3.5 px-4 font-bold text-blue-600">${b.code}</td>
            <td class="py-3.5 px-4">
              <div class="font-bold text-slate-800">${b.user}</div>
              <div class="text-xs text-slate-400">${b.phone} • ${b.passport}</div>
            </td>
            <td class="py-3.5 px-4">
              <div class="font-semibold text-slate-800">${b.tourTitle}</div>
              <div class="text-xs text-slate-500">${b.checkIn} (${b.guests} kishi)</div>
              ${isCancelled && b.cancelReason ? `<div class="text-[11px] text-red-600 font-semibold mt-0.5">Sabab: ${b.cancelReason}</div>` : ''}
            </td>
            <td class="py-3.5 px-4 font-bold text-slate-900">$${b.totalPrice}</td>
            <td class="py-3.5 px-4">
              ${b.receiptImage
                ? `<button type="button" onclick="openReceiptModal(${idx})" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold">
                    🖼️ Chekni ko'rish
                   </button>`
                : '<span class="text-xs text-slate-400">Chek yo‘q</span>'
              }
            </td>
            <td class="py-3.5 px-4">${statusBadge}</td>
            <td class="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
              ${!isConfirmed && !isCancelled
                ? `<button type="button" onclick="confirmBookingAdmin(${idx})" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm">
                    ✓ Tasdiqlash
                   </button>`
                : ''
              }
              ${!isCancelled
                ? `<button type="button" onclick="cancelBookingAdmin(${idx})" class="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-sm transition">
                    ✕ Bekor qilish
                   </button>`
                : `<span class="text-xs text-red-600 font-bold">Bekor qilingan</span>`
              }
            </td>
          </tr>
        `;
      }).join('')
    : `<tr><td colspan="7" class="py-8 text-center text-slate-400">Hozircha bronlar kelib tushmagan.</td></tr>`;

  // Mavjud turpaketlar ro'yxati
  const toursContainer = document.getElementById('admin-tours-list');
  toursContainer.innerHTML = tours.map(t => `
    <div class="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3 bg-slate-50/50">
      <div class="flex gap-3 items-center">
        <img src="${t.image}" class="w-16 h-16 rounded-lg object-cover shrink-0 border border-slate-200" />
        <div class="min-w-0">
          <div class="font-bold text-sm text-slate-900 truncate">${t.title}</div>
          <div class="text-xs text-slate-500">${t.city} • <span class="font-bold text-blue-600">$${t.price}</span> • ${t.meal}</div>
          <div class="text-[11px] text-slate-400 mt-0.5">📷 ${(t.gallery && t.gallery.length) || 1} ta rasm</div>
        </div>
      </div>
      <div class="flex items-center gap-2 pt-2 border-t border-slate-200">
        <button type="button" onclick="openTourFormModal(${t.id})" class="flex-1 py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition">
          ✏️ Tahrirlash
        </button>
        <button type="button" onclick="deleteTour(${t.id})" class="py-1.5 px-3 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition">
          O'chirish
        </button>
      </div>
    </div>
  `).join('');
}

// Chek rasmini kattalashtirib ko'rsatish va shu yerdan tasdiqlash yoki bekor qilish
function openReceiptModal(idx) {
  const bookings = getBookings();
  const b = bookings[idx];
  if (!b) return;

  document.getElementById('receipt-modal-title').textContent = `Chek: ${b.code} (${b.user} — $${b.totalPrice})`;
  document.getElementById('admin-receipt-full-img').src = b.receiptImage;

  const actions = document.getElementById('admin-receipt-actions');
  if (b.status !== 'cancelled') {
    actions.innerHTML = `
      ${b.status !== 'confirmed'
        ? `<button type="button" onclick="confirmBookingAdmin(${idx}); closeModal('admin-receipt-modal');" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl">
            ✓ Chek to'g'ri, tasdiqlash
           </button>`
        : ''
      }
      <button type="button" onclick="cancelBookingAdmin(${idx}); closeModal('admin-receipt-modal');" class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl">
        ✕ Bronni bekor qilish
      </button>
      <button type="button" onclick="closeModal('admin-receipt-modal')" class="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl">
        Yopish
      </button>
    `;
  } else {
    actions.innerHTML = `<button type="button" onclick="closeModal('admin-receipt-modal')" class="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl">Yopish</button>`;
  }

  document.getElementById('admin-receipt-modal').classList.remove('hidden');
}

function confirmBookingAdmin(idx) {
  const bookings = getBookings();
  bookings[idx].status = 'confirmed';
  bookings[idx].cancelReason = '';
  saveBookings(bookings);
  renderAdminPanel();
}

function cancelBookingAdmin(idx) {
  const bookings = getBookings();
  if (!bookings[idx]) return;

  const reason = prompt(`"${bookings[idx].code}" bronini bekor qilish sababini kiriting (masalan: To'lov cheki tasdiqlanmadi):`);
  if (reason === null) return;

  bookings[idx].status = 'cancelled';
  bookings[idx].cancelReason = reason.trim() || 'Administrator tomonidan bekor qilindi';
  saveBookings(bookings);
  renderAdminPanel();
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function openTourFormModal(tourId = null) {
  const modalTitle = document.getElementById('tour-form-modal-title');
  const editIdInput = document.getElementById('edit-tour-id');

  if (tourId) {
    const tour = getTours().find(t => Number(t.id) === Number(tourId));
    if (!tour) return;

    modalTitle.textContent = 'Turpaketni tahrirlash: ' + tour.title;
    editIdInput.value = tour.id;
    document.getElementById('tour-title-input').value = tour.title;
    document.getElementById('tour-city-input').value = tour.city;
    document.getElementById('tour-type-input').value = tour.type;
    document.getElementById('tour-price-input').value = tour.price;
    document.getElementById('tour-meal-input').value = tour.meal;
    document.getElementById('tour-duration-input').value = tour.duration || '7 kun / 6 tun';

    document.getElementById('tour-desc-uz').value = (tour.description && tour.description.uz) || '';
    document.getElementById('tour-desc-ru').value = (tour.description && tour.description.ru) || '';
    document.getElementById('tour-desc-en').value = (tour.description && tour.description.en) || '';

    document.getElementById('tour-main-img').value = tour.image;
    const extras = (tour.gallery && tour.gallery.length > 1) ? tour.gallery.slice(1).join(', ') : '';
    document.getElementById('tour-extra-imgs').value = extras;
  } else {
    modalTitle.textContent = "Yangi turpaket qo'shish";
    editIdInput.value = '';
    document.getElementById('tour-title-input').value = '';
    document.getElementById('tour-price-input').value = 650;
    document.getElementById('tour-duration-input').value = '7 kun / 6 tun';
    document.getElementById('tour-desc-uz').value = '';
    document.getElementById('tour-desc-ru').value = '';
    document.getElementById('tour-desc-en').value = '';
    document.getElementById('tour-main-img').value = 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80';
    document.getElementById('tour-extra-imgs').value = '';
  }

  document.getElementById('tour-form-modal').classList.remove('hidden');
  lucide.createIcons();
}

function saveTourForm(e) {
  e.preventDefault();
  const editId = document.getElementById('edit-tour-id').value;
  const city = document.getElementById('tour-city-input').value;
  const countryMap = {
    'Antaliya': { uz: 'Turkiya', ru: 'Турция', en: 'Turkey' },
    'Dubay': { uz: 'BAA', ru: 'ОАЭ', en: 'UAE' },
    'Samarqand': { uz: "O'zbekiston", ru: 'Узбекистан', en: 'Uzbekistan' },
    'Sharm-al-Shayx': { uz: 'Misr', ru: 'Египет', en: 'Egypt' }
  };

  const mainImg = document.getElementById('tour-main-img').value.trim();
  const extraRaw = document.getElementById('tour-extra-imgs').value.trim();
  const extraList = extraRaw ? extraRaw.split(',').map(s => s.trim()).filter(Boolean) : [];
  const fullGallery = [mainImg, ...extraList];

  const tours = getTours();
  const tourPayload = {
    id: editId ? Number(editId) : Date.now(),
    city: city,
    country: countryMap[city],
    title: document.getElementById('tour-title-input').value.trim(),
    type: document.getElementById('tour-type-input').value,
    stars: 5,
    rating: 5.0,
    price: Number(document.getElementById('tour-price-input').value),
    meal: document.getElementById('tour-meal-input').value,
    duration: document.getElementById('tour-duration-input').value.trim(),
    image: mainImg,
    gallery: fullGallery,
    description: {
      uz: document.getElementById('tour-desc-uz').value.trim(),
      ru: document.getElementById('tour-desc-ru').value.trim(),
      en: document.getElementById('tour-desc-en').value.trim()
    },
    features: {
      uz: ['Aviachipta (borish-kelish)', 'VIP transfer', 'Tibbiy sug‘urta'],
      ru: ['Авиаперелет туда-обратно', 'VIP трансфер', 'Мед. страховка'],
      en: ['Round-trip flight', 'VIP transfer', 'Travel insurance']
    }
  };

  if (editId) {
    const idx = tours.findIndex(t => Number(t.id) === Number(editId));
    if (idx !== -1) tours[idx] = tourPayload;
  } else {
    tours.unshift(tourPayload);
  }

  localStorage.setItem('travelgo_tours_v3', JSON.stringify(tours));
  closeModal('tour-form-modal');
  renderAdminPanel();
}

function deleteTour(tourId) {
  const tours = getTours().filter(t => Number(t.id) !== Number(tourId));
  localStorage.setItem('travelgo_tours_v3', JSON.stringify(tours));
  renderAdminPanel();
}

document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  if (sessionStorage.getItem('travelgo_admin_auth') === 'true') {
    showDashboard();
  }
});