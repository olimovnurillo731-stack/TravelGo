const EXCHANGE_RATE = 12850;
let currentCurrency = 'USD';
let currentLang = localStorage.getItem('travelgo_lang') || 'uz';
let selectedTour = null;
let pendingTourIdAfterAuth = null;
let uploadedReceiptBase64 = '';

// =========================================================================
// 1. 3 TILLI LUG'AT (O'zbek, Русский, English)
// =========================================================================
const i18n = {
  uz: {
    nav_bookings: 'Mening bronlarim',
    btn_login: 'Kirish',
    btn_logout: 'Chiqish',
    hero_badge: "Onlayn bron, chek tasdig'i va elektron vaucher",
    hero_title: 'Orzuingizdagi sayohatni vositachilarsiz band qiling',
    hero_subtitle: "Yashirin to'lovlarsiz aniq narxlar, chek orqali tezkor tasdiqlash va real sayohatchilar baholari.",
    filter_dest_label: 'Qayerga borasiz?',
    opt_all_dest: "Barcha yo'nalishlar",
    filter_type_label: 'Xizmat turi',
    opt_all_types: 'Barcha turlar',
    opt_package: 'Turpaket (Avia + Mehmonxona)',
    opt_hotel: 'Mehmonxona',
    opt_tour: 'Ichki turizm',
    filter_price_label: 'Maksimal byudjet',
    opt_unlimited: 'Cheklanmagan',
    btn_search: 'Qidirish',
    catalog_title: 'Ommabop turlar va mehmonxonalar',
    catalog_subtitle: "Batafsil ma'lumot va qo'shimcha rasmlarni ko'rish uchun \"Batafsil ma'lumot\" tugmasini bosing",
    sort_label: 'Saralash:',
    sort_popular: "Reyting bo'yicha",
    sort_asc: 'Arzonroq narxlar',
    sort_desc: 'Qimmatroq narxlar',
    per_person: '1 kishi uchun',
    btn_view_details: "Batafsil ma'lumot",
    auth_modal_title: "Ro'yxatdan o'tish / Kirish",
    auth_required_notice: "Turpaket ichiga kirish, qo'shimcha rasmlarni ko'rish va bron qilish uchun avval ro'yxatdan o'ting!",
    tab_register: "Ro'yxatdan o'tish",
    tab_login: 'Kirish',
    label_fullname: 'Ism va Familiya',
    label_phone: 'Telefon raqam',
    label_password: 'Parol',
    btn_register_submit: "Ro'yxatdan o'tish va ichiga kirish",
    btn_login_submit: 'Tizimga kirish',
    detail_about_title: "Turpaket haqida batafsil ma'lumot",
    detail_included_title: 'Narx ichiga nimalar kiradi?',
    price_per_person: '1 kishi uchun yakuniy narx',
    lbl_duration: 'Davomiyligi:',
    lbl_meal: 'Ovqatlanish:',
    lbl_stars: 'Toifa:',
    btn_book_now: 'Bron qilish',
    reviews_title: 'Sayohatchilar izohlari',
    verified_only_badge: '✓ Faqat tasdiqlangan mijozlar izohi',
    review_locked_msg: 'Izoh qoldirish uchun ushbu turpaketni sotib olgan va to‘lovingiz admin tomonidan tasdiqlangan bo‘lishi kerak.',
    review_placeholder: 'Sayohat haqida taassurotlaringizni yozing...',
    btn_send_review: 'Izoh qoldirish',
    lbl_checkin: 'Uchish sanasi',
    lbl_checkout: 'Qaytish sanasi',
    lbl_guests: 'Mehmonlar soni',
    lbl_pass_name: 'Sayohatchi (Lotincha)',
    lbl_passport: 'Pasport seriya/raqam',
    lbl_card_info: "To'lov uchun karta raqami (Payme / Click / Uzum):",
    lbl_total_pay: "Jami to'lov:",
    lbl_upload_receipt: "To'lov cheki rasmini yuklang (Skrinshot / Foto) *",
    receipt_attached_ok: '✓ Chek rasmi yuklandi',
    receipt_wait_hint: "Yuborgandan so'ng admin tasdiqlashini kuting.",
    btn_send_receipt: "To'lov chekini yuborish",
    pending_title: "To'lov chekingiz qabul qilindi!",
    pending_desc: "Administrator chekni tekshirib tasdiqlaganidan so'ng, «Mening bronlarim» bo'limida elektron vaucheringiz avtomatik ochiladi.",
    status_pending: '⏳ Admin tasdiqlashi kutilmoqda',
    status_confirmed: '✓ Tasdiqlangan',
    status_cancelled: '✕ Bekor qilingan',
    btn_open_voucher: 'Vaucherni ochish',
    btn_cancel_booking: 'Bekor qilish',
    confirm_cancel_prompt: 'Ushbu bronni bekor qilmoqchimisiz? Sababini yozing (ixtiyoriy):'
  },
  ru: {
    nav_bookings: 'Мои брони',
    btn_login: 'Войти',
    btn_logout: 'Выйти',
    hero_badge: 'Онлайн-бронь, проверка чека и электронный ваучер',
    hero_title: 'Бронируйте путешествие мечты без посредников',
    hero_subtitle: 'Честные цены без скрытых комиссий, подтверждение по чеку и отзывы реальных туристов.',
    filter_dest_label: 'Куда поедете?',
    opt_all_dest: 'Все направления',
    filter_type_label: 'Тип услуги',
    opt_all_types: 'Все типы',
    opt_package: 'Турпакет (Авиа + Отель)',
    opt_hotel: 'Отель',
    opt_tour: 'Внутренний туризм',
    filter_price_label: 'Макс. бюджет',
    opt_unlimited: 'Не ограничен',
    btn_search: 'Найти',
    catalog_title: 'Популярные туры и отели',
    catalog_subtitle: 'Нажмите «Подробнее», чтобы открыть программу тура и дополнительные фотографии',
    sort_label: 'Сортировка:',
    sort_popular: 'По рейтингу',
    sort_asc: 'Сначала дешевле',
    sort_desc: 'Сначала дороже',
    per_person: 'за 1 человека',
    btn_view_details: 'Подробнее',
    auth_modal_title: 'Регистрация / Вход',
    auth_required_notice: 'Зарегистрируйтесь или войдите, чтобы открыть полную информацию о туре и забронировать!',
    tab_register: 'Регистрация',
    tab_login: 'Вход',
    label_fullname: 'Имя и Фамилия',
    label_phone: 'Номер телефона',
    label_password: 'Пароль',
    btn_register_submit: 'Зарегистрироваться и войти в тур',
    btn_login_submit: 'Войти в систему',
    detail_about_title: 'Подробное описание турпакета',
    detail_included_title: 'Что входит в стоимость?',
    price_per_person: 'Итоговая цена за 1 чел.',
    lbl_duration: 'Длительность:',
    lbl_meal: 'Питание:',
    lbl_stars: 'Категория:',
    btn_book_now: 'Забронировать',
    reviews_title: 'Отзывы путешественников',
    verified_only_badge: '✓ Отзывы только подтвержденных покупателей',
    review_locked_msg: 'Оставить отзыв могут только клиенты, чья оплата подтверждена администратором.',
    review_placeholder: 'Поделитесь впечатлениями о поездке...',
    btn_send_review: 'Отправить отзыв',
    lbl_checkin: 'Дата вылета',
    lbl_checkout: 'Дата возврата',
    lbl_guests: 'Кол-во гостей',
    lbl_pass_name: 'Турист (Латиницей)',
    lbl_passport: 'Серия/номер паспорта',
    lbl_card_info: 'Карта для оплаты (Payme / Click / Uzum):',
    lbl_total_pay: 'Итого к оплате:',
    lbl_upload_receipt: 'Загрузите фото/скриншот чека об оплате *',
    receipt_attached_ok: '✓ Фото чека загружено',
    receipt_wait_hint: 'После отправки ожидайте подтверждения администратора.',
    btn_send_receipt: 'Отправить чек об оплате',
    pending_title: 'Ваш чек об оплате принят!',
    pending_desc: 'После проверки и подтверждения администратором в разделе «Мои брони» откроется ваш электронный ваучер.',
    status_pending: '⏳ Ожидает подтверждения админа',
    status_confirmed: '✓ Подтверждено',
    status_cancelled: '✕ Отменено',
    btn_open_voucher: 'Открыть ваучер',
    btn_cancel_booking: 'Отменить бронь',
    confirm_cancel_prompt: 'Вы уверены, что хотите отменить бронь? Укажите причину (необязательно):'
  },
  en: {
    nav_bookings: 'My Bookings',
    btn_login: 'Sign In',
    btn_logout: 'Logout',
    hero_badge: 'Online booking, receipt verification & instant e-voucher',
    hero_title: 'Book your dream trip without middlemen',
    hero_subtitle: 'Transparent final prices, receipt-based verification, and verified traveler reviews.',
    filter_dest_label: 'Where to?',
    opt_all_dest: 'All destinations',
    filter_type_label: 'Service type',
    opt_all_types: 'All types',
    opt_package: 'Tour Package (Flight + Hotel)',
    opt_hotel: 'Hotel Only',
    opt_tour: 'Domestic Tour',
    filter_price_label: 'Max budget',
    opt_unlimited: 'Unlimited',
    btn_search: 'Search',
    catalog_title: 'Popular Tours & Hotels',
    catalog_subtitle: 'Click "More Details" to view full itinerary, extra photos, and booking options',
    sort_label: 'Sort by:',
    sort_popular: 'Top Rated',
    sort_asc: 'Price: Low to High',
    sort_desc: 'Price: High to Low',
    per_person: 'per person',
    btn_view_details: 'More Details',
    auth_modal_title: 'Sign Up / Sign In',
    auth_required_notice: 'Please register or sign in first to view full tour details and book!',
    tab_register: 'Register',
    tab_login: 'Sign In',
    label_fullname: 'Full Name',
    label_phone: 'Phone Number',
    label_password: 'Password',
    btn_register_submit: 'Register & Open Tour',
    btn_login_submit: 'Sign In',
    detail_about_title: 'Detailed Package Information',
    detail_included_title: 'What is included?',
    price_per_person: 'Final price per person',
    lbl_duration: 'Duration:',
    lbl_meal: 'Meal plan:',
    lbl_stars: 'Category:',
    btn_book_now: 'Book Now',
    reviews_title: 'Traveler Reviews',
    verified_only_badge: '✓ Verified buyers only',
    review_locked_msg: 'Only travelers whose payment is confirmed by the admin can leave a review.',
    review_placeholder: 'Write your experience about this trip...',
    btn_send_review: 'Submit Review',
    lbl_checkin: 'Check-in Date',
    lbl_checkout: 'Check-out Date',
    lbl_guests: 'Guests',
    lbl_pass_name: 'Traveler (Latin)',
    lbl_passport: 'Passport Number',
    lbl_card_info: 'Card number for payment (Payme / Click / Uzum):',
    lbl_total_pay: 'Total Amount:',
    lbl_upload_receipt: 'Upload payment receipt photo/screenshot *',
    receipt_attached_ok: '✓ Receipt image attached',
    receipt_wait_hint: 'After sending, please wait for admin confirmation.',
    btn_send_receipt: 'Send Payment Receipt',
    pending_title: 'Payment receipt received!',
    pending_desc: 'Once the administrator verifies your receipt, your electronic voucher will become available in "My Bookings".',
    status_pending: '⏳ Waiting for admin approval',
    status_confirmed: '✓ Confirmed',
    status_cancelled: '✕ Cancelled',
    btn_open_voucher: 'Open Voucher',
    btn_cancel_booking: 'Cancel Booking',
    confirm_cancel_prompt: 'Are you sure you want to cancel this booking? Enter reason (optional):'
  }
};

function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key]) || i18n.uz[key] || key;
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('travelgo_lang', lang);

  ['uz', 'ru', 'en'].forEach(l => {
    const btn = document.getElementById(`lang-${l}`);
    if (btn) {
      btn.className = l === lang
        ? 'px-2.5 py-1 rounded-lg bg-white text-blue-600 shadow-sm transition'
        : 'px-2.5 py-1 rounded-lg text-slate-600 hover:text-slate-900 transition';
    }
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  renderAuthHeader();
  applyFilters();
}

// =========================================================================
// 2. BAZA FUNKSIYALARI
// =========================================================================
const defaultTours = [
  {
    id: 1,
    city: 'Antaliya',
    country: { uz: 'Turkiya', ru: 'Турция', en: 'Turkey' },
    title: 'Titanic Deluxe Lara 5*',
    type: 'package',
    stars: 5,
    rating: 4.9,
    price: 780,
    meal: 'UAI',
    duration: '7 kun / 6 tun',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80'
    ],
    description: {
      uz: "Toshkent — Antaliya to'g'ridan-to'g'ri charter reysi, aeroportdan VIP transfer, 24/7 Ultra All Inclusive ovqatlanish va xususiy plyaj.",
      ru: "Прямой чартерный рейс Ташкент — Анталья, VIP-трансфер из аэропорта, питание Ultra All Inclusive 24/7 и собственный пляж.",
      en: "Direct charter flight Tashkent — Antalya, VIP airport transfer, 24/7 Ultra All Inclusive dining, and private sandy beach."
    },
    features: {
      uz: ['Avia chipta (borish-kelish)', 'VIP guruh transferi', 'Tibbiy sug‘urta ($30,000)', 'UAI 24/7 ovqatlanish'],
      ru: ['Авиабилеты туда-обратно', 'VIP групповой трансфер', 'Мед. страховка ($30,000)', 'Питание UAI 24/7'],
      en: ['Round-trip flight tickets', 'VIP airport transfer', 'Medical insurance ($30,000)', 'UAI 24/7 dining']
    }
  },
  {
    id: 2,
    city: 'Dubay',
    country: { uz: 'BAA', ru: 'ОАЭ', en: 'UAE' },
    title: 'Address Dubai Marina 5*',
    type: 'package',
    stars: 5,
    rating: 4.8,
    price: 890,
    meal: 'BB',
    duration: '5 kun / 4 tun',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80'
    ],
    description: {
      uz: "Dubai Marina markazida joylashgan hashamatli mehmonxona, Marina Mall savdo markaziga chiqish, panoramali basseyn va aviachipta.",
      ru: "Роскошный отель в центре Dubai Marina с выходом в Marina Mall, панорамным бассейном и авиаперелетом.",
      en: "Luxury hotel in Dubai Marina with direct access to Marina Mall, infinity pool, and round-trip flights."
    },
    features: {
      uz: ['Uzbekistan Airways reysi', 'Shved stoli nonushta', 'Aeroport transferi', 'Bepul Wi-Fi va basseyn'],
      ru: ['Рейс Uzbekistan Airways', 'Завтрак шведский стол', 'Трансфер из аэропорта', 'Бесплатный Wi-Fi и бассейн'],
      en: ['Uzbekistan Airways flight', 'Buffet breakfast', 'Airport transfer', 'Free Wi-Fi & infinity pool']
    }
  },
  {
    id: 3,
    city: 'Samarqand',
    country: { uz: "O'zbekiston", ru: 'Узбекистан', en: 'Uzbekistan' },
    title: 'Silk Road Samarkand — Lia! by Minyoun',
    type: 'tour',
    stars: 5,
    rating: 4.9,
    price: 185,
    meal: 'BB',
    duration: '3 kun / 2 tun',
    image: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=900&q=80'
    ],
    description: {
      uz: "Afrosiyob tezyurar poyezdi chiptalari, Silk Road Samarkand majmuasi, Boqiy Shahar va Registon maydoni bo'ylab gid xizmati.",
      ru: "Билеты на поезд Афросиаб, проживание в комплексе Silk Road Samarkand, экскурсии с гидом по Вечному Городу и Регистану.",
      en: "Afrosiyob high-speed train tickets, Silk Road Samarkand resort stay, and guided tours of Eternal City and Registan."
    },
    features: {
      uz: ['Afrosiyob poyezd chiptasi', 'Professional gid ekskursiyasi', 'Vokzaldan kutib olish', '2 kunlik nonushta'],
      ru: ['Билеты на поезд Афросиаб', 'Экскурсия с гидом', 'Встреча на вокзале', '2 завтрака в отеле'],
      en: ['Afrosiyob train tickets', 'Professional tour guide', 'Station pick-up', '2 daily breakfasts']
    }
  }
];

function getTours() {
  const saved = localStorage.getItem('travelgo_tours_v3');
  if (!saved) {
    localStorage.setItem('travelgo_tours_v3', JSON.stringify(defaultTours));
    return defaultTours;
  }
  return JSON.parse(saved);
}

function getBookings() {
  return JSON.parse(localStorage.getItem('travelgo_bookings_v3') || '[]');
}

function saveBookings(list) {
  localStorage.setItem('travelgo_bookings_v3', JSON.stringify(list));
}

function getReviews() {
  return JSON.parse(localStorage.getItem('travelgo_reviews_v3') || '[]');
}

// =========================================================================
// 3. AUTH (Ro'yxatdan o'tish va kirish)
// =========================================================================
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('travelgo_current_user') || 'null');
}

function getUsersDB() {
  return JSON.parse(localStorage.getItem('travelgo_users_db') || '[]');
}

function renderAuthHeader() {
  const area = document.getElementById('auth-header-area');
  const user = getCurrentUser();
  if (user) {
    area.innerHTML = `
      <div class="flex items-center gap-2 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl">
        <span class="text-xs font-extrabold text-blue-800">${user.name.split(' ')[0]}</span>
        <button type="button" onclick="logoutUser()" class="text-[11px] font-bold text-red-600 hover:underline">${t('btn_logout')}</button>
      </div>
    `;
  } else {
    area.innerHTML = `
      <button type="button" onclick="openAuthModal(null)" class="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition">
        ${t('btn_login')}
      </button>
    `;
  }
}

function openAuthModal(tourIdToOpenAfter = null) {
  pendingTourIdAfterAuth = tourIdToOpenAfter;
  const alertBox = document.getElementById('auth-alert-msg');
  if (tourIdToOpenAfter) {
    alertBox.textContent = t('auth_required_notice');
    alertBox.classList.remove('hidden');
  } else {
    alertBox.classList.add('hidden');
  }
  document.getElementById('auth-modal').classList.remove('hidden');
  lucide.createIcons();
}

function switchAuthTab(tab) {
  const regForm = document.getElementById('register-form');
  const logForm = document.getElementById('login-form');
  const tabReg = document.getElementById('tab-register');
  const tabLog = document.getElementById('tab-login');

  if (tab === 'register') {
    regForm.classList.remove('hidden');
    logForm.classList.add('hidden');
    tabReg.className = 'py-2 rounded-lg bg-white text-blue-600 shadow-sm';
    tabLog.className = 'py-2 rounded-lg text-slate-600';
  } else {
    regForm.classList.add('hidden');
    logForm.classList.remove('hidden');
    tabLog.className = 'py-2 rounded-lg bg-white text-blue-600 shadow-sm';
    tabReg.className = 'py-2 rounded-lg text-slate-600';
  }
}

function handleRegister(e) {
  e.preventDefault();
  const userObj = {
    name: document.getElementById('reg-name').value.trim(),
    phone: document.getElementById('reg-phone').value.trim(),
    email: document.getElementById('reg-email').value.trim().toLowerCase(),
    pass: document.getElementById('reg-pass').value
  };

  const users = getUsersDB();
  users.push(userObj);
  localStorage.setItem('travelgo_users_db', JSON.stringify(users));
  localStorage.setItem('travelgo_current_user', JSON.stringify(userObj));

  closeModal('auth-modal');
  renderAuthHeader();
  updateMyBookingsBadge();

  if (pendingTourIdAfterAuth) {
    const id = pendingTourIdAfterAuth;
    pendingTourIdAfterAuth = null;
    renderTourDetailContent(id);
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pass = document.getElementById('login-pass').value;
  const found = getUsersDB().find(u => u.email === email && u.pass === pass);

  if (!found) {
    const err = document.getElementById('user-login-error');
    err.textContent = 'Email yoki parol noto‘g‘ri!';
    err.classList.remove('hidden');
    return;
  }

  localStorage.setItem('travelgo_current_user', JSON.stringify(found));
  closeModal('auth-modal');
  renderAuthHeader();
  updateMyBookingsBadge();

  if (pendingTourIdAfterAuth) {
    const id = pendingTourIdAfterAuth;
    pendingTourIdAfterAuth = null;
    renderTourDetailContent(id);
  }
}

function logoutUser() {
  localStorage.removeItem('travelgo_current_user');
  renderAuthHeader();
  updateMyBookingsBadge();
}

// =========================================================================
// 4. KATALOG VA BATAFSIL MA'LUMOT
// =========================================================================
function formatMoney(usdAmount) {
  if (currentCurrency === 'USD') return '$' + Number(usdAmount).toLocaleString('en-US');
  return Math.round(Number(usdAmount) * EXCHANGE_RATE).toLocaleString('ru-RU') + " so'm";
}

function toggleCurrency() {
  currentCurrency = currentCurrency === 'USD' ? 'UZS' : 'USD';
  document.getElementById('currency-btn').textContent = currentCurrency === 'USD' ? 'USD ($)' : 'UZS (so‘m)';
  applyFilters();
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function applyFilters() {
  const dest = document.getElementById('filter-destination').value;
  const type = document.getElementById('filter-type').value;
  const maxPrice = document.getElementById('filter-price').value;
  const sortBy = document.getElementById('sort-by').value;

  let filtered = getTours().filter(item => {
    if (dest !== 'all' && item.city !== dest) return false;
    if (type !== 'all' && item.type !== type) return false;
    if (maxPrice !== 'all' && Number(item.price) > Number(maxPrice)) return false;
    return true;
  });

  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sortBy === 'popular') filtered.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById('tours-grid');
  grid.innerHTML = filtered.map(tour => {
    const countryName = typeof tour.country === 'object' ? tour.country[currentLang] : tour.country;
    const descText = typeof tour.description === 'object' ? tour.description[currentLang] : tour.description;
    return `
      <div class="tour-card bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl flex flex-col">
        <div class="relative h-52 overflow-hidden">
          <img src="${tour.image}" alt="${tour.title}" class="w-full h-full object-cover" />
          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/75 backdrop-blur text-white text-xs font-semibold">
            ${countryName}, ${tour.city}
          </div>
          <div class="absolute top-3 right-3 px-2 py-1 rounded-lg bg-white/95 text-amber-600 text-xs font-extrabold shadow">
            ★ ${tour.rating}
          </div>
          ${tour.gallery && tour.gallery.length > 1
            ? `<div class="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/65 text-white text-[11px] font-semibold">📷 ${tour.gallery.length}</div>`
            : ''
          }
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
              <span>${'★'.repeat(tour.stars || 5)} • ${tour.meal}</span>
              <span>${tour.duration}</span>
            </div>
            <h3 class="text-lg font-extrabold text-slate-900 mb-2">${tour.title}</h3>
            <p class="text-xs text-slate-500 line-clamp-2 mb-4">${descText}</p>
          </div>

          <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="block text-[11px] text-slate-400">${t('per_person')}</span>
              <span class="text-xl font-extrabold text-blue-600">${formatMoney(tour.price)}</span>
            </div>
            <button type="button" onclick="handleTourDetailsClick(${tour.id})" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition">
              ${t('btn_view_details')} →
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function handleTourDetailsClick(tourId) {
  const user = getCurrentUser();
  if (!user) {
    openAuthModal(tourId);
    return;
  }
  renderTourDetailContent(tourId);
}

function renderTourDetailContent(tourId) {
  selectedTour = getTours().find(t => Number(t.id) === Number(tourId));
  if (!selectedTour) return;

  const countryName = typeof selectedTour.country === 'object' ? selectedTour.country[currentLang] : selectedTour.country;
  const descText = typeof selectedTour.description === 'object' ? selectedTour.description[currentLang] : selectedTour.description;
  const features = (selectedTour.features && selectedTour.features[currentLang]) || ['Avia / Transfer', 'Hotel', 'Insurance'];

  document.getElementById('detail-location-badge').textContent = `${countryName} • ${selectedTour.city}`;
  document.getElementById('detail-title').textContent = selectedTour.title;
  document.getElementById('detail-rating-badge').textContent = `★ ${selectedTour.rating}`;
  document.getElementById('detail-full-desc').textContent = descText;
  document.getElementById('detail-price').textContent = formatMoney(selectedTour.price);
  document.getElementById('detail-duration').textContent = selectedTour.duration;
  document.getElementById('detail-meal').textContent = selectedTour.meal;
  document.getElementById('detail-stars').textContent = '★'.repeat(selectedTour.stars || 5);

  const photos = (selectedTour.gallery && selectedTour.gallery.length) ? selectedTour.gallery : [selectedTour.image];
  document.getElementById('detail-main-img').src = photos[0];

  document.getElementById('detail-thumbnails').innerHTML = photos.map((url, idx) => `
    <img src="${url}" onclick="changeGalleryPhoto('${url}', this)" class="gallery-thumb cursor-pointer h-16 sm:h-20 w-full object-cover rounded-xl border-2 ${idx === 0 ? 'border-blue-600' : 'border-transparent'} hover:opacity-90 transition" />
  `).join('');

  document.getElementById('detail-features-list').innerHTML = features.map(f => `
    <div class="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
      <span class="text-emerald-600 font-bold">✓</span> ${f}
    </div>
  `).join('');

  renderTourReviews(selectedTour.id);
  document.getElementById('tour-detail-modal').classList.remove('hidden');
  lucide.createIcons();
}

function changeGalleryPhoto(url, el) {
  document.getElementById('detail-main-img').src = url;
  document.querySelectorAll('.gallery-thumb').forEach(img => img.classList.replace('border-blue-600', 'border-transparent'));
  el.classList.replace('border-transparent', 'border-blue-600');
}

// =========================================================================
// 5. SHARHLAR (Faqat tasdiqlangan mijoz izoh yoza oladi)
// =========================================================================
function renderTourReviews(tourId) {
  const user = getCurrentUser();
  const bookings = getBookings();
  const writeBox = document.getElementById('review-write-box');

  const isConfirmedBuyer = user && bookings.some(
    b => b.userEmail === user.email && Number(b.tourId) === Number(tourId) && b.status === 'confirmed'
  );

  if (isConfirmedBuyer) {
    writeBox.innerHTML = `
      <form onsubmit="submitVerifiedReview(event)" class="bg-blue-50/70 border border-blue-200 p-4 rounded-2xl space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-blue-900">${user.name} — ✓ Tasdiqlangan sayohatchi</span>
          <select id="review-rating" class="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-amber-600">
            <option value="5">★★★★★ (5)</option>
            <option value="4">★★★★☆ (4)</option>
            <option value="3">★★★☆☆ (3)</option>
          </select>
        </div>
        <textarea id="review-text" rows="2" required placeholder="${t('review_placeholder')}" class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
        <button type="submit" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition">
          ${t('btn_send_review')}
        </button>
      </form>
    `;
  } else {
    writeBox.innerHTML = `
      <div class="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
        <i data-lucide="lock" class="w-4 h-4 text-slate-400 shrink-0"></i>
        <span>${t('review_locked_msg')}</span>
      </div>
    `;
  }

  const tourReviews = getReviews().filter(r => Number(r.tourId) === Number(tourId));
  const listEl = document.getElementById('detail-reviews-list');
  listEl.innerHTML = tourReviews.length
    ? tourReviews.map(r => `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
          <div class="flex items-center justify-between font-bold text-slate-800 mb-1">
            <span>${r.author} <span class="text-emerald-600 font-semibold ml-1">✓ Verified</span></span>
            <span class="text-amber-500">${'★'.repeat(r.rating)}</span>
          </div>
          <p class="text-slate-600">${r.text}</p>
        </div>
      `).join('')
    : '<p class="text-xs text-slate-400">Hozircha izohlar mavjud emas.</p>';
}

function submitVerifiedReview(e) {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user || !selectedTour) return;

  const reviews = getReviews();
  reviews.unshift({
    tourId: selectedTour.id,
    userEmail: user.email,
    author: user.name,
    rating: Number(document.getElementById('review-rating').value),
    text: document.getElementById('review-text').value.trim()
  });
  localStorage.setItem('travelgo_reviews_v3', JSON.stringify(reviews));
  renderTourReviews(selectedTour.id);
}

// =========================================================================
// 6. TO'LOV CHEKINI YUKLASH, BRON QILISH VA BEKOR QILISH
// =========================================================================
function openCheckoutModal() {
  const user = getCurrentUser();
  if (!user || !selectedTour) return;

  uploadedReceiptBase64 = '';
  document.getElementById('receipt-file-input').value = '';
  document.getElementById('receipt-preview-box').classList.add('hidden');

  closeModal('tour-detail-modal');
  document.getElementById('checkout-tour-title').textContent = selectedTour.title;
  document.getElementById('book-checkin').value = '2026-12-20';
  document.getElementById('book-checkout').value = '2026-12-27';
  document.getElementById('book-fullname').value = user.name.toUpperCase();
  document.getElementById('book-phone').value = user.phone;

  updateTotalCalculation();
  document.getElementById('checkout-modal').classList.remove('hidden');
  lucide.createIcons();
}

function updateTotalCalculation() {
  if (!selectedTour) return;
  const guests = Number(document.getElementById('book-guests').value);
  document.getElementById('book-total-display').textContent = formatMoney(selectedTour.price * guests);
}

function previewReceiptFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement('canvas');
      const maxW = 600;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      uploadedReceiptBase64 = canvas.toDataURL('image/jpeg', 0.75);
      document.getElementById('receipt-preview-img').src = uploadedReceiptBase64;
      document.getElementById('receipt-preview-box').classList.remove('hidden');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function submitBooking(e) {
  e.preventDefault();
  if (!uploadedReceiptBase64) {
    alert("Iltimos, avval to'lov cheki rasmini yuklang!");
    return;
  }

  const user = getCurrentUser();
  const guests = Number(document.getElementById('book-guests').value);
  const total = selectedTour.price * guests;
  const newCode = 'TRV-2026-' + Math.floor(1000 + Math.random() * 9000);

  const newBooking = {
    code: newCode,
    tourId: selectedTour.id,
    userEmail: user.email,
    user: document.getElementById('book-fullname').value.toUpperCase(),
    passport: document.getElementById('book-passport').value.toUpperCase(),
    phone: document.getElementById('book-phone').value,
    tourTitle: selectedTour.title,
    checkIn: document.getElementById('book-checkin').value,
    checkOut: document.getElementById('book-checkout').value,
    guests: guests,
    totalPrice: total,
    commission: Number((total * 0.12).toFixed(2)),
    receiptImage: uploadedReceiptBase64,
    status: 'pending_verification',
    cancelReason: ''
  };

  const bookings = getBookings();
  bookings.unshift(newBooking);
  saveBookings(bookings);

  updateMyBookingsBadge();
  closeModal('checkout-modal');

  document.getElementById('pending-booking-code').textContent = newCode;
  document.getElementById('pending-modal').classList.remove('hidden');
  lucide.createIcons();
}

// Mijoz tomonidan bronni bekor qilish
function cancelMyBooking(code) {
  const reason = prompt(t('confirm_cancel_prompt'));
  if (reason === null) return; // foydalanuvchi "Cancel" tugmasini bossa

  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.code === code);
  if (idx !== -1) {
    bookings[idx].status = 'cancelled';
    bookings[idx].cancelReason = reason.trim() || 'Mijoz tomonidan bekor qilindi';
    saveBookings(bookings);
    updateMyBookingsBadge();
    openMyBookingsModal();
  }
}

function openMyBookingsModal() {
  const user = getCurrentUser();
  if (!user) {
    openAuthModal(null);
    return;
  }
  const userBookings = getBookings().filter(b => b.userEmail === user.email);
  const list = document.getElementById('my-bookings-list');

  if (userBookings.length === 0) {
    list.innerHTML = `<p class="text-sm text-slate-500 text-center py-6">Sizda hali bronlar yo'q.</p>`;
  } else {
    list.innerHTML = userBookings.map(b => {
      const isConfirmed = b.status === 'confirmed';
      const isCancelled = b.status === 'cancelled';

      let borderClass = 'border-amber-200 bg-amber-50/20';
      let badgeClass = 'bg-amber-100 text-amber-800';
      let badgeText = t('status_pending');

      if (isConfirmed) {
        borderClass = 'border-emerald-200 bg-emerald-50/20';
        badgeClass = 'bg-emerald-100 text-emerald-800';
        badgeText = t('status_confirmed');
      } else if (isCancelled) {
        borderClass = 'border-red-200 bg-red-50/20 opacity-80';
        badgeClass = 'bg-red-100 text-red-700';
        badgeText = t('status_cancelled');
      }

      return `
        <div class="p-4 rounded-xl border ${borderClass} flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="text-xs font-extrabold text-blue-600">${b.code}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${badgeClass}">
                ${badgeText}
              </span>
            </div>
            <div class="font-bold text-slate-900 text-sm">${b.tourTitle}</div>
            <div class="text-xs text-slate-500 mt-0.5">${b.checkIn} → ${b.checkOut} • ${formatMoney(b.totalPrice)}</div>
            ${isCancelled && b.cancelReason ? `<div class="text-[11px] text-red-600 mt-1">Sabab: ${b.cancelReason}</div>` : ''}
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            ${isConfirmed
              ? `
                <button type="button" onclick="closeModal('my-bookings-modal'); renderTourDetailContent(${b.tourId});" class="px-3 py-2 rounded-xl bg-amber-50 text-amber-700 text-xs font-bold hover:bg-amber-100">
                  ★ Izoh
                </button>
                <button type="button" onclick="openVoucherByCode('${b.code}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow">
                  📄 ${t('btn_open_voucher')}
                </button>
              `
              : ''
            }
            ${!isCancelled
              ? `
                <button type="button" onclick="cancelMyBooking('${b.code}')" class="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition">
                  ✕ ${t('btn_cancel_booking')}
                </button>
              `
              : ''
            }
          </div>
        </div>
      `;
    }).join('');
  }
  document.getElementById('my-bookings-modal').classList.remove('hidden');
}

function openVoucherByCode(code) {
  const booking = getBookings().find(b => b.code === code && b.status === 'confirmed');
  if (!booking) return;

  document.getElementById('v-code').textContent = booking.code;
  document.getElementById('v-tour').textContent = booking.tourTitle;
  document.getElementById('v-checkin').textContent = booking.checkIn;
  document.getElementById('v-checkout').textContent = booking.checkOut;
  document.getElementById('v-passenger').textContent = booking.user;
  document.getElementById('v-passport').textContent = `${booking.passport} (${booking.guests})`;
  document.getElementById('v-price').textContent = formatMoney(booking.totalPrice);

  closeModal('my-bookings-modal');
  document.getElementById('voucher-modal').classList.remove('hidden');
  lucide.createIcons();
}

function updateMyBookingsBadge() {
  const user = getCurrentUser();
  const count = user
    ? getBookings().filter(b => b.userEmail === user.email && b.status !== 'cancelled').length
    : 0;
  document.getElementById('my-bookings-count').textContent = count;
}

document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  updateMyBookingsBadge();
  lucide.createIcons();
});