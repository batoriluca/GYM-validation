import type { Language } from './translations'

// Search/social metadata per language. These are interface strings (titles,
// descriptions, link-preview text), kept apart from TRANSLATIONS because they
// are read on the server by generateMetadata and the Open Graph image.
// The Italian and German copy should get a native-speaker review.
type SeoStrings = {
  title: string
  description: string
  ogTagline: string
  privacyDescription: string
}

export const SEO: Record<Language, SeoStrings> = {
  en: {
    title: 'GrowYourMusic – The platform for artists, producers and studios',
    description:
      'Sell your services, book studios, collaborate and get paid in one place. Built for artists, producers, beatmakers, audio engineers, visual creators, studios and managers. Join early access.',
    ogTagline: 'The platform for artists, producers, studios and everyone who makes music.',
    privacyDescription: 'How GrowYourMusic handles the data you share when you sign up for early access.',
  },
  ro: {
    title: 'GrowYourMusic – Platforma pentru artiști, producători și studiouri',
    description:
      'Vinde-ți serviciile, rezervă studiouri, colaborează și încasează banii într-un singur loc. Pentru artiști, producători, beatmakeri, ingineri de sunet, creatori vizuali, studiouri și manageri. Înscrie-te pentru acces timpuriu.',
    ogTagline: 'Platforma pentru artiști, producători, studiouri și toți cei care fac muzică.',
    privacyDescription: 'Cum folosește GrowYourMusic datele pe care le trimiți când te înscrii pentru acces timpuriu.',
  },
  it: {
    title: 'GrowYourMusic – La piattaforma per artisti, produttori e studi',
    description:
      'Vendi i tuoi servizi, prenota studi di registrazione, collabora e fatti pagare in un unico posto. Per artisti, produttori, beatmaker, fonici, creativi visivi, studi e manager. Iscriviti all’accesso anticipato.',
    ogTagline: 'La piattaforma per artisti, produttori, studi e chiunque faccia musica.',
    privacyDescription: 'Come GrowYourMusic tratta i dati che condividi quando ti iscrivi all’accesso anticipato.',
  },
  de: {
    title: 'GrowYourMusic – Die Plattform für Artists, Produzenten und Studios',
    description:
      'Verkaufe deine Services, buche Tonstudios, arbeite zusammen und werde bezahlt – alles an einem Ort. Für Artists, Produzenten, Beatmaker, Toningenieure, Visual Creators, Studios und Manager. Jetzt für den Early Access anmelden.',
    ogTagline: 'Die Plattform für Artists, Produzenten, Studios und alle, die Musik machen.',
    privacyDescription: 'Wie GrowYourMusic mit den Daten umgeht, die du bei der Anmeldung zum Early Access angibst.',
  },
}
