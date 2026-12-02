'use strict';

(function () {
  /* ── ARCHITECTURAL WOW PRELOADER ── */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderPct = document.getElementById('preloaderPct');

  if (preloader) {
    let dismissed = false;

    function finishPreloader() {
      if (dismissed) return;
      dismissed = true;
      if (preloaderBar) preloaderBar.style.width = '100%';
      if (preloaderPct) preloaderPct.textContent = '100%';

      preloader.classList.add('is-opening');
      document.body.style.overflow = '';

      setTimeout(() => {
        preloader.classList.add('is-done');
      }, 920);
    }

    document.body.style.overflow = 'hidden';
    const duration = 1450;
    const startTime = performance.now();

    function tickPreloader(now) {
      if (dismissed) return;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2.6);
      const pct = Math.round(eased * 100);

      if (preloaderBar) preloaderBar.style.width = pct + '%';
      if (preloaderPct) preloaderPct.textContent = String(pct).padStart(3, '0') + '%';

      if (progress < 1) {
        requestAnimationFrame(tickPreloader);
      } else {
        setTimeout(finishPreloader, 180);
      }
    }

    requestAnimationFrame(tickPreloader);
    preloader.addEventListener('click', finishPreloader);
    setTimeout(finishPreloader, 2600);
  }

  /* ── STATE & TRANSLATIONS ── */
  let currentLang = 'sr';

  const HERO_PLATES = {
    sr: [
      {
        code: 'LIST 01 / PORODIČNA ARHITEKTURA',
        scale: 'R 1:100',
        img: 'images/placeholders/hero-family-villa.svg',
        alt: 'Placeholder arhitektonska studija porodične vile — Master Projekt',
        title: 'Porodična vila — Južna fasada',
        desc: 'Konzolni volumen, pasivno osunčanje i direktna veza dnevne zone sa dvorištem.'
      },
      {
        code: 'LIST 02 / URBANISTIČKO PLANIRANJE',
        scale: 'R 1:1000',
        img: 'images/placeholders/hero-urban-plan.svg',
        alt: 'Placeholder urbanistički plan detaljne regulacije — Master Projekt',
        title: 'Plan detaljne regulacije & porodična zona',
        desc: 'Organizacija saobraćajnica, zelenih pešačkih koridora i optimalna parcelacija.'
      },
      {
        code: 'LIST 03 / ATRIJUMSKO STANOVANJE',
        scale: 'AKSONOMETRIJA',
        img: 'images/placeholders/hero-courtyard-home.svg',
        alt: 'Placeholder aksonometrija atrijumske porodične kuće — Master Projekt',
        title: 'Atrijumska porodična kuća',
        desc: 'Zaštićeno centralno dvorište koje spaja dnevnu i mirnu spavaću zonu.'
      }
    ],
    en: [
      {
        code: 'PLATE 01 / FAMILY ARCHITECTURE',
        scale: 'SCALE 1:100',
        img: 'images/placeholders/hero-family-villa.svg',
        alt: 'Family villa architectural elevation placeholder — Master Projekt',
        title: 'Family Villa — South Elevation',
        desc: 'Cantilevered upper massing, passive solar orientation and garden threshold.'
      },
      {
        code: 'PLATE 02 / URBAN PLANNING',
        scale: 'SCALE 1:1000',
        img: 'images/placeholders/hero-urban-plan.svg',
        alt: 'Urban masterplan zoning placeholder — Master Projekt',
        title: 'Detailed Urban Regulation & Residential Zone',
        desc: 'Street hierarchy, green pedestrian corridors and residential parcel subdivision.'
      },
      {
        code: 'PLATE 03 / COURTYARD LIVING',
        scale: 'AXONOMETRIC',
        img: 'images/placeholders/hero-courtyard-home.svg',
        alt: 'Courtyard family house axonometric placeholder — Master Projekt',
        title: 'Courtyard Family Residence',
        desc: 'Sheltered central garden connecting active living spaces and private quarters.'
      }
    ]
  };

  const PROJECTS_DATA = {
    'urban-pdr': {
      code: 'PL-02 · URBANIZAM',
      img: 'images/placeholders/hero-urban-plan.svg',
      sr: {
        title: 'Urbanistički projekat i plan porodične zone',
        desc: 'Sveobuhvatno urbanističko rešenje nove stambene celine: hijerarhija saobraćajnica, pešački zeleni koridori, optimalna orijentacija parcela za porodičnu gradnju i definisanje parametara izgrađenosti.',
        inquiryType: 'Urbanistički projekat / parcelacija',
        specs: [
          ['Oblast', 'Urbanizam i parcelacija'],
          ['Obuhvat', '4,2 hektara (placeholder)'],
          ['Dokumentacija', 'Urbanistički projekat / PDR razrada'],
          ['Nosilac', 'Jasmina Jovanov PR Master Projekt 2015']
        ]
      },
      en: {
        title: 'Urban Regulation Project & Family Residential Zone',
        desc: 'Comprehensive masterplan for a new residential quarter: road hierarchy, green pedestrian axes, optimal parcel orientation and zoning compliance parameters.',
        inquiryType: 'Urbanistički projekat / parcelacija',
        specs: [
          ['Scope', 'Urbanism & Parcel Subdivision'],
          ['Site Area', '4.2 Hectares (placeholder)'],
          ['Deliverables', 'Urban Project / Zoning Analysis'],
          ['Practice', 'Jasmina Jovanov PR Master Projekt 2015']
        ]
      }
    },
    'villa-south': {
      code: 'PL-01 · PORODIČNA VILA',
      img: 'images/placeholders/hero-family-villa.svg',
      sr: {
        title: 'Porodična vila sa konzolnim volumenom',
        desc: 'Individualna porodična kuća sa jasno odvojenom dnevnom zonom u prizemlju i spavaćim blokom na spratu. Veliki južni otvori i duboka nadstrešnica obezbeđuju pasivnu kontrolu sunca.',
        inquiryType: 'Porodična kuća / vila',
        specs: [
          ['Tipologija', 'Slobodnostojeća porodična kuća (P+1)'],
          ['Bruto površina', '285 m² (placeholder)'],
          ['Faze', 'IDR · PGD · PZI'],
          ['Birou', 'Master Projekt']
        ]
      },
      en: {
        title: 'Family Villa with Cantilevered Volume',
        desc: 'Detached family home separating ground-floor social living from upstairs bedrooms, with deep shading eaves and south-facing glazing.',
        inquiryType: 'Porodična kuća / vila',
        specs: [
          ['Typology', 'Detached Family House (G+1)'],
          ['Gross Area', '285 m² (placeholder)'],
          ['Stages', 'Concept · Permit · Construction Docs'],
          ['Studio', 'Master Projekt']
        ]
      }
    },
    'atrium-house': {
      code: 'PL-03 · ATRIJUMSKA KUĆA',
      img: 'images/placeholders/hero-courtyard-home.svg',
      sr: {
        title: 'Atrijumska kuća sa unutrašnjim dvorištem',
        desc: 'Kuća okrenuta ka sopstvenom zelenom dvorištu. Idealna za uže gradske parcele gde su privatnost, mir i kontakt sa prirodom prioritet za porodicu.',
        inquiryType: 'Porodična kuća / vila',
        specs: [
          ['Tipologija', 'Atrijumska porodična kuća'],
          ['Bruto površina', '230 m² (placeholder)'],
          ['Koncept', 'Intimno centralno dvorište'],
          ['Faze', 'Idejno rešenje & PGD']
        ]
      },
      en: {
        title: 'Courtyard House with Private Atrium',
        desc: 'Inward-looking family home organized around a sheltered garden courtyard—ideal for denser urban plots requiring privacy and natural light.',
        inquiryType: 'Porodična kuća / vila',
        specs: [
          ['Typology', 'Courtyard Family Home'],
          ['Gross Area', '230 m² (placeholder)'],
          ['Concept', 'Sheltered Central Garden'],
          ['Stages', 'Concept & Building Permit']
        ]
      }
    },
    'urban-infill': {
      code: 'PL-04 · VIŠEPORODIČNO',
      img: 'images/placeholders/project-urban-block.svg',
      sr: {
        title: 'Urbana interpolacija — Stambeno-poslovni blok',
        desc: 'Projektovanje stambeno-poslovnog objekta u izgrađenom gradskom tkivu. Usklađivanje visinske regulacije, pasaža i podzemne garaže uz visoku iskorišćenost stanova.',
        inquiryType: 'Višeporodični objekat',
        specs: [
          ['Tipologija', 'Višeporodično stanovanje (P+3+Ps)'],
          ['Bruto površina', '1.480 m² (placeholder)'],
          ['Fokus', 'Ulični front & struktura stanova'],
          ['Dokumentacija', 'IDR · PGD · PZI']
        ]
      },
      en: {
        title: 'Urban Infill — Mixed-Use Residential Block',
        desc: 'Compact urban infill development balancing street frontage rhythm, ground-floor retail colonnade, and efficient family apartment layouts.',
        inquiryType: 'Višeporodični objekat',
        specs: [
          ['Typology', 'Multi-Family Mixed-Use (G+3+Setback)'],
          ['Gross Area', '1,480 m² (placeholder)'],
          ['Focus', 'Street Alignment & Unit Efficiency'],
          ['Deliverables', 'Full Permit & Execution Set']
        ]
      }
    },
    'hillside-cascade': {
      code: 'PL-05 · PADINA TERENA',
      img: 'images/placeholders/project-hillside-house.svg',
      sr: {
        title: 'Kaskadna porodična kuća na padini',
        desc: 'Korišćenje prirodnog pada terena od 18° kako bi svaka etaža dobila direktan izlaz na uređenu terasu ili baštu, uz minimalne zemljane radove.',
        inquiryType: 'Porodična kuća / vila',
        specs: [
          ['Tipologija', 'Kaskadna porodična kuća'],
          ['Bruto površina', '260 m² (placeholder)'],
          ['Topografija', 'Nagib terena 18°'],
          ['Faze', 'Situaciona analiza · IDR · PGD']
        ]
      },
      en: {
        title: 'Stepped Hillside Family Residence',
        desc: 'Terraced massing following an 18° natural slope so every floor opens directly onto garden decks while minimizing retaining excavation.',
        inquiryType: 'Porodična kuća / vila',
        specs: [
          ['Typology', 'Terraced Family Residence'],
          ['Gross Area', '260 m² (placeholder)'],
          ['Site Slope', '18° Grade'],
          ['Stages', 'Site Grading · Concept · Permit']
        ]
      }
    },
    'modern-homestead': {
      code: 'PL-06 · SAVREMENA TRADICIJA',
      img: 'images/placeholders/project-rural-homestead.svg',
      sr: {
        title: 'Savremena tradicija — Kuća sa tremom',
        desc: 'Topla porodična kuća inspirisana domaćom arhitekturom: dvovodni krov, duboki natkriveni trem za porodična okupljanja i ekonomičan konstruktivni sistem.',
        inquiryType: 'Porodična kuća / vila',
        specs: [
          ['Tipologija', 'Porodična kuća (P+Pk)'],
          ['Bruto površina', '210 m² (placeholder)'],
          ['Karakter', 'Dvovodni krov & natkriveni trem'],
          ['Faze', 'IDR · PGD · PZI']
        ]
      },
      en: {
        title: 'Contemporary Tradition — Porch Family House',
        desc: 'Warm family house rooted in regional proportions: pitched terracotta roof, deep timber porch, and rational structural spans.',
        inquiryType: 'Porodična kuća / vila',
        specs: [
          ['Typology', 'Family House (G+Attic)'],
          ['Gross Area', '210 m² (placeholder)'],
          ['Feature', 'Gable Roof & Deep Timber Porch'],
          ['Stages', 'Concept · Permit · Execution']
        ]
      }
    },
    'interior-section': {
      code: 'PL-07 · PROSTORNI PRESEK',
      img: 'images/placeholders/project-interior-daylight.svg',
      sr: {
        title: 'Dnevna zona dvostruke visine i galerija',
        desc: 'Arhitektonska studija preseka koja spaja prizemlje i galeriju u jedinstven, prozračan porodični prostor pun prirodnog svetla.',
        inquiryType: 'Rekonstrukcija / adaptacija',
        specs: [
          ['Tipologija', 'Enterijer & prostorni presek'],
          ['Površina', '195 m² (placeholder)'],
          ['Fokus', 'Dnevno svetlo & komunikacija'],
          ['Faze', 'Idejno rešenje enterijera & detalji']
        ]
      },
      en: {
        title: 'Double-Height Living & Gallery Section',
        desc: 'Spatial section study uniting the ground-floor living area and upper mezzanine gallery with controlled daylighting.',
        inquiryType: 'Rekonstrukcija / adaptacija',
        specs: [
          ['Typology', 'Interior & Spatial Section'],
          ['Area', '195 m² (placeholder)'],
          ['Focus', 'Daylighting & Vertical Circulation'],
          ['Stages', 'Interior Concept & Joinery Details']
        ]
      }
    }
  };

  const I18N = {
    sr: {
      skip: 'Preskoči na sadržaj',
      brandSub: 'Arhitektura & Urbanizam · 2015',
      navProjects: 'Projekti',
      navServices: 'Usluge',
      navStudio: 'O Birou',
      navProcess: 'Proces',
      navReviews: 'Recenzije',
      navContact: 'Kontakt',
      heroEyebrow: 'Jasmina Jovanov PR Master Projekt 2015',
      heroTitleMain: 'Prostor po meri',
      heroTitleItalic: 'porodice i grada.',
      heroLead: 'Arhitektonsko i urbanističko projektovanje koje povezuje jasnu urbanu matricu sa toplinom i funkcionalnošću porodičnog doma. Od analize parcele i lokacijskih uslova do projekta za izvođenje.',
      heroCtaPrimary: 'Zakažite konsultacije',
      heroCtaSecondary: 'Pogledajte studije',
      factOwnerLabel: 'Vlasnik & Zastupnik',
      factFoundedLabel: 'Osnovano',
      factContactLabel: 'Direktan kontakt',
      plateTab1: 'Porodična vila',
      plateTab2: 'Urbanistički plan',
      plateTab3: 'Atrijumska kuća',
      kpi1: 'Godina iskustva u praksi (od 2015.)',
      kpi2: 'Vlasništvo i odgovorno vođenje — Jasmina Jovanov',
      kpi3: 'Komplementarne oblasti: Urbanizam i porodični objekti',
      kpi4: 'Od urbanističke analize do projekta za dozvolu',
      portfolioEyebrow: 'Placeholder studije za prezentaciju',
      portfolioTitle: 'Odabrani koncepti &',
      portfolioTitleItalic: 'prostorna rešenja',
      filterAll: 'Svi projekti',
      filterFamily: 'Porodične kuće',
      filterUrban: 'Urbanizam',
      filterMulti: 'Višeporodično',
      filterInterior: 'Presek & Enterijer',
      featTitle: 'Urbanistički projekat i plan porodične zone',
      featDesc: 'Sveobuhvatno urbanističko rešenje nove stambene celine: hijerarhija saobraćajnica, pešački zeleni koridori, optimalna orijentacija parcela za porodičnu gradnju i jasni urbanistički parametri zauzetosti i izgrađenosti.',
      viewDossier: 'Otvori tehnički list',
      servicesEyebrow: 'Kompletno projektovanje',
      servicesTitle: 'Od urbanističkog plana',
      servicesTitleItalic: 'do vašeg ključa.',
      servicesIntro: 'Svaki objekat počinje preciznim razumevanjem lokacije, zakonske regulative i životnih navika porodice. Pružamo kompletnu arhitektonsku i urbanističku podršku za fizička lica, investitore i lokalne zajednice.',
      srv1Title: 'Urbanistički projekti & parcelacije',
      srv1Desc: 'Izrada urbanističkih projekata (UP), projekata parcelacije i preparcelacije, provera usklađenosti sa PGR/PDR planovima i analiza maksimalnih kapaciteta parcele pre kupovine ili gradnje.',
      srv2Title: 'Porodične kuće, vile & dogradnje',
      srv2Desc: 'Individualno projektovanje porodičnih kuća prilagođeno budžetu, orijentaciji placa i potrebama više generacija — funkcionalne osnove, 3D vizuelizacije i optimalni troškovi izgradnje.',
      srv3Title: 'Projekti za dozvolu & izvođenje',
      srv3Desc: 'Izrada svih faza tehničke dokumentacije (IDR, IDP, PGD, PZI, PIO) u skladu sa važećim Zakonom o planiranju i izgradnji i vođenje kroz objedinjenu proceduru (CEOP).',
      srv4Title: 'Stambeno-poslovni objekti & nadzor',
      srv4Desc: 'Projektovanje manjih i srednjih višeporodičnih zgrada sa fokusom na kvalitetne osnove stanova, racionalnu konstrukciju i autorski nadzor tokom izvođenja radova.',
      studioEyebrow: 'Arhitektonska praksa od 2015.',
      studioTitle: 'Arhitektura zasnovana na',
      studioTitleItalic: 'odgovornosti i meri.',
      studioLead: 'Master Projekt vodi diplomirani inženjer arhitekture Jasmina Jovanov, sa fokusom na neposredan rad sa klijentima — bez posrednika, uz punu posvećenost od prvog razgovora o parceli do završnih detalja na objektu.',
      studioText: 'Spoj urbanističkog iskustva i projektovanja porodičnih objekata omogućava nam da svaku kuću posmatramo u širem kontekstu ulice, osunčanja, komšiluka i budućeg razvoja grada — stvarajući prostore koji traju decenijama.',
      legalNameLabel: 'Poslovno ime',
      legalOwnerLabel: 'Vlasnik',
      legalRepLabel: 'Zastupnik',
      legalContactLabel: 'Telefon & E-mail',
      studioCta: 'Zatražite sastanak u birou',
      processEyebrow: 'Jasan put do dozvole i gradnje',
      processTitle: 'Četiri koraka',
      processTitleItalic: 'od parcele do realizacije',
      step1Title: 'Analiza parcele & uslova',
      step1Desc: 'Pregled katastarske parcele, važećih urbanističkih planova, indeksa zauzetosti, komunalne infrastrukture i vaših projektnih želja.',
      step2Title: 'Idejno rešenje & 3D',
      step2Desc: 'Funkcionalne osnove, raspored prostorija, zapreminski model i definisanje estetike fasade dok prostor u potpunosti ne odgovara vašoj porodici.',
      step3Title: 'Glavni projekat & CEOP',
      step3Desc: 'Kompletiranje PGD/PZI dokumentacije sa svim potrebnim elaboratima i saglasnostima za dobijanje građevinske dozvole.',
      step4Title: 'Detalji & podrška na terenu',
      step4Desc: 'Izrada izvođačkih detalja, konsultacije sa izvođačima i projektantski nadzor kako bi izvedeni objekat verno pratio projekat.',
      reviewsEyebrow: 'Utisci klijenata',
      reviewsTitle: 'Poverenje koje traje',
      reviewsTitleItalic: 'kroz svaki projekat.',
      reviewsBadge: 'Preporuke porodica i investitora',
      rev1Quote: '„Jasmina je naše želje za porodičnu kuću pretvorila u izuzetno funkcionalnu osnovu. Svaki kvadrat je iskorišćen, a kompletna dokumentacija za građevinsku dozvolu prošla je bez ijedne primedbe.“',
      rev1Role: 'Porodična kuća · PGD i PZI',
      rev2Quote: '„Odlična saradnja na izradi urbanističkog projekta i preparcelacije. Precizno poznavanje propisa, jasni rokovi i brz odgovor na svako pitanje tokom procedure.“',
      rev2Role: 'Urbanistički projekat · Investitor',
      rev3Quote: '„Pre kupovine placa uradili smo proveru urbanističkih uslova u birou Master Projekt. Ta analiza nam je uštedela mnogo vremena i odmah nas usmerila na pravo rešenje.“',
      rev3Role: 'Konsultacije & Idejno rešenje',
      rev4Quote: '„Profesionalan pristup, poštovanje dogovora i odlična koordinacija svih faza projekta. Stanovi su svetli, racionalni i veoma funkcionalni za porodični život.“',
      rev4Role: 'Stambeno-poslovni objekat',
      rev5Quote: '„Od prvih skica adaptacije do završnih detalja na gradilištu imali smo potpunu podršku. Direktna komunikacija sa Jasminom čini ceo proces mirnim i sigurnim.“',
      rev5Role: 'Rekonstrukcija porodičnog doma',
      contactEyebrow: 'Započnimo vaš projekat',
      contactTitle: 'Razgovarajmo o',
      contactTitleItalic: 'vašem prostoru.',
      contactLead: 'Bilo da planirate izgradnju porodične kuće, urbanistički projekat ili proveravate mogućnosti vaše parcele pre kupovine — javite se direktno Jasmini Jovanov.',
      phoneLabel: 'TELEFON / VIBER / WHATSAPP',
      entityLabel: 'PODACI O SUBJEKTU',
      formSub: 'Pošaljite osnovne informacije o lokaciji i vrsti objekta.',
      lblName: 'Ime i prezime *',
      lblPhone: 'Broj telefona *',
      lblEmail: 'E-mail adresa',
      lblType: 'Vrsta projekta *',
      lblMessage: 'Lokacija, broj parcele i opis želja *',
      btnSubmit: 'Pošaljite upit birou',
      placeholderNote: 'Napomena: Vizuali na stranici su arhitektonski placeholder prikazi spremni za zamenu fotografijama realizovanih projekata.'
    },
    en: {
      skip: 'Skip to content',
      brandSub: 'Architecture & Urbanism · 2015',
      navProjects: 'Projects',
      navServices: 'Services',
      navStudio: 'Practice',
      navProcess: 'Process',
      navReviews: 'Reviews',
      navContact: 'Contact',
      heroEyebrow: 'Jasmina Jovanov PR Master Projekt 2015',
      heroTitleMain: 'Spaces shaped for',
      heroTitleItalic: 'family and the city.',
      heroLead: 'Architectural and urban planning practice uniting clear urban structure with the warmth and precision of a family home. From zoning feasibility and site analysis to building permits and execution drawings.',
      heroCtaPrimary: 'Book a consultation',
      heroCtaSecondary: 'Explore studies',
      factOwnerLabel: 'Owner & Representative',
      factFoundedLabel: 'Established',
      factContactLabel: 'Direct Line',
      plateTab1: 'Family Villa',
      plateTab2: 'Urban Masterplan',
      plateTab3: 'Courtyard Home',
      kpi1: 'Years of architectural & planning practice (since 2015)',
      kpi2: 'Sole ownership & direct principal leadership — Jasmina Jovanov',
      kpi3: 'Core disciplines: Urban Planning & Family Architecture',
      kpi4: 'End-to-end delivery from zoning check to permit approval',
      portfolioEyebrow: 'Architectural placeholder studies',
      portfolioTitle: 'Selected concepts &',
      portfolioTitleItalic: 'spatial studies',
      filterAll: 'All Projects',
      filterFamily: 'Family Homes',
      filterUrban: 'Urbanism',
      filterMulti: 'Multi-Family',
      filterInterior: 'Section & Interior',
      featTitle: 'Urban Regulation Project & Family Residential Zone',
      featDesc: 'Comprehensive urban planning solution for a new residential area: street hierarchy, pedestrian green corridors, optimal family plot subdivision and clear zoning parameters.',
      viewDossier: 'Open project dossier',
      servicesEyebrow: 'Full architectural scope',
      servicesTitle: 'From urban masterplan',
      servicesTitleItalic: 'to your front door.',
      servicesIntro: 'Every project begins with a rigorous reading of site regulations, solar orientation and how your family lives. We deliver complete architectural and urban planning services for homeowners, developers and municipalities.',
      srv1Title: 'Urban Planning & Subdivision',
      srv1Desc: 'Urban design projects, parcel subdivision and boundary adjustments, zoning compliance reviews and pre-purchase plot feasibility studies.',
      srv2Title: 'Family Homes, Villas & Extensions',
      srv2Desc: 'Tailor-made family residences designed around your budget, plot orientation and multi-generational needs—clear floorplans and 3D massing.',
      srv3Title: 'Permit & Construction Documentation',
      srv3Desc: 'Complete technical documentation across all statutory phases (concept, location conditions, building permit and construction details).',
      srv4Title: 'Multi-Family Buildings & Supervision',
      srv4Desc: 'Small-to-medium residential and mixed-use buildings focused on livable apartment layouts, rational structure and site supervision.',
      studioEyebrow: 'Architectural practice since 2015',
      studioTitle: 'Architecture built on',
      studioTitleItalic: 'clarity and accountability.',
      studioLead: 'Master Projekt is led by principal architect Jasmina Jovanov with direct client collaboration—no intermediaries, ensuring dedicated guidance from initial site evaluation to construction completion.',
      studioText: 'Combining urban planning expertise with residential architecture allows us to situate every family home thoughtfully within its streetscape, neighborhood daylighting and long-term urban context.',
      legalNameLabel: 'Registered Name',
      legalOwnerLabel: 'Owner',
      legalRepLabel: 'Representative',
      legalContactLabel: 'Phone & E-mail',
      studioCta: 'Schedule a studio meeting',
      processEyebrow: 'Clear path to permit & build',
      processTitle: 'Four stages',
      processTitleItalic: 'from plot to built form',
      step1Title: 'Plot & Zoning Analysis',
      step1Desc: 'Review of cadastral plot, active urban plans, coverage ratios, utility access and your family program.',
      step2Title: 'Concept Design & 3D',
      step2Desc: 'Functional floorplans, spatial circulation, volumetric modeling and facade character refined around your life.',
      step3Title: 'Permit Docs & Approvals',
      step3Desc: 'Full engineering coordination and statutory permit documentation required for building approval.',
      step4Title: 'Details & Site Support',
      step4Desc: 'Execution details, contractor coordination and architectural site visits to safeguard design quality.',
      reviewsEyebrow: 'Client testimonials',
      reviewsTitle: 'Trust built across',
      reviewsTitleItalic: 'every single project.',
      reviewsBadge: 'Recommended by families & developers',
      rev1Quote: '“Jasmina turned our wishes for a family home into a remarkably functional floorplan. Every square meter works, and our building permit passed without a single remark.”',
      rev1Role: 'Family Residence · Permit & Execution',
      rev2Quote: '“Excellent collaboration on the urban regulation project and parcel subdivision. Precise legal mastery, clear deadlines and prompt answers throughout the process.”',
      rev2Role: 'Urban Project · Developer',
      rev3Quote: '“Before purchasing our plot we ran a zoning feasibility check with Master Projekt. That analysis saved us months and pointed us straight to the right design.”',
      rev3Role: 'Plot Feasibility & Concept',
      rev4Quote: '“Professional workflow, reliable schedules and seamless engineering coordination. The apartments are bright, rational and tailored for family living.”',
      rev4Role: 'Multi-Family Residential Building',
      rev5Quote: '“From initial renovation sketches to on-site details, we had full support. Direct communication with Jasmina kept the entire build calm and predictable.”',
      rev5Role: 'Family Home Renovation',
      contactEyebrow: 'Start your project',
      contactTitle: 'Let’s discuss',
      contactTitleItalic: 'your space.',
      contactLead: 'Whether you are planning a family residence, an urbanism project or evaluating a plot before purchase—contact Jasmina Jovanov directly.',
      phoneLabel: 'PHONE / VIBER / WHATSAPP',
      entityLabel: 'PRACTICE DETAILS',
      formSub: 'Share basic details about your site location and project scope.',
      lblName: 'Full Name *',
      lblPhone: 'Phone Number *',
      lblEmail: 'E-mail Address',
      lblType: 'Project Type *',
      lblMessage: 'Location, plot number & brief *',
      btnSubmit: 'Send Inquiry',
      placeholderNote: 'Note: Visuals on this page are architectural placeholder plates ready to be replaced with built project photography.'
    }
  };

  /* ── HEADER SCROLL & MOBILE MENU ── */
  const header = document.getElementById('siteHeader');
  const menuBtn = document.getElementById('menuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }, { passive: true });

  function setDrawer(open) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.classList.toggle('is-open', open);
    mobileDrawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawer(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  /* ── HERO PLATE SWITCHER ── */
  const plateTabs = document.querySelectorAll('.plate-tab');
  const plateImg = document.getElementById('heroPlateImg');
  const plateCode = document.getElementById('plateCode');
  const plateScale = document.getElementById('plateScale');
  const plateTitle = document.getElementById('plateTitle');
  const plateDesc = document.getElementById('plateDesc');
  const heroStage = document.querySelector('.hero__stage');

  let activePlate = 0;
  let plateTimer = null;

  function renderPlate(index) {
    const list = HERO_PLATES[currentLang] || HERO_PLATES.sr;
    const item = list[index];
    if (!item || !plateImg) return;

    activePlate = index;
    plateImg.style.opacity = '0.25';

    setTimeout(() => {
      plateImg.src = item.img;
      plateImg.alt = item.alt;
      if (plateCode) plateCode.textContent = item.code;
      if (plateScale) plateScale.textContent = item.scale;
      if (plateTitle) plateTitle.textContent = item.title;
      if (plateDesc) plateDesc.textContent = item.desc;
      plateImg.style.opacity = '1';
    }, 150);

    plateTabs.forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  function startPlateCycle() {
    clearInterval(plateTimer);
    plateTimer = setInterval(() => {
      const next = (activePlate + 1) % 3;
      renderPlate(next);
    }, 6000);
  }

  if (plateTabs.length) {
    plateTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = parseInt(tab.dataset.plate, 10);
        renderPlate(idx);
        startPlateCycle();
      });
    });

    if (heroStage) {
      heroStage.addEventListener('mouseenter', () => clearInterval(plateTimer));
      heroStage.addEventListener('mouseleave', startPlateCycle);
    }

    startPlateCycle();
  }

  /* ── PORTFOLIO CATEGORY FILTER ── */
  const filterPills = document.querySelectorAll('.filter-pill');
  const projectItems = document.querySelectorAll('[data-category]');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');

      const filter = pill.dataset.filter;
      projectItems.forEach((item) => {
        const cats = (item.dataset.category || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ── PROJECT DOSSIER MODAL ── */
  const modal = document.getElementById('projectModal');
  const modalImg = document.getElementById('modalImg');
  const modalCode = document.getElementById('modalCode');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalInquireBtn = document.getElementById('modalInquireBtn');
  const selectType = document.getElementById('cType');

  function openProjectModal(projectId) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !modal) return;
    const loc = data[currentLang] || data.sr;

    modalImg.src = data.img;
    modalImg.alt = loc.title;
    modalCode.textContent = data.code;
    modalTitle.textContent = loc.title;
    modalDesc.textContent = loc.desc;

    modalSpecs.innerHTML = loc.specs
      .map(([k, v]) => `<div class="modal__spec-row"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');

    if (modalInquireBtn) {
      modalInquireBtn.dataset.inquiryType = loc.inquiryType;
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeProjectModal);
  });

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', () => {
      const targetType = modalInquireBtn.dataset.inquiryType;
      closeProjectModal();
      if (selectType && targetType) {
        selectType.value = targetType;
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closeProjectModal();
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) setDrawer(false);
    }
  });

  /* ── CLICK TO COPY PHONE & EMAIL ── */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy || '';
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = currentLang === 'en' ? 'Copied' : 'Kopirano';
      } catch {
        btn.textContent = val;
      }
      setTimeout(() => {
        btn.textContent = orig;
      }, 1800);
    });
  });

  /* ── CONTACT FORM ── */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent =
          currentLang === 'en'
            ? 'Please fill in all required fields marked with *.'
            : 'Molimo popunite sva obavezna polja označena sa *.';
        return;
      }

      const data = new FormData(contactForm);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const email = String(data.get('email') || '').trim();
      const type = String(data.get('projectType') || '').trim();
      const msg = String(data.get('message') || '').trim();

      const subject = encodeURIComponent(`Upit za projekat — ${type} (${name})`);
      const body = encodeURIComponent(
        `Ime i prezime: ${name}\nTelefon: ${phone}\nE-mail: ${email || 'Nije uneto'}\nVrsta projekta: ${type}\n\nOpis i lokacija:\n${msg}`
      );

      formStatus.className = 'form-status is-success';
      formStatus.innerHTML =
        currentLang === 'en'
          ? `Thank you, ${name}. Your inquiry is prepared — <a href="mailto:masterprojekt2015@gmail.com?subject=${subject}&body=${body}" style="text-decoration:underline;font-weight:700;">click here to send via e-mail client</a> or call <strong>064 613 7767</strong>.`
          : `Hvala, ${name}! Vaš upit je spreman — <a href="mailto:masterprojekt2015@gmail.com?subject=${subject}&body=${body}" style="text-decoration:underline;font-weight:700;">pošaljite ga direktno putem e-mail aplikacije</a> ili nas pozovite na <strong>064 613 7767</strong>.`;

      contactForm.reset();
    });
  }

  /* ── BILINGUAL SR / EN TOGGLE ── */
  const langToggle = document.getElementById('langToggle');

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang === 'en' ? 'en' : 'sr-Latn';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        const arrow = el.querySelector('.btn__arrow');
        const plainSpan = el.querySelector(':scope > span:not(.btn__arrow)');
        if (arrow) {
          el.childNodes[0].textContent = dict[key] + ' ';
        } else if (plainSpan && el.classList.contains('btn-link')) {
          el.childNodes[0].textContent = dict[key] + ' ';
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.langBtn === lang);
    });

    renderPlate(activePlate);
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'sr' ? 'en' : 'sr');
    });
  }

  /* ── SCROLL REVEAL ── */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ── CURRENT YEAR ── */
  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());
})();
