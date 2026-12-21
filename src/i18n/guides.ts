import type { Language } from './languages'
import type { RoleSlug } from './roles'

// Guides, served at /guides/<slug> (and /ro/guides/…, /it/…, /de/…). The slug
// stays in English in every language, like the role pages.
//
// Editorial rules (decided with the owner, Dec 2026):
// - practical guides only: no legal topics (contracts, rights, licences);
// - no prices or other figures we cannot source;
// - signed by the GrowYourMusic team;
// - platform features are described exactly as the home page does.
// The Italian and German text should get a native-speaker review.

export const GUIDE_SLUGS = ['first-studio-session'] as const
export type GuideSlug = (typeof GUIDE_SLUGS)[number]

export type GuideSection = {
  heading: string
  paragraphs?: string[]
  list?: string[]
  /** Paragraphs shown after the list. */
  after?: string[]
}

type GuideCopy = {
  title: string
  metaTitle: string
  description: string
  intro: string
  sections: GuideSection[]
  /** Closing links to the role pages this guide leads to. */
  next: { heading: string; links: { role: RoleSlug; text: string }[] }
}

type GuideMeta = {
  published: string // ISO date
  updated: string // ISO date
}

export const GUIDE_META: Record<GuideSlug, GuideMeta> = {
  'first-studio-session': { published: '2026-12-21', updated: '2026-12-21' },
}

type GuidesUi = {
  navLabel: string
  indexTitle: string
  indexMetaTitle: string
  indexDescription: string
  indexLead: string
  byline: string
  updatedLabel: string
  readingTime: (minutes: number) => string
  readGuide: string
}

export const GUIDES_UI: Record<Language, GuidesUi> = {
  en: {
    navLabel: 'Guides',
    indexTitle: 'Guides',
    indexMetaTitle: 'Guides for artists, producers and studios',
    indexDescription:
      'Practical guides for artists, producers, audio engineers and studios: recording, collaborating and releasing music.',
    indexLead: 'Practical guides for artists, producers, audio engineers and studios.',
    byline: 'By the GrowYourMusic team',
    updatedLabel: 'Updated',
    readingTime: (m) => `${m} min read`,
    readGuide: 'Read the guide',
  },
  ro: {
    navLabel: 'Ghiduri',
    indexTitle: 'Ghiduri',
    indexMetaTitle: 'Ghiduri pentru artiști, producători și studiouri',
    indexDescription:
      'Ghiduri practice pentru artiști, producători, ingineri de sunet și studiouri: înregistrare, colaborare și lansarea muzicii.',
    indexLead: 'Ghiduri practice pentru artiști, producători, ingineri de sunet și studiouri.',
    byline: 'De echipa GrowYourMusic',
    updatedLabel: 'Actualizat',
    readingTime: (m) => `${m} min de citit`,
    readGuide: 'Citește ghidul',
  },
  it: {
    navLabel: 'Guide',
    indexTitle: 'Guide',
    indexMetaTitle: 'Guide per artisti, produttori e studi',
    indexDescription:
      'Guide pratiche per artisti, produttori, fonici e studi: registrare, collaborare e pubblicare musica.',
    indexLead: 'Guide pratiche per artisti, produttori, fonici e studi.',
    byline: 'A cura del team GrowYourMusic',
    updatedLabel: 'Aggiornato',
    readingTime: (m) => `${m} min di lettura`,
    readGuide: 'Leggi la guida',
  },
  de: {
    navLabel: 'Ratgeber',
    indexTitle: 'Ratgeber',
    indexMetaTitle: 'Ratgeber für Artists, Produzenten und Studios',
    indexDescription:
      'Praktische Ratgeber für Artists, Produzenten, Toningenieure und Studios: aufnehmen, zusammenarbeiten und Musik veröffentlichen.',
    indexLead: 'Praktische Ratgeber für Artists, Produzenten, Toningenieure und Studios.',
    byline: 'Vom GrowYourMusic-Team',
    updatedLabel: 'Aktualisiert',
    readingTime: (m) => `${m} Min. Lesezeit`,
    readGuide: 'Ratgeber lesen',
  },
}

export const GUIDES: Record<Language, Record<GuideSlug, GuideCopy>> = {
  en: {
    'first-studio-session': {
      title: 'Your first studio session: how to choose a studio and what to bring',
      metaTitle: 'First studio session: how to choose a studio and what to bring',
      description:
        'How to pick the right recording studio, what to agree on when you book and what to bring to your first session, so your studio hours go into recording.',
      intro:
        'Studio time is paid by the hour, so a session goes best when the decisions are made before you walk in. This guide covers how to pick a studio, what to agree on when you book and what to bring on the day.',
      sections: [
        {
          heading: 'Pick a studio that fits what you’re recording',
          paragraphs: [
            'Start from the session, not the studio. Recording vocals over a finished beat calls for a good vocal booth and an engineer who records vocals often. A full band needs a live room with enough microphones and inputs for every instrument. Mixing or mastering needs accurate monitoring more than a big room.',
            'When you compare studios, look at:',
          ],
          list: [
            'Recent work recorded there that sounds close to what you want',
            'The rooms: a vocal booth, a live room, or both',
            'Whether an engineer is included in the hourly rate or booked separately',
            'How far it is from you, since a long trip eats into a long day',
          ],
        },
        {
          heading: 'Agree on the details when you book',
          paragraphs: [
            'Most surprises at a first session come from things nobody said out loud. Before you book, ask about these and keep the answers in writing:',
          ],
          list: [
            'The hourly rate and what it includes: the engineer, the gear, the setup time',
            'Whether setup and breaks count toward your hours',
            'How you get your files: which formats, raw takes or a rough mix, and by when',
            'The terms for cancelling or moving the session',
            'How and when you pay',
          ],
          after: [
            'On GrowYourMusic, the studio map shows each studio’s hourly rate, and you book a session with the price and time confirmed up front.',
          ],
        },
        {
          heading: 'Finish the song before the session',
          paragraphs: ['The studio is the most expensive place to finish writing. Arrive with:'],
          list: [
            'The beat or instrumental as a high-quality WAV file, plus its tempo (BPM) and key',
            'The final lyrics, on paper or on your phone',
            'A few reference tracks that sound the way you want your song to sound',
            'A demo or voice memo of how the parts go',
            'A plan for the session: which songs, which parts, in which order',
          ],
          after: [
            'If the producer isn’t coming, ask them for the beat as separate tracks (stems) as well, so the engineer can shape the instrumental around your vocal.',
          ],
        },
        {
          heading: 'What to bring on the day',
          list: [
            'Everything above, saved in one folder on your phone or laptop',
            'A USB drive or a cloud folder to take the files home',
            'Your own headphones if you’re used to them; most studios have headphones, but familiar ones help',
            'Any instrument you’ll play, tuned and with fresh strings or batteries',
            'Water, and something to eat for a long session',
          ],
        },
        {
          heading: 'During the session and after it',
          paragraphs: [
            'Record extra takes of the parts that matter most, and listen back before you leave, while everything is still set up and easy to redo. Ask the engineer to mark the takes they like best.',
            'Before you go, confirm what you’ll receive, in which format and by when, and keep it all in one place. If the song goes on to mixing, send the mix engineer the same reference tracks you used in the studio.',
          ],
        },
      ],
      next: {
        heading: 'Plan your next session on GrowYourMusic',
        links: [
          { role: 'artists', text: 'Find producers and book studios as an artist' },
          { role: 'studios', text: 'Run a studio? Get booked by artists in your city' },
        ],
      },
    },
  },
  ro: {
    'first-studio-session': {
      title: 'Prima ta sesiune în studio: cum alegi studioul și ce iei cu tine',
      metaTitle: 'Prima sesiune în studio: cum alegi studioul și ce iei cu tine',
      description:
        'Cum alegi studioul de înregistrări potrivit, ce stabilești când rezervi și ce iei cu tine la prima sesiune, ca orele de studio să se ducă pe înregistrare.',
      intro:
        'Timpul de studio se plătește la oră, așa că o sesiune merge cel mai bine când deciziile sunt luate înainte să intri pe ușă. Ghidul acesta îți arată cum alegi un studio, ce stabilești când rezervi și ce iei cu tine în ziua sesiunii.',
      sections: [
        {
          heading: 'Alege un studio potrivit pentru ce înregistrezi',
          paragraphs: [
            'Pornește de la sesiune, nu de la studio. Pentru voce pe un beat gata făcut ai nevoie de o cabină de voce bună și de un inginer care înregistrează des voce. O trupă întreagă are nevoie de o cameră de înregistrare mare, cu destule microfoane și intrări pentru fiecare instrument. Pentru mixaj sau mastering contează mai mult o monitorizare precisă decât o cameră mare.',
            'Când compari studiourile, uită-te la:',
          ],
          list: [
            'Piese înregistrate recent acolo care sună apropiat de ce vrei tu',
            'Camerele: cabină de voce, cameră de înregistrare sau amândouă',
            'Dacă inginerul e inclus în tariful orar sau se plătește separat',
            'Cât de departe e de tine, pentru că un drum lung mănâncă dintr-o zi lungă',
          ],
        },
        {
          heading: 'Stabilește detaliile când rezervi',
          paragraphs: [
            'Cele mai multe surprize de la prima sesiune vin din lucruri pe care nu le-a spus nimeni cu voce tare. Înainte să rezervi, întreabă de acestea și păstrează răspunsurile în scris:',
          ],
          list: [
            'Tariful orar și ce include: inginerul, echipamentul, timpul de pregătire',
            'Dacă pregătirea și pauzele intră în orele tale',
            'Cum primești fișierele: în ce formate, înregistrări brute sau un mix provizoriu, și până când',
            'Condițiile pentru anularea sau mutarea sesiunii',
            'Cum și când plătești',
          ],
          after: [
            'Pe GrowYourMusic, harta studiourilor arată tariful orar al fiecărui studio, iar tu rezervi o sesiune cu prețul și ora confirmate de la început.',
          ],
        },
        {
          heading: 'Termină piesa înainte de sesiune',
          paragraphs: ['Studioul e cel mai scump loc în care să termini de scris. Vino cu:'],
          list: [
            'Beat-ul sau instrumentalul ca fișier WAV de calitate, plus tempoul (BPM) și tonalitatea',
            'Versurile finale, pe hârtie sau în telefon',
            'Câteva piese de referință care sună cum vrei să sune piesa ta',
            'Un demo sau o înregistrare vocală cu cum merg părțile',
            'Un plan pentru sesiune: ce piese, ce părți și în ce ordine',
          ],
          after: [
            'Dacă producătorul nu vine cu tine, cere-i beat-ul și pe piste separate (stem-uri), ca inginerul să poată potrivi instrumentalul în jurul vocii tale.',
          ],
        },
        {
          heading: 'Ce iei cu tine în ziua sesiunii',
          list: [
            'Tot ce e mai sus, salvat într-un singur folder în telefon sau laptop',
            'Un stick USB sau un folder în cloud ca să iei fișierele acasă',
            'Căștile tale, dacă ești obișnuit cu ele; majoritatea studiourilor au căști, dar cele cunoscute ajută',
            'Orice instrument la care cânți, acordat și cu corzi sau baterii noi',
            'Apă și ceva de mâncare pentru o sesiune lungă',
          ],
        },
        {
          heading: 'În timpul sesiunii și după',
          paragraphs: [
            'Înregistrează mai multe variante pentru părțile care contează cel mai mult și ascultă-le înainte să pleci, cât totul e încă montat și ușor de refăcut. Roagă-l pe inginer să marcheze variantele care îi plac cel mai mult.',
            'Înainte să pleci, confirmă ce primești, în ce format și până când, și păstrează totul într-un singur loc. Dacă piesa merge mai departe la mixaj, trimite-i inginerului de mixaj aceleași piese de referință pe care le-ai folosit în studio.',
          ],
        },
      ],
      next: {
        heading: 'Planifică-ți următoarea sesiune pe GrowYourMusic',
        links: [
          { role: 'artists', text: 'Găsește producători și rezervă studiouri ca artist' },
          { role: 'studios', text: 'Ai un studio? Fii rezervat de artiștii din orașul tău' },
        ],
      },
    },
  },
  it: {
    'first-studio-session': {
      title: 'La tua prima sessione in studio: come scegliere lo studio e cosa portare',
      metaTitle: 'Prima sessione in studio: come scegliere lo studio e cosa portare',
      description:
        'Come scegliere lo studio di registrazione giusto, cosa concordare quando prenoti e cosa portare alla prima sessione, così le ore in studio vanno nella registrazione.',
      intro:
        'Lo studio si paga a ore, quindi una sessione va meglio quando le decisioni sono prese prima di entrare. Questa guida spiega come scegliere uno studio, cosa concordare quando prenoti e cosa portare il giorno della sessione.',
      sections: [
        {
          heading: 'Scegli uno studio adatto a quello che registri',
          paragraphs: [
            'Parti dalla sessione, non dallo studio. Per registrare la voce su un beat già pronto servono una buona cabina voce e un fonico che registra spesso voci. Una band completa ha bisogno di una sala di ripresa con abbastanza microfoni e ingressi per ogni strumento. Per mix o mastering conta più un ascolto preciso che una sala grande.',
            'Quando confronti gli studi, guarda:',
          ],
          list: [
            'Lavori recenti registrati lì che suonano vicini a quello che vuoi',
            'Le sale: cabina voce, sala di ripresa o entrambe',
            'Se il fonico è incluso nella tariffa oraria o si prenota a parte',
            'Quanto è lontano da te, perché un lungo viaggio toglie tempo a una lunga giornata',
          ],
        },
        {
          heading: 'Concorda i dettagli quando prenoti',
          paragraphs: [
            'La maggior parte delle sorprese alla prima sessione nasce da cose che nessuno ha detto ad alta voce. Prima di prenotare, chiedi queste cose e tieni le risposte per iscritto:',
          ],
          list: [
            'La tariffa oraria e cosa include: il fonico, l’attrezzatura, il tempo di preparazione',
            'Se preparazione e pause rientrano nelle tue ore',
            'Come ricevi i file: in quali formati, take grezze o un mix provvisorio, ed entro quando',
            'Le condizioni per annullare o spostare la sessione',
            'Come e quando paghi',
          ],
          after: [
            'Su GrowYourMusic, la mappa degli studi mostra la tariffa oraria di ogni studio e prenoti una sessione con prezzo e orario confermati in anticipo.',
          ],
        },
        {
          heading: 'Finisci il brano prima della sessione',
          paragraphs: ['Lo studio è il posto più costoso in cui finire di scrivere. Arriva con:'],
          list: [
            'Il beat o la base in un file WAV di qualità, con tempo (BPM) e tonalità',
            'Il testo definitivo, su carta o sul telefono',
            'Qualche brano di riferimento che suona come vuoi che suoni il tuo',
            'Un demo o un memo vocale di come vanno le parti',
            'Un piano per la sessione: quali brani, quali parti e in che ordine',
          ],
          after: [
            'Se il produttore non viene con te, chiedigli anche il beat a tracce separate (stem), così il fonico può adattare la base intorno alla tua voce.',
          ],
        },
        {
          heading: 'Cosa portare il giorno della sessione',
          list: [
            'Tutto quello che c’è sopra, salvato in un’unica cartella sul telefono o sul portatile',
            'Una chiavetta USB o una cartella cloud per portare a casa i file',
            'Le tue cuffie, se ci sei abituato; quasi tutti gli studi ne hanno, ma quelle che conosci aiutano',
            'Ogni strumento che suonerai, accordato e con corde o batterie nuove',
            'Acqua e qualcosa da mangiare per una sessione lunga',
          ],
        },
        {
          heading: 'Durante la sessione e dopo',
          paragraphs: [
            'Registra più take delle parti che contano di più e riascoltale prima di andare via, finché tutto è ancora montato e facile da rifare. Chiedi al fonico di segnare le take che preferisce.',
            'Prima di andare, conferma cosa riceverai, in quale formato ed entro quando, e tieni tutto in un unico posto. Se il brano passa al mix, manda al fonico di mix gli stessi brani di riferimento che hai usato in studio.',
          ],
        },
      ],
      next: {
        heading: 'Pianifica la tua prossima sessione su GrowYourMusic',
        links: [
          { role: 'artists', text: 'Trova produttori e prenota studi come artista' },
          { role: 'studios', text: 'Hai uno studio? Fatti prenotare dagli artisti della tua città' },
        ],
      },
    },
  },
  de: {
    'first-studio-session': {
      title: 'Deine erste Studio-Session: So wählst du das Studio und das bringst du mit',
      metaTitle: 'Erste Studio-Session: Studio wählen und was du mitbringst',
      description:
        'Wie du das richtige Tonstudio wählst, was du bei der Buchung klärst und was du zur ersten Session mitbringst, damit deine Studiostunden ins Aufnehmen fließen.',
      intro:
        'Studiozeit wird pro Stunde bezahlt, deshalb läuft eine Session am besten, wenn die Entscheidungen fallen, bevor du reinkommst. Dieser Ratgeber zeigt, wie du ein Studio wählst, was du bei der Buchung klärst und was du am Tag der Session mitbringst.',
      sections: [
        {
          heading: 'Wähl ein Studio, das zu deiner Aufnahme passt',
          paragraphs: [
            'Geh von der Session aus, nicht vom Studio. Für Vocals auf einem fertigen Beat brauchst du eine gute Gesangskabine und einen Toningenieur, der oft Vocals aufnimmt. Eine ganze Band braucht einen Aufnahmeraum mit genug Mikrofonen und Eingängen für jedes Instrument. Für Mixing oder Mastering zählt eine präzise Abhöre mehr als ein großer Raum.',
            'Wenn du Studios vergleichst, achte auf:',
          ],
          list: [
            'Aktuelle Aufnahmen aus dem Studio, die ähnlich klingen wie das, was du willst',
            'Die Räume: Gesangskabine, Aufnahmeraum oder beides',
            'Ob ein Toningenieur im Stundensatz enthalten ist oder extra gebucht wird',
            'Wie weit es von dir entfernt ist, denn eine lange Anfahrt kostet Zeit an einem langen Tag',
          ],
        },
        {
          heading: 'Kläre die Details bei der Buchung',
          paragraphs: [
            'Die meisten Überraschungen bei einer ersten Session kommen von Dingen, die niemand ausgesprochen hat. Frag vor der Buchung danach und halte die Antworten schriftlich fest:',
          ],
          list: [
            'Den Stundensatz und was er enthält: Toningenieur, Equipment, Aufbauzeit',
            'Ob Aufbau und Pausen zu deinen Stunden zählen',
            'Wie du deine Dateien bekommst: in welchen Formaten, als rohe Takes oder grober Mix, und bis wann',
            'Die Bedingungen, um die Session abzusagen oder zu verschieben',
            'Wie und wann du bezahlst',
          ],
          after: [
            'Auf GrowYourMusic zeigt die Studio-Karte den Stundensatz jedes Studios, und du buchst eine Session mit Preis und Uhrzeit vorab bestätigt.',
          ],
        },
        {
          heading: 'Mach den Song vor der Session fertig',
          paragraphs: ['Das Studio ist der teuerste Ort, um einen Song fertig zu schreiben. Komm mit:'],
          list: [
            'Dem Beat oder Instrumental als hochwertige WAV-Datei, dazu Tempo (BPM) und Tonart',
            'Dem fertigen Text, auf Papier oder auf dem Handy',
            'Ein paar Referenztracks, die so klingen, wie dein Song klingen soll',
            'Einer Demo oder Sprachnotiz, wie die Parts gehen',
            'Einem Plan für die Session: welche Songs, welche Parts, in welcher Reihenfolge',
          ],
          after: [
            'Wenn der Produzent nicht mitkommt, lass dir den Beat auch als einzelne Spuren (Stems) geben, damit der Toningenieur das Instrumental um deine Stimme herum anpassen kann.',
          ],
        },
        {
          heading: 'Das bringst du am Tag der Session mit',
          list: [
            'Alles oben Genannte, in einem Ordner auf Handy oder Laptop gespeichert',
            'Einen USB-Stick oder einen Cloud-Ordner, um die Dateien mitzunehmen',
            'Deine eigenen Kopfhörer, wenn du an sie gewöhnt bist; die meisten Studios haben welche, aber vertraute helfen',
            'Jedes Instrument, das du spielst, gestimmt und mit frischen Saiten oder Batterien',
            'Wasser und etwas zu essen für eine lange Session',
          ],
        },
        {
          heading: 'Während der Session und danach',
          paragraphs: [
            'Nimm von den wichtigsten Parts zusätzliche Takes auf und hör sie dir an, bevor du gehst, solange noch alles aufgebaut ist und sich leicht wiederholen lässt. Bitte den Toningenieur, die Takes zu markieren, die ihm am besten gefallen.',
            'Bevor du gehst, kläre, was du bekommst, in welchem Format und bis wann, und bewahre alles an einem Ort auf. Wenn der Song danach gemischt wird, schick dem Mix-Engineer dieselben Referenztracks, die du im Studio benutzt hast.',
          ],
        },
      ],
      next: {
        heading: 'Plan deine nächste Session auf GrowYourMusic',
        links: [
          { role: 'artists', text: 'Als Artist Produzenten finden und Studios buchen' },
          { role: 'studios', text: 'Du betreibst ein Studio? Lass dich von Artists in deiner Stadt buchen' },
        ],
      },
    },
  },
}

export function isGuideSlug(value: unknown): value is GuideSlug {
  return typeof value === 'string' && (GUIDE_SLUGS as readonly string[]).includes(value)
}

/** Rough reading time: ~200 words a minute, at least 1 minute. */
export function readingMinutes(guide: GuideCopy): number {
  const text = [
    guide.intro,
    ...guide.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? []), ...(s.after ?? [])]),
  ].join(' ')
  return Math.max(1, Math.round(text.split(/\s+/).length / 200))
}
