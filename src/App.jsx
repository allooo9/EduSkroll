import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ClipboardList,
  Compass,
  GraduationCap,
  Heart,
  LogOut,
  MapPin,
  RefreshCw,
  Search,
  Send,
  SlidersHorizontal,
  User,
} from 'lucide-react';

const LOGO_URL = 'https://i.ibb.co/hFkj232F/eduskroll-icona.png';

function inferisciProfiloCorso(titolo, ateneo, categoria) {
  const t = titolo.toLowerCase();
  const tags = new Set();
  let area = 'Scienze & Tecnologia';
  let attitudine = 'Analisi & Problem Solving';
  let media =
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80';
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
    usaVideo: Boolean(extra.usaVideo),
    sponsorizzato: Boolean(extra.sponsorizzato),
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
      sponsorizzato: idx === 19 || idx === 0,
      openDay: idx % 3 === 0,
      usaVideo: idx % 4 === 0,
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
        sponsorizzato: idx === 2 || idx === 11,
        openDay: idx % 3 === 1,
        usaVideo: idx % 5 === 1,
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
        sponsorizzato: idx === 1 || idx === 29,
        openDay: idx % 3 === 2,
        usaVideo: idx % 6 === 2,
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
  // Accesso diretto come studente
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

  // Navigazione inferiore (Feed Corsi e Il mio Profilo)
  const [tab, setTab] = useState('feed');
  const [mostraFiltri, setMostraFiltri] = useState(false);
  const [ricerca, setRicerca] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('Tutte');
  const [filtroArea, setFiltroArea] = useState('Tutte');
  const [filtroAteneo, setFiltroAteneo] = useState('Tutti');
  const [soloOpenDay, setSoloOpenDay] = useState(false);
  const [limiteMostrati, setLimiteMostrati] = useState(30);

  // Panoramica completa corso o Profilo Ateneo stile TikTok
  const [corsoSelezionatoId, setCorsoSelezionatoId] = useState(null);
  const [ateneoSelezionato, setAteneoSelezionato] = useState(null);
  const [offertaAteneoTab, setOffertaAteneoTab] = useState('Tutti');
  const [areaAteneoTab, setAreaAteneoTab] = useState('Tutte');

  // Interazioni studente & Attività
  const [likeIds, setLikeIds] = useState([]);
  const [salvatiIds, setSalvatiIds] = useState([]);
  const [richiesteContatto, setRichiesteContatto] = useState([]);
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

    return CATALOGO_CORSI.map((corso) => ({
      ...corso,
      compatibilita: calcolaScore(corso),
    })).sort((a, b) => b.compatibilita - a.compatibilita);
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
    return corsiOrdinatiPerAffinita.filter((c) => {
      const okAteneo = c.ateneo === ateneoSelezionato;
      const okOfferta =
        offertaAteneoTab === 'Tutti' || c.categoria === offertaAteneoTab;
      const okArea = areaAteneoTab === 'Tutte' || c.area === areaAteneoTab;
      return okAteneo && okOfferta && okArea;
    });
  }, [corsiOrdinatiPerAffinita, ateneoSelezionato, offertaAteneoTab, areaAteneoTab]);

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

  const inviaRichiestaEsplicita = (corso) => {
    if (richiesteContatto.some((r) => r.corsoId === corso.id)) return;
    setRichiesteContatto((prev) => [
      {
        corsoId: corso.id,
        titolo: corso.titolo,
        ateneo: corso.ateneo,
      },
      ...prev,
    ]);
    registraAttivita(`Richiesta informazioni inviata per "${corso.titolo}" (${corso.ateneo}).`);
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

  // 1. AREA DI ACCESSO (Solo accesso studente, mail personale nome.cognome@gmail.com)
  if (!utente) {
    return (
      <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3.5">
            <img
              src={LOGO_URL}
              alt="Logo EduSkroll"
              className="w-14 h-14 rounded-2xl object-cover border border-gray-200"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">EduSkroll</h1>
              <p className="text-sm text-gray-600">
                L&apos;orientamento universitario su misura, un corso alla volta.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Email personale
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="nome.cognome@gmail.com"
                className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl"
              />
            </div>

            <label className="flex items-start gap-2.5 text-sm text-gray-700 bg-blue-50/60 p-3.5 rounded-xl border border-blue-100">
              <input
                type="checkbox"
                checked={etaConfermata}
                onChange={(e) => setEtaConfermata(e.target.checked)}
                className="mt-1"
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
              className="w-full py-3 px-4 rounded-xl font-semibold text-white bg-[#1D4ED8] disabled:opacity-40 hover:bg-blue-800 transition"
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
                className="py-2.5 px-3 rounded-xl text-sm font-semibold border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40"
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
                className="py-2.5 px-3 rounded-xl text-sm font-semibold border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40"
              >
                Accedi con Apple
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. QUESTIONARIO DI PROFILAZIONE
  if (!quizCompletato) {
    return (
      <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <img
                src={LOGO_URL}
                alt="EduSkroll"
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div>
                <h1 className="text-lg font-bold text-gray-900">
                  Questionario di Orientamento
                </h1>
                <p className="text-xs text-gray-500">
                  Step {stepQuiz + 1} di 3
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#1D4ED8]">
              {Math.round(((stepQuiz + 1) / 3) * 100)}%
            </span>
          </div>

          {stepQuiz === 0 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-base font-bold text-gray-900">
                  Quali aree di interesse e passioni ti attirano di più?
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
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
                          ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] font-semibold'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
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
                <h2 className="text-base font-bold text-gray-900">
                  Quali sono le tue attitudini e competenze principali?
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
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
                          ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] font-semibold'
                          : bloccata
                          ? 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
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
              <h2 className="text-base font-bold text-gray-900">
                Che livello di percorso e ateneo stai cercando?
              </h2>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-700">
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
                            ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] font-semibold'
                            : 'border-gray-200 text-gray-700'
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
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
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
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-white"
                  >
                    <option value="Tutti">Tutti gli atenei</option>
                    <option value="PoliMi">Politecnico di Milano (PoliMi)</option>
                    <option value="Bicocca">Università degli Studi di Milano-Bicocca</option>
                    <option value="UniMi">Università degli Studi di Milano (UniMi)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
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
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-white"
                  >
                    <option value="Italiano">Italiano</option>
                    <option value="Inglese">Inglese</option>
                    <option value="Italiano o Inglese">Italiano o Inglese</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setStepQuiz((s) => Math.max(0, s - 1))}
              disabled={stepQuiz === 0}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-gray-100 text-gray-700 disabled:opacity-40"
            >
              Indietro
            </button>

            {stepQuiz < 2 ? (
              <button
                type="button"
                onClick={() => setStepQuiz((s) => s + 1)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#1D4ED8] text-white hover:bg-blue-800"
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
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#1D4ED8] text-white hover:bg-blue-800"
              >
                Vai ai corsi ordinati per te
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 3. APPLICAZIONE PRINCIPALE
  return (
    <div className="h-screen flex flex-col bg-[#F7F8FA] text-[#111827] overflow-hidden">
      {/* HEADER */}
      <header className="shrink-0 bg-white/95 backdrop-blur border-b border-gray-200 px-4 py-2.5 flex items-center justify-between gap-2 z-20">
        <div className="flex items-center gap-2.5">
          <img
            src={LOGO_URL}
            alt="EduSkroll"
            className="w-8 h-8 rounded-lg object-cover"
          />
          <span className="font-bold text-lg text-gray-900">EduSkroll</span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1D4ED8] font-semibold">
            {corsiFeedFiltrati.length} corsi
          </span>
        </div>

        {tab === 'feed' && !corsoDettaglio && !ateneoSelezionato && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setQuizCompletato(false);
                setStepQuiz(0);
              }}
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Quiz
            </button>
            <button
              type="button"
              onClick={() => setMostraFiltri((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 ${
                mostraFiltri
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-blue-50 text-[#1D4ED8]'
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
          <div className="shrink-0 bg-white border-b border-gray-200 px-4 py-3 z-20 shadow-sm">
            <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={ricerca}
                  onChange={(e) => setRicerca(e.target.value)}
                  placeholder="Cerca corso..."
                  className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl"
                />
              </div>

              <select
                value={filtroAteneo}
                onChange={(e) => setFiltroAteneo(e.target.value)}
                className="px-3 py-2 text-xs border border-gray-200 rounded-xl bg-white"
              >
                <option value="Tutti">Tutti gli atenei</option>
                <option value="PoliMi">PoliMi</option>
                <option value="Bicocca">Bicocca</option>
                <option value="UniMi">UniMi</option>
              </select>

              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="px-3 py-2 text-xs border border-gray-200 rounded-xl bg-white"
              >
                <option value="Tutte">Tutte le tipologie</option>
                <option value="Triennale">Triennale</option>
                <option value="Ciclo Unico">Ciclo Unico</option>
                <option value="Magistrale">Magistrale</option>
              </select>

              <select
                value={filtroArea}
                onChange={(e) => setFiltroArea(e.target.value)}
                className="px-3 py-2 text-xs border border-gray-200 rounded-xl bg-white"
              >
                <option value="Tutte">Tutte le aree</option>
                {AREE_DISPONIBILI.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>

              <label className="flex items-center gap-2 text-xs text-gray-700 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={soloOpenDay}
                  onChange={(e) => setSoloOpenDay(e.target.checked)}
                />
                Solo corsi con Open Day attivo
              </label>
            </div>
          </div>
        )}

      {/* PANORAMICA COMPLETA DEL CORSO */}
      {tab === 'feed' && corsoDettaglio && (
        <main className="flex-1 overflow-y-auto px-3 sm:px-4 py-3">
          <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm pb-6">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCorsoSelezionatoId(null)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Torna ai corsi
              </button>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#1D4ED8] text-white">
                {corsoDettaglio.compatibilita}% compatibile
              </span>
            </div>

            <div className="relative h-64 sm:h-72 bg-gray-900">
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
                  className="text-xs font-bold uppercase tracking-wide text-[#1D4ED8] hover:underline flex items-center gap-1.5 text-left"
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  {corsoDettaglio.ateneo}
                </button>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                  {corsoDettaglio.titolo}
                </h1>
                <p className="text-xs text-gray-500 mt-1.5">
                  {corsoDettaglio.categoria} • {corsoDettaglio.area} •{' '}
                  {corsoDettaglio.durata} • {corsoDettaglio.lingua}
                  {corsoDettaglio.openDay ? ' • Open Day aperto' : ''}
                </p>
              </div>

              <div className="space-y-3 text-sm text-gray-700">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                  <p className="font-bold text-gray-900 mb-1">Descrizione del corso</p>
                  <p>{corsoDettaglio.descrizione}</p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                  <p className="font-bold text-gray-900 mb-1">Piano di studio e laboratori</p>
                  <p>{corsoDettaglio.pianoStudio}</p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                  <p className="font-bold text-gray-900 mb-1">Sbocchi professionali</p>
                  <p>{corsoDettaglio.sbocchi}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Like"
                    onClick={() => toggleLike(corsoDettaglio)}
                    className={`p-2.5 rounded-xl border transition ${
                      likeIds.includes(corsoDettaglio.id)
                        ? 'bg-rose-50 border-rose-200 text-rose-700'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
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
                        ? 'bg-blue-50 border-blue-200 text-[#1D4ED8]'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>

                  <a
                    href={corsoDettaglio.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Maps"
                    className="p-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100"
                  >
                    <MapPin className="w-5 h-5" />
                  </a>
                </div>

                <button
                  type="button"
                  aria-label="Richiedi info"
                  onClick={() => inviaRichiestaEsplicita(corsoDettaglio)}
                  disabled={richiesteContatto.some(
                    (r) => r.corsoId === corsoDettaglio.id
                  )}
                  className="p-2.5 px-4 rounded-xl bg-[#1D4ED8] text-white disabled:bg-emerald-600 flex items-center justify-center"
                >
                  {richiesteContatto.some(
                    (r) => r.corsoId === corsoDettaglio.id
                  ) ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* PROFILO ATENEO STILE TIKTOK */}
      {tab === 'feed' && !corsoDettaglio && ateneoSelezionato && (
        <main className="flex-1 overflow-y-auto px-3 sm:px-4 py-3">
          <div className="max-w-2xl mx-auto space-y-4 pb-6">
            <div className="bg-white border border-gray-200 rounded-3xl p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setAteneoSelezionato(null)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Indietro
                </button>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#1D4ED8]">
                  {corsiAteneoSelezionato.length} corsi
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    {ateneoSelezionato}
                  </h1>
                  <p className="text-xs text-gray-500">
                    Offerta formativa suddivisa per percorso e area, ordinata per affinità
                  </p>
                </div>
              </div>

              {/* Offerta formativa (Triennali, Ciclo Unico, Magistrali) */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Offerta formativa
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Tutti', 'Triennale', 'Ciclo Unico', 'Magistrale'].map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setOffertaAteneoTab(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                          offertaAteneoTab === cat
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {cat === 'Tutti' ? 'Tutti i percorsi' : cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Suddivisione per area */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Area disciplinare
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Tutte', ...AREE_DISPONIBILI].map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setAreaAteneoTab(area)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        areaAteneoTab === area
                          ? 'bg-gray-900 text-white border-gray-900'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {area === 'Tutte' ? 'Tutte le aree' : area}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {corsiAteneoSelezionato.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-sm text-gray-500">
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
                    className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:border-blue-300 transition cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-[#1D4ED8]">
                          #{idx + 1} • {corso.compatibilita}%
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 font-medium">
                          {corso.categoria}
                        </span>
                        <span className="text-xs text-gray-500">{corso.area}</span>
                      </div>
                      <h2 className="text-base font-bold text-gray-900">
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
                            ? 'bg-rose-50 border-rose-200 text-rose-700'
                            : 'bg-gray-50 border-gray-200 text-gray-600'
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
                            ? 'bg-blue-50 border-blue-200 text-[#1D4ED8]'
                            : 'bg-gray-50 border-gray-200 text-gray-600'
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
        <main className="flex-1 overflow-y-auto snap-feed px-3 sm:px-4 py-3 space-y-4">
          <div className="max-w-xl mx-auto space-y-4 pb-6">
            {corsiVisibili.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-gray-600">
                Nessun corso trovato con questi filtri.
              </div>
            ) : (
              corsiVisibili.map((corso, idx) => (
                <article
                  key={corso.id}
                  onClick={() => setCorsoSelezionatoId(corso.id)}
                  className="snap-card bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm flex flex-col cursor-pointer hover:border-blue-200 transition"
                >
                  <div className="relative h-64 sm:h-72 bg-gray-900">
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
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#1D4ED8] text-white shadow">
                        {corso.compatibilita}% compatibile
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-gray-900">
                        #{idx + 1}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-gray-900">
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
                        className="text-xs font-bold uppercase tracking-wide text-[#1D4ED8] hover:underline flex items-center gap-1.5 text-left"
                      >
                        <GraduationCap className="w-4 h-4 shrink-0" />
                        {corso.ateneo}
                      </button>
                      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mt-1">
                        {corso.titolo}
                      </h2>
                      <p className="text-xs text-gray-500 mt-1">
                        <strong>{corso.area}</strong> • {corso.durata} •{' '}
                        {corso.lingua}
                        {corso.openDay ? ' • Open Day aperto' : ''}
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        {corso.descrizione}
                      </p>
                    </div>

                    {/* Solo icone (senza scritte Like, Salva, Maps, Richiedi info) */}
                    <div
                      className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Like"
                          onClick={() => toggleLike(corso)}
                          className={`p-2.5 rounded-xl border transition ${
                            likeIds.includes(corso.id)
                              ? 'bg-rose-50 border-rose-200 text-rose-700'
                              : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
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
                              ? 'bg-blue-50 border-blue-200 text-[#1D4ED8]'
                              : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <Bookmark className="w-5 h-5" />
                        </button>

                        <a
                          href={corso.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Maps"
                          className="p-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100"
                        >
                          <MapPin className="w-5 h-5" />
                        </a>
                      </div>

                      <button
                        type="button"
                        aria-label="Richiedi info"
                        onClick={() => inviaRichiestaEsplicita(corso)}
                        disabled={richiesteContatto.some(
                          (r) => r.corsoId === corso.id
                        )}
                        className="p-2.5 px-4 rounded-xl bg-[#1D4ED8] text-white disabled:bg-emerald-600 flex items-center justify-center"
                      >
                        {richiesteContatto.some(
                          (r) => r.corsoId === corso.id
                        ) ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Send className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    {(idx + 1) % 4 === 0 && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-blue-50/70 border border-blue-100 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2"
                      >
                        <span className="text-xs text-gray-700">
                          Ti piacciono i corsi in <strong>{corso.area}</strong>?
                        </span>
                        <button
                          type="button"
                          onClick={() => raffinaProfiloInFeed(corso.area)}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1D4ED8] text-white"
                        >
                          Mostrane di più in cima
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              ))
            )}

            {corsiVisibili.length < corsiFeedFiltrati.length && (
              <button
                type="button"
                onClick={() => setLimiteMostrati((n) => n + 30)}
                className="w-full py-3 rounded-2xl bg-white border border-gray-200 text-sm font-semibold text-[#1D4ED8] hover:bg-gray-50"
              >
                Carica altri corsi ({corsiFeedFiltrati.length - corsiVisibili.length} rimanenti)
              </button>
            )}
          </div>
        </main>
      )}

      {/* SEZIONE IL MIO PROFILO */}
      {tab === 'profilo' && (
        <main className="flex-1 overflow-y-auto p-4">
          <div className="max-w-2xl mx-auto space-y-4 pb-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-[#1D4ED8]" /> Il mio Profilo
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">{utente.nome}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuizCompletato(false);
                    setStepQuiz(0);
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#1D4ED8] text-white hover:bg-blue-800"
                >
                  Rifai il quiz
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                  <p className="text-xs text-gray-500">Aree di interesse</p>
                  <p className="font-semibold mt-0.5">
                    {risposteQuiz.areeInteresse.join(', ')}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                  <p className="text-xs text-gray-500">Attitudini e competenze</p>
                  <p className="font-semibold mt-0.5">
                    {risposteQuiz.attitudiniPrincipali.join(', ')}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                  <p className="text-xs text-gray-500">Percorso & Lingua</p>
                  <p className="font-semibold mt-0.5">
                    {risposteQuiz.tipologiaPreferita} • {risposteQuiz.preferenzaLingua}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                  <p className="text-xs text-gray-500">Top 3 corsi per te</p>
                  <p className="font-semibold mt-0.5 text-[#1D4ED8]">
                    {corsiOrdinatiPerAffinita
                      .slice(0, 3)
                      .map((c) => `${c.titolo} (${c.compatibilita}%)`)
                      .join(' • ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Elenco corsi nei Like */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-bold">
                Corsi nei Like ({likeIds.length})
              </h3>
              {likeIds.length === 0 ? (
                <p className="text-sm text-gray-500">
                  Nessun corso nei Like.
                </p>
              ) : (
                <div className="space-y-2">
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
                        className="p-3 rounded-xl border border-gray-200 flex items-center justify-between cursor-pointer hover:bg-gray-50"
                      >
                        <div>
                          <p className="font-semibold text-sm">{c.titolo}</p>
                          <p className="text-xs text-gray-500">{c.ateneo}</p>
                        </div>
                        <span className="text-xs font-semibold text-[#1D4ED8]">
                          {c.compatibilita}%
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Elenco corsi nei Preferiti */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-bold">
                Corsi nei Preferiti ({salvatiIds.length})
              </h3>
              {salvatiIds.length === 0 ? (
                <p className="text-sm text-gray-500">
                  Nessun corso nei Preferiti.
                </p>
              ) : (
                <div className="space-y-2">
                  {corsiOrdinatiPerAffinita
                    .filter((c) => salvatiIds.includes(c.id))
                    .map((c) => (
                      <div
                        key={c.id}
                        className="p-3 rounded-xl border border-gray-200 flex items-center justify-between gap-3"
                      >
                        <div
                          onClick={() => {
                            setCorsoSelezionatoId(c.id);
                            setAteneoSelezionato(null);
                            setTab('feed');
                          }}
                          className="cursor-pointer"
                        >
                          <p className="font-semibold text-sm">
                            {c.titolo}{' '}
                            <span className="text-xs text-[#1D4ED8]">
                              ({c.compatibilita}%)
                            </span>
                          </p>
                          <p className="text-xs text-gray-500">
                            {c.ateneo} • {c.categoria}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSalva(c)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200"
                        >
                          Rimuovi
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Elenco delle mie attività */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-bold">Le mie attività</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {attivita.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-xl bg-gray-50 border border-gray-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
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
        className="shrink-0 bg-white border-t border-gray-200 px-2 py-2 flex items-center justify-around z-30"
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
              ? 'text-[#1D4ED8]'
              : 'text-gray-500 hover:text-gray-900'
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
              ? 'text-[#1D4ED8]'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <User className="w-5 h-5" />
          <span>Il mio Profilo</span>
        </button>
      </nav>
    </div>
  );
}
