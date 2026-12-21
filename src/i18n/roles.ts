import type { Language } from './languages'
import type { ROLE_VALUES } from './translations'

// Landing pages per audience role, served at /for/<slug> (and /ro/for/<slug>,
// /it/…, /de/…). The slug stays in English in every language so one path
// maps across languages for hreflang and the language switcher.
//
// Every claim here restates what the home page already says about the
// platform (landing.items, founder benefit, waitlist). Do not add prices,
// launch dates, user counts or features the platform has not committed to.
// The Italian and German copy should get a native-speaker review.

export const ROLE_SLUGS = [
  'artists',
  'producers',
  'studios',
  'audio-engineers',
  'visual-creators',
  'managers',
] as const

export type RoleSlug = (typeof ROLE_SLUGS)[number]

type Faq = { q: string; a: string }

type RoleCopy = {
  /** Short name, used in links between role pages and in the footer. */
  label: string
  metaTitle: string
  metaDescription: string
  h1: string
  lead: string
  featuresTitle: string
  faq: Faq[]
}

type RoleConfig = {
  /** Indices into landing.items / PLATFORM_PIECES, in display order. */
  features: number[]
  /** Role value(s) pre-selected in the signup form (canonical, Romanian). */
  formRoles: (typeof ROLE_VALUES)[number][]
}

// landing.items: 0 marketplace · 1 messaging · 2 studio booking · 3 calendar
// with manager · 4 library · 5 leaderboard · 6 feed · 7 lyrics · 8 wallet ·
// 9 contracts
export const ROLE_CONFIG: Record<RoleSlug, RoleConfig> = {
  artists: { features: [1, 2, 9, 4, 7], formRoles: ['Artist'] },
  producers: { features: [0, 1, 9, 8, 5], formRoles: ['Producător'] },
  studios: { features: [2, 6, 8, 1], formRoles: ['Studio'] },
  'audio-engineers': { features: [0, 9, 8, 1], formRoles: ['Inginer audio'] },
  'visual-creators': { features: [0, 6, 1, 9, 8], formRoles: ['Creator vizual'] },
  managers: { features: [3, 4, 1, 9], formRoles: ['Manager artiști'] },
}

type RolePageUi = {
  faqTitle: string
  otherRolesTitle: string
  sharedFaq: Faq[]
}

export const ROLE_PAGE_UI: Record<Language, RolePageUi> = {
  en: {
    faqTitle: 'Questions',
    otherRolesTitle: 'GrowYourMusic is also for',
    sharedFaq: [
      {
        q: 'When does GrowYourMusic launch?',
        a: 'GrowYourMusic hasn’t launched yet. Join the waitlist and we’ll email you the day it opens.',
      },
      { q: 'Does joining the waitlist cost anything?', a: 'No. Joining the waitlist is free.' },
      {
        q: 'Why sign up before launch?',
        a: 'For the first 7 days after launch, people who signed up early are ranked higher in the marketplace, the studio map and the feed. When the first buyers and collaborators start looking, they find you first.',
      },
      {
        q: 'Can I sign up with more than one role?',
        a: 'Yes. Pick every role that fits you, for example producer and audio engineer.',
      },
    ],
  },
  ro: {
    faqTitle: 'Întrebări frecvente',
    otherRolesTitle: 'GrowYourMusic este și pentru',
    sharedFaq: [
      {
        q: 'Când se lansează GrowYourMusic?',
        a: 'GrowYourMusic nu s-a lansat încă. Intră pe lista de așteptare și îți scriem pe email în ziua în care se deschide.',
      },
      { q: 'Costă ceva înscrierea pe lista de așteptare?', a: 'Nu. Înscrierea pe lista de așteptare este gratuită.' },
      {
        q: 'De ce să mă înscriu înainte de lansare?',
        a: 'În primele 7 zile după lansare, cei care s-au înscris devreme apar mai sus în marketplace, pe harta studiourilor și în feed. Când primii cumpărători și colaboratori încep să caute, te găsesc pe tine primul.',
      },
      {
        q: 'Mă pot înscrie cu mai multe roluri?',
        a: 'Da. Alege toate rolurile care ți se potrivesc, de exemplu producător și inginer audio.',
      },
    ],
  },
  it: {
    faqTitle: 'Domande frequenti',
    otherRolesTitle: 'GrowYourMusic è anche per',
    sharedFaq: [
      {
        q: 'Quando sarà disponibile GrowYourMusic?',
        a: 'GrowYourMusic non è ancora disponibile. Iscriviti alla lista d’attesa e ti scriveremo via email il giorno dell’apertura.',
      },
      { q: 'Iscriversi alla lista d’attesa costa qualcosa?', a: 'No. L’iscrizione alla lista d’attesa è gratuita.' },
      {
        q: 'Perché iscriversi prima del lancio?',
        a: 'Nei primi 7 giorni dopo il lancio, chi si è iscritto in anticipo appare più in alto nel marketplace, sulla mappa degli studi e nel feed. Quando i primi acquirenti e collaboratori iniziano a cercare, trovano te per primo.',
      },
      {
        q: 'Posso iscrivermi con più di un ruolo?',
        a: 'Sì. Scegli tutti i ruoli che ti rappresentano, ad esempio produttore e fonico.',
      },
    ],
  },
  de: {
    faqTitle: 'Häufige Fragen',
    otherRolesTitle: 'GrowYourMusic ist auch für',
    sharedFaq: [
      {
        q: 'Wann startet GrowYourMusic?',
        a: 'GrowYourMusic ist noch nicht gestartet. Trag dich in die Warteliste ein und wir schreiben dir am Tag des Starts eine E-Mail.',
      },
      { q: 'Kostet die Anmeldung zur Warteliste etwas?', a: 'Nein. Die Anmeldung zur Warteliste ist kostenlos.' },
      {
        q: 'Warum sollte ich mich vor dem Start anmelden?',
        a: 'In den ersten 7 Tagen nach dem Start werden Frühanmelder im Marketplace, auf der Studio-Karte und im Feed weiter oben angezeigt. Wenn die ersten Käufer und Kollaborationspartner suchen, finden sie dich zuerst.',
      },
      {
        q: 'Kann ich mich mit mehreren Rollen anmelden?',
        a: 'Ja. Wähle alle Rollen, die zu dir passen, zum Beispiel Produzent und Toningenieur.',
      },
    ],
  },
}

export const ROLES: Record<Language, Record<RoleSlug, RoleCopy>> = {
  en: {
    artists: {
      label: 'Artists',
      metaTitle: 'GrowYourMusic for artists – Find producers, book studios, get paid',
      metaDescription:
        'Find producers and beatmakers, book recording studios at a confirmed hourly rate, agree on fees in contracts and track every song to release. Join GrowYourMusic early access.',
      h1: 'Find producers, book studios and release your next track from one place.',
      lead: 'Message producers and beatmakers, agree on the fee in a contract, book a studio session at a confirmed price and track every song from demo to release.',
      featuresTitle: 'What you get as an artist',
      faq: [
        {
          q: 'How do I find a producer on GrowYourMusic?',
          a: 'Browse producers and beatmakers on the platform, message them and send an offer in the same thread. When you agree, put the fee and the terms in a contract you both accept.',
        },
        {
          q: 'Can I book a recording studio through GrowYourMusic?',
          a: 'Yes. The studio map shows the studios in your city with their hourly rate, and you book a session directly, with the price and time confirmed up front.',
        },
      ],
    },
    producers: {
      label: 'Producers & beatmakers',
      metaTitle: 'GrowYourMusic for producers – Sell beats and get paid',
      metaDescription:
        'Sell beats with a fixed price and their own page, find artists to work with, agree on fees in contracts and get paid into your wallet. Join GrowYourMusic early access.',
      h1: 'Sell your beats and get paid for every collab.',
      lead: 'List beats with a fixed price and their own page, agree on the fee with artists in a contract and get paid straight into your wallet.',
      featuresTitle: 'What you get as a producer',
      faq: [
        {
          q: 'How do I sell beats on GrowYourMusic?',
          a: 'List each beat with a fixed price and its own page in the marketplace. Buyers find it on the platform and the payment goes into your wallet.',
        },
        {
          q: 'How do I get paid for a collaboration?',
          a: 'Agree on the fee and the terms in a contract that both sides accept. Payments go through the platform into your wallet, where you see your balance and withdraw it.',
        },
      ],
    },
    studios: {
      label: 'Recording studios',
      metaTitle: 'GrowYourMusic for recording studios – Get booked online',
      metaDescription:
        'List your recording studio on an interactive map with your hourly rate. Artists book sessions directly at a confirmed price and time. Join GrowYourMusic early access.',
      h1: 'Get your studio booked by the artists in your city.',
      lead: 'Show your studio on the map with your hourly rate. Artists book a session directly, with the price and time confirmed up front.',
      featuresTitle: 'What you get as a studio',
      faq: [
        {
          q: 'How do artists book my studio?',
          a: 'Your studio appears on the studio map with its hourly rate. Artists pick a time and book a session directly, with the price and time confirmed up front.',
        },
        {
          q: 'How do I fill more sessions?',
          a: 'Post your room, new gear or free dates to the feed, where artists, producers and managers see them. Studios that sign up early are also ranked higher on the map during the first 7 days.',
        },
      ],
    },
    'audio-engineers': {
      label: 'Audio engineers',
      metaTitle: 'GrowYourMusic for audio engineers – Sell mixing and mastering',
      metaDescription:
        'Offer mixing and mastering with a fixed price and its own page, agree on terms in a contract and get paid through the platform. Join GrowYourMusic early access.',
      h1: 'Sell your mixing and mastering to the artists who need it.',
      lead: 'Put your mixing and mastering services on their own page with a fixed price, agree on the terms in a contract and get paid through the platform.',
      featuresTitle: 'What you get as an audio engineer',
      faq: [
        {
          q: 'Can I sell mixing and mastering as a service?',
          a: 'Yes. List mixing, mastering or both with a fixed price and their own page in the marketplace, so artists can buy them directly.',
        },
        {
          q: 'How do I agree on the fee with an artist?',
          a: 'Put the fee and the terms in a contract that both you and the artist accept. You both see its status, so you both know exactly what was agreed.',
        },
      ],
    },
    'visual-creators': {
      label: 'Visual creators',
      metaTitle: 'GrowYourMusic for visual creators – Sell cover art and visuals',
      metaDescription:
        'Sell cover art and music visuals with a fixed price and their own page, show your work to artists and managers, and get paid through the platform. Join GrowYourMusic early access.',
      h1: 'Sell cover art and visuals to the artists releasing music.',
      lead: 'List your covers and visuals with a fixed price, show new work in a feed of artists, producers and managers, and get paid through the platform.',
      featuresTitle: 'What you get as a visual creator',
      faq: [
        {
          q: 'Can I sell cover art and visuals?',
          a: 'Yes. The marketplace covers visuals as well as audio services, so you can list cover art and visuals with a fixed price and their own page.',
        },
        {
          q: 'How do artists find my work?',
          a: 'Post new covers and visuals to the feed, where artists, producers, studios and managers see them. Your listings also show up in the marketplace where buyers are already looking.',
        },
      ],
    },
    managers: {
      label: 'Artist managers',
      metaTitle: 'GrowYourMusic for artist managers – One calendar with your artists',
      metaDescription:
        'Manage your artists’ sessions, releases and shows in a shared calendar, track every song’s progress and keep collabs and contracts in one place. Join GrowYourMusic early access.',
      h1: 'Plan your artists’ sessions, releases and shows in one shared calendar.',
      lead: 'Add and move events directly in your artists’ calendars, see where every song stands and keep every collab and contract in one place.',
      featuresTitle: 'What you get as a manager',
      faq: [
        {
          q: 'How does manager access work?',
          a: 'Your artists add you as their manager. You can then add and move sessions, releases and shows directly in their calendar.',
        },
        {
          q: 'Can I track my artists’ releases?',
          a: 'Yes. Tracks are grouped into singles, EPs and albums, each with its progress, so you see the next step for every song from demo to release.',
        },
      ],
    },
  },
  ro: {
    artists: {
      label: 'Artiști',
      metaTitle: 'GrowYourMusic pentru artiști – Producători, studiouri, plăți',
      metaDescription:
        'Găsește producători și beatmakeri, rezervă studiouri la un tarif orar confirmat, stabilește onorariile în contracte și urmărește fiecare piesă până la lansare. Înscrie-te pentru acces timpuriu.',
      h1: 'Găsește producători, rezervă studiouri și lansează următoarea piesă dintr-un singur loc.',
      lead: 'Scrie-le producătorilor și beatmakerilor, stabiliți onorariul într-un contract, rezervă o sesiune la un preț confirmat și urmărește fiecare piesă de la demo la lansare.',
      featuresTitle: 'Ce primești ca artist',
      faq: [
        {
          q: 'Cum găsesc un producător pe GrowYourMusic?',
          a: 'Caută producători și beatmakeri pe platformă, scrie-le și trimite o ofertă în aceeași conversație. Când vă înțelegeți, treceți onorariul și condițiile într-un contract acceptat de amândoi.',
        },
        {
          q: 'Pot rezerva un studio de înregistrări prin GrowYourMusic?',
          a: 'Da. Harta studiourilor îți arată studiourile din orașul tău, cu tariful orar, iar tu rezervi o sesiune direct, cu prețul și ora confirmate de la început.',
        },
      ],
    },
    producers: {
      label: 'Producători și beatmakeri',
      metaTitle: 'GrowYourMusic pentru producători – Vinde beat-uri și încasează',
      metaDescription:
        'Vinde beat-uri cu preț fix și pagină proprie, găsește artiști cu care să lucrezi, stabilește onorariile în contracte și primește banii în portofel. Înscrie-te pentru acces timpuriu.',
      h1: 'Vinde-ți beat-urile și încasează pentru fiecare colaborare.',
      lead: 'Listează beat-uri cu preț fix și pagină proprie, stabilește onorariul cu artiștii într-un contract și primește banii direct în portofel.',
      featuresTitle: 'Ce primești ca producător',
      faq: [
        {
          q: 'Cum vând beat-uri pe GrowYourMusic?',
          a: 'Listează fiecare beat în marketplace, cu preț fix și pagină proprie. Cumpărătorii îl găsesc pe platformă, iar plata ajunge în portofelul tău.',
        },
        {
          q: 'Cum sunt plătit pentru o colaborare?',
          a: 'Stabiliți onorariul și condițiile într-un contract acceptat de ambele părți. Plățile trec prin platformă în portofelul tău, unde îți vezi soldul și îl retragi.',
        },
      ],
    },
    studios: {
      label: 'Studiouri de înregistrări',
      metaTitle: 'GrowYourMusic pentru studiouri de înregistrări – Rezervări online',
      metaDescription:
        'Adaugă-ți studioul pe o hartă interactivă, cu tariful orar. Artiștii rezervă sesiuni direct, la preț și oră confirmate. Înscrie-te pentru acces timpuriu.',
      h1: 'Studioul tău, rezervat de artiștii din orașul tău.',
      lead: 'Apari pe hartă cu tariful tău orar. Artiștii rezervă o sesiune direct, cu prețul și ora confirmate de la început.',
      featuresTitle: 'Ce primești ca studio',
      faq: [
        {
          q: 'Cum îmi rezervă artiștii studioul?',
          a: 'Studioul tău apare pe harta studiourilor, cu tariful orar. Artiștii aleg o oră și rezervă o sesiune direct, cu prețul și ora confirmate de la început.',
        },
        {
          q: 'Cum umplu mai multe sesiuni?',
          a: 'Postează în feed studioul, echipamentul nou sau datele libere, unde le văd artiștii, producătorii și managerii. În plus, studiourile înscrise devreme apar mai sus pe hartă în primele 7 zile.',
        },
      ],
    },
    'audio-engineers': {
      label: 'Ingineri de sunet',
      metaTitle: 'GrowYourMusic pentru ingineri de sunet – Vinde mixaj și master',
      metaDescription:
        'Oferă mixaj și mastering cu preț fix și pagină proprie, stabilește condițiile într-un contract și încasează prin platformă. Înscrie-te pentru acces timpuriu.',
      h1: 'Vinde-ți mixajul și masteringul artiștilor care au nevoie de ele.',
      lead: 'Pune-ți serviciile de mixaj și mastering pe o pagină proprie, cu preț fix, stabilește condițiile într-un contract și încasează prin platformă.',
      featuresTitle: 'Ce primești ca inginer de sunet',
      faq: [
        {
          q: 'Pot vinde mixaj și mastering ca serviciu?',
          a: 'Da. Listează mixaj, mastering sau amândouă în marketplace, cu preț fix și pagină proprie, ca artiștii să le cumpere direct.',
        },
        {
          q: 'Cum stabilesc onorariul cu un artist?',
          a: 'Treceți onorariul și condițiile într-un contract acceptat de tine și de artist. Amândoi îi vedeți statusul, așa că amândoi știți exact ce s-a stabilit.',
        },
      ],
    },
    'visual-creators': {
      label: 'Creatori vizuali',
      metaTitle: 'GrowYourMusic pentru creatori vizuali – Vinde coperte și vizualuri',
      metaDescription:
        'Vinde coperte și vizualuri pentru muzică, cu preț fix și pagină proprie, arată-ți lucrările artiștilor și managerilor și încasează prin platformă. Înscrie-te pentru acces timpuriu.',
      h1: 'Vinde coperte și vizualuri artiștilor care lansează muzică.',
      lead: 'Listează-ți copertele și vizualurile cu preț fix, arată-ți lucrările noi într-un feed de artiști, producători și manageri și încasează prin platformă.',
      featuresTitle: 'Ce primești ca creator vizual',
      faq: [
        {
          q: 'Pot vinde coperte și vizualuri?',
          a: 'Da. Marketplace-ul acoperă și serviciile vizuale, nu doar pe cele audio, așa că poți lista coperte și vizualuri cu preț fix și pagină proprie.',
        },
        {
          q: 'Cum îmi găsesc artiștii lucrările?',
          a: 'Postează coperte și vizualuri noi în feed, unde le văd artiștii, producătorii, studiourile și managerii. Ofertele tale apar și în marketplace, unde cumpărătorii caută deja.',
        },
      ],
    },
    managers: {
      label: 'Manageri de artiști',
      metaTitle: 'GrowYourMusic pentru manageri – Un calendar comun cu artiștii tăi',
      metaDescription:
        'Gestionează sesiunile, lansările și concertele artiștilor într-un calendar comun, urmărește fiecare piesă și ține colaborările și contractele într-un singur loc. Înscrie-te pentru acces timpuriu.',
      h1: 'Planifică sesiunile, lansările și concertele artiștilor tăi într-un singur calendar comun.',
      lead: 'Adaugă și mută evenimente direct în calendarul artiștilor tăi, vezi în ce stadiu e fiecare piesă și ține toate colaborările și contractele într-un singur loc.',
      featuresTitle: 'Ce primești ca manager',
      faq: [
        {
          q: 'Cum funcționează accesul de manager?',
          a: 'Artiștii tăi te adaugă ca manager. Apoi poți adăuga și muta sesiuni, lansări și concerte direct în calendarul lor.',
        },
        {
          q: 'Pot urmări lansările artiștilor mei?',
          a: 'Da. Piesele sunt grupate în single-uri, EP-uri și albume, fiecare cu progresul ei, așa că vezi următorul pas pentru fiecare piesă, de la demo la lansare.',
        },
      ],
    },
  },
  it: {
    artists: {
      label: 'Artisti',
      metaTitle: 'GrowYourMusic per artisti – Produttori, studi e pagamenti',
      metaDescription:
        'Trova produttori e beatmaker, prenota studi di registrazione a una tariffa oraria confermata, concorda i compensi nei contratti e segui ogni brano fino all’uscita. Iscriviti all’accesso anticipato.',
      h1: 'Trova produttori, prenota studi e pubblica la tua prossima traccia da un unico posto.',
      lead: 'Scrivi a produttori e beatmaker, concordate il compenso in un contratto, prenota una sessione a un prezzo confermato e segui ogni brano dal demo all’uscita.',
      featuresTitle: 'Cosa ottieni come artista',
      faq: [
        {
          q: 'Come trovo un produttore su GrowYourMusic?',
          a: 'Cerca produttori e beatmaker sulla piattaforma, scrivi loro e invia un’offerta nella stessa conversazione. Quando vi accordate, mettete compenso e condizioni in un contratto accettato da entrambi.',
        },
        {
          q: 'Posso prenotare uno studio di registrazione con GrowYourMusic?',
          a: 'Sì. La mappa degli studi mostra gli studi della tua città con la loro tariffa oraria e prenoti una sessione direttamente, con prezzo e orario confermati in anticipo.',
        },
      ],
    },
    producers: {
      label: 'Produttori e beatmaker',
      metaTitle: 'GrowYourMusic per produttori – Vendi beat e fatti pagare',
      metaDescription:
        'Vendi beat con prezzo fisso e una pagina dedicata, trova artisti con cui lavorare, concorda i compensi nei contratti e ricevi i pagamenti nel tuo wallet. Iscriviti all’accesso anticipato.',
      h1: 'Vendi i tuoi beat e fatti pagare per ogni collaborazione.',
      lead: 'Pubblica beat con un prezzo fisso e una pagina tutta loro, concorda il compenso con gli artisti in un contratto e ricevi i pagamenti direttamente nel tuo wallet.',
      featuresTitle: 'Cosa ottieni come produttore',
      faq: [
        {
          q: 'Come vendo beat su GrowYourMusic?',
          a: 'Pubblica ogni beat nel marketplace con un prezzo fisso e una pagina dedicata. Gli acquirenti lo trovano sulla piattaforma e il pagamento arriva nel tuo wallet.',
        },
        {
          q: 'Come vengo pagato per una collaborazione?',
          a: 'Concordate compenso e condizioni in un contratto accettato da entrambe le parti. I pagamenti passano dalla piattaforma al tuo wallet, dove vedi il saldo e lo prelevi.',
        },
      ],
    },
    studios: {
      label: 'Studi di registrazione',
      metaTitle: 'GrowYourMusic per studi di registrazione – Prenotazioni online',
      metaDescription:
        'Inserisci il tuo studio di registrazione su una mappa interattiva con la tariffa oraria. Gli artisti prenotano sessioni direttamente a prezzo e orario confermati. Iscriviti all’accesso anticipato.',
      h1: 'Il tuo studio, prenotato dagli artisti della tua città.',
      lead: 'Mostra il tuo studio sulla mappa con la tua tariffa oraria. Gli artisti prenotano una sessione direttamente, con prezzo e orario confermati in anticipo.',
      featuresTitle: 'Cosa ottieni come studio',
      faq: [
        {
          q: 'Come prenotano gli artisti il mio studio?',
          a: 'Il tuo studio appare sulla mappa degli studi con la sua tariffa oraria. Gli artisti scelgono un orario e prenotano una sessione direttamente, con prezzo e orario confermati in anticipo.',
        },
        {
          q: 'Come riempio più sessioni?',
          a: 'Pubblica nel feed il tuo studio, la nuova attrezzatura o le date libere, dove li vedono artisti, produttori e manager. Inoltre, gli studi iscritti in anticipo appaiono più in alto sulla mappa nei primi 7 giorni.',
        },
      ],
    },
    'audio-engineers': {
      label: 'Fonici',
      metaTitle: 'GrowYourMusic per fonici – Vendi mix e mastering',
      metaDescription:
        'Offri mix e mastering con prezzo fisso e una pagina dedicata, concorda le condizioni in un contratto e fatti pagare tramite la piattaforma. Iscriviti all’accesso anticipato.',
      h1: 'Vendi i tuoi mix e mastering agli artisti che ne hanno bisogno.',
      lead: 'Metti i tuoi servizi di mix e mastering su una pagina dedicata con un prezzo fisso, concorda le condizioni in un contratto e fatti pagare tramite la piattaforma.',
      featuresTitle: 'Cosa ottieni come fonico',
      faq: [
        {
          q: 'Posso vendere mix e mastering come servizio?',
          a: 'Sì. Pubblica mix, mastering o entrambi nel marketplace con un prezzo fisso e una pagina dedicata, così gli artisti possono acquistarli direttamente.',
        },
        {
          q: 'Come concordo il compenso con un artista?',
          a: 'Mettete compenso e condizioni in un contratto accettato da te e dall’artista. Entrambi ne vedete lo stato, così sapete esattamente cosa è stato concordato.',
        },
      ],
    },
    'visual-creators': {
      label: 'Creativi visivi',
      metaTitle: 'GrowYourMusic per creativi visivi – Vendi copertine e visual',
      metaDescription:
        'Vendi copertine e visual musicali con prezzo fisso e una pagina dedicata, mostra i tuoi lavori ad artisti e manager e fatti pagare tramite la piattaforma. Iscriviti all’accesso anticipato.',
      h1: 'Vendi copertine e visual agli artisti che pubblicano musica.',
      lead: 'Pubblica copertine e visual con un prezzo fisso, mostra i nuovi lavori in un feed di artisti, produttori e manager e fatti pagare tramite la piattaforma.',
      featuresTitle: 'Cosa ottieni come creativo visivo',
      faq: [
        {
          q: 'Posso vendere copertine e visual?',
          a: 'Sì. Il marketplace include i servizi visivi oltre a quelli audio, quindi puoi pubblicare copertine e visual con un prezzo fisso e una pagina dedicata.',
        },
        {
          q: 'Come trovano gli artisti i miei lavori?',
          a: 'Pubblica nuove copertine e visual nel feed, dove li vedono artisti, produttori, studi e manager. Le tue offerte appaiono anche nel marketplace, dove gli acquirenti stanno già cercando.',
        },
      ],
    },
    managers: {
      label: 'Manager di artisti',
      metaTitle: 'GrowYourMusic per manager – Un calendario condiviso con i tuoi artisti',
      metaDescription:
        'Gestisci sessioni, uscite e concerti dei tuoi artisti in un calendario condiviso, segui ogni brano e tieni collaborazioni e contratti in un unico posto. Iscriviti all’accesso anticipato.',
      h1: 'Pianifica sessioni, uscite e concerti dei tuoi artisti in un unico calendario condiviso.',
      lead: 'Aggiungi e sposta eventi direttamente nel calendario dei tuoi artisti, guarda a che punto è ogni brano e tieni collaborazioni e contratti in un unico posto.',
      featuresTitle: 'Cosa ottieni come manager',
      faq: [
        {
          q: 'Come funziona l’accesso da manager?',
          a: 'I tuoi artisti ti aggiungono come manager. Poi puoi aggiungere e spostare sessioni, uscite e concerti direttamente nel loro calendario.',
        },
        {
          q: 'Posso seguire le uscite dei miei artisti?',
          a: 'Sì. I brani sono raggruppati in singoli, EP e album, ciascuno con il suo avanzamento, così vedi il prossimo passo per ogni brano, dal demo all’uscita.',
        },
      ],
    },
  },
  de: {
    artists: {
      label: 'Artists',
      metaTitle: 'GrowYourMusic für Artists – Produzenten, Studios, Bezahlung',
      metaDescription:
        'Finde Produzenten und Beatmaker, buche Tonstudios zum bestätigten Stundensatz, halte Honorare in Verträgen fest und verfolge jeden Song bis zum Release. Jetzt für den Early Access anmelden.',
      h1: 'Finde Produzenten, buche Studios und veröffentliche deinen nächsten Track – alles an einem Ort.',
      lead: 'Schreib Produzenten und Beatmakern, haltet das Honorar in einem Vertrag fest, buche eine Session zum bestätigten Preis und verfolge jeden Song vom Demo bis zum Release.',
      featuresTitle: 'Das bekommst du als Artist',
      faq: [
        {
          q: 'Wie finde ich auf GrowYourMusic einen Produzenten?',
          a: 'Durchsuche Produzenten und Beatmaker auf der Plattform, schreib ihnen und schick ein Angebot im selben Chat. Wenn ihr euch einig seid, haltet Honorar und Konditionen in einem Vertrag fest, den ihr beide annehmt.',
        },
        {
          q: 'Kann ich über GrowYourMusic ein Tonstudio buchen?',
          a: 'Ja. Die Studio-Karte zeigt die Studios in deiner Stadt mit ihrem Stundensatz, und du buchst eine Session direkt, mit Preis und Uhrzeit vorab bestätigt.',
        },
      ],
    },
    producers: {
      label: 'Produzenten & Beatmaker',
      metaTitle: 'GrowYourMusic für Produzenten – Beats verkaufen und bezahlt werden',
      metaDescription:
        'Verkaufe Beats mit Festpreis und eigener Seite, finde Artists für Kollaborationen, halte Honorare in Verträgen fest und erhalte Zahlungen in deine Wallet. Jetzt für den Early Access anmelden.',
      h1: 'Verkaufe deine Beats und werde für jede Kollaboration bezahlt.',
      lead: 'Stell Beats mit Festpreis und eigener Seite ein, halte das Honorar mit Artists in einem Vertrag fest und erhalte deine Zahlungen direkt in deine Wallet.',
      featuresTitle: 'Das bekommst du als Produzent',
      faq: [
        {
          q: 'Wie verkaufe ich Beats auf GrowYourMusic?',
          a: 'Stell jeden Beat mit Festpreis und eigener Seite in den Marketplace. Käufer finden ihn auf der Plattform und die Zahlung landet in deiner Wallet.',
        },
        {
          q: 'Wie werde ich für eine Kollaboration bezahlt?',
          a: 'Haltet Honorar und Konditionen in einem Vertrag fest, den beide Seiten annehmen. Zahlungen laufen über die Plattform in deine Wallet, wo du dein Guthaben siehst und auszahlst.',
        },
      ],
    },
    studios: {
      label: 'Tonstudios',
      metaTitle: 'GrowYourMusic für Tonstudios – Online gebucht werden',
      metaDescription:
        'Trag dein Tonstudio mit Stundensatz auf einer interaktiven Karte ein. Artists buchen Sessions direkt zu bestätigtem Preis und Termin. Jetzt für den Early Access anmelden.',
      h1: 'Dein Studio, gebucht von den Artists in deiner Stadt.',
      lead: 'Zeig dein Studio mit deinem Stundensatz auf der Karte. Artists buchen eine Session direkt, mit Preis und Uhrzeit vorab bestätigt.',
      featuresTitle: 'Das bekommst du als Studio',
      faq: [
        {
          q: 'Wie buchen Artists mein Studio?',
          a: 'Dein Studio erscheint mit seinem Stundensatz auf der Studio-Karte. Artists wählen eine Uhrzeit und buchen eine Session direkt, mit Preis und Uhrzeit vorab bestätigt.',
        },
        {
          q: 'Wie fülle ich mehr Sessions?',
          a: 'Poste deinen Raum, neues Equipment oder freie Termine im Feed, wo Artists, Produzenten und Manager sie sehen. Außerdem werden Studios, die sich früh anmelden, in den ersten 7 Tagen auf der Karte weiter oben angezeigt.',
        },
      ],
    },
    'audio-engineers': {
      label: 'Toningenieure',
      metaTitle: 'GrowYourMusic für Toningenieure – Mixing und Mastering verkaufen',
      metaDescription:
        'Biete Mixing und Mastering zum Festpreis mit eigener Seite an, halte die Konditionen in einem Vertrag fest und werde über die Plattform bezahlt. Jetzt für den Early Access anmelden.',
      h1: 'Verkaufe dein Mixing und Mastering an die Artists, die es brauchen.',
      lead: 'Biete Mixing und Mastering auf einer eigenen Seite zum Festpreis an, halte die Konditionen in einem Vertrag fest und werde über die Plattform bezahlt.',
      featuresTitle: 'Das bekommst du als Toningenieur',
      faq: [
        {
          q: 'Kann ich Mixing und Mastering als Service verkaufen?',
          a: 'Ja. Stell Mixing, Mastering oder beides mit Festpreis und eigener Seite in den Marketplace, damit Artists es direkt kaufen können.',
        },
        {
          q: 'Wie vereinbare ich das Honorar mit einem Artist?',
          a: 'Haltet Honorar und Konditionen in einem Vertrag fest, den du und der Artist annehmt. Ihr seht beide seinen Status und wisst so genau, was vereinbart wurde.',
        },
      ],
    },
    'visual-creators': {
      label: 'Visual Creators',
      metaTitle: 'GrowYourMusic für Visual Creators – Cover und Visuals verkaufen',
      metaDescription:
        'Verkaufe Cover-Artwork und Musik-Visuals zum Festpreis mit eigener Seite, zeig deine Arbeiten Artists und Managern und werde über die Plattform bezahlt. Jetzt für den Early Access anmelden.',
      h1: 'Verkaufe Cover und Visuals an die Artists, die Musik veröffentlichen.',
      lead: 'Stell deine Cover und Visuals zum Festpreis ein, zeig neue Arbeiten in einem Feed aus Artists, Produzenten und Managern und werde über die Plattform bezahlt.',
      featuresTitle: 'Das bekommst du als Visual Creator',
      faq: [
        {
          q: 'Kann ich Cover und Visuals verkaufen?',
          a: 'Ja. Der Marketplace umfasst neben Audio-Services auch Visuals, du kannst also Cover und Visuals mit Festpreis und eigener Seite einstellen.',
        },
        {
          q: 'Wie finden Artists meine Arbeiten?',
          a: 'Poste neue Cover und Visuals im Feed, wo Artists, Produzenten, Studios und Manager sie sehen. Deine Angebote erscheinen außerdem im Marketplace, wo Käufer bereits suchen.',
        },
      ],
    },
    managers: {
      label: 'Artist Manager',
      metaTitle: 'GrowYourMusic für Artist Manager – Ein Kalender mit deinen Artists',
      metaDescription:
        'Verwalte Sessions, Releases und Shows deiner Artists in einem gemeinsamen Kalender, verfolge jeden Song und behalte Kollaborationen und Verträge an einem Ort. Jetzt für den Early Access anmelden.',
      h1: 'Plane Sessions, Releases und Shows deiner Artists in einem gemeinsamen Kalender.',
      lead: 'Trag Termine direkt in die Kalender deiner Artists ein und verschiebe sie, sieh, wo jeder Song steht, und behalte alle Kollaborationen und Verträge an einem Ort.',
      featuresTitle: 'Das bekommst du als Manager',
      faq: [
        {
          q: 'Wie funktioniert der Manager-Zugang?',
          a: 'Deine Artists fügen dich als Manager hinzu. Dann kannst du Sessions, Releases und Shows direkt in ihrem Kalender eintragen und verschieben.',
        },
        {
          q: 'Kann ich die Releases meiner Artists verfolgen?',
          a: 'Ja. Tracks sind in Singles, EPs und Alben gruppiert, jeweils mit ihrem Fortschritt, sodass du für jeden Song den nächsten Schritt vom Demo bis zum Release siehst.',
        },
      ],
    },
  },
}

export function isRoleSlug(value: unknown): value is RoleSlug {
  return typeof value === 'string' && (ROLE_SLUGS as readonly string[]).includes(value)
}
