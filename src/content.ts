import type { Barber, Copy, Language } from "./types";

export const translations: Record<Language, Copy> = {
  en: {
    navHome: "Home",
    navBarbers: "Barbers",
    navBooking: "Booking",
    navAdmin: "Admin",
    heroBadge: "Modern grooming studio",
    heroTitle: "Sharper bookings for a",
    heroAccent: "premium barber brand",
    heroDesc:
      "Admin manages the team, clients book in seconds, and the whole experience stays clean, responsive, multilingual, and memorable.",
    primaryCta: "Book now",
    secondaryCta: "Open admin",
    heroCardTitle: "Today schedule",
    heroCardSubtitle: "Fast, elegant, and built for conversion.",
    heroMetric1: "Live booking flow",
    heroMetric2: "Dark mode ready",
    heroMetric3: "ENG / UZ / RU",
    sectionBarbers: "Elite Barber Team",
    sectionBarbersDesc:
      "Choose your barber, compare skills, and reserve the right chair.",
    sectionBooking: "Book Your Session",
    sectionBookingDesc:
      "Select a barber, time, and service. The appointment is saved instantly.",
    sectionAdmin: "Admin Control Room",
    sectionAdminDesc:
      "Add new barbers, tune pricing, and monitor the booking queue from one panel.",
    labelSearch: "Search barber",
    labelService: "Service",
    labelPriceFrom: "from",
    labelYears: "years",
    labelRating: "rating",
    buttonBook: "Reserve seat",
    buttonFocus: "Set in form",
    priceLabel: "Price",
    bookTitle: "Appointment Form",
    bookDesc:
      "Every booking is stored locally so the demo behaves like a real product.",
    labelClientName: "Full name",
    labelPhone: "Phone",
    labelDate: "Date",
    labelTime: "Time",
    labelNotes: "Notes",
    placeholderNotes: "Beard trim, skin fade, VIP room, or extra request...",
    submitBooking: "Confirm booking",
    bookingSuccess: "Booking saved successfully.",
    bookingError: "Please complete all required fields.",
    adminTitle: "Add New Barber",
    adminDesc:
      "Create a new team member with pricing, biography, and available times.",
    labelBarberName: "Barber name",
    labelBarberTitle: "Role / style",
    labelExperience: "Experience",
    labelSpecialty: "Specialty",
    labelBio: "Bio",
    labelPrice: "Base price",
    labelSlots: "Available slots",
    placeholderSlots: "09:00, 10:30, 12:00, 14:00",
    submitBarber: "Add barber",
    adminSuccess: "Barber added successfully.",
    adminDelete: "Remove",
    bookingQueue: "Booking Queue",
    noBarbers: "No barbers yet. Add one from the admin section.",
    noBookings: "No bookings yet.",
    dashboardTitle: "Studio Snapshot",
    dashboardDesc: "A bold landing page mixed with practical scheduling tools.",
    dashboardStat1: "Active barbers",
    dashboardStat2: "Appointments",
    dashboardStat3: "Average price",
    servicesTitle: "Why This Experience Feels Premium",
    servicesDesc:
      "The interface sells confidence before the haircut even starts.",
    faqTitle: "FAQ",
    faqDesc: "Short answers for common client and admin questions.",
    testimonialsTitle: "Client Impressions",
    testimonialsDesc:
      "Strong atmosphere, fast booking, and clear communication.",
    footerText:
      "Barber Studio. Designed for bookings, admin control, and modern presentation.",
    themeLight: "Light",
    themeDark: "Dark",
    langLabel: "Language",
    chooseBarber: "Choose barber",
    chooseBarberHelp: "Pick a barber card or select from this list.",
    upcomingTitle: "Upcoming Bookings",
    availabilityTitle: "Open Time Windows",
    availabilityDesc:
      "Each barber card shows the style, price, and times ready for booking.",
  },
  uz: {
    navHome: "Bosh sahifa",
    navBarbers: "Sartaroshlar",
    navBooking: "Bron",
    navAdmin: "Admin",
    heroBadge: "Zamonaviy grooming studio",
    heroTitle: "Premium barber brend uchun",
    heroAccent: "aniq va chiroyli booking sayt",
    heroDesc:
      "Admin jamoani boshqaradi, mijozlar bir necha soniyada bron qiladi, butun tajriba esa responsive, ko'p tilli va kuchli ko'rinishda ishlaydi.",
    primaryCta: "Hozir bron qilish",
    secondaryCta: "Admin panel",
    heroCardTitle: "Bugungi jadval",
    heroCardSubtitle:
      "Tez, elegant va real mijozni bron qilishga olib keladigan interfeys.",
    heroMetric1: "Jonli booking flow",
    heroMetric2: "Dark mode tayyor",
    heroMetric3: "ENG / UZ / RU",
    sectionBarbers: "Kuchli Barber Jamoasi",
    sectionBarbersDesc:
      "Sartaroshni tanlang, mahoratini solishtiring va mos joyni bron qiling.",
    sectionBooking: "Seansingizni Bron Qiling",
    sectionBookingDesc:
      "Sartarosh, vaqt va xizmatni tanlang. Bron darhol saqlanadi.",
    sectionAdmin: "Admin Boshqaruv Paneli",
    sectionAdminDesc:
      "Yangi sartarosh qo'shing, narxlarni sozlang va bronlar navbatini bitta joydan kuzating.",
    labelSearch: "Sartarosh qidirish",
    labelService: "Xizmat",
    labelPriceFrom: "dan boshlab",
    labelYears: "yil",
    labelRating: "reyting",
    buttonBook: "Joy bron qilish",
    buttonFocus: "Formaga tanlash",
    priceLabel: "Narx",
    bookTitle: "Bron Formasi",
    bookDesc:
      "Har bir bron local storage ichida saqlanadi, demo real mahsulotdek ishlaydi.",
    labelClientName: "F.I.Sh",
    labelPhone: "Telefon",
    labelDate: "Sana",
    labelTime: "Vaqt",
    labelNotes: "Izoh",
    placeholderNotes: "Soqol, skin fade, VIP xona yoki qo'shimcha talab...",
    submitBooking: "Bronni tasdiqlash",
    bookingSuccess: "Bron muvaffaqiyatli saqlandi.",
    bookingError: "Iltimos, barcha majburiy maydonlarni to'ldiring.",
    adminTitle: "Yangi Sartarosh Qo'shish",
    adminDesc: "Narx, bio va bo'sh vaqtlar bilan yangi mutaxassis qo'shing.",
    labelBarberName: "Sartarosh ismi",
    labelBarberTitle: "Rol / uslub",
    labelExperience: "Tajriba",
    labelSpecialty: "Yo'nalish",
    labelBio: "Bio",
    labelPrice: "Boshlang'ich narx",
    labelSlots: "Bo'sh vaqtlar",
    placeholderSlots: "09:00, 10:30, 12:00, 14:00",
    submitBarber: "Sartarosh qo'shish",
    adminSuccess: "Sartarosh muvaffaqiyatli qo'shildi.",
    adminDelete: "O'chirish",
    bookingQueue: "Bron Navbati",
    noBarbers: "Hozircha sartarosh yo'q. Admin paneldan qo'shing.",
    noBookings: "Hozircha bronlar yo'q.",
    dashboardTitle: "Studio Holati",
    dashboardDesc:
      "Kuchli landing page va amaliy booking tizimi birlashtirildi.",
    dashboardStat1: "Faol sartaroshlar",
    dashboardStat2: "Bronlar",
    dashboardStat3: "O'rtacha narx",
    servicesTitle: "Nega Bu Sayt Premium Ko'rinadi",
    servicesDesc: "Interfeys soch olishdan oldin ham ishonch sotadi.",
    faqTitle: "FAQ",
    faqDesc: "Mijoz va admin uchun qisqa, aniq javoblar.",
    testimonialsTitle: "Mijoz Fikrlari",
    testimonialsDesc: "Kuchli atmosfera, tez bron va aniq aloqa.",
    footerText:
      "Barber Studio. Bron, admin nazorati va zamonaviy taqdimot uchun ishlab chiqildi.",
    themeLight: "Yorug'",
    themeDark: "Qorong'i",
    langLabel: "Til",
    chooseBarber: "Sartaroshni tanlang",
    chooseBarberHelp: "Kartadan tanlang yoki ro'yxatdan belgilang.",
    upcomingTitle: "Yaqin Bronlar",
    availabilityTitle: "Bo'sh Vaqt Oynalari",
    availabilityDesc:
      "Har bir kartada uslub, narx va bron qilishga tayyor vaqtlar ko'rsatiladi.",
  },
  ru: {
    navHome: "Главная",
    navBarbers: "Барберы",
    navBooking: "Бронь",
    navAdmin: "Админ",
    heroBadge: "Современная grooming-студия",
    heroTitle: "Точный booking-сайт для",
    heroAccent: "премиального barber бренда",
    heroDesc:
      "Администратор управляет командой, клиенты быстро бронируют мастеров, а весь интерфейс остается адаптивным, стильным и многоязычным.",
    primaryCta: "Забронировать",
    secondaryCta: "Открыть админ",
    heroCardTitle: "Расписание на сегодня",
    heroCardSubtitle: "Быстро, выразительно и сделано для конверсии.",
    heroMetric1: "Живой booking flow",
    heroMetric2: "Готовый dark mode",
    heroMetric3: "ENG / UZ / RU",
    sectionBarbers: "Сильная Команда Барберов",
    sectionBarbersDesc:
      "Выберите мастера, сравните стиль и забронируйте нужное кресло.",
    sectionBooking: "Забронируйте Сеанс",
    sectionBookingDesc:
      "Выберите барбера, услугу и время. Бронь сохраняется сразу.",
    sectionAdmin: "Панель Управления",
    sectionAdminDesc:
      "Добавляйте новых барберов, настраивайте цены и следите за очередью броней.",
    labelSearch: "Поиск барбера",
    labelService: "Услуга",
    labelPriceFrom: "от",
    labelYears: "лет",
    labelRating: "рейтинг",
    buttonBook: "Забронировать место",
    buttonFocus: "Выбрать в форме",
    priceLabel: "Цена",
    bookTitle: "Форма Бронирования",
    bookDesc:
      "Каждая бронь сохраняется локально, поэтому демо ведет себя как реальный продукт.",
    labelClientName: "Полное имя",
    labelPhone: "Телефон",
    labelDate: "Дата",
    labelTime: "Время",
    labelNotes: "Комментарий",
    placeholderNotes: "Борода, skin fade, VIP-комната или особый запрос...",
    submitBooking: "Подтвердить бронь",
    bookingSuccess: "Бронь успешно сохранена.",
    bookingError: "Пожалуйста, заполните все обязательные поля.",
    adminTitle: "Добавить Барбера",
    adminDesc:
      "Создайте нового мастера с ценой, биографией и доступными слотами.",
    labelBarberName: "Имя барбера",
    labelBarberTitle: "Роль / стиль",
    labelExperience: "Опыт",
    labelSpecialty: "Специализация",
    labelBio: "Био",
    labelPrice: "Базовая цена",
    labelSlots: "Свободные слоты",
    placeholderSlots: "09:00, 10:30, 12:00, 14:00",
    submitBarber: "Добавить барбера",
    adminSuccess: "Барбер успешно добавлен.",
    adminDelete: "Удалить",
    bookingQueue: "Очередь Броней",
    noBarbers: "Барберов пока нет. Добавьте их через админ-панель.",
    noBookings: "Броней пока нет.",
    dashboardTitle: "Состояние Студии",
    dashboardDesc:
      "Выразительный landing page и практичная система записи в одном продукте.",
    dashboardStat1: "Активные барберы",
    dashboardStat2: "Брони",
    dashboardStat3: "Средняя цена",
    servicesTitle: "Почему Интерфейс Выглядит Премиально",
    servicesDesc: "Интерфейс продает уверенность еще до стрижки.",
    faqTitle: "FAQ",
    faqDesc: "Короткие ответы для клиентов и администратора.",
    testimonialsTitle: "Отзывы Клиентов",
    testimonialsDesc:
      "Сильная атмосфера, быстрая бронь и понятная коммуникация.",
    footerText:
      "Barber Studio. Создано для бронирования, контроля админа и современного брендинга.",
    themeLight: "Светлая",
    themeDark: "Темная",
    langLabel: "Язык",
    chooseBarber: "Выберите барбера",
    chooseBarberHelp: "Выберите карточку барбера или найдите его в списке.",
    upcomingTitle: "Ближайшие Брони",
    availabilityTitle: "Открытые Временные Окна",
    availabilityDesc:
      "На каждой карточке видны стиль, цена и готовые для брони часы.",
  },
};

export const services = [
  "Classic Cut",
  "Skin Fade",
  "Beard Design",
  "Royal Shave",
  "Father & Son",
];

export const initialBarbers: Barber[] = [
  {
    id: "b1",
    name: "Jamshid Karimov",
    title: "Fade Architect",
    experience: 7,
    rating: 4.9,
    specialty: "Skin Fade",
    bio: "Precision fades, strong silhouette work, and clean finishing for camera-ready results.",
    price: 18,
    slots: ["09:00", "10:30", "13:00", "16:00"],
  },
  {
    id: "b2",
    name: "Aziz Murodov",
    title: "Beard Sculptor",
    experience: 9,
    rating: 5,
    specialty: "Beard Design",
    bio: "Sharp beard architecture, relaxed premium service, and mature gentleman styling.",
    price: 22,
    slots: ["11:00", "12:30", "15:00", "18:00"],
  },
  {
    id: "b3",
    name: "Timur Safarov",
    title: "Texture Specialist",
    experience: 5,
    rating: 4.8,
    specialty: "Classic Cut",
    bio: "Balanced cuts, modern texture, and low-maintenance shapes for daily confidence.",
    price: 16,
    slots: ["09:30", "12:00", "14:30", "17:00"],
  },
];

export const faqs = [
  {
    q: "How does admin mode work?",
    a: "The admin panel lets you add and remove barbers, define pricing, and manage available time slots inside the same interface.",
  },
  {
    q: "Are bookings persistent?",
    a: "Yes. Barbers, bookings, theme, and language are stored with localStorage so refresh does not wipe the demo state.",
  },
  {
    q: "Is the site mobile friendly?",
    a: "Yes. The layout is built with responsive grids, condensed navigation, and adaptive cards for smaller screens.",
  },
];

export const testimonials = [
  {
    name: "Diyor",
    role: "Weekly client",
    quote:
      "The booking flow is fast, clean, and feels more premium than most salon apps.",
  },
  {
    name: "Sardor",
    role: "Business owner",
    quote:
      "I can add my barbers in seconds and immediately see how the client side looks.",
  },
  {
    name: "Kamron",
    role: "Style-conscious client",
    quote:
      "Dark mode, clear prices, and instant time selection make this feel polished.",
  },
];

export const formatDate = (value: string, language: Language) => {
  const locale =
    language === "uz" ? "uz-UZ" : language === "ru" ? "ru-RU" : "en-US";
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
};

export const futureDates = Array.from({ length: 7 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index);
  return date.toISOString().slice(0, 10);
});

export const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
