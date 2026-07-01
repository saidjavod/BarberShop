export type Language = 'en' | 'uz' | 'ru'
export type Theme = 'light' | 'dark'
export type Page = 'user' | 'admin'

export type Barber = {
  id: string
  name: string
  title: string
  experience: number
  rating: number
  specialty: string
  bio: string
  price: number
  slots: string[]
}

export type Booking = {
  id: string
  barberId: string
  clientName: string
  phone: string
  service: string
  date: string
  time: string
  notes: string
  createdAt: string
}

export type Copy = {
  navHome: string
  navBarbers: string
  navBooking: string
  navAdmin: string
  heroBadge: string
  heroTitle: string
  heroAccent: string
  heroDesc: string
  primaryCta: string
  secondaryCta: string
  heroCardTitle: string
  heroCardSubtitle: string
  heroMetric1: string
  heroMetric2: string
  heroMetric3: string
  sectionBarbers: string
  sectionBarbersDesc: string
  sectionBooking: string
  sectionBookingDesc: string
  sectionAdmin: string
  sectionAdminDesc: string
  labelSearch: string
  labelService: string
  labelPriceFrom: string
  labelYears: string
  labelRating: string
  buttonBook: string
  buttonFocus: string
  priceLabel: string
  bookTitle: string
  bookDesc: string
  labelClientName: string
  labelPhone: string
  labelDate: string
  labelTime: string
  labelNotes: string
  placeholderNotes: string
  submitBooking: string
  bookingSuccess: string
  bookingError: string
  adminTitle: string
  adminDesc: string
  labelBarberName: string
  labelBarberTitle: string
  labelExperience: string
  labelSpecialty: string
  labelBio: string
  labelPrice: string
  labelSlots: string
  placeholderSlots: string
  submitBarber: string
  adminSuccess: string
  adminDelete: string
  bookingQueue: string
  noBarbers: string
  noBookings: string
  dashboardTitle: string
  dashboardDesc: string
  dashboardStat1: string
  dashboardStat2: string
  dashboardStat3: string
  servicesTitle: string
  servicesDesc: string
  faqTitle: string
  faqDesc: string
  testimonialsTitle: string
  testimonialsDesc: string
  footerText: string
  themeLight: string
  themeDark: string
  langLabel: string
  chooseBarber: string
  chooseBarberHelp: string
  upcomingTitle: string
  availabilityTitle: string
  availabilityDesc: string
}
