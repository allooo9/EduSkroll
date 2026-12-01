import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ClipboardList,
  Compass,
  ExternalLink,
  GraduationCap,
  Heart,
  LogOut,
  MapPin,
  RefreshCw,
  Search,
  SlidersHorizontal,
  User,
} from 'lucide-react';


const LOGO_FILES = {
  neroConSottotitolo: [
    '/logo/Neroconsottotitolo.png',
    './logo/Neroconsottotitolo.png',
    '/logo/Neroconsottotitolo.PNG',
    '/logo/Neroconsottotitolo.jpg',
    '/logo/Neroconsottotitolo.webp',
  ],
  neroSenzaSottotitolo: [
    '/logo/Nerosenzasottotitolo.png',
    './logo/Nerosenzasottotitolo.png',
    '/logo/Nerosenzasottotitolo.PNG',
    '/logo/Nerosenzasottotitolo.jpg',
    '/logo/Nerosenzasottotitolo.webp',
  ],
  biancoConSottotitolo: [
    '/logo/Biancoconsottotitolo.png',
    './logo/Biancoconsottotitolo.png',
    '/logo/Biancoconsottotitolo.PNG',
    '/logo/Biancoconsottotitolo.jpg',
    '/logo/Biancoconsottotitolo.webp',
  ],
  biancoSenzaSottotitolo: [
    '/logo/Biancosenzasottotitolo.png',
    './logo/Biancosenzasottotitolo.png',
    '/logo/Biancosenzasottotitolo.PNG',
    '/logo/Biancosenzasottotitolo.jpg',
    '/logo/Biancosenzasottotitolo.webp',
  ],
  soloCappello: [
    '/logo/Solocappello.png',
    './logo/Solocappello.png',
    '/logo/Solocappello.PNG',
    '/logo/Solocappello.jpg',
    '/logo/Solocappello.webp',
  ],
};

function BrandLogo({
  variant,
  className = '',
  style = {},
  alt = 'EduSkroll',
}) {
  const candidates = LOGO_FILES[variant] || LOGO_FILES.neroSenzaSottotitolo;
  const [idx, setIdx] = useState(0);

  React.useEffect(() => {
    setIdx(0);
  }, [variant]);

  const src = candidates[Math.min(idx, candidates.length - 1)];

  return (
    <img
      src={src}
      alt={alt}
      style={style}
      onError={() => {
        if (idx < candidates.length - 1) {
          setIdx((i) => i + 1);
        }
      }}
      className={className}
    />
  );
}

const ATENEO_SITI = {
  'Politecnico di Milano (PoliMi)': 'https://www.polimi.it',
  'Università degli Studi di Milano-Bicocca': 'https://www.unimib.it',
  'Università degli Studi di Milano (UniMi)': 'https://www.unimi.it',
};

const ATENEO_FOTO = {
  'Politecnico di Milano (PoliMi)': '/images/polimi.png',
  'Università degli Studi di Milano-Bicocca': '/images/bicocca.png',
  'Università degli Studi di Milano (UniMi)': '/images/unimi.png',
};

function inferisciProfiloCorso(titolo, ateneo, categoria) {
  const t = titolo.toLowerCase();
  const tags = new Set();
  let area = 'Scienze & Tecnologia';
  let attitudine = 'Analisi & Problem Solving';
  let media =
    ateneo.includes('PoliMi')
      ? '/images/polimi.png'
      : ateneo.includes('Bicocca')
      ? '/images/bicocca.png'
      : '/images/unimi.png';
  let videoUrl =
    'https://assets.mixkit.co/videos/preview/mixkit-students-walking-in-a-university-campus-4519-large.mp4';

  if (
    t.includes('design') ||
    t.includes('architett') ||
    t.includes('urbanistica') ||
    t.includes('landscape') ||
    t.includes('paesaggio') ||
    t.includes('moda') ||
    t.includes('fashion') ||
    t.includes('interior') ||
    t.includes('spatial') ||
    t.includes('teatro') ||
    t.includes('arte') ||
    t.includes('musica') ||
    t.includes('music')
  ) {
    area = 'Design, Architettura & Arti';
    attitudine = 'Creatività & Progettazione';
    tags.add('creativita');
    tags.add('progetto');
    tags.add('estetica');
    media =
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80';
    videoUrl =
      'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-designer-working-on-a-sketch-4642-large.mp4';
  } else if (
    t.includes('informatica') ||
    t.includes('artificial intelligence') ||
    t.includes('computer') ||
    t.includes('cyber') ||
    t.includes('data science') ||
    t.includes('geoinformatics') ||
    t.includes('computing') ||
    t.includes('sicurezza') ||
    t.includes('bioinformatics') ||
    t.includes('health informatics') ||
    t.includes('telecommunication') ||
    t.includes('telecomunicazioni')
  ) {
    area = 'Informatica, AI & Dati';
    attitudine = 'Logica, Codice & Dati';
    tags.add('tech');
    tags.add('codice');
    tags.add('dati');
    media =
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80';
    videoUrl =
      'https://assets.mixkit.co/videos/preview/mixkit-programming-code-on-a-screen-41645-large.mp4';
  } else if (
    t.includes('ingegneria') ||
    t.includes('engineering') ||
    t.includes('fisica') ||
    t.includes('physics') ||
    t.includes('matematica') ||
    t.includes('mathematical') ||
    t.includes('materiali') ||
    t.includes('materials') ||
    t.includes('chimica') ||
    t.includes('chemical') ||
    t.includes('geologiche') ||
    t.includes('geophysics')
  ) {
    area = 'Ingegneria & Scienze Esatte';
    attitudine = 'Analisi & Problem Solving';
    tags.add('stem');
    tags.add('tecnologia');
    tags.add('matematica');
    media =
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=80';
  } else if (
    t.includes('medicina') ||
    t.includes('medicine') ||
    t.includes('infermieristica') ||
    t.includes('fisioterapia') ||
    t.includes('ostetricia') ||
    t.includes('odontoiatria') ||
    t.includes('farmacia') ||
    t.includes('farmaceutiche') ||
    t.includes('biotec') ||
    t.includes('biolog') ||
    t.includes('sanitar') ||
    t.includes('dietistica') ||
    t.includes('logopedia') ||
    t.includes('ortottica') ||
    t.includes('podologia') ||
    t.includes('ottica') ||
    t.includes('optometr') ||
    t.includes('biomedical') ||
    t.includes('veterinaria') ||
    t.includes('nutrizione') ||
    t.includes('salute') ||
    t.includes('terapia') ||
    t.includes('tecniche')
  ) {
    area = 'Medicina, Salute & Biotecnologie';
    attitudine = 'Ricerca Scientifica & Cura';
    tags.add('salute');
    tags.add('biologia');
    tags.add('persone');
    media =
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80';
  } else if (
    t.includes('economia') ||
    t.includes('economics') ||
    t.includes('management') ||
    t.includes('finance') ||
    t.includes('finanza') ||
    t.includes('marketing') ||
    t.includes('statistica') ||
    t.includes('giurisprudenza') ||
    t.includes('giuridiche') ||
    t.includes('law') ||
    t.includes('politics') ||
    t.includes('politiche') ||
    t.includes('internazionali')
  ) {
    area = 'Economia, Management & Diritto';
    attitudine = 'Strategia, Mercati & Organizzazione';
    tags.add('business');
    tags.add('mercati');
    tags.add('strategia');
    media =
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80';
  } else if (
    t.includes('psicolog') ||
    t.includes('neuropsicologia') ||
    t.includes('cognitive') ||
    t.includes('sociologia') ||
    t.includes('social') ||
    t.includes('educazione') ||
    t.includes('pedagogiche') ||
    t.includes('servizio sociale') ||
    t.includes('antropologia') ||
    t.includes('comunicazione') ||
    t.includes('lettere') ||
    t.includes('filosofia') ||
    t.includes('storia') ||
    t.includes('lingue') ||
    t.includes('mediazione') ||
    t.includes('beni culturali') ||
    t.includes('archeologia') ||
    t.includes('editoria')
  ) {
    area = 'Psicologia, Comunicazione & Studi Umanistici';
    attitudine = 'Relazione, Cultura & Comunicazione';
    tags.add('umanistico');
    tags.add('persone');
    tags.add('comunicazione');
    media =
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80';
  } else if (
    t.includes('ambiente') ||
    t.includes('agricolt') ||
    t.includes('agrarie') ||
    t.includes('aliment') ||
    t.includes('food') ||
    t.includes('viticoltura') ||
    t.includes('viticole') ||
    t.includes('naturali') ||
    t.includes('sostenibil') ||
    t.includes('sustainab') ||
    t.includes('marine') ||
    t.includes('plant') ||
    t.includes('montan')
  ) {
    area = 'Ambiente, Agraria & Sostenibilità';
    attitudine = 'Sostenibilità & Scienze della Terra';
    tags.add('ambiente');
    tags.add('sostenibilita');
    tags.add('natura');
    media =
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80';
  }

  media = ateneo.includes('PoliMi') ? '/images/polimi.png' : ateneo.includes('Bicocca') ? '/images/bicocca.png' : '/images/unimi.png';

  return {
    area,
    attitudine,
    tags: Array.from(tags),
    media,
    videoUrl,
    durata:
      categoria === 'Triennale'
        ? '3 anni'
        : categoria === 'Magistrale'
        ? '2 anni'
        : t.includes('6 anni')
        ? '6 anni'
        : '5 anni',
    lingua:
      /engineering|science|design for|digital|artificial|data|economics|international|medicine|cognitive|global|law|migration|politics|cultural|medical|environmental|plant|food|bioinformatics|biomedical|quantitative|safety|sustainable|valorization|applied|human-centered|astrophysics|marine|materials|optometry/i.test(
        titolo
      )
        ? 'Inglese / Bilingue'
        : 'Italiano',
  };
}

function creaCorso(id, ateneo, categoria, titolo, extra = {}) {
  const profilo = inferisciProfiloCorso(titolo, ateneo, categoria);
  return {
    id,
    ateneo,
    sitoAteneo: ATENEO_SITI[ateneo] || 'https://www.universitaly.it',
    citta: 'Milano',
    categoria,
    titolo,
    area: profilo.area,
    attitudine: profilo.attitudine,
    tags: profilo.tags,
    durata: profilo.durata,
    lingua: profilo.lingua,
    media: profilo.media,
    videoUrl: profilo.videoUrl,
    usaVideo: false,
    sponsorizzato: false,
    openDay: Boolean(extra.openDay),
    mapsUrl:
      extra.mapsUrl ||
      `https://maps.google.com/?q=${encodeURIComponent(ateneo + ' Milano')}`,
    descrizione: `Corso di laurea (${categoria}) in ${titolo} presso ${ateneo}. Percorso focalizzato su ${profilo.attitudine.toLowerCase()} nell'ambito ${profilo.area}.`,
    sbocchi: `Ruoli specialistici e progettuali legati a ${profilo.area.toLowerCase()}, consulenza, ricerca e sviluppo in ambito nazionale e internazionale.`,
    pianoStudio: `Fondamenti disciplinari nel primo anno, laboratori applicativi e moduli caratterizzanti su ${titolo}, tirocinio o project work e prova finale.`,
  };
}

const CATALOGO_CORSI = [
  // POLIMI - Triennali (27)
  ...[
    'Design degli Interni',
    'Design del Prodotto Industriale',
    'Design della Comunicazione',
    'Design della Moda',
    'Engineering Science',
    'Industrial Engineering',
    'Ingegneria Aerospaziale',
    'Ingegneria Biomedica',
    'Ingegneria Chimica',
    'Ingegneria Civile',
    'Ingegneria dei Materiali e delle Nanotecnologie',
    "Ingegneria dell'Automazione",
    'Ingegneria della Produzione Industriale',
    'Ingegneria Edile e delle Costruzioni',
    'Ingegneria Elettrica',
    'Ingegneria Elettronica',
    'Ingegneria Energetica',
    'Ingegneria Fisica',
    'Ingegneria Gestionale',
    'Ingegneria Informatica',
    'Ingegneria Matematica',
    'Ingegneria Meccanica',
    "Ingegneria per l'Ambiente e il Territorio",
    'Interaction Design',
    'Process Engineering',
    "Progettazione dell'Architettura",
    'Urbanistica: Città Ambiente Paesaggio',
  ].map((titolo, idx) =>
    creaCorso(`polimi-t-${idx + 1}`, 'Politecnico di Milano (PoliMi)', 'Triennale', titolo, {
      sponsorizzato: false,
      openDay: idx % 3 === 0,
      usaVideo: false,
      mapsUrl: 'https://maps.google.com/?q=Politecnico+di+Milano+Piazza+Leonardo+da+Vinci',
    })
  ),

  // POLIMI - Ciclo Unico (1)
  creaCorso(
    'polimi-cu-1',
    'Politecnico di Milano (PoliMi)',
    'Ciclo Unico',
    'Ingegneria Edile-Architettura',
    {
      openDay: true,
      mapsUrl: 'https://maps.google.com/?q=Politecnico+di+Milano',
    }
  ),

  // POLIMI - Magistrali (45)
  ...[
    'Aeronautical Engineering – Ingegneria Aeronautica',
    'Agricultural Engineering',
    'Architectural Design and History – Progettazione Architettonica e Storia',
    'Architectural Engineering',
    'Architettura',
    "Automation and Control Engineering – Ingegneria dell'Automazione",
    'Bioinformatics for Computational Genomics',
    'Biomedical Engineering – Ingegneria Biomedica',
    'Building Engineering for Sustainability',
    'Chemical Engineering – Ingegneria Chimica',
    'Civil Engineering for Risk Mitigation',
    'Computer Science and Engineering – Ingegneria Informatica',
    'Cyber Risk Strategy and Governance',
    'Design & Engineering – Progetto e Ingegnerizzazione del Prodotto Industriale',
    'Design della Comunicazione',
    'Design for the Fashion System',
    'Digital and Interaction Design',
    'Electrical Engineering – Ingegneria Elettrica',
    'Electronics Engineering – Ingegneria Elettronica',
    'Energy Engineering – Ingegneria Energetica',
    'Engineering Physics – Ingegneria Fisica',
    'Food Engineering',
    'Geoinformatics Engineering – Ingegneria Geoinformatica',
    'Health Informatics',
    'High Performance Computing Engineering',
    'Industrial Safety and Risk Engineering',
    'Ingegneria Civile – Civil Engineering',
    "Ingegneria per l'Ambiente e il Territorio – Environmental and Land Planning Engineering",
    'Integrated Product Design',
    'Interior and Spatial Design',
    'Landscape Architecture – Land Landscape Heritage',
    'Management Engineering – Ingegneria Gestionale',
    'Management of Built Environment – Gestione del Costruito',
    'Materials Engineering and Nanotechnology – Ingegneria dei Materiali e delle Nanotecnologie',
    'Mathematical Engineering',
    'Mechanical Engineering – Ingegneria Meccanica',
    'Mobility Engineering',
    'Music and Acoustic Engineering',
    'Nuclear Engineering – Ingegneria Nucleare',
    'Product Service System Design',
    'Space Engineering – Ingegneria Spaziale',
    'Sustainable Architecture and Landscape Design – Architettura Sostenibile e Progetto del Paesaggio',
    'Telecommunication Engineering – Ingegneria delle Telecomunicazioni',
    'Transformative Sustainability',
    'Urban Planning and Policy Design – Pianificazione Urbana e Politiche Territoriali',
  ].map((titolo, idx) =>
    creaCorso(`polimi-m-${idx + 1}`, 'Politecnico di Milano (PoliMi)', 'Magistrale', titolo, {
      openDay: idx % 5 === 0,
      mapsUrl: 'https://maps.google.com/?q=Politecnico+di+Milano',
    })
  ),

  // BICOCCA - Triennali (38)
  ...[
    'Biotecnologie',
    'Fisica',
    'Informatica',
    'Matematica',
    'Ottica e Optometria',
    'Physical Sciences for Innovative Technologies',
    'Scienza e Nanotecnologia dei Materiali',
    'Scienze Biologiche',
    'Scienze e Tecnologie Chimiche',
    'Scienze e Tecnologie Geologiche',
    "Scienze e Tecnologie per l'Ambiente",
    'Artificial Intelligence',
    'Economia Aziendale e Management',
    'Economia e Amministrazione delle Imprese',
    'Economia, Analisi dei Dati e Management',
    'Economia, Banca e Finanza',
    'Economics and Science for Environmental Sustainability',
    'Marketing, Comunicazione Aziendale e Mercati Globali',
    'Statistica e Gestione delle Informazioni',
    'Statistica, Machine Learning ed Economia',
    'Comunicazione Interculturale',
    "Scienze dell'Educazione",
    'Fisioterapia',
    'Igiene Dentale',
    'Infermieristica',
    'Ostetricia',
    'Tecniche di Laboratorio Biomedico',
    'Tecniche di Radiologia Medica, per Immagini e Radioterapia',
    "Terapia della Neuro e Psicomotricità dell'Età Evolutiva",
    'Scienze dei Servizi Giuridici',
    'Scienze Giuridiche e Innovazione',
    'Interpretariato e Traduzione in Lingua dei Segni Italiana (LIS) e Lingua dei Segni Italiana Tattile (LIST)',
    'Scienze e Tecniche Psicologiche',
    'Scienze Psicosociali della Comunicazione',
    'Sociologia',
    'Servizio Sociale',
    "Scienze dell'Organizzazione",
    'Scienze del Turismo e Comunità Locale',
  ].map((titolo, idx) =>
    creaCorso(
      `bicocca-t-${idx + 1}`,
      'Università degli Studi di Milano-Bicocca',
      'Triennale',
      titolo,
      {
        sponsorizzato: false,
        openDay: idx % 3 === 1,
        usaVideo: false,
        mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano+Bicocca',
      }
    )
  ),

  // BICOCCA - Magistrali (41)
  ...[
    'Artificial Intelligence for Science and Technology',
    'Astrophysics and Space Physics',
    'Biologia',
    'Biotecnologie Industriali',
    'Data Science',
    'Economics and Technologies for Sustainability',
    'Fisica',
    'Informatica',
    'Marine Sciences – Scienze Marine',
    'Matematica',
    'Materials Science and Nanotechnology',
    'Optometry and Vision Science',
    'Scienze e Tecnologie Chimiche',
    'Scienze e Tecnologie Geologiche',
    "Scienze e Tecnologie per l'Ambiente e il Territorio",
    'Teoria e Tecnologia della Comunicazione',
    'Biostatistica',
    'Economia del Turismo',
    'Economia e Finanza',
    'International Economics',
    'Management e Design dei Servizi',
    'Marketing e Mercati Globali',
    'Scienze Economico-Aziendali',
    'Scienze Statistiche ed Economiche',
    'Antropologia Culturale e Sociale',
    'Formazione e Sviluppo delle Risorse Umane',
    'Linguaggi Artistici per la Formazione',
    'Scienze Pedagogiche',
    'Analisi dei Processi Sociali',
    'Programmazione e Gestione delle Politiche e dei Servizi Sociali',
    'Sicurezza, Devianza e Gestione dei Rischi',
    'Turismo, Territorio e Sviluppo Locale',
    'Applied Experimental Psychological Sciences',
    'Neuropsicologia e Neuroscienze Cognitive',
    'Psicologia Clinica',
    'Psicologia dello Sviluppo e dei Processi Educativi',
    'Psicologia Sociale, Economica e delle Decisioni',
    'Diritto delle Organizzazioni Pubbliche e Private',
    'Human-Centered Artificial Intelligence',
    'Biotecnologie Mediche',
    'Scienze Infermieristiche e Ostetriche',
  ].map((titolo, idx) =>
    creaCorso(
      `bicocca-m-${idx + 1}`,
      'Università degli Studi di Milano-Bicocca',
      'Magistrale',
      titolo,
      {
        openDay: idx % 4 === 1,
        mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano+Bicocca',
      }
    )
  ),

  // UNIMI - Triennali (69)
  ...[
    'Agricoltura sostenibile',
    'Artificial Intelligence',
    'Beni culturali: scienze, tecnologie e diagnostica',
    'Biotecnologia',
    'Biotecnologie mediche',
    'Chimica',
    'Chimica industriale',
    'Fisica',
    'Informatica',
    'Informatica musicale',
    'Informatica per la comunicazione digitale',
    'Matematica',
    'Scienze ambientali e politiche per la sostenibilità',
    'Scienze biologiche',
    'Scienze geologiche',
    'Scienze naturali',
    'Sicurezza dei sistemi e delle reti informatiche',
    'Sicurezza informatica e intelligenza artificiale',
    'Tossicologia per la sicurezza umana e ambientale',
    "Allevamento e benessere degli animali d'affezione",
    'Produzione e protezione delle piante e dei sistemi del verde',
    'Scienze della ristorazione e distribuzione degli alimenti',
    'Scienze delle produzioni animali',
    'Scienze e tecnologie per alimenti sostenibili',
    'Sistemi digitali in agricoltura',
    "Tecnologie e gestione dell'impresa casearia",
    "Valorizzazione e tutela dell'ambiente e del territorio montano",
    'Viticoltura ed enologia',
    'Comunicazione e società',
    'Economia aziendale',
    'Economia e management',
    'Economics: Behavior, Data and Policy',
    'International Politics, Law and Economics',
    'Management delle organizzazioni e del lavoro',
    'Management, governance e innovazione nel pubblico e nel socio-sanitario',
    "Mediazione linguistica e culturale applicata all'ambito economico, giuridico e sociale",
    'Scienze internazionali e istituzioni europee',
    'Scienze politiche',
    'Scienze sociali per la globalizzazione',
    'Ancient Civilizations for the Contemporary World',
    'Filosofia',
    'Geografia, ambiente e territorio',
    'Lettere',
    'Lingue e letterature moderne',
    'Scienze dei beni culturali',
    'Scienze umanistiche per la comunicazione',
    'Storia',
    'Interpretariato e traduzione in lingua dei segni italiana (LIS) e lingua dei segni italiana tattile (LIST)',
    'Assistenza sanitaria',
    'Dietistica',
    'Fisioterapia',
    'Igiene dentale',
    'Infermieristica',
    'Logopedia',
    'Ortottica ed assistenza oftalmologica',
    'Ostetricia',
    'Podologia',
    'Tecnica della riabilitazione psichiatrica',
    'Tecniche audiometriche',
    'Tecniche audioprotesiche',
    "Tecniche della prevenzione nell'ambiente e nei luoghi di lavoro",
    'Tecniche di fisiopatologia cardiocircolatoria e perfusione cardiovascolare',
    'Tecniche di laboratorio biomedico',
    'Tecniche di neurofisiopatologia',
    'Tecniche di radiologia medica, per immagini e radioterapia',
    'Tecniche ortopediche',
    "Terapia della neuro e psicomotricità dell'età evolutiva",
    'Terapia occupazionale',
    'Scienze dei prodotti naturali per la salute – SEPNAS',
  ].map((titolo, idx) =>
    creaCorso(
      `unimi-t-${idx + 1}`,
      'Università degli Studi di Milano (UniMi)',
      'Triennale',
      titolo,
      {
        sponsorizzato: false,
        openDay: idx % 3 === 2,
        usaVideo: false,
        mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano+Via+Festa+del+Perdono',
      }
    )
  ),

  // UNIMI - Ciclo Unico (7)
  ...[
    'Chimica e Tecnologia Farmaceutiche – 5 anni',
    'Farmacia – 5 anni',
    'Giurisprudenza – 5 anni',
    'Medicina e Chirurgia – 6 anni',
    'Medicine and Surgery – International Medical School – 6 anni',
    'Medicina Veterinaria – 5 anni',
    'Odontoiatria e Protesi Dentaria – 6 anni',
  ].map((titolo, idx) =>
    creaCorso(
      `unimi-cu-${idx + 1}`,
      'Università degli Studi di Milano (UniMi)',
      'Ciclo Unico',
      titolo,
      {
        openDay: true,
        mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano',
      }
    )
  ),

  // UNIMI - Magistrali (82)
  ...[
    'Artificial Intelligence for Science and Technology',
    'Bioinformatics for Computational Genomics',
    'Biodiversità ed evoluzione biologica',
    'Biogeoscienze: analisi degli ecosistemi e comunicazione delle scienze',
    'Biologia applicata alla ricerca biomedica',
    'Biologia applicata alle scienze della nutrizione',
    'Biomedical Omics',
    'Biotechnology for the Bioeconomy',
    'Biotecnologie del farmaco',
    'Cosmetic Industrial Science',
    'Fisica',
    'Geophysics',
    'Informatica',
    'Matematica',
    'Molecular Biology of the Cell',
    'Molecular Biotechnology and Bioinformatics',
    'Quantitative Biology',
    'Safety Assessment of Xenobiotics and Biotechnological Products',
    'Scienze chimiche',
    'Scienze della Terra',
    'Sicurezza informatica',
    'Sustainable Industrial Chemistry',
    'Alimentazione e nutrizione umana',
    'Environmental and Food Economics',
    'Plant Science',
    'Scienze agrarie per la sostenibilità',
    'Scienze biotecnologiche veterinarie',
    'Scienze della produzione e protezione delle piante',
    'Scienze e tecnologie alimentari',
    'Scienze e tecnologie delle produzioni animali',
    'Scienze viticole ed enologiche',
    'Sustainable Natural Resource Management',
    'Valorization and Sustainable Development of Mountain Areas',
    'Data Science for Economics and Health',
    "Economia aziendale, diritto e governance d'impresa",
    'Economics and Political Science',
    'Finance and Economics',
    'Management delle aziende sanitarie e del settore salute',
    'Management of Human Resources: People, Data and Intelligent Technologies',
    'Management of Innovation and Entrepreneurship',
    'Amministrazioni e politiche pubbliche',
    'Computational Social and Political Science',
    'Global Politics and Society',
    'Law and Sustainable Development',
    'Migration Studies and New Societies',
    'Politics, Philosophy and Public Affairs',
    'Relazioni internazionali',
    'Scienze politiche e di governo',
    'Archeologia',
    'Cultural, Intellectual and Visual History',
    'Editoria, culture della comunicazione e della moda',
    "Filologia, letterature e storia dell'antichità",
    'Lettere moderne',
    'Lingue e culture per la comunicazione e la cooperazione internazionale',
    'Lingue e letterature per la formazione, la critica, la traduzione',
    'Musica, culture, media, performance',
    'Scienze filosofiche',
    'Scienze storiche',
    "Storia e critica dell'arte",
    "Teatro, Arti, Letterature. Studi internazionali sull'intermedialità",
    'Neuropsicologia clinica e sperimentale',
    'Psicologia in sanità',
    'Scienze cognitive e processi decisionali',
    'Medical Biotechnology and Molecular Medicine',
    'Scienze delle professioni sanitarie della prevenzione',
    'Scienze delle professioni sanitarie tecniche assistenziali',
    'Scienze delle professioni sanitarie tecniche diagnostiche',
    'Scienze infermieristiche e ostetriche',
    "Scienze infermieristiche specialistiche nelle cure intensive e nell'emergenza",
    'Scienze infermieristiche specialistiche nelle cure neonatali e pediatriche',
    'Scienze infermieristiche specialistiche nelle cure primarie e infermieristica di famiglia e di comunità',
    'Scienze riabilitative delle professioni sanitarie',
    'Analisi, pianificazione e gestione sostenibile del territorio',
    'Architettura del paesaggio',
    'Environmental Change and Global Sustainability',
    'Global Environment and Development',
    "Scienza dell'attività motoria preventiva e adattata",
    'Scienza, tecnica e didattica dello sport',
    'Scienze per la conservazione e la diagnostica dei beni culturali',
    "Comunicazione pubblica e d'impresa",
    'Economia e politica internazionale',
    'Teoria e metodi per la comunicazione',
  ].map((titolo, idx) =>
    creaCorso(
      `unimi-m-${idx + 1}`,
      'Università degli Studi di Milano (UniMi)',
      'Magistrale',
      titolo,
      {
        openDay: idx % 5 === 0,
        mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano',
      }
    )
  ),
];

const AREE_DISPONIBILI = [
  'Informatica, AI & Dati',
  'Ingegneria & Scienze Esatte',
  'Design, Architettura & Arti',
  'Medicina, Salute & Biotecnologie',
  'Economia, Management & Diritto',
  'Psicologia, Comunicazione & Studi Umanistici',
  'Ambiente, Agraria & Sostenibilità',
];

const ATTITUDINI_DISPONIBILI = [
  'Logica, Codice & Dati',
  'Analisi & Problem Solving',
  'Creatività & Progettazione',
  'Ricerca Scientifica & Cura',
  'Strategia, Mercati & Organizzazione',
  'Relazione, Cultura & Comunicazione',
  'Sostenibilità & Scienze della Terra',
];

export default function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => setIsDarkTheme(e.matches);
    setIsDarkTheme(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Accesso
  const [utente, setUtente] = useState(null);
  const [etaConfermata, setEtaConfermata] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  // Questionario iniziale + Profilazione progressiva
  const [quizCompletato, setQuizCompletato] = useState(false);
  const [stepQuiz, setStepQuiz] = useState(0);
  const [risposteQuiz, setRisposteQuiz] = useState({
    areeInteresse: ['Informatica, AI & Dati'],
    attitudiniPrincipali: ['Logica, Codice & Dati'],
    tipologiaPreferita: 'Triennale',
    preferenzaLingua: 'Italiano o Inglese',
    ateneoPreferito: 'Tutti',
  });
  const [bonusProgressivo, setBonusProgressivo] = useState({});

  // Navigazione inferiore & Filtri
  const [tab, setTab] = useState('feed');
  const [mostraFiltri, setMostraFiltri] = useState(false);
  const [ricerca, setRicerca] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('Tutte');
  const [filtroArea, setFiltroArea] = useState('Tutte');
  const [filtroAteneo, setFiltroAteneo] = useState('Tutti');
  const [soloOpenDay, setSoloOpenDay] = useState(false);
  const [limiteMostrati, setLimiteMostrati] = useState(30);

  // Panoramica completa corso o Profilo Ateneo
  const [corsoSelezionatoId, setCorsoSelezionatoId] = useState(null);
  const [ateneoSelezionato, setAteneoSelezionato] = useState(null);
  const [offertaAteneoTab, setOffertaAteneoTab] = useState('Tutti');
  const [areaAteneoTab, setAreaAteneoTab] = useState('Tutte');
  const [ordinaAteneoPerAffinita, setOrdinaAteneoPerAffinita] = useState(true);
  const [seedCasualeAteneo, setSeedCasualeAteneo] = useState(1);

  // Interazioni studente & Attività
  const [likeIds, setLikeIds] = useState([]);
  const [salvatiIds, setSalvatiIds] = useState([]);
  const [mostraTutteAttivita, setMostraTutteAttivita] = useState(false);
  const [attivita, setAttivita] = useState([
    'Profilo studente attivato: i corsi sono ordinati dal più affine al più lontano.',
  ]);

  const registraAttivita = (testo) => {
    setAttivita((prev) => [testo, ...prev]);
  };

  // Ordinamento dal più affine al più lontano
  const corsiOrdinatiPerAffinita = useMemo(() => {
    const areeLiked = new Set(
      CATALOGO_CORSI.filter((c) => likeIds.includes(c.id)).map((c) => c.area)
    );

    const calcolaScore = (corso) => {
      let score = 26;

      const idxArea = risposteQuiz.areeInteresse.indexOf(corso.area);
      if (idxArea === 0) score += 35;
      else if (idxArea > 0) score += 25;

      if (risposteQuiz.attitudiniPrincipali.includes(corso.attitudine)) {
        score += 20;
      }

      if (
        risposteQuiz.tipologiaPreferita === 'Tutte' ||
        corso.categoria === risposteQuiz.tipologiaPreferita
      ) {
        score += 10;
      } else {
        score -= 12;
      }

      if (risposteQuiz.preferenzaLingua === 'Inglese') {
        if (corso.lingua.includes('Inglese')) score += 6;
        else score -= 6;
      } else if (risposteQuiz.preferenzaLingua === 'Italiano') {
        if (corso.lingua === 'Italiano') score += 6;
        else score -= 4;
      }

      if (
        risposteQuiz.ateneoPreferito !== 'Tutti' &&
        corso.ateneo.includes(risposteQuiz.ateneoPreferito)
      ) {
        score += 5;
      }

      if (bonusProgressivo[corso.area]) {
        score += bonusProgressivo[corso.area];
      }
      if (areeLiked.has(corso.area)) {
        score += 4;
      }

      return Math.max(12, Math.min(99, score));
    };

    const ordinatiBase = CATALOGO_CORSI.map((corso) => ({
      ...corso,
      compatibilita: calcolaScore(corso),
      sponsorizzato: false,
    })).sort((a, b) => b.compatibilita - a.compatibilita);

    // Seleziona massimo 2 corsi non già altissimamente compatibili (es. fascia media ~55%-82%, vicino al 75%)
    const candidatiSponsor = ordinatiBase.filter(
      (c) => c.compatibilita >= 55 && c.compatibilita <= 82
    );
    const poolSponsor =
      candidatiSponsor.length > 0
        ? candidatiSponsor
        : ordinatiBase.filter((c) => c.compatibilita < 85);

    const promossi = [];
    const usatiAtenei = new Set();

    // Primo sponsorizzato: il più vicino al 75% di compatibilità
    const ordinatiPerTarget75 = [...poolSponsor].sort(
      (a, b) => Math.abs(a.compatibilita - 75) - Math.abs(b.compatibilita - 75)
    );

    for (const c of ordinatiPerTarget75) {
      if (promossi.length >= 2) break;
      if (!usatiAtenei.has(c.ateneo) || ordinatiPerTarget75.length < 2) {
        promossi.push({ ...c, sponsorizzato: true });
        usatiAtenei.add(c.ateneo);
      }
    }

    const idsPromossi = new Set(promossi.map((c) => c.id));
    const rimanenti = ordinatiBase.filter((c) => !idsPromossi.has(c.id));

    return [...promossi, ...rimanenti];
  }, [risposteQuiz, bonusProgressivo, likeIds]);

  const corsiFeedFiltrati = useMemo(() => {
    return corsiOrdinatiPerAffinita.filter((c) => {
      const okCat =
        filtroCategoria === 'Tutte' || c.categoria === filtroCategoria;
      const okArea = filtroArea === 'Tutte' || c.area === filtroArea;
      const okAteneo =
        filtroAteneo === 'Tutti' || c.ateneo.includes(filtroAteneo);
      const okOpenDay = !soloOpenDay || c.openDay;
      const q = ricerca.trim().toLowerCase();
      const okQ =
        !q ||
        c.titolo.toLowerCase().includes(q) ||
        c.ateneo.toLowerCase().includes(q) ||
        c.area.toLowerCase().includes(q);
      return okCat && okArea && okAteneo && okOpenDay && okQ;
    });
  }, [
    corsiOrdinatiPerAffinita,
    filtroCategoria,
    filtroArea,
    filtroAteneo,
    soloOpenDay,
    ricerca,
  ]);

  const corsiVisibili = useMemo(
    () => corsiFeedFiltrati.slice(0, limiteMostrati),
    [corsiFeedFiltrati, limiteMostrati]
  );

  const corsoDettaglio = useMemo(
    () =>
      corsiOrdinatiPerAffinita.find((c) => c.id === corsoSelezionatoId) || null,
    [corsiOrdinatiPerAffinita, corsoSelezionatoId]
  );

  const corsiAteneoSelezionato = useMemo(() => {
    if (!ateneoSelezionato) return [];
    const filtrati = corsiOrdinatiPerAffinita.filter((c) => {
      const okAteneo = c.ateneo === ateneoSelezionato;
      const okOfferta =
        offertaAteneoTab === 'Tutti' || c.categoria === offertaAteneoTab;
      const okArea = areaAteneoTab === 'Tutte' || c.area === areaAteneoTab;
      return okAteneo && okOfferta && okArea;
    });

    if (ordinaAteneoPerAffinita) {
      return filtrati;
    }

    // Ordine fisso e costante (non cambia spuntando/togliendo la spunta):
    // prima per tipologia (Triennale, Ciclo Unico, Magistrale), poi alfabetico per titolo del corso
    const ordineCategoria = { Triennale: 1, 'Ciclo Unico': 2, Magistrale: 3 };
    return [...filtrati].sort((a, b) => {
      const catDiff =
        (ordineCategoria[a.categoria] || 99) -
        (ordineCategoria[b.categoria] || 99);
      if (catDiff !== 0) return catDiff;
      return a.titolo.localeCompare(b.titolo, 'it');
    });
  }, [
    corsiOrdinatiPerAffinita,
    ateneoSelezionato,
    offertaAteneoTab,
    areaAteneoTab,
    ordinaAteneoPerAffinita,
  ]);

  const toggleAreaQuiz = (area) => {
    setRisposteQuiz((prev) => {
      const esiste = prev.areeInteresse.includes(area);
      if (esiste && prev.areeInteresse.length === 1) return prev;
      return {
        ...prev,
        areeInteresse: esiste
          ? prev.areeInteresse.filter((a) => a !== area)
          : [...prev.areeInteresse, area],
      };
    });
  };

  const toggleAttitudineQuiz = (att) => {
    setRisposteQuiz((prev) => {
      const esiste = prev.attitudiniPrincipali.includes(att);
      if (esiste) {
        if (prev.attitudiniPrincipali.length === 1) return prev;
        return {
          ...prev,
          attitudiniPrincipali: prev.attitudiniPrincipali.filter((x) => x !== att),
        };
      }
      if (prev.attitudiniPrincipali.length >= 3) return prev;
      return {
        ...prev,
        attitudiniPrincipali: [...prev.attitudiniPrincipali, att],
      };
    });
  };

  const toggleLike = (corso) => {
    setLikeIds((prev) => {
      const giaPresente = prev.includes(corso.id);
      if (!giaPresente) {
        registraAttivita(`Like su "${corso.titolo}" (${corso.ateneo}).`);
      } else {
        registraAttivita(`Rimosso like da "${corso.titolo}".`);
      }
      return giaPresente
        ? prev.filter((x) => x !== corso.id)
        : [...prev, corso.id];
    });
  };

  const toggleSalva = (corso) => {
    setSalvatiIds((prev) => {
      const giaPresente = prev.includes(corso.id);
      if (!giaPresente) {
        registraAttivita(`Salvato nei preferiti "${corso.titolo}" (${corso.ateneo}).`);
      } else {
        registraAttivita(`Rimosso dai preferiti "${corso.titolo}".`);
      }
      return giaPresente
        ? prev.filter((x) => x !== corso.id)
        : [...prev, corso.id];
    });
  };

  const raffinaProfiloInFeed = (areaScelta) => {
    setBonusProgressivo((prev) => ({
      ...prev,
      [areaScelta]: (prev[areaScelta] || 0) + 8,
    }));
    registraAttivita(`Aumentata priorità nel feed per l'area "${areaScelta}".`);
  };

  const apriProfiloAteneo = (nomeAteneo) => {
    setCorsoSelezionatoId(null);
    setAteneoSelezionato(nomeAteneo);
    setOffertaAteneoTab('Tutti');
    setAreaAteneoTab('Tutte');
    setOrdinaAteneoPerAffinita(true);
  };

  const esciDaAccount = () => {
    setUtente(null);
    setEtaConfermata(false);
    setQuizCompletato(false);
    setStepQuiz(0);
    setCorsoSelezionatoId(null);
    setAteneoSelezionato(null);
    setTab('feed');
  };

  // 1. AREA DI ACCESSO (Adattiva chiaro/scuro con logo ingrandito)
  if (!utente) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center p-4 transition-colors ${
          isDarkTheme
            ? 'bg-slate-950 text-slate-100'
            : 'bg-gradient-to-br from-[#F4F8FF] via-[#F9FBFF] to-[#EEF4FF] text-slate-900'
        }`}
      >
        <div
          className={`w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 border ${
            isDarkTheme
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-blue-100'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col items-start gap-2">
              <BrandLogo
                variant={isDarkTheme ? 'biancoConSottotitolo' : 'neroConSottotitolo'}
                alt="EduSkroll — Orientamento universitario"
                style={{ height: '180px', width: 'auto', maxWidth: '100%' }}
                className="object-contain"
              />
              <p className={`text-sm ${isDarkTheme ? 'text-slate-300' : 'text-slate-600'}`}>
                L&apos;orientamento universitario su misura, un corso alla volta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsDarkTheme((d) => !d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border shrink-0 transition ${
                isDarkTheme
                  ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {isDarkTheme ? 'Chiaro' : 'Scuro'}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label
                className={`block text-xs font-semibold mb-1 ${
                  isDarkTheme ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Email
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="nome.cognome@gmail.com"
                className={`w-full px-3.5 py-2.5 text-sm border focus:outline-none focus:border-blue-400 rounded-xl ${
                  isDarkTheme
                    ? 'border-slate-700 bg-slate-800 text-white focus:bg-slate-800'
                    : 'border-blue-100 bg-slate-50/60 focus:bg-white text-slate-900'
                }`}
              />
            </div>

            <label
              className={`flex items-start gap-2.5 text-sm p-3.5 rounded-xl border ${
                isDarkTheme
                  ? 'text-slate-200 bg-slate-800/80 border-slate-700'
                  : 'text-slate-700 bg-sky-50/70 border-sky-100'
              }`}
            >
              <input
                type="checkbox"
                checked={etaConfermata}
                onChange={(e) => setEtaConfermata(e.target.checked)}
                className="mt-1 accent-[#2563EB]"
              />
              <span>
                Confermo di avere <strong>almeno 14 anni</strong>.
              </span>
            </label>

            <button
              type="button"
              disabled={!etaConfermata}
              onClick={() => {
                setUtente({
                  nome: emailInput || 'nome.cognome@gmail.com',
                });
                setQuizCompletato(false);
                setStepQuiz(0);
              }}
              className="w-full py-3 px-4 rounded-xl font-semibold text-white bg-[#2563EB] disabled:opacity-40 hover:bg-blue-700 transition shadow-sm"
            >
              Continua con Email e Password
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={!etaConfermata}
                onClick={() => {
                  setUtente({ nome: 'nome.cognome@gmail.com' });
                  setQuizCompletato(false);
                  setStepQuiz(0);
                }}
                className={`py-2.5 px-3 rounded-xl text-sm font-semibold border disabled:opacity-40 ${
                  isDarkTheme
                    ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Accedi con Google
              </button>
              <button
                type="button"
                disabled={!etaConfermata}
                onClick={() => {
                  setUtente({ nome: 'nome.cognome@gmail.com' });
                  setQuizCompletato(false);
                  setStepQuiz(0);
                }}
                className={`py-2.5 px-3 rounded-xl text-sm font-semibold border disabled:opacity-40 ${
                  isDarkTheme
                    ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Accedi con Apple
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. QUESTIONARIO DI PROFILAZIONE (Solo cappello ingrandito, senza scritta EduSkroll)
  if (!quizCompletato) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center p-4 transition-colors ${
          isDarkTheme
            ? 'bg-slate-950 text-slate-100'
            : 'bg-gradient-to-br from-[#F4F8FF] via-[#F9FBFF] to-[#EEF4FF] text-slate-900'
        }`}
      >
        <div
          className={`w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 border ${
            isDarkTheme
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-blue-100'
          }`}
        >
          <div
            className={`flex items-center justify-between border-b pb-4 ${
              isDarkTheme ? 'border-slate-800' : 'border-slate-100'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <BrandLogo
                variant="soloCappello"
                alt="EduSkroll"
                style={{ height: '100px', width: 'auto' }}
                className="object-contain shrink-0"
              />
              <div>
                <h1
                  className={`text-lg sm:text-xl font-bold ${
                    isDarkTheme ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Questionario di Orientamento
                </h1>
                <p className={`text-xs ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
                  Step {stepQuiz + 1} di 3
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-sky-100 text-[#1D4ED8]">
              {Math.round(((stepQuiz + 1) / 3) * 100)}%
            </span>
          </div>

          {stepQuiz === 0 && (
            <div className="space-y-4">
              <div>
                <h2 className={`text-base font-bold ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                  Quali aree di interesse e passioni ti attirano di più?
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Puoi selezionare una o più aree.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {AREE_DISPONIBILI.map((area) => {
                  const selezionata = risposteQuiz.areeInteresse.includes(area);
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => toggleAreaQuiz(area)}
                      className={`p-3.5 rounded-xl border text-left text-sm font-medium transition ${
                        selezionata
                          ? 'border-[#2563EB] bg-sky-50 text-[#1D4ED8] font-semibold'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {area}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {stepQuiz === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className={`text-base font-bold ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                  Quali sono le tue attitudini e competenze principali?
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Puoi scegliere fino a tre risposte ({risposteQuiz.attitudiniPrincipali.length}/3 selezionate).
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ATTITUDINI_DISPONIBILI.map((att) => {
                  const sel = risposteQuiz.attitudiniPrincipali.includes(att);
                  const bloccata =
                    !sel && risposteQuiz.attitudiniPrincipali.length >= 3;
                  return (
                    <button
                      key={att}
                      type="button"
                      disabled={bloccata}
                      onClick={() => toggleAttitudineQuiz(att)}
                      className={`p-3.5 rounded-xl border text-left text-sm font-medium transition ${
                        sel
                          ? 'border-[#2563EB] bg-sky-50 text-[#1D4ED8] font-semibold'
                          : bloccata
                          ? 'border-slate-100 bg-slate-50 text-slate-400 cursor-not-allowed'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {att}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {stepQuiz === 2 && (
            <div className="space-y-4">
              <h2 className={`text-base font-bold ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                Che livello di percorso e ateneo stai cercando?
              </h2>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700">
                  Tipologia di corso
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Triennale', 'Ciclo Unico', 'Magistrale', 'Tutte'].map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          setRisposteQuiz((p) => ({
                            ...p,
                            tipologiaPreferita: cat,
                          }))
                        }
                        className={`py-2.5 px-3 rounded-xl border text-sm font-medium ${
                          risposteQuiz.tipologiaPreferita === cat
                            ? 'border-[#2563EB] bg-sky-50 text-[#1D4ED8] font-semibold'
                            : 'border-slate-200 text-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferenza ateneo
                  </label>
                  <select
                    value={risposteQuiz.ateneoPreferito}
                    onChange={(e) =>
                      setRisposteQuiz((p) => ({
                        ...p,
                        ateneoPreferito: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="Tutti">Tutti gli atenei</option>
                    <option value="PoliMi">Politecnico di Milano (PoliMi)</option>
                    <option value="Bicocca">Università degli Studi di Milano-Bicocca</option>
                    <option value="UniMi">Università degli Studi di Milano (UniMi)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Lingua del corso
                  </label>
                  <select
                    value={risposteQuiz.preferenzaLingua}
                    onChange={(e) =>
                      setRisposteQuiz((p) => ({
                        ...p,
                        preferenzaLingua: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="Italiano">Italiano</option>
                    <option value="Inglese">Inglese</option>
                    <option value="Italiano o Inglese">Italiano o Inglese</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStepQuiz((s) => Math.max(0, s - 1))}
              disabled={stepQuiz === 0}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 disabled:opacity-40"
            >
              Indietro
            </button>

            {stepQuiz < 2 ? (
              <button
                type="button"
                onClick={() => setStepQuiz((s) => s + 1)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#2563EB] text-white hover:bg-blue-700"
              >
                Avanti
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setQuizCompletato(true);
                  setCorsoSelezionatoId(null);
                  setAteneoSelezionato(null);
                  setTab('feed');
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#2563EB] text-white hover:bg-blue-700"
              >
                Vai ai corsi ordinati per te
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 3. APPLICAZIONE PRINCIPALE (Adattiva chiaro/scuro con logo ingrandito)
  return (
    <div
      className={`h-screen flex flex-col overflow-hidden transition-colors ${
        isDarkTheme ? 'bg-slate-950 text-slate-100' : 'bg-[#F4F7FB] text-slate-900'
      }`}
    >
      {/* HEADER (Logo ingrandito e bianco su dark mode) */}
      <header
        className={`shrink-0 backdrop-blur border-b px-4 py-2 flex items-center justify-between gap-2 z-20 ${
          isDarkTheme
            ? 'bg-slate-900/95 border-slate-800'
            : 'bg-white/95 border-blue-100'
        }`}
      >
        <div className="flex items-center">
          <BrandLogo
            variant={isDarkTheme ? 'biancoSenzaSottotitolo' : 'neroSenzaSottotitolo'}
            alt="EduSkroll"
            style={{ height: '88px', width: 'auto' }}
            className="object-contain"
          />
        </div>

        {tab === 'feed' && !corsoDettaglio && !ateneoSelezionato && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDarkTheme((d) => !d)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                isDarkTheme
                  ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {isDarkTheme ? 'Chiaro' : 'Scuro'}
            </button>
            <button
              type="button"
              onClick={() => {
                setQuizCompletato(false);
                setStepQuiz(0);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Quiz
            </button>
            <button
              type="button"
              onClick={() => setMostraFiltri((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 ${
                mostraFiltri
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-sky-100 text-[#1D4ED8]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" /> Filtri
            </button>
          </div>
        )}
      </header>

      {/* PANNELLO FILTRI */}
      {tab === 'feed' &&
        !corsoDettaglio &&
        !ateneoSelezionato &&
        mostraFiltri && (
          <div className="shrink-0 bg-white border-b border-blue-100 px-4 py-3 z-20 shadow-sm">
            <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={ricerca}
                  onChange={(e) => setRicerca(e.target.value)}
                  placeholder="Cerca corso..."
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 bg-slate-50/60 rounded-xl"
                />
              </div>

              <select
                value={filtroAteneo}
                onChange={(e) => setFiltroAteneo(e.target.value)}
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white"
              >
                <option value="Tutti">Tutti gli atenei</option>
                <option value="PoliMi">PoliMi</option>
                <option value="Bicocca">Bicocca</option>
                <option value="UniMi">UniMi</option>
              </select>

              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white"
              >
                <option value="Tutte">Tutte le tipologie</option>
                <option value="Triennale">Triennale</option>
                <option value="Ciclo Unico">Ciclo Unico</option>
                <option value="Magistrale">Magistrale</option>
              </select>

              <select
                value={filtroArea}
                onChange={(e) => setFiltroArea(e.target.value)}
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white"
              >
                <option value="Tutte">Tutte le aree</option>
                {AREE_DISPONIBILI.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>

              <label className="flex items-center gap-2 text-xs text-slate-700 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={soloOpenDay}
                  onChange={(e) => setSoloOpenDay(e.target.checked)}
                  className="accent-[#2563EB]"
                />
                Solo corsi con Open Day attivo
              </label>
            </div>
          </div>
        )}

      {/* PANORAMICA COMPLETA DEL CORSO */}
      {tab === 'feed' && corsoDettaglio && (
        <main className="flex-1 overflow-y-auto px-3 sm:px-4 py-3">
          <div className="max-w-2xl mx-auto bg-white border border-blue-100 rounded-3xl overflow-hidden shadow-sm pb-6">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCorsoSelezionatoId(null)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Torna ai corsi
              </button>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#2563EB] text-white">
                {corsoDettaglio.compatibilita}% compatibile
              </span>
            </div>

            <div className="relative h-64 sm:h-72 bg-sky-100">
              <img
                src={corsoDettaglio.media}
                alt={corsoDettaglio.titolo}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <button
                  type="button"
                  onClick={() => apriProfiloAteneo(corsoDettaglio.ateneo)}
                  className="text-xs font-bold uppercase tracking-wide text-[#2563EB] hover:underline flex items-center gap-1.5 text-left"
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  {corsoDettaglio.ateneo}
                </button>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  {corsoDettaglio.titolo}
                </h1>
                <p className="text-xs text-slate-500 mt-1.5">
                  {corsoDettaglio.categoria} • {corsoDettaglio.area} •{' '}
                  {corsoDettaglio.durata} • {corsoDettaglio.lingua}
                  {corsoDettaglio.openDay ? ' • Open Day aperto' : ''}
                </p>
              </div>

              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100">
                  <p className="font-bold text-slate-900 mb-1">Descrizione del corso</p>
                  <p>{corsoDettaglio.descrizione}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <p className="font-bold text-slate-900 mb-1">Piano di studio e laboratori</p>
                  <p>{corsoDettaglio.pianoStudio}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <p className="font-bold text-slate-900 mb-1">Sbocchi professionali</p>
                  <p>{corsoDettaglio.sbocchi}</p>
                </div>
              </div>

              {/* Solo icone + tasto sito ateneo */}
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Like"
                    onClick={() => toggleLike(corsoDettaglio)}
                    className={`p-2.5 rounded-xl border transition ${
                      likeIds.includes(corsoDettaglio.id)
                        ? 'bg-rose-50 border-rose-200 text-rose-600'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Heart className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    aria-label="Salva"
                    onClick={() => toggleSalva(corsoDettaglio)}
                    className={`p-2.5 rounded-xl border transition ${
                      salvatiIds.includes(corsoDettaglio.id)
                        ? 'bg-sky-50 border-sky-200 text-[#2563EB]'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>

                  <a
                    href={corsoDettaglio.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Maps"
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100"
                  >
                    <MapPin className="w-5 h-5" />
                  </a>
                </div>

                <a
                  href={corsoDettaglio.sitoAteneo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Sito ateneo"
                  onClick={() =>
                    registraAttivita(
                      `Aperto sito ufficiale ${corsoDettaglio.ateneo} per "${corsoDettaglio.titolo}".`
                    )
                  }
                  className="p-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white flex items-center justify-center transition"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* PROFILO ATENEO CON MENÙ A TENDINA E SPUNTA ORDINAMENTO */}
      {tab === 'feed' && !corsoDettaglio && ateneoSelezionato && (
        <main className="flex-1 overflow-y-auto px-3 sm:px-4 py-3">
          <div className="max-w-2xl mx-auto space-y-4 pb-6">
            <div className={`border rounded-3xl p-5 space-y-4 shadow-sm ${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-blue-100'}`}>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setAteneoSelezionato(null)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Indietro
                </button>
                <a
                  href={ATENEO_SITI[ateneoSelezionato] || 'https://www.universitaly.it'}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-100 text-[#1D4ED8] hover:bg-sky-200 flex items-center gap-1.5"
                >
                  Sito ateneo <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <img
                  src={ATENEO_FOTO[ateneoSelezionato] || '/images/unimi.png'}
                  alt={ateneoSelezionato}
                  className="w-16 h-16 rounded-2xl object-cover border border-blue-100 shrink-0 shadow-sm bg-sky-100"
                />
                <div>
                  <h1 className="text-xl font-bold text-slate-900">
                    {ateneoSelezionato}
                  </h1>
                  <p className="text-xs text-slate-500">
                    Esplora l&apos;offerta formativa e le aree disciplinari
                  </p>
                </div>
              </div>

              {/* Menù a tendina compatti */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Offerta formativa
                  </label>
                  <select
                    value={offertaAteneoTab}
                    onChange={(e) => setOffertaAteneoTab(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/70 focus:bg-white"
                  >
                    <option value="Tutti">Tutti i percorsi</option>
                    <option value="Triennale">Lauree Triennali</option>
                    <option value="Ciclo Unico">Lauree a Ciclo Unico</option>
                    <option value="Magistrale">Lauree Magistrali</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Area disciplinare
                  </label>
                  <select
                    value={areaAteneoTab}
                    onChange={(e) => setAreaAteneoTab(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/70 focus:bg-white"
                  >
                    <option value="Tutte">Tutte le aree</option>
                    {AREE_DISPONIBILI.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Spunta Ordina in base alle mie preferenze */}
              <label className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-sky-50/70 border border-sky-100 cursor-pointer">
                <span className="text-xs sm:text-sm font-medium text-slate-800">
                  Ordina in base alle mie preferenze
                </span>
                <input
                  type="checkbox"
                  checked={ordinaAteneoPerAffinita}
                  onChange={(e) => setOrdinaAteneoPerAffinita(e.target.checked)}
                  className="w-4 h-4 accent-[#2563EB]"
                />
              </label>
            </div>

            {corsiAteneoSelezionato.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
                Nessun corso per questa combinazione di offerta formativa e area.
              </div>
            ) : (
              <div className="space-y-3">
                {corsiAteneoSelezionato.map((corso, idx) => (
                  <div
                    key={corso.id}
                    onClick={() => setCorsoSelezionatoId(corso.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setCorsoSelezionatoId(corso.id);
                      }
                    }}
                    className="bg-white border border-blue-100/80 rounded-2xl p-4 shadow-sm hover:border-blue-300 transition cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {ordinaAteneoPerAffinita && (
                          <span className="text-xs font-bold text-[#2563EB]">
                            #{idx + 1} • {corso.compatibilita}%
                          </span>
                        )}
                        <span className="text-xs px-2 py-0.5 rounded-full bg-sky-50 text-[#1D4ED8] font-medium">
                          {corso.categoria}
                        </span>
                        <span className="text-xs text-slate-500">{corso.area}</span>
                      </div>
                      <h2 className="text-base font-bold text-slate-900">
                        {corso.titolo}
                      </h2>
                    </div>

                    <div
                      className="flex items-center gap-1.5 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        aria-label="Like"
                        onClick={() => toggleLike(corso)}
                        className={`p-2 rounded-xl border ${
                          likeIds.includes(corso.id)
                            ? 'bg-rose-50 border-rose-200 text-rose-600'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <Heart className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Salva"
                        onClick={() => toggleSalva(corso)}
                        className={`p-2 rounded-xl border ${
                          salvatiIds.includes(corso.id)
                            ? 'bg-sky-50 border-sky-200 text-[#2563EB]'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      )}

      {/* FEED PRINCIPALE SCORREVOLE */}
      {tab === 'feed' && !corsoDettaglio && !ateneoSelezionato && (
        <main className="flex-1 overflow-y-auto snap-feed px-3 sm:px-4">
          <div className="max-w-xl mx-auto">
            {corsiVisibili.length === 0 ? (
              <div className="my-6 bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-600">
                Nessun corso trovato con questi filtri.
              </div>
            ) : (
              corsiVisibili.map((corso, idx) => (
                <div
                  key={corso.id}
                  className="snap-card min-h-full flex items-center justify-center py-4"
                >
                  <article
                    onClick={() => setCorsoSelezionatoId(corso.id)}
                    className={`w-full border rounded-3xl overflow-hidden shadow-sm flex flex-col cursor-pointer transition ${
                      isDarkTheme
                        ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                        : 'bg-white border-blue-100/80 hover:border-blue-300'
                    }`}
                  >
                  <div className="relative h-64 sm:h-72 bg-sky-100">
                    {corso.usaVideo ? (
                      <video
                        src={corso.videoUrl}
                        poster={corso.media}
                        controls
                        muted
                        loop
                        playsInline
                        onClick={(e) => e.stopPropagation()}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={corso.media}
                        alt={corso.titolo}
                        className="w-full h-full object-cover"
                      />
                    )}

                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#2563EB] text-white shadow-sm">
                        {corso.compatibilita}% compatibile
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-slate-800">
                        #{idx + 1}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-slate-800">
                        {corso.categoria}
                      </span>
                      {corso.sponsorizzato && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
                          Sponsorizzato
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 space-y-3.5">
                    <div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          apriProfiloAteneo(corso.ateneo);
                        }}
                        className="text-xs font-bold uppercase tracking-wide text-[#2563EB] hover:underline flex items-center gap-1.5 text-left"
                      >
                        <GraduationCap className="w-4 h-4 shrink-0" />
                        {corso.ateneo}
                      </button>
                      <h2 className={`text-lg sm:text-xl font-bold mt-1 ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                        {corso.titolo}
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        <strong>{corso.area}</strong> • {corso.durata} •{' '}
                        {corso.lingua}
                        {corso.openDay ? ' • Open Day aperto' : ''}
                      </p>
                      <p className={`text-sm mt-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-600'}`}>
                        {corso.descrizione}
                      </p>
                    </div>

                    {/* Solo icone + link al sito dell'ateneo */}
                    <div
                      className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Like"
                          onClick={() => toggleLike(corso)}
                          className={`p-2.5 rounded-xl border transition ${
                            likeIds.includes(corso.id)
                              ? 'bg-rose-50 border-rose-200 text-rose-600'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Heart className="w-5 h-5" />
                        </button>

                        <button
                          type="button"
                          aria-label="Salva"
                          onClick={() => toggleSalva(corso)}
                          className={`p-2.5 rounded-xl border transition ${
                            salvatiIds.includes(corso.id)
                              ? 'bg-sky-50 border-sky-200 text-[#2563EB]'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Bookmark className="w-5 h-5" />
                        </button>

                        <a
                          href={corso.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Maps"
                          className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100"
                        >
                          <MapPin className="w-5 h-5" />
                        </a>
                      </div>

                      <a
                        href={corso.sitoAteneo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Sito ateneo"
                        onClick={() =>
                          registraAttivita(
                            `Aperto sito ufficiale ${corso.ateneo} per "${corso.titolo}".`
                          )
                        }
                        className="p-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white flex items-center justify-center transition"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>

                    {(idx + 1) % 4 === 0 && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-sky-50/80 border border-sky-100 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2"
                      >
                        <span className="text-xs text-slate-700">
                          Ti piacciono i corsi in <strong>{corso.area}</strong>?
                        </span>
                        <button
                          type="button"
                          onClick={() => raffinaProfiloInFeed(corso.area)}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#2563EB] text-white"
                        >
                          Mostrane di più in cima
                        </button>
                      </div>
                    )}
                  </div>
                </article>
                </div>
              ))
            )}

            {corsiVisibili.length < corsiFeedFiltrati.length && (
              <button
                type="button"
                onClick={() => setLimiteMostrati((n) => n + 30)}
                className="w-full py-3 rounded-2xl bg-white border border-blue-100 text-sm font-semibold text-[#2563EB] hover:bg-sky-50"
              >
                Carica altri corsi ({corsiFeedFiltrati.length - corsiVisibili.length} rimanenti)
              </button>
            )}
          </div>
        </main>
      )}

      {/* SEZIONE IL MIO PROFILO (Card visuali per Like/Preferiti e Ultime 3 attività) */}
      {tab === 'profilo' && (
        <main className="flex-1 overflow-y-auto p-4">
          <div className="max-w-2xl mx-auto space-y-5 pb-8">
            <div className={`border rounded-3xl p-5 space-y-4 shadow-sm ${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-blue-100'}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold flex items-center gap-2 text-slate-900">
                    <ClipboardList className="w-5 h-5 text-[#2563EB]" /> Il mio Profilo
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">{utente.nome}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuizCompletato(false);
                    setStepQuiz(0);
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#2563EB] text-white hover:bg-blue-700"
                >
                  Rifai il quiz
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3.5 rounded-2xl bg-sky-50/60 border border-sky-100">
                  <p className="text-xs text-slate-500">Aree di interesse</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    {risposteQuiz.areeInteresse.join(', ')}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-sky-50/60 border border-sky-100">
                  <p className="text-xs text-slate-500">Attitudini e competenze</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    {risposteQuiz.attitudiniPrincipali.join(', ')}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                  <p className="text-xs text-slate-500">Percorso & Lingua</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    {risposteQuiz.tipologiaPreferita} • {risposteQuiz.preferenzaLingua}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                  <p className="text-xs text-slate-500">Top 3 corsi per te</p>
                  <p className="font-semibold mt-0.5 text-[#2563EB]">
                    {corsiOrdinatiPerAffinita
                      .slice(0, 3)
                      .map((c) => `${c.titolo} (${c.compatibilita}%)`)
                      .join(' • ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Card visuali corsi nei Like */}
            <div className={`border rounded-3xl p-5 space-y-3.5 shadow-sm ${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-blue-100'}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-500" /> Corsi nei Like
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-600">
                  {likeIds.length}
                </span>
              </div>
              {likeIds.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Nessun corso nei Like.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {corsiOrdinatiPerAffinita
                    .filter((c) => likeIds.includes(c.id))
                    .map((c) => (
                      <div
                        key={c.id}
                        onClick={() => {
                          setCorsoSelezionatoId(c.id);
                          setAteneoSelezionato(null);
                          setTab('feed');
                        }}
                        className="rounded-2xl border border-slate-200/80 bg-slate-50/40 overflow-hidden cursor-pointer hover:border-blue-300 transition flex flex-col"
                      >
                        <div className="relative h-28 bg-sky-100">
                          <img
                            src={c.media}
                            alt={c.titolo}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#2563EB] text-white">
                            {c.compatibilita}%
                          </span>
                        </div>
                        <div className="p-3 flex-1 flex flex-col justify-between">
                          <div>
                            <p className="text-[11px] font-bold text-[#2563EB] uppercase truncate">
                              {c.ateneo}
                            </p>
                            <p className="font-bold text-sm text-slate-900 line-clamp-2 mt-0.5">
                              {c.titolo}
                            </p>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-2">
                            {c.categoria} • {c.durata}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Card visuali corsi nei Preferiti */}
            <div className={`border rounded-3xl p-5 space-y-3.5 shadow-sm ${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-blue-100'}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-[#2563EB]" /> Corsi nei Preferiti
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#2563EB]">
                  {salvatiIds.length}
                </span>
              </div>
              {salvatiIds.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Nessun corso nei Preferiti.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {corsiOrdinatiPerAffinita
                    .filter((c) => salvatiIds.includes(c.id))
                    .map((c) => (
                      <div
                        key={c.id}
                        className="rounded-2xl border border-slate-200/80 bg-slate-50/40 overflow-hidden hover:border-blue-300 transition flex flex-col"
                      >
                        <div
                          onClick={() => {
                            setCorsoSelezionatoId(c.id);
                            setAteneoSelezionato(null);
                            setTab('feed');
                          }}
                          className="cursor-pointer"
                        >
                          <div className="relative h-28 bg-sky-100">
                            <img
                              src={c.media}
                              alt={c.titolo}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#2563EB] text-white">
                              {c.compatibilita}%
                            </span>
                          </div>
                          <div className="p-3">
                            <p className="text-[11px] font-bold text-[#2563EB] uppercase truncate">
                              {c.ateneo}
                            </p>
                            <p className="font-bold text-sm text-slate-900 line-clamp-2 mt-0.5">
                              {c.titolo}
                            </p>
                          </div>
                        </div>
                        <div className="px-3 pb-3 pt-1 flex items-center justify-between text-[11px] text-slate-500 mt-auto">
                          <span>{c.categoria}</span>
                          <button
                            type="button"
                            onClick={() => toggleSalva(c)}
                            className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 font-medium"
                          >
                            Rimuovi
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Ultime 3 attività + Vedi attività completa */}
            <div className={`border rounded-3xl p-5 space-y-3 shadow-sm ${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-blue-100'}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">
                  Le mie attività
                </h3>
                <span className="text-xs text-slate-400">
                  {attivita.length} totali
                </span>
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                {(mostraTutteAttivita ? attivita : attivita.slice(0, 3)).map(
                  (item, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-100"
                    >
                      {item}
                    </li>
                  )
                )}
              </ul>
              {attivita.length > 3 && (
                <button
                  type="button"
                  onClick={() => setMostraTutteAttivita((v) => !v)}
                  className="w-full py-2 rounded-xl text-xs font-semibold text-[#2563EB] bg-sky-50 hover:bg-sky-100 transition"
                >
                  {mostraTutteAttivita
                    ? 'Mostra solo le ultime 3'
                    : 'Vedi attività completa'}
                </button>
              )}
            </div>

            {/* Pulsante Esci in fondo alla sezione profilo */}
            <button
              type="button"
              onClick={esciDaAccount}
              className="w-full py-3 px-4 rounded-2xl font-semibold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Esci
            </button>
          </div>
        </main>
      )}

      {/* BARRA DI NAVIGAZIONE IN BASSO */}
      <nav
        aria-label="Navigazione inferiore"
        className={`shrink-0 border-t px-2 py-2 flex items-center justify-around z-30 ${
          isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-blue-100'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setCorsoSelezionatoId(null);
            setAteneoSelezionato(null);
            setTab('feed');
          }}
          className={`flex flex-col items-center gap-1 px-6 py-1 rounded-xl text-xs font-semibold transition ${
            tab === 'feed'
              ? 'text-[#2563EB]'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Feed Corsi</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('profilo')}
          className={`flex flex-col items-center gap-1 px-6 py-1 rounded-xl text-xs font-semibold transition ${
            tab === 'profilo'
              ? 'text-[#2563EB]'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <User className="w-5 h-5" />
          <span>Il mio Profilo</span>
        </button>
      </nav>
    </div>
  );
}
