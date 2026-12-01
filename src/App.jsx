import React, { useMemo, useState } from 'react';
import {
  Accessibility,
  Bell,
  Bookmark,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  ExternalLink,
  FileText,
  Filter,
  GraduationCap,
  Heart,
  LogOut,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
} from 'lucide-react';

const LOGO_URL = 'https://i.ibb.co/hFkj232F/eduskroll-icona.png';

// Classificazione semantica automatica per ogni singolo corso (PoliMi, Bicocca, UniMi)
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
  // Autenticazione & Ruolo (1.2, 1.3, 1.4, 5.1)
  const [utente, setUtente] = useState(null);
  const [ruoloScelto, setRuoloScelto] = useState('studente');
  const [etaConfermata, setEtaConfermata] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [nomeScuolaInput, setNomeScuolaInput] = useState('');
  const [richiestaScuolaInviata, setRichiestaScuolaInviata] = useState(false);

  // Questionario iniziale + Profilazione progressiva (2.1, 2.3, 2.4, 2.5, 3.1)
  const [quizCompletato, setQuizCompletato] = useState(false);
  const [stepQuiz, setStepQuiz] = useState(0);
  const [risposteQuiz, setRisposteQuiz] = useState({
    areeInteresse: ['Informatica, AI & Dati'],
    attitudinePrincipale: 'Logica, Codice & Dati',
    tipologiaPreferita: 'Triennale',
    preferenzaLingua: 'Qualsiasi',
    ateneoPreferito: 'Tutti',
    approccioStudio: 'Pratico e laboratoriale',
  });
  const [bonusProgressivo, setBonusProgressivo] = useState({});

  // Navigazione e Filtri (3.3, 3.4, 4.1, 4.2, 4.4)
  const [tab, setTab] = useState('feed');
  const [mostraFiltri, setMostraFiltri] = useState(false);
  const [ricerca, setRicerca] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('Tutte');
  const [filtroArea, setFiltroArea] = useState('Tutte');
  const [filtroAteneo, setFiltroAteneo] = useState('Tutti');
  const [soloOpenDay, setSoloOpenDay] = useState(false);
  const [indiceFeed, setIndiceFeed] = useState(0);

  // Interazioni studente (4.2, 5.4, 6.2)
  const [likeIds, setLikeIds] = useState([]);
  const [salvatiIds, setSalvatiIds] = useState([]);
  const [richiesteContatto, setRichiesteContatto] = useState([]);
  const [notifiche, setNotifiche] = useState([
    'Profilazione attiva: i corsi nel feed sono ordinati dal più affine al meno affine alle tue risposte.',
  ]);

  // Accessibilità
  const [altoContrasto, setAltoContrasto] = useState(false);
  const [testoGrande, setTestoGrande] = useState(false);

  // Area Scuole (account unico, materiali, nuovi contenuti - 1.4, 4.4, 5.2, 6.1)
  const [corsiExtraScuola, setCorsiExtraScuola] = useState([]);
  const [nuovoTitoloCorso, setNuovoTitoloCorso] = useState('');
  const [nuovaAreaCorso, setNuovaAreaCorso] = useState('Informatica, AI & Dati');
  const [nuovaCatCorso, setNuovaCatCorso] = useState('Triennale');
  const [documentiScuola, setDocumentiScuola] = useState([
    'Bando_Ammissione_2026_2027.pdf',
    'Guida_Piani_di_Studio_e_OpenDay.pdf',
  ]);
  const [nuovoDocNome, setNuovoDocNome] = useState('');

  const tuttiICorsi = useMemo(
    () => [...corsiExtraScuola, ...CATALOGO_CORSI],
    [corsiExtraScuola]
  );

  // Algoritmo di compatibilità per singolo corso (dal più vicino al più lontano)
  const corsiOrdinatiPerAffinita = useMemo(() => {
    const areeLiked = new Set(
      tuttiICorsi.filter((c) => likeIds.includes(c.id)).map((c) => c.area)
    );

    const calcolaScore = (corso) => {
      let score = 28; // base minima realistica

      // 1. Corrispondenza con le aree di interesse selezionate nel questionario
      const idxArea = risposteQuiz.areeInteresse.indexOf(corso.area);
      if (idxArea === 0) score += 36;
      else if (idxArea > 0) score += 26;

      // 2. Corrispondenza con attitudine e competenze
      if (corso.attitudine === risposteQuiz.attitudinePrincipale) {
        score += 20;
      }

      // 3. Corrispondenza tipologia di percorso (Triennale / Ciclo Unico / Magistrale)
      if (
        risposteQuiz.tipologiaPreferita === 'Tutte' ||
        corso.categoria === risposteQuiz.tipologiaPreferita
      ) {
        score += 10;
      } else {
        score -= 12;
      }

      // 4. Preferenza lingua
      if (
        risposteQuiz.preferenzaLingua === 'Inglese' &&
        corso.lingua.includes('Inglese')
      ) {
        score += 5;
      }

      // 5. Preferenza ateneo (se indicata nel questionario)
      if (
        risposteQuiz.ateneoPreferito !== 'Tutti' &&
        corso.ateneo.includes(risposteQuiz.ateneoPreferito)
      ) {
        score += 5;
      }

      // 6. Profilazione progressiva (micro-domande durante l'utilizzo + Like)
      if (bonusProgressivo[corso.area]) {
        score += bonusProgressivo[corso.area];
      }
      if (areeLiked.has(corso.area)) {
        score += 4;
      }

      return Math.max(12, Math.min(99, score));
    };

    return tuttiICorsi
      .map((corso) => ({
        ...corso,
        compatibilita: calcolaScore(corso),
      }))
      .sort((a, b) => b.compatibilita - a.compatibilita);
  }, [tuttiICorsi, risposteQuiz, bonusProgressivo, likeIds]);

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

  const corsoCorrente = corsiFeedFiltrati[indiceFeed] || corsiFeedFiltrati[0];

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

  const toggleLike = (corso) => {
    setLikeIds((prev) => {
      const giaPresente = prev.includes(corso.id);
      if (!giaPresente) {
        setNotifiche((n) => [
          `Hai messo Mi piace a "${corso.titolo}" (${corso.ateneo}): affinità aggiornata per corsi simili.`,
          ...n,
        ]);
      }
      return giaPresente
        ? prev.filter((x) => x !== corso.id)
        : [...prev, corso.id];
    });
  };

  const toggleSalva = (id) => {
    setSalvatiIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const inviaRichiestaEsplicita = (corso) => {
    if (richiesteContatto.some((r) => r.corsoId === corso.id)) return;
    setRichiesteContatto((prev) => [
      {
        corsoId: corso.id,
        titolo: corso.titolo,
        ateneo: corso.ateneo,
        data: 'Oggi',
      },
      ...prev,
    ]);
    setNotifiche((prev) => [
      `Richiesta di contatto inviata per "${corso.titolo}" (${corso.ateneo}).`,
      ...prev,
    ]);
  };

  const raffinaProfiloInFeed = (areaScelta) => {
    setBonusProgressivo((prev) => ({
      ...prev,
      [areaScelta]: (prev[areaScelta] || 0) + 8,
    }));
    setIndiceFeed(0);
    setNotifiche((prev) => [
      `Profilazione progressiva: aumentata affinità per l'area "${areaScelta}".`,
      ...prev,
    ]);
  };

  // 1. SCHERMATA DI ACCESSO (1.1, 1.2, 1.3, 1.4, 5.1)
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

          <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl">
            <button
              type="button"
              onClick={() => setRuoloScelto('studente')}
              className={`py-2 text-sm font-semibold rounded-lg transition ${
                ruoloScelto === 'studente'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Sono uno Studente
            </button>
            <button
              type="button"
              onClick={() => setRuoloScelto('scuola')}
              className={`py-2 text-sm font-semibold rounded-lg transition ${
                ruoloScelto === 'scuola'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Area Università / Scuola
            </button>
          </div>

          {ruoloScelto === 'studente' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email studente
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="nome.cognome@studenti.it"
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
                  Confermo di avere <strong>almeno 14 anni</strong> (utenti under 14 esclusi nella prima versione).
                </span>
              </label>

              <button
                type="button"
                disabled={!etaConfermata}
                onClick={() => {
                  setUtente({
                    nome: emailInput || 'Studente Demo',
                    ruolo: 'studente',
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
                    setUtente({ nome: 'Studente Google', ruolo: 'studente' });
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
                    setUtente({ nome: 'Studente Apple', ruolo: 'studente' });
                    setQuizCompletato(false);
                    setStepQuiz(0);
                  }}
                  className="py-2.5 px-3 rounded-xl text-sm font-semibold border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40"
                >
                  Accedi con Apple
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-200">
                Ogni istituto dispone di <strong>un account unico</strong>. Le nuove iscrizioni sono soggette ad approvazione tecnica prima della pubblicazione dei corsi.
              </p>

              <button
                type="button"
                onClick={() =>
                  setUtente({
                    nome: 'Politecnico di Milano (Account Approvato)',
                    ruolo: 'scuola',
                  })
                }
                className="w-full py-3 px-4 rounded-xl font-semibold text-white bg-[#111827] hover:bg-gray-800 transition"
              >
                Accedi come Ateneo Approvato (Demo)
              </button>

              <div className="pt-3 border-t border-gray-100 space-y-2.5">
                <p className="text-xs font-semibold text-gray-700">
                  Oppure invia richiesta di iscrizione nuovo istituto:
                </p>
                <input
                  type="text"
                  value={nomeScuolaInput}
                  onChange={(e) => setNomeScuolaInput(e.target.value)}
                  placeholder="Nome Università / ITS / Accademia..."
                  className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (nomeScuolaInput.trim()) setRichiestaScuolaInviata(true);
                  }}
                  className="w-full py-2 px-3 rounded-xl text-sm font-semibold bg-gray-100 hover:bg-gray-200 text-gray-900"
                >
                  Invia richiesta di iscrizione
                </button>
                {richiestaScuolaInviata && (
                  <p className="text-xs text-emerald-700 font-medium">
                    Richiesta inviata per &ldquo;{nomeScuolaInput}&rdquo;: in attesa di approvazione.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 2. QUESTIONARIO INIZIALE DI PROFILAZIONE STUDENTE (2.1, 2.3, 2.5, 3.1)
  if (utente.ruolo === 'studente' && !quizCompletato) {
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
                  Step {stepQuiz + 1} di 3 • Ordineremo i {tuttiICorsi.length} corsi dal più affine al più lontano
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
                  1. Quali aree di interesse e passioni ti attirano di più?
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Puoi selezionare una o più aree: la prima scelta avrà il peso maggiore nel feed.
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
                  2. Qual è la tua attitudine e competenza principale?
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Ci serve per abbinarti ai corsi specifici più in linea con il tuo metodo.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ATTITUDINI_DISPONIBILI.map((att) => {
                  const sel = risposteQuiz.attitudinePrincipale === att;
                  return (
                    <button
                      key={att}
                      type="button"
                      onClick={() =>
                        setRisposteQuiz((p) => ({
                          ...p,
                          attitudinePrincipale: att,
                        }))
                      }
                      className={`p-3.5 rounded-xl border text-left text-sm font-medium transition ${
                        sel
                          ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] font-semibold'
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
                3. Che livello di percorso e ateneo stai cercando?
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
                    <option value="Tutti">Tutti gli atenei (PoliMi, Bicocca, UniMi)</option>
                    <option value="PoliMi">Politecnico di Milano (PoliMi)</option>
                    <option value="Bicocca">Università Milano-Bicocca</option>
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
                    <option value="Qualsiasi">Italiano o Inglese</option>
                    <option value="Inglese">Preferenza corsi in Inglese</option>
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
                  setIndiceFeed(0);
                  setTab('feed');
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#1D4ED8] text-white hover:bg-blue-800 flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" /> Vai ai corsi ordinati per te
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 3. APPLICAZIONE PRINCIPALE (Feed ordinato, Area Personale, Area Scuole)
  return (
    <div
      className={`min-h-screen flex flex-col ${
        altoContrasto
          ? 'bg-black text-white'
          : 'bg-[#F7F8FA] text-[#111827]'
      } ${testoGrande ? 'text-lg' : 'text-base'}`}
    >
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-gray-900">
        <div className="flex items-center gap-2.5">
          <img
            src={LOGO_URL}
            alt="EduSkroll"
            className="w-9 h-9 rounded-lg object-cover"
          />
          <span className="font-bold text-lg">EduSkroll</span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1D4ED8] font-semibold">
            {corsiFeedFiltrati.length} corsi in ordine di affinità
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-2" aria-label="Menu">
          {utente.ruolo === 'studente' && (
            <>
              <button
                type="button"
                onClick={() => setTab('feed')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                  tab === 'feed'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                Feed Corsi
              </button>
              <button
                type="button"
                onClick={() => setTab('profilo')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 ${
                  tab === 'profilo'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                <User className="w-4 h-4" /> Il mio Profilo
              </button>
            </>
          )}

          {utente.ruolo === 'scuola' && (
            <button
              type="button"
              onClick={() => setTab('scuola')}
              className="px-3 py-1.5 rounded-lg text-sm font-medium bg-[#111827] text-white flex items-center gap-1"
            >
              <Building2 className="w-4 h-4" /> Gestione Ateneo
            </button>
          )}

          <button
            type="button"
            onClick={() => setTestoGrande((v) => !v)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-gray-100 text-gray-800"
            title="Dimensione testo"
          >
            Aa
          </button>
          <button
            type="button"
            onClick={() => setAltoContrasto((v) => !v)}
            aria-pressed={altoContrasto}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-gray-100 text-gray-800 flex items-center gap-1"
          >
            <Accessibility className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setUtente(null)}
            className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
            title="Esci"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </nav>
      </header>

      {/* FEED STUDENTI ORDINATO DAL PIÙ VICINO AL PIÙ LONTANO */}
      {utente.ruolo === 'studente' && tab === 'feed' && (
        <main className="max-w-3xl w-full mx-auto p-4 space-y-4 flex-1">
          {/* Riepilogo profilazione + pulsante Filtri */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-gray-900">
            <div className="text-xs sm:text-sm">
              <span className="text-gray-500">Ordinato per: </span>
              <strong className="text-[#1D4ED8]">
                {risposteQuiz.areeInteresse.join(', ')}
              </strong>{' '}
              • <span className="text-gray-700">{risposteQuiz.tipologiaPreferita}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setQuizCompletato(false);
                  setStepQuiz(0);
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Modifica quiz
              </button>
              <button
                type="button"
                onClick={() => setMostraFiltri((v) => !v)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-blue-50 text-[#1D4ED8] flex items-center gap-1"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> Filtri
              </button>
            </div>

            {mostraFiltri && (
              <div className="w-full pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={ricerca}
                    onChange={(e) => {
                      setRicerca(e.target.value);
                      setIndiceFeed(0);
                    }}
                    placeholder="Cerca corso..."
                    className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl"
                  />
                </div>

                <select
                  value={filtroAteneo}
                  onChange={(e) => {
                    setFiltroAteneo(e.target.value);
                    setIndiceFeed(0);
                  }}
                  className="px-3 py-2 text-xs border border-gray-200 rounded-xl bg-white"
                >
                  <option value="Tutti">Tutti gli atenei</option>
                  <option value="PoliMi">PoliMi</option>
                  <option value="Bicocca">Bicocca</option>
                  <option value="UniMi">UniMi</option>
                </select>

                <select
                  value={filtroCategoria}
                  onChange={(e) => {
                    setFiltroCategoria(e.target.value);
                    setIndiceFeed(0);
                  }}
                  className="px-3 py-2 text-xs border border-gray-200 rounded-xl bg-white"
                >
                  <option value="Tutte">Tutte le tipologie</option>
                  <option value="Triennale">Triennale</option>
                  <option value="Ciclo Unico">Ciclo Unico</option>
                  <option value="Magistrale">Magistrale</option>
                </select>

                <select
                  value={filtroArea}
                  onChange={(e) => {
                    setFiltroArea(e.target.value);
                    setIndiceFeed(0);
                  }}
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
                    onChange={(e) => {
                      setSoloOpenDay(e.target.checked);
                      setIndiceFeed(0);
                    }}
                  />
                  Mostra solo corsi con Open Day attivo
                </label>
              </div>
            )}
          </div>

          {/* CARD CORSO CORRENTE NEL FEED */}
          {corsoCorrente ? (
            <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm text-gray-900">
              <div className="relative h-72 bg-gray-900">
                {corsoCorrente.usaVideo ? (
                  <video
                    key={corsoCorrente.id}
                    src={corsoCorrente.videoUrl}
                    poster={corsoCorrente.media}
                    controls
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={corsoCorrente.media}
                    alt={corsoCorrente.titolo}
                    className="w-full h-full object-cover"
                  />
                )}

                <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#1D4ED8] text-white shadow-sm">
                    {corsoCorrente.compatibilita}% compatibile
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-gray-900">
                    #{indiceFeed + 1} di {corsiFeedFiltrati.length}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-gray-900">
                    {corsoCorrente.categoria}
                  </span>
                  {corsoCorrente.sponsorizzato && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
                      Sponsorizzato
                    </span>
                  )}
                </div>

                {/* Controlli Swipe Su / Giù */}
                <div className="absolute bottom-3 right-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setIndiceFeed((i) => Math.max(0, i - 1))}
                    disabled={indiceFeed === 0}
                    aria-label="Corso precedente (più affine)"
                    className="p-2.5 rounded-full bg-white/95 border border-gray-200 shadow disabled:opacity-40"
                  >
                    <ChevronUp className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setIndiceFeed((i) =>
                        Math.min(corsiFeedFiltrati.length - 1, i + 1)
                      )
                    }
                    disabled={indiceFeed >= corsiFeedFiltrati.length - 1}
                    aria-label="Corso successivo"
                    className="p-2.5 rounded-full bg-white/95 border border-gray-200 shadow disabled:opacity-40"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#1D4ED8] flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" /> {corsoCorrente.ateneo}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold mt-1">
                    {corsoCorrente.titolo}
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Area: <strong>{corsoCorrente.area}</strong> • Durata:{' '}
                    {corsoCorrente.durata} • Lingua: {corsoCorrente.lingua}
                    {corsoCorrente.openDay ? ' • Open Day aperto' : ''}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    {corsoCorrente.descrizione}
                  </p>
                </div>

                {/* Interazioni (4.2, 5.4, 6.3) */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleLike(corsoCorrente)}
                      className={`px-3.5 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 border ${
                        likeIds.includes(corsoCorrente.id)
                          ? 'bg-rose-50 border-rose-200 text-rose-700'
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}
                    >
                      <Heart className="w-4 h-4" /> Mi piace
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSalva(corsoCorrente.id)}
                      className={`px-3.5 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 border ${
                        salvatiIds.includes(corsoCorrente.id)
                          ? 'bg-blue-50 border-blue-200 text-[#1D4ED8]'
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" /> Preferiti
                    </button>

                    <a
                      href={corsoCorrente.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100"
                    >
                      <MapPin className="w-4 h-4" /> Google Maps
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => inviaRichiestaEsplicita(corsoCorrente)}
                    disabled={richiesteContatto.some(
                      (r) => r.corsoId === corsoCorrente.id
                    )}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#1D4ED8] text-white disabled:bg-emerald-600 flex items-center gap-1.5"
                  >
                    {richiesteContatto.some(
                      (r) => r.corsoId === corsoCorrente.id
                    ) ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Contatto inviato
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Richiedi info corso
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          ) : (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-gray-600">
              Nessun corso trovato con questi filtri.
            </div>
          )}

          {/* Profilazione progressiva durante l'utilizzo (2.1) */}
          {corsoCorrente && (
            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-gray-900">
              <p className="text-xs sm:text-sm text-gray-700">
                <strong>Affina suggerimenti:</strong> ti interessano altri corsi simili in{' '}
                <span className="text-[#1D4ED8] font-semibold">
                  {corsoCorrente.area}
                </span>
                ?
              </p>
              <button
                type="button"
                onClick={() => raffinaProfiloInFeed(corsoCorrente.area)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-blue-50 text-[#1D4ED8] hover:bg-blue-100"
              >
                Sì, mostra più corsi di quest&apos;area in cima
              </button>
            </div>
          )}

          {/* Notifiche interne (6.2) */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4 text-gray-900 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-gray-700">
              <Bell className="w-4 h-4 text-[#1D4ED8]" /> Notifiche interne
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              {notifiche.slice(0, 3).map((n, idx) => (
                <li key={idx}>• {n}</li>
              ))}
            </ul>
          </div>
        </main>
      )}

      {/* AREA PERSONALE STUDENTE (Preferiti, Like, Risposte Questionario - Nota pag. 6) */}
      {utente.ruolo === 'studente' && tab === 'profilo' && (
        <main className="max-w-3xl w-full mx-auto p-4 space-y-4 flex-1 text-gray-900">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-[#1D4ED8]" /> Le tue risposte al questionario
              </h2>
              <button
                type="button"
                onClick={() => {
                  setQuizCompletato(false);
                  setStepQuiz(0);
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1D4ED8] text-white"
              >
                Modifica risposte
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
                <p className="text-xs text-gray-500">Attitudine principale</p>
                <p className="font-semibold mt-0.5">
                  {risposteQuiz.attitudinePrincipale}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                <p className="text-xs text-gray-500">Percorso preferito</p>
                <p className="font-semibold mt-0.5">
                  {risposteQuiz.tipologiaPreferita}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                <p className="text-xs text-gray-500">Top 3 corsi consigliati ora</p>
                <p className="font-semibold mt-0.5 text-[#1D4ED8]">
                  {corsiOrdinatiPerAffinita
                    .slice(0, 3)
                    .map((c) => `${c.titolo} (${c.compatibilita}%)`)
                    .join(' • ')}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold">
              Corsi salvati nei Preferiti ({salvatiIds.length})
            </h3>
            {salvatiIds.length === 0 ? (
              <p className="text-sm text-gray-500">
                Nessun corso salvato. Usa il pulsante &ldquo;Preferiti&rdquo; nel feed.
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
                      <div>
                        <p className="font-semibold text-sm">
                          {c.titolo}{' '}
                          <span className="text-xs text-[#1D4ED8]">
                            ({c.compatibilita}% match)
                          </span>
                        </p>
                        <p className="text-xs text-gray-500">
                          {c.ateneo} • {c.categoria}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSalva(c.id)}
                        className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200"
                      >
                        Rimuovi
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold">
              Corsi a cui hai messo Mi piace ({likeIds.length})
            </h3>
            {likeIds.length === 0 ? (
              <p className="text-sm text-gray-500">Nessun Mi piace ancora.</p>
            ) : (
              <div className="space-y-2">
                {corsiOrdinatiPerAffinita
                  .filter((c) => likeIds.includes(c.id))
                  .map((c) => (
                    <div
                      key={c.id}
                      className="p-3 rounded-xl border border-gray-200 flex items-center justify-between"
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
        </main>
      )}

      {/* AREA PRIVATA SCUOLE / ATENEI (1.4, 4.4, 5.2, 6.1) */}
      {utente.ruolo === 'scuola' && (
        <main className="max-w-3xl w-full mx-auto p-4 space-y-4 flex-1 text-gray-900">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">{utente.nome}</h2>
                <p className="text-xs text-gray-500">
                  Account unico istituto • Gestione autonoma contenuti e materiali
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Piano Annuale Attivo
              </span>
            </div>

            <div className="pt-3 border-t border-gray-100 space-y-3">
              <h3 className="text-sm font-bold">
                Pubblica nuovo corso / Open Day nel feed studenti
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  value={nuovoTitoloCorso}
                  onChange={(e) => setNuovoTitoloCorso(e.target.value)}
                  placeholder="Nome corso o Open Day..."
                  className="px-3 py-2 text-sm border border-gray-200 rounded-xl"
                />
                <select
                  value={nuovaAreaCorso}
                  onChange={(e) => setNuovaAreaCorso(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white"
                >
                  {AREE_DISPONIBILI.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
                <select
                  value={nuovaCatCorso}
                  onChange={(e) => setNuovaCatCorso(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white"
                >
                  <option value="Triennale">Triennale</option>
                  <option value="Ciclo Unico">Ciclo Unico</option>
                  <option value="Magistrale">Magistrale</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!nuovoTitoloCorso.trim()) return;
                  const nuovo = creaCorso(
                    `custom-${Date.now()}`,
                    'Politecnico di Milano (PoliMi)',
                    nuovaCatCorso,
                    nuovoTitoloCorso.trim(),
                    { sponsorizzato: true, openDay: true }
                  );
                  nuovo.area = nuovaAreaCorso;
                  setCorsiExtraScuola((prev) => [nuovo, ...prev]);
                  setNuovoTitoloCorso('');
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#1D4ED8] text-white flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Pubblica nel feed
              </button>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#1D4ED8]" /> Documenti e materiali caricati
            </h3>
            <ul className="space-y-1.5 text-sm">
              {documentiScuola.map((doc, idx) => (
                <li
                  key={idx}
                  className="p-2.5 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between"
                >
                  <span>{doc}</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={nuovoDocNome}
                onChange={(e) => setNuovoDocNome(e.target.value)}
                placeholder="Nome file PDF (es. Brochure_2026.pdf)"
                className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-xl"
              />
              <button
                type="button"
                onClick={() => {
                  if (!nuovoDocNome.trim()) return;
                  setDocumentiScuola((prev) => [...prev, nuovoDocNome.trim()]);
                  setNuovoDocNome('');
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-gray-900 text-white"
              >
                Aggiungi
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
