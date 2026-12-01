import React, { useMemo, useState } from 'react';
import {
  Accessibility,
  Bell,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Filter,
  GraduationCap,
  Heart,
  LogOut,
  MapPin,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';

const LOGO_URL = 'https://i.ibb.co/hFkj232F/eduskroll-icona.png';

const CATALOGO_CORSI = [
  // POLIMI - Triennali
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
  ].map((titolo, idx) => ({
    id: `polimi-t-${idx + 1}`,
    ateneo: 'Politecnico di Milano (PoliMi)',
    citta: 'Milano',
    categoria: 'Triennale',
    titolo,
    area:
      titolo.toLowerCase().includes('design') ||
      titolo.toLowerCase().includes('architettura') ||
      titolo.toLowerCase().includes('urbanistica')
        ? 'Design & Architettura'
        : 'Ingegneria & Tech',
    sponsorizzato: idx === 19 || idx === 0,
    openDay: idx % 3 === 0,
    mapsUrl: 'https://maps.google.com/?q=Politecnico+di+Milano',
    descrizione: `Percorso triennale specifico di ${titolo} presso il Politecnico di Milano, con laboratori pratici e orientamento alle competenze richieste dal settore.`,
    media:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
  })),

  // POLIMI - Ciclo Unico
  {
    id: 'polimi-cu-1',
    ateneo: 'Politecnico di Milano (PoliMi)',
    citta: 'Milano',
    categoria: 'Ciclo Unico',
    titolo: 'Ingegneria Edile-Architettura',
    area: 'Design & Architettura',
    sponsorizzato: false,
    openDay: true,
    mapsUrl: 'https://maps.google.com/?q=Politecnico+di+Milano',
    descrizione:
      'Corso magistrale a ciclo unico integrato tra progettazione architettonica e ingegneria strutturale/impiantistica.',
    media:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
  },

  // POLIMI - Magistrali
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
  ].map((titolo, idx) => ({
    id: `polimi-m-${idx + 1}`,
    ateneo: 'Politecnico di Milano (PoliMi)',
    citta: 'Milano',
    categoria: 'Magistrale',
    titolo,
    area: 'Specializzazione Magistrale',
    sponsorizzato: false,
    openDay: idx % 4 === 0,
    mapsUrl: 'https://maps.google.com/?q=Politecnico+di+Milano',
    descrizione: `Laurea magistrale specialistica in ${titolo} al Politecnico di Milano.`,
    media:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80',
  })),

  // BICOCCA - Triennali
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
  ].map((titolo, idx) => ({
    id: `bicocca-t-${idx + 1}`,
    ateneo: 'Università degli Studi di Milano-Bicocca',
    citta: 'Milano',
    categoria: 'Triennale',
    titolo,
    area:
      titolo.includes('Economia') ||
      titolo.includes('Marketing') ||
      titolo.includes('Statistica')
        ? 'Economia, Dati & Società'
        : titolo.includes('Biotecnologie') ||
          titolo.includes('Biologiche') ||
          titolo.includes('Fisioterapia') ||
          titolo.includes('Infermieristica')
        ? 'Scienze, Salute & Vita'
        : 'Scienze & Tecnologia',
    sponsorizzato: idx === 2 || idx === 11,
    openDay: idx % 3 === 1,
    mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano+Bicocca',
    descrizione: `Corso di laurea triennale in ${titolo} presso l'Università di Milano-Bicocca.`,
    media:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
  })),

  // BICOCCA - Magistrali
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
  ].map((titolo, idx) => ({
    id: `bicocca-m-${idx + 1}`,
    ateneo: 'Università degli Studi di Milano-Bicocca',
    citta: 'Milano',
    categoria: 'Magistrale',
    titolo,
    area: 'Specializzazione Magistrale',
    sponsorizzato: false,
    openDay: idx % 4 === 1,
    mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano+Bicocca',
    descrizione: `Laurea magistrale in ${titolo} presso l'Università di Milano-Bicocca.`,
    media:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
  })),

  // UNIMI - Lauree triennali (69)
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
  ].map((titolo, idx) => ({
    id: `unimi-t-${idx + 1}`,
    ateneo: 'Università degli Studi di Milano (UniMi)',
    citta: 'Milano',
    categoria: 'Triennale',
    titolo,
    area:
      titolo.toLowerCase().includes('informatica') ||
      titolo.toLowerCase().includes('artificial intelligence')
        ? 'Ingegneria & Tech'
        : titolo.toLowerCase().includes('economia') ||
          titolo.toLowerCase().includes('politiche') ||
          titolo.toLowerCase().includes('comunicazione')
        ? 'Economia, Dati & Società'
        : 'Scienze, Salute & Vita',
    sponsorizzato: idx === 1 || idx === 8,
    openDay: idx % 3 === 2,
    mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano',
    descrizione: `Corso di laurea triennale in ${titolo} presso l'Università degli Studi di Milano (La Statale).`,
    media:
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80',
  })),

  // UNIMI - Lauree magistrali a ciclo unico (7)
  ...[
    'Chimica e Tecnologia Farmaceutiche – 5 anni',
    'Farmacia – 5 anni',
    'Giurisprudenza – 5 anni',
    'Medicina e Chirurgia – 6 anni',
    'Medicine and Surgery – International Medical School – 6 anni',
    'Medicina Veterinaria – 5 anni',
    'Odontoiatria e Protesi Dentaria – 6 anni',
  ].map((titolo, idx) => ({
    id: `unimi-cu-${idx + 1}`,
    ateneo: 'Università degli Studi di Milano (UniMi)',
    citta: 'Milano',
    categoria: 'Ciclo Unico',
    titolo,
    area: 'Scienze, Salute & Vita',
    sponsorizzato: false,
    openDay: true,
    mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano',
    descrizione: `Corso di laurea magistrale a ciclo unico in ${titolo} presso UniMi.`,
    media:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
  })),

  // UNIMI - Lauree magistrali (82)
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
  ].map((titolo, idx) => ({
    id: `unimi-m-${idx + 1}`,
    ateneo: 'Università degli Studi di Milano (UniMi)',
    citta: 'Milano',
    categoria: 'Magistrale',
    titolo,
    area: 'Specializzazione Magistrale',
    sponsorizzato: false,
    openDay: idx % 5 === 0,
    mapsUrl: 'https://maps.google.com/?q=Universita+degli+Studi+di+Milano',
    descrizione: `Corso di laurea magistrale in ${titolo} presso l'Università degli Studi di Milano.`,
    media:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
  })),
];

export default function App() {
  const [utente, setUtente] = useState(null);
  const [etaConfermata, setEtaConfermata] = useState(false);
  const [tab, setTab] = useState('feed');
  const [areaFiltro, setAreaFiltro] = useState('Tutte');
  const [categoriaFiltro, setCategoriaFiltro] = useState('Tutte');
  const [ricerca, setRicerca] = useState('');
  const [likeIds, setLikeIds] = useState([]);
  const [salvatiIds, setSalvatiIds] = useState([]);
  const [richiesteInviate, setRichiesteInviate] = useState([]);
  const [notifiche, setNotifiche] = useState([
    'Benvenuto su EduSkroll: i suggerimenti partono dai singoli corsi specifici.',
  ]);
  const [indiceFeed, setIndiceFeed] = useState(0);
  const [altoContrasto, setAltoContrasto] = useState(false);

  const corsiFiltrati = useMemo(() => {
    return CATALOGO_CORSI.filter((c) => {
      const okArea = areaFiltro === 'Tutte' || c.area === areaFiltro;
      const okCat = categoriaFiltro === 'Tutte' || c.categoria === categoriaFiltro;
      const q = ricerca.trim().toLowerCase();
      const okQuery =
        !q ||
        c.titolo.toLowerCase().includes(q) ||
        c.ateneo.toLowerCase().includes(q);
      return okArea && okCat && okQuery;
    });
  }, [areaFiltro, categoriaFiltro, ricerca]);

  const corsoAttuale = corsiFiltrati[indiceFeed] || corsiFiltrati[0];

  const toggleLike = (id) => {
    setLikeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSalva = (id) => {
    setSalvatiIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const inviaRichiestaContatto = (corso) => {
    if (richiesteInviate.includes(corso.id)) return;
    setRichiesteInviate((prev) => [...prev, corso.id]);
    setNotifiche((prev) => [
      `Richiesta inviata per il corso "${corso.titolo}" (${corso.ateneo}).`,
      ...prev,
    ]);
  };

  if (!utente) {
    return (
      <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <img
              src={LOGO_URL}
              alt="Logo EduSkroll"
              className="w-12 h-12 rounded-xl object-cover border"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-900">EduSkroll</h1>
              <p className="text-sm text-gray-600">
                Trova il corso universitario adatto a te
              </p>
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-sm text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-200">
            <input
              type="checkbox"
              checked={etaConfermata}
              onChange={(e) => setEtaConfermata(e.target.checked)}
              className="mt-1"
            />
            <span>
              Confermo di avere almeno 14 anni (gli under 14 sono esclusi dalla
              prima versione).
            </span>
          </label>

          <button
            type="button"
            disabled={!etaConfermata}
            onClick={() => setUtente({ nome: 'Studente Demo', ruolo: 'studente' })}
            className="w-full py-2.5 px-4 rounded-xl font-semibold text-white bg-[#1D4ED8] disabled:opacity-40 hover:bg-blue-800 transition"
          >
            Entra come Studente (Email / Google / Apple)
          </button>

          <button
            type="button"
            disabled={!etaConfermata}
            onClick={() => setUtente({ nome: 'Referente Ateneo', ruolo: 'scuola' })}
            className="w-full py-2.5 px-4 rounded-xl font-semibold text-gray-900 bg-gray-100 disabled:opacity-40 hover:bg-gray-200 transition"
          >
            Area Scuole / Atenei (Account singolo)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen flex flex-col ${
        altoContrasto ? 'bg-black text-white' : 'bg-[#F7F8FA] text-[#111827]'
      }`}
    >
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-gray-900">
        <div className="flex items-center gap-2.5">
          <img
            src={LOGO_URL}
            alt="EduSkroll"
            className="w-9 h-9 rounded-lg object-cover"
          />
          <span className="font-bold text-lg">EduSkroll</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium">
            {CATALOGO_CORSI.length} corsi attivi
          </span>
        </div>

        <nav className="flex items-center gap-2" aria-label="Navigazione principale">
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
            <User className="w-4 h-4" /> Salvati ({salvatiIds.length})
          </button>
          <button
            type="button"
            onClick={() => setAltoContrasto((v) => !v)}
            aria-pressed={altoContrasto}
            className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-800 flex items-center gap-1"
          >
            <Accessibility className="w-4 h-4" /> Contrasto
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

      {tab === 'feed' && (
        <main className="max-w-3xl w-full mx-auto p-4 space-y-4 flex-1">
          <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3 text-gray-900">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
              <Filter className="w-4 h-4 text-[#1D4ED8]" /> Filtra per corso
              specifico, tipologia o area
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={ricerca}
                  onChange={(e) => {
                    setRicerca(e.target.value);
                    setIndiceFeed(0);
                  }}
                  placeholder="Cerca corso o ateneo..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl"
                />
              </div>

              <select
                value={categoriaFiltro}
                onChange={(e) => {
                  setCategoriaFiltro(e.target.value);
                  setIndiceFeed(0);
                }}
                className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white"
              >
                <option value="Tutte">Tutte le tipologie</option>
                <option value="Triennale">Triennale</option>
                <option value="Ciclo Unico">Ciclo Unico</option>
                <option value="Magistrale">Magistrale</option>
              </select>

              <select
                value={areaFiltro}
                onChange={(e) => {
                  setAreaFiltro(e.target.value);
                  setIndiceFeed(0);
                }}
                className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white"
              >
                <option value="Tutte">Tutte le aree</option>
                <option value="Ingegneria & Tech">Ingegneria & Tech</option>
                <option value="Design & Architettura">Design & Architettura</option>
                <option value="Economia, Dati & Società">
                  Economia, Dati & Società
                </option>
                <option value="Scienze, Salute & Vita">
                  Scienze, Salute & Vita
                </option>
                <option value="Specializzazione Magistrale">
                  Specializzazione Magistrale
                </option>
              </select>
            </div>
          </div>

          {corsoAttuale ? (
            <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm text-gray-900">
              <div className="relative h-64 bg-gray-100">
                <img
                  src={corsoAttuale.media}
                  alt={corsoAttuale.titolo}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-gray-900">
                    {corsoAttuale.categoria}
                  </span>
                  {corsoAttuale.sponsorizzato && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
                      Sponsorizzato
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 right-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setIndiceFeed((i) => Math.max(0, i - 1))}
                    disabled={indiceFeed === 0}
                    aria-label="Corso precedente"
                    className="p-2 rounded-full bg-white/95 border border-gray-200 disabled:opacity-40"
                  >
                    <ChevronUp className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setIndiceFeed((i) =>
                        Math.min(corsiFiltrati.length - 1, i + 1)
                      )
                    }
                    disabled={indiceFeed >= corsiFiltrati.length - 1}
                    aria-label="Corso successivo"
                    className="p-2 rounded-full bg-white/95 border border-gray-200 disabled:opacity-40"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#1D4ED8] flex items-center gap-1">
                    <GraduationCap className="w-4 h-4" /> {corsoAttuale.ateneo}
                  </p>
                  <h2 className="text-xl font-bold mt-1">{corsoAttuale.titolo}</h2>
                  <p className="text-sm text-gray-600 mt-1.5">
                    {corsoAttuale.descrizione}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleLike(corsoAttuale.id)}
                      className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 border ${
                        likeIds.includes(corsoAttuale.id)
                          ? 'bg-rose-50 border-rose-200 text-rose-700'
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}
                    >
                      <Heart className="w-4 h-4" /> Mi piace
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSalva(corsoAttuale.id)}
                      className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 border ${
                        salvatiIds.includes(corsoAttuale.id)
                          ? 'bg-blue-50 border-blue-200 text-blue-700'
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" /> Preferiti
                    </button>

                    <a
                      href={corsoAttuale.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100"
                    >
                      <MapPin className="w-4 h-4" /> Maps
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => inviaRichiestaContatto(corsoAttuale)}
                    disabled={richiesteInviate.includes(corsoAttuale.id)}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#1D4ED8] text-white disabled:bg-emerald-600 flex items-center gap-1.5"
                  >
                    {richiesteInviate.includes(corsoAttuale.id) ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Contatto richiesto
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
              Nessun corso corrisponde ai filtri selezionati.
            </div>
          )}

          <div className="bg-white border border-gray-200 rounded-2xl p-4 text-gray-900 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Bell className="w-4 h-4 text-[#1D4ED8]" /> Notifiche interne
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              {notifiche.slice(0, 4).map((n, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" /> {n}
                </li>
              ))}
            </ul>
          </div>
        </main>
      )}

      {tab === 'profilo' && (
        <main className="max-w-3xl w-full mx-auto p-4 space-y-4 flex-1 text-gray-900">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Corsi salvati nei preferiti</h2>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Like:{' '}
                {likeIds.length}
              </span>
            </div>

            {salvatiIds.length === 0 ? (
              <p className="text-sm text-gray-600">
                Non hai ancora salvato nessun corso specifico.
              </p>
            ) : (
              <div className="space-y-2">
                {CATALOGO_CORSI.filter((c) => salvatiIds.includes(c.id)).map(
                  (c) => (
                    <div
                      key={c.id}
                      className="p-3 rounded-xl border border-gray-200 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-sm">{c.titolo}</p>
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
                  )
                )}
              </div>
            )}
          </div>
        </main>
      )}
    </div>
  );
}
