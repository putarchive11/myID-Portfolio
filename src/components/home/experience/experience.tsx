import Timeline from '@/components/ui/timeline'
import ExperienceTimelineItem from '@/components/home/experience/experience-timeline-item'

// Pengalaman kerja utama: lima tahun di Al-Hijaz Herbal, dibaca sebagai tiga lapis peran
// yang tumbuh berurutan — marketing & marketplace, materi promosi, lalu kanal penjualan sendiri.
const EXPERIENCES = [
  {
    index: '01',
    initials: 'AH',
    company: { id: 'Al-Hijaz Herbal · Herbal & Buku Islami', en: 'Al-Hijaz Herbal · Herbal & Islamic Books' },
    role: { id: 'Digital Marketing & E-commerce Lead', en: 'Digital Marketing & E-commerce Lead' },
    period: { id: '2021 - sekarang', en: '2021 - present' },
    status: { text: { id: '5 tahun', en: '5 years' }, tone: 'accent' as const },
    stack: [
      'Shopee',
      'Tokopedia',
      'Lazada',
      'TikTok Shop',
      { id: 'Koordinasi tim', en: 'Team coordination' },
      { id: 'Layanan purnajual', en: 'After-sales service' }
    ],
    achievement: {
      id: 'Memimpin rekan-rekan admin marketplace; lebih dari 1.000 produk terjual dalam sebulan',
      en: 'Led the marketplace admin team; more than 1,000 products sold in a single month'
    },
    description: {
      id: 'Mengelola toko-toko resmi Al-Hijaz di empat marketplace bersama tim: listing dan copywriting produk, harga dan promo, iklan, chat pelanggan sampai purnajual, serta relasi dengan seller dan mitra. Hasil penjualan harian saya rekap dan catat ke sistem akuntansi Accurate.',
      en: 'Ran Al-Hijaz’s official stores on four marketplaces with a team: product listings and copywriting, pricing and promotions, ads, customer chat through after-sales, and relationships with sellers and partners. Daily sales were reconciled and recorded in the Accurate accounting system.'
    }
  },
  {
    index: '02',
    initials: 'AH',
    company: { id: 'Al-Hijaz Herbal · Tim Marketing', en: 'Al-Hijaz Herbal · Marketing Team' },
    role: { id: 'Desainer Materi Promosi', en: 'Promotional Materials Designer' },
    period: { id: '2021 - sekarang', en: '2021 - present' },
    stack: [
      { id: 'Kemasan & label', en: 'Packaging & labels' },
      { id: 'Poster & banner', en: 'Posters & banners' },
      { id: 'Foto produk', en: 'Product photos' },
      { id: 'Booth pameran', en: 'Exhibition booths' }
    ],
    achievement: {
      id: 'Materi promosi toko dibuat sendiri: dari kemasan produk sampai banner booth pameran',
      en: 'Produced the store’s promotional materials in-house: from product packaging to exhibition booth banners'
    },
    description: {
      id: 'Supaya toko tidak menunggu desainer luar, saya mengerjakan sendiri kemasan produk baru, poster promo, banner booth, dan materi acara. Desain yang sama lalu dipakai sebagai foto utama dan konten promosi di marketplace.',
      en: 'So the store never had to wait on an outside designer, I handled new product packaging, promo posters, booth banners, and event materials myself. The same designs then became the main photos and promotional content on the marketplaces.'
    }
  },
  {
    index: '03',
    initials: 'WB',
    company: { id: 'Al-Hijaz Herbal & proyek sendiri', en: 'Al-Hijaz Herbal & own projects' },
    role: { id: 'Web Builder · Kanal Penjualan Sendiri', en: 'Web Builder · Own Sales Channels' },
    period: { id: '2026 - sekarang', en: '2026 - present' },
    status: { text: { id: 'Terbaru', en: 'Latest' }, tone: 'positive' as const },
    stack: [
      { id: 'Landing page COD', en: 'COD landing pages' },
      { id: 'Program edukasi', en: 'Education programmes' },
      { id: 'Produk digital', en: 'Digital products' },
      'Domain & hosting'
    ],
    achievement: {
      id: 'Nafis Online, Hanifah Edu, dan Kunci Umroh Mandiri: dari ide sampai online di domain sendiri',
      en: 'Nafis Online, Hanifah Edu, and Kunci Umroh Mandiri: from idea to live on their own domains'
    },
    description: {
      id: 'Lima tahun bergantung pada marketplace mengajarkan satu hal: toko butuh kanal yang dimiliki sendiri. Maka saya belajar membangun landing page dan aplikasi web, lalu mempraktikkannya untuk toko kantor dan produk digital saya sendiri.',
      en: 'Five years of depending on marketplaces taught one lesson: a store needs channels it owns. So I learned to build landing pages and web apps, then put it to work for the company’s store and my own digital products.'
    }
  }
]

// Kepanitiaan dan kegiatan komunitas: pendukung, bukan pengalaman kerja utama.
const COMMUNITY = [
  {
    initials: 'IBF',
    year: '2023',
    title: { id: 'Islamic Book Fair 2023 · Istora Senayan', en: 'Islamic Book Fair 2023 · Istora Senayan' },
    role: { id: 'Panitia kantor & desainer booth Al-Hijaz', en: 'Company committee & Al-Hijaz booth designer' },
    detail: {
      id: 'Kampanye poster acara, banner booth A-11, flyer produk, dan memimpin rapat mingguan panitia.',
      en: 'Event poster campaign, booth A-11 banner, product flyers, and led the committee’s weekly meetings.'
    }
  },
  {
    initials: 'TT',
    year: '2022',
    title: { id: 'Seminar Tifa Tour · Umrah & Haji', en: 'Tifa Tour Seminar · Umrah & Hajj' },
    role: { id: 'Panitia seminar & desainer poster', en: 'Seminar committee & poster designer' },
    detail: {
      id: 'Poster acara dan paket umrah, sertifikat, serta koordinasi peserta "Membentuk Karakter Pengusaha Umrah".',
      en: 'Event and umrah package posters, certificates, and participant coordination for "Building the Character of an Umrah Entrepreneur".'
    }
  },
  {
    initials: 'KKN',
    year: { id: 'Masa kuliah', en: 'University' },
    title: { id: 'Posko KKN Citeureup, Bogor', en: 'Community Service (KKN), Citeureup, Bogor' },
    role: { id: 'Pemateri seminar digital marketing', en: 'Digital marketing seminar speaker' },
    detail: {
      id: 'Membawakan materi cara karang taruna memanfaatkan digital marketing untuk usaha warga.',
      en: 'Spoke on how the local youth organisation can use digital marketing for residents’ businesses.'
    }
  }
]

const ExperienceTimeline = () => {
  return (
    <Timeline
      data={EXPERIENCES.map(({ index, ...experience }) => ({
        index,
        content: <ExperienceTimelineItem {...experience} />
      }))}
    />
  )
}

export { COMMUNITY }
export default ExperienceTimeline
