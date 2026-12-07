/**
 * Single source of verified business data for the cadastru site.
 * Phone, hours, services and FAQs live here so pages never drift apart.
 */

export const site = {
  brand: "Eurocad Holding",
  legalName: "Popescu Alexandru Ciprian PFA",
  personName: "Popescu Alexandru",
  authorization: {
    category: "B",
    series: "RO-TR-F 0066",
    label: "Autorizat ANCPI categoria B",
  },
  cui: "43032812",
  regCom: "F34/344/2020",
  phoneDisplay: "0766 252 864",
  phoneTel: "+40766252864",
  email: "alexpopescu30@gmail.com",
  facebookUrl: "https://facebook.com/264314401095274",
  whatsappMessage: "Bună ziua, am nevoie de o lucrare de cadastru în Teleorman.",
  rating: {
    value: 4.2,
    count: 12,
    source: "Google",
  },
  address: {
    line1: "Str. Libertății, Bl. 1501, Sc. B, parter, ap. 25",
    city: "Alexandria",
    county: "Teleorman",
    postalCode: "140080",
    country: "România",
    lat: 43.965661,
    lng: 25.3374,
  },
  hours: [
    {
      days: "Luni – Vineri",
      time: "09:00 – 16:00",
      /* Fixed interval, safe to publish in structured data */
      opens: "09:00",
      closes: "16:00",
      daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    },
    {
      days: "Sâmbătă – Duminică",
      time: "Avem program flexibil",
    },
  ],
  /** Tight hours line for the hero stat and meta descriptions */
  hoursShort: "L–V 09–16 · S–D program flexibil",
  coverage:
    "Alexandria, Roșiorii de Vede, Turnu Măgurele, Zimnicea, Videle și comunele din județul Teleorman",
  ocpiUrl: "https://tr.ancpi.ro/contact/",
  tagline: "Casa e a ta. Și în acte?",
  description:
    "Cadastru și intabulare în județul Teleorman. Inginer autorizat ANCPI categoria B, RO-TR-F 0066. Cadastru, topografie, identificare și trasare terenuri, documentații juridice, consultanță imobiliară, PUD/PUZ, GIS și certificate energetice.",
} as const;

/** People shown on Despre and Contact. Header phone stays the firm number. */
export type TeamMember = {
  name: string;
  /** ANCPI authorization line, shown exactly as verified */
  authorization: string;
  phoneDisplay: string;
  phoneTel: string;
  email: string;
};

export const team: TeamMember[] = [
  {
    name: site.personName,
    authorization: `${site.authorization.label} · ${site.authorization.series}`,
    phoneDisplay: site.phoneDisplay,
    phoneTel: site.phoneTel,
    email: site.email,
  },
  {
    name: "Stoian Gabriel",
    authorization: "Autorizație RO-TR-F nr. 0065 / 28.07.2015",
    phoneDisplay: "0765 437 672",
    phoneTel: "+40765437672",
    email: "gabisto88@gmail.com",
  },
];

/** WhatsApp deep link with prefilled Romanian message */
export function getWhatsAppUrl(message?: string) {
  const text = message ?? site.whatsappMessage;
  return `https://wa.me/40766252864?text=${encodeURIComponent(text)}`;
}

/** Google Maps directions / place link from approximate coordinates */
export function getMapsUrl() {
  const { lat, lng } = site.address;
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

/** Waze navigation link to the office coordinates */
export function getWazeUrl() {
  const { lat, lng } = site.address;
  return `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
}

export type ServiceSlug =
  | "cadastru-carte-funciara"
  | "topografie-masuratori"
  | "identificare-trasare-terenuri"
  | "documentatii-juridice"
  | "consultanta-imobiliara"
  | "planuri-urbanistice-gis"
  | "certificate-energetice";

export type Service = {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  hook: string;
  summary: string;
  /** Short work types shown as chips on cards and detail pages */
  tags: string[];
  body: string[];
  whenNeeded: string[];
  documents: string[];
  outcomes: string[];
  /** Replaces the default OCPI fee sentence on the service detail page */
  offerNote?: string;
};

/** Section intro shown above the service grid */
export const servicesIntro = {
  eyebrow: "Servicii",
  title: "Tot ce aveți nevoie",
  titleAccent: "într-un singur loc",
  lead: "De la măsurători topografice de precizie până la identificarea și trasarea terenurilor în baza actelor – soluții complete pentru orice necesitate legată de proprietăți și terenuri.",
} as const;

/** Old service URLs, kept alive through redirects in next.config.ts */
export const legacyServiceSlugs: Record<string, ServiceSlug> = {
  intabulare: "cadastru-carte-funciara",
  "dezmembrare-alipire": "cadastru-carte-funciara",
  actualizare: "cadastru-carte-funciara",
  topografie: "topografie-masuratori",
  "trasare-limite": "topografie-masuratori",
  /* Former laser-scanning page; the firm does not offer that service */
  "scanare-laser-3d": "identificare-trasare-terenuri",
};

export const services: Service[] = [
  {
    slug: "cadastru-carte-funciara",
    title: "Cadastru & Carte Funciară",
    shortTitle: "Cadastru & Carte Funciară",
    hook: "Vânzarea, moștenirea sau creditul se opresc fără carte funciară.",
    summary:
      "Realizăm toate tipurile de documentații cadastrale necesare intabulării, notării drepturilor reale sau operațiunilor imobiliare. Înregistrăm proprietatea dumneavoastră corect și rapid în evidențele OCPI.",
    tags: ["Intabulare", "Dezmembrare", "Comasare", "Alipire", "Prima înregistrare"],
    body: [
      "Intabularea înseamnă că dreptul dumneavoastră asupra imobilului apare în cartea funciară ținută de oficiul de cadastru. Fără acest pas, notarul nu poate încheia o vânzare sau o ipotecă în condiții normale.",
      "Dezmembrarea împarte un imobil în mai multe unități, fiecare cu propria carte funciară. Alipirea și comasarea fac inversul: mai multe imobile devin unul. Când situația o cere, întocmim și proiectul parcelar.",
      "Pentru imobilele deja înscrise, actualizăm limitele, suprafața, adresa sau destinația și tratăm erorile ori suprapunerile semnalate de oficiu.",
      "Măsurăm pe teren, întocmim planurile și dosarul, apoi le depunem la OCPI Teleorman pentru recepție și înscriere.",
    ],
    whenNeeded: [
      "Vreți să vindeți, să cumpărați sau să donați un imobil",
      "Aveți nevoie de credit cu ipotecă",
      "Ați moștenit și trebuie să înscrieți dreptul",
      "Doriți să împărțiți un teren sau să unificați mai multe parcele",
      "Datele din cartea funciară nu mai coincid cu realitatea din teren",
    ],
    documents: [
      "Act de proprietate (contract, titlu, certificat de moștenitor etc.)",
      "Carte de identitate a proprietarului",
      "Extras de carte funciară, dacă există deja număr cadastral",
      "Alte acte cerute de situația concretă (autorizație de construire, proces-verbal de recepție)",
    ],
    outcomes: [
      "Documentație cadastrală recepționată de OCPI",
      "Număr cadastral și carte funciară, unde este cazul",
      "Bază clară pentru notar și pentru actele ulterioare",
    ],
  },
  {
    slug: "topografie-masuratori",
    title: "Topografie & Măsurători",
    shortTitle: "Topografie & Măsurători",
    hook: "Autorizația, gardul sau terasamentul încep cu o măsurătoare corectă.",
    summary:
      "Folosim echipamente GPS de înaltă precizie și stații totale performante pentru ridicări topografice, trasări pe teren, calcule de volume și planuri de situație conforme.",
    tags: ["Ridicare topo", "Trasare construcții", "Nivelment", "Volume terasamente"],
    body: [
      "Planul de situație și ridicarea topografică sunt cerute de primărie, de proiectant sau de alte instituții înainte de autorizația de construire, de demolare sau de anumite avize.",
      "Trasăm pe teren axele construcțiilor și limitele de proprietate, înainte să turnați fundația sau să ridicați un gard.",
      "Pentru lucrări de terasamente calculăm volumele de săpătură și umplutură, iar prin nivelment stabilim cotele exacte ale terenului.",
    ],
    whenNeeded: [
      "Pregătiți autorizația de construire sau demolare",
      "Trebuie trasată o construcție nouă pe teren",
      "Ridicați un gard pe limita de proprietate",
      "Aveți nevoie de cote sau volume pentru terasamente",
    ],
    documents: [
      "Act de proprietate sau extras de carte funciară",
      "Carte de identitate",
      "Proiectul sau cerințele primite de la proiectant ori instituție",
    ],
    outcomes: [
      "Plan de situație / ridicare topografică",
      "Puncte trasate și materializate pe teren",
      "Fișiere și planșe în formatul cerut",
    ],
  },
  {
    slug: "identificare-trasare-terenuri",
    title: "Identificare și trasare terenuri",
    shortTitle: "Identificare și trasare terenuri",
    hook: "Actele spun unde este terenul. Pe teren, limitele trebuie puse la locul lor.",
    summary:
      "Identificare și trasare terenuri în baza actelor și cărților funciare, însoțite de proces-verbal de trasare.",
    tags: ["Identificare teren", "Trasare limite", "Proces-verbal"],
    body: [
      "Identificăm terenul după actele de proprietate și după cartea funciară: poziție, vecinătăți și suprafață, așa cum sunt înscrise.",
      "După identificare, trasăm limitele pe teren și le materializăm, ca să coincidă cu ceea ce scrie în acte.",
      "Lucrarea se încheie cu proces-verbal de trasare, documentul care consemnează limitele identificate și punctele materializate.",
    ],
    whenNeeded: [
      "Nu știți exact unde se află terenul din act sau din cartea funciară",
      "Vreți limitele puse pe teren înainte să construiți sau să îngrădiți",
      "Vecinii sau notarul cer proces-verbal de trasare",
      "Cumpărați un teren și vreți să vedeți limitele înainte de semnarea actului",
    ],
    documents: [
      "Act de proprietate (contract, titlu, certificat de moștenitor)",
      "Carte funciară sau extras, dacă există număr cadastral",
      "Carte de identitate a proprietarului",
      "Schițe sau planuri mai vechi, dacă le aveți",
    ],
    outcomes: [
      "Teren identificat în baza actelor și a cărții funciare",
      "Limite trasate și materializate pe teren",
      "Proces-verbal de trasare",
    ],
  },
  {
    slug: "documentatii-juridice",
    title: "Documentații Juridice",
    shortTitle: "Documentații Juridice",
    hook: "Notarul, instanța sau primăria cer un plan clar. Îl pregătim noi.",
    summary:
      "Pregătim planuri de amplasament și delimitare, schițe pentru notari și instanțe, documentații pentru autorizații de construire și orice alte acte necesare în proceduri juridice.",
    tags: ["Planuri notari", "Autorizații AC", "Litigii funciare"],
    body: [
      "Planul de amplasament și delimitare este piesa de bază pentru notar, pentru o succesiune sau pentru un partaj.",
      "Pentru autorizația de construire pregătim partea topografică și cadastrală a dosarului cerut de primărie.",
      "În litigiile funciare întocmim schițe și planuri care arată situația reală din teren, pentru avocați și instanță.",
    ],
    whenNeeded: [
      "Notarul cere plan de amplasament pentru o vânzare sau succesiune",
      "Depuneți dosarul pentru autorizația de construire",
      "Aveți un proces privind limitele sau suprafața unui teren",
    ],
    documents: [
      "Act de proprietate sau extras de carte funciară",
      "Carte de identitate",
      "Solicitarea notarului, a instanței sau a primăriei, dacă există",
    ],
    outcomes: [
      "Plan de amplasament și delimitare",
      "Schițe pentru notar sau instanță",
      "Piese tehnice pentru dosarul de autorizare",
    ],
  },
  {
    slug: "consultanta-imobiliara",
    title: "Consultanță Imobiliară",
    shortTitle: "Consultanță Imobiliară",
    hook: "Înainte să semnați, aflați exact ce scrie în acte și ce e pe teren.",
    summary:
      "Consiliere specializată în problemele de proprietate, identificarea terenurilor, verificarea documentațiilor existente și soluționarea neconformităților din Cartea Funciară.",
    tags: ["Identificare proprietăți", "Verificare CF", "Rectificare erori"],
    body: [
      "Identificăm pe teren și pe hartă terenul pe care îl cumpărați sau l-ați moștenit.",
      "Verificăm cartea funciară și documentațiile existente și vă spunem dacă există suprapuneri, diferențe de suprafață sau sarcini.",
      "Când găsim neconformități, vă arătăm ce documentație le rezolvă și cât durează.",
    ],
    whenNeeded: [
      "Cumpărați un teren și vreți să știți dacă actele sunt în ordine",
      "Nu știți exact unde se află terenul moștenit",
      "Cartea funciară conține o eroare care vă blochează",
    ],
    documents: [
      "Orice acte de proprietate pe care le aveți",
      "Extras de carte funciară sau număr cadastral, dacă există",
      "Carte de identitate",
    ],
    outcomes: [
      "Situație clară a imobilului, în scris sau la discuție",
      "Lista pașilor și documentațiilor necesare",
      "Rectificarea erorilor din cartea funciară, la cerere",
    ],
  },
  {
    slug: "planuri-urbanistice-gis",
    title: "Planuri Urbanistice & GIS",
    shortTitle: "Planuri Urbanistice & GIS",
    hook: "Date spațiale corecte pentru primării, consilii județene și investitori.",
    summary:
      "Elaborăm planuri urbanistice PUD/PUZ, hărți GIS pentru administrații publice și servicii de actualizare a bazelor de date spațiale pentru primării și consilii județene.",
    tags: ["PUD / PUZ", "GIS"],
    body: [
      "Planurile urbanistice de detaliu (PUD) și zonale (PUZ) stabilesc regulile de construire pentru o parcelă sau o zonă.",
      "Realizăm hărți GIS tematice și actualizăm bazele de date spațiale ale primăriilor și consiliilor județene.",
      "Suportul topografic și cadastral necesar acestor documentații îl măsurăm noi, pe teren.",
    ],
    whenNeeded: [
      "Doriți să construiți pe un teren care cere PUD sau PUZ",
      "Primăria are nevoie de o bază de date spațială actualizată",
      "Pregătiți o investiție care necesită analiză urbanistică",
    ],
    documents: [
      "Certificat de urbanism",
      "Extras de carte funciară",
      "Cerințele primăriei sau ale beneficiarului",
    ],
    outcomes: [
      "Documentație PUD / PUZ",
      "Hărți și baze de date GIS",
      "Ridicare topografică suport",
    ],
  },
  {
    slug: "certificate-energetice",
    title: "Certificate Energetice",
    shortTitle: "Certificate Energetice",
    hook: "Vânzarea sau închirierea unei clădiri se oprește fără certificat de performanță energetică.",
    summary:
      "Întocmim certificatul de performanță energetică pentru apartamente și case din județul Teleorman, cu clasa energetică de la A la G.",
    tags: ["Locuințe", "Vânzare", "Închiriere", "Clădiri noi"],
    offerNote:
      "Oferta se dă la telefon, după tipul clădirii și actele pe care le aveți.",
    body: [
      "Certificatul de performanță energetică arată clasa clădirii, de la A la G, și consumul estimat pentru încălzire și apă caldă.",
      "La vânzare sau închiriere, notarul și cumpărătorul cer de regulă certificatul valabil. Pentru construcțiile noi, el face parte din documentele de la recepție.",
      "Certificatul are o valabilitate uzuală de 10 ani, dacă nu s-au schimbat anvelopa sau instalațiile.",
      "Evaluăm datele din acte și situația clădirii, apoi eliberăm certificatul împreună cu recomandările de îmbunătățire.",
    ],
    whenNeeded: [
      "Vindeți sau închiriați un apartament sau o casă",
      "Notarul cere certificatul energetic pentru act",
      "Ați finalizat o construcție nouă",
      "Certificatul vechi a expirat sau s-au schimbat instalațiile",
    ],
    documents: [
      "Act de proprietate sau extras de carte funciară",
      "Carte de identitate a proprietarului",
      "Releveu sau plan al imobilului, dacă există",
      "Date despre an, încălzire și tâmplărie",
    ],
    outcomes: [
      "Certificat de performanță energetică",
      "Clasa energetică a clădirii",
      "Recomandări de îmbunătățire",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Four-beat conversion story used on the homepage */
export const storyBeats = [
  {
    title: "Vânzare blocată",
    text: "Notarul cere carte funciară. Fără ea, actul nu se semnează.",
  },
  {
    title: "Măsurători",
    text: "Venim pe teren, măsurăm și întocmim documentația cadastrală.",
  },
  {
    title: "Carte funciară",
    text: "Dosarul ajunge la oficiu. După recepție, imobilul apare în evidențe.",
  },
  {
    title: "Liniște",
    text: "Puteți vinde, moșteni sau lua credit cu actele în ordine.",
  },
] as const;

/** Process steps shared by homepage and /cum-lucram */
export const workSteps = [
  {
    title: "Telefon sau mesaj",
    text: "Spuneți ce imobil aveți și ce vreți să faceți. Vă spunem ce documentație se potrivește și ce acte trebuie adunate.",
  },
  {
    title: "Acte și programare",
    text: "Pregătiți actele de proprietate și programăm măsurătoarea pe teren, în funcție de localitate și de vreme.",
  },
  {
    title: "Măsurători pe teren",
    text: "Executăm ridicarea topografică, verificăm situația reală și întocmim planurile.",
  },
  {
    title: "Depunere la OCPI",
    text: "Documentația se depune la Oficiul de Cadastru și Publicitate Imobiliară Teleorman. Termenele oficiului curg pentru dosarul complet.",
  },
  {
    title: "Încheiere",
    text: "După recepție, primiți documentele necesare pentru notar sau pentru următorul pas juridic.",
  },
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "Care e diferența dintre cadastru și intabulare?",
    answer:
      "Cadastrul descrie imobilul pe plan: poziție, limite, suprafață, construcții. Intabularea înscrie dreptul de proprietate (sau alt drept real) în cartea funciară. În practică, pentru o vânzare aveți nevoie de ambele: documentație cadastrală corectă și înscriere în cartea funciară.",
  },
  {
    question: "Pot vinde fără carte funciară?",
    answer:
      "În situațiile uzuale, notarul cere imobilul înscris în cartea funciară. Dacă lipsește, primul pas este documentația cadastrală și înscrierea. Sunați-ne cu actele pe care le aveți — vă spunem ce lipsește.",
  },
  {
    question: "Ce acte trebuie să aduc?",
    answer:
      "De regulă: actul de proprietate, cartea de identitate și, dacă există, extrasul de carte funciară. Pentru construcții noi pot fi necesare autorizația și procesul-verbal de recepție. Lista exactă depinde de tipul lucrării — o stabilim la telefon.",
  },
  {
    question: "Faceți și certificate energetice?",
    answer:
      "Da. Întocmim certificatul de performanță energetică pentru apartamente și case din județul Teleorman, necesar de regulă la vânzare, închiriere sau la recepția unei construcții noi. Detaliile sunt la serviciul Certificate Energetice. Sunați și vă spunem ce acte sunt necesare.",
  },
  {
    question: "Lucrați și sâmbăta sau duminica?",
    answer:
      "Da. La birou, programul cu publicul este luni–vineri 09:00–16:00. Sâmbăta și duminica avem program flexibil. Pentru măsurători pe teren, stabilim împreună o oră potrivită.",
  },
  {
    question: "Acoperiți tot județul Teleorman?",
    answer:
      "Da. Lucrăm în Alexandria și în localitățile din județ, inclusiv Roșiorii de Vede, Turnu Măgurele, Zimnicea, Videle și comunele. Deplasarea se discută la programare.",
  },
  {
    question: "Cât costă o lucrare?",
    answer:
      "Prețul depinde de tipul imobilului, de suprafață, de complexitate și de actele existente. Oferta o primiți la telefon, după ce clarificăm situația. Taxele de la oficiul de cadastru sunt separate de onorariul pentru documentație.",
  },
];

/** Homepage shows a shorter FAQ strip */
export const homeFaqs = faqs.slice(0, 4);
