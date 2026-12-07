// Replace these placeholders with your real service links and YouTube video IDs.
const SITE_CONFIG = {
  BOOKING_URL: "",       // Example: "https://your-booking-provider.com/juglas-osta"
  SAFETY_VIDEO_ID: "https://youtu.be/Ra6dVI_P7Tg",   // YouTube video ID for the safety video
  KAYAK_VIDEO_ID: "https://youtu.be/RTowmP0IR0k"     // YouTube video ID for "How to use the kayaks"
};

const translations = {
  lv: {    navRoutes: "Kajaku maršruti",routesEyebrow: "Izpēti Rīgu no ūdens",routesTitle: "Kajaku maršruti",routesIntro: "Aptuvenās sasniedzamības zonas mierīgā tempā (turp un atpakaļ), sākot no Juglas Ostas piestātnes (Kanāla iela 39).",route1Label: "1 STUNDA · ~3–4 KM",route1Title: "Juglas kanāls",route1Desc: "Mierīgs, aizsargāts brauciens pa Juglas kanālu līdz Lielajam Baltezeram vai Brīvības gatves pārvadam.",route2Label: "2–4 STUNDAS · ~7–15 KM",route2Title: "Juglas ezers, Baltezers vai Ķīšezers",route2Desc: "Izbrauciens uz plašākiem ūdeņiem Lielajā Baltezerā, Juglas ezerā gar niedrājiem, putnu vērošanas vietām vai Brīvdabas muzeja krastu, vai Ķīšezerā.",backHome: "← Atpakaļ uz sākumlapu",openFullscreen: "Atvērt karti pilnekrāna režīmā ↗",
            brandTag:"Pedāļu kajaku noma · Jugla",navHome:"Sākums",navKayaks:"Kajaki",navVideos:"Video",navHow:"Kā tas darbojas",navLocation:"Atrašanās vieta",navFaq:"BUJ",bookButton:"▦ &nbsp; Rezervēt",heroEyebrow:"Atklāj citu Rīgu no ūdens",heroTitle:"Pedāļu kajaku noma Juglas kanālā",heroText:"Vai nodarbojies ar makšķerēšanu, vai vienkārši nolēmis atpūsties un baudīt romantiku uz ūdens, šis ir lielisks veids kā to izdarīt tepat Rīgas tuvumā.",heroCta:"▦ &nbsp; Rezervēt kajaku",heroCaption:"Pedāļu piedziņa · Pašapkalpošanās noma · Jugla, Rīga",feature1:"Atpūta dabā<br>Juglā",feature2:"Pedāļu piedziņa<br>bez airiem",feature3:"Vienvietīgi un<br>divvietīgi kajaki",feature4:"Lieliski ģimenei<br>un draugiem",kayakEyebrow:"Izvēlies savu braucienu",kayakTitle:"Mūsu kajaki",kayakIntro:"Izvēlies sev piemērotāko pedāļu kajaku un dodies izbraucienā pa Juglas kanālu uz plašākiem ūdeņiem.",troutSub:"Vienvietīgs · pedāļu piedziņa",carpSub:"Divvietīgs tandēms · pedāļu piedziņa",person:"persona",persons:"personas",oneHour:"1 stunda",twoHours:"2 stundas",fourHours:"4 stundas",eightHours:"8 stundas",chooseTrout:"Rezervēt Trout",chooseCarp:"Rezervēt Carp",priceNote:"Cenas norādītas par vienu kajaku, nevis par personu.",safetyVideo:"Drošības video",safetyDuration:"Drošība uz ūdens",howVideo:"Kā lietot kajakus",howDuration:"Pedāļu piedziņa un vadība",videoNoteTitle:"Pirms došanās ūdenī",videoNoteText:"Noskaties drošības un lietošanas instrukcijas, lai brauciens būtu patīkams un drošs.",stepsEyebrow:"Vienkārši un ērti",stepsTitle:"Kā tas darbojas?",stepsIntro:"Kajaka noma ir pašapkalpošanās process — rezervē tiešsaistē un dodies ceļā.",step1Title:"Rezervē tiešsaistē",step1Text:"Izvēlies kajaka modeli un nomas ilgumu.",step2Title:"Veic apmaksu",step2Text:"Droši apmaksā rezervāciju tiešsaistē.",step3Title:"Saņem PIN kodu",step3Text:"Saņem kodu sava kajaka nodalījuma atvēršanai.",step4Title:"Atver un dodies ceļā",step4Text:"Ievadi PIN kodu, paņem kajaku un izbaudi braucienu.",locationEyebrow:"Atrodi mūs",locationTitle:"Atrašanās vieta",cityCountry:"Rīga, Latvija",mapButton:"Atvērt Google Maps ↗",faqEyebrow:"Noderīga informācija",faqTitle:"Biežāk uzdotie jautājumi",bookingEyebrow:"Gatavs izbraucienam?",bookingTitle:"Izvēlies kajaku un rezervē savu laiku.",bookingText:"Rezervācija un apmaksa notiek ārējā rezervācijas sistēmā.",bookingCta:"Rezervēt tagad →",bookingHint:"Tiešsaistes rezervācijas saite tiks pievienota.",footerTag:"Atklāj citu Rīgu no ūdens",contactTitle:"Sazinies ar mums",followUs:"Seko mums",rights:"Visas tiesības aizsargātas.",videoUnavailable:"Video tiks pievienots drīzumā",videoUnavailableText:"Instrukcijas video saite vēl nav pievienota. Lūdzu, pirms došanās ūdenī iepazīsties ar drošības noteikumiem.",bookingMissing:"Rezervācijas saite vēl nav pievienota. Sazinies ar mums: juglasosta@gmail.com",
    faq:[
      ["Kā notiek kajaka noma?","Izvēlies kajaka modeli un nomas ilgumu, pēc tam rezervē un apmaksā nomu tiešsaistē. Pēc rezervācijas saņemsi apstiprinājumu un norādes kajaka saņemšanai."],
      ["Kā saņemt kajaku un PIN kodu?","Pēc veiksmīgas rezervācijas saņemsi kajaka informāciju un piekļuves PIN kodu. Rezervētajā laikā ievadi kodu norādītajā elektroniskajā slēdzenē."],
      ["Kādi kajaki ir pieejami?","Piedāvājam vienvietīgo AMBER Trout un divvietīgo AMBER Carp tandēma kajaku. Abi modeļi ir aprīkoti ar pedāļu piedziņu."],
      ["Vai nepieciešama iepriekšēja pieredze?","Iepriekšēja pieredze nav obligāta. Pirms brauciena noskaties instrukcijas video un iepazīsties ar kajaka vadību un drošības noteikumiem."],
      ["Vai jālieto glābšanas veste?","Jā. Glābšanas veste ir jāvalkā visu brauciena laiku. Pirms došanās ūdenī pārliecinies, ka tā ir pareizi uzvilkta un nostiprināta."],
      ["Ko darīt sliktos laikapstākļos?","Nedodies ūdenī negaisa, stipra vēja vai citu bīstamu laikapstākļu laikā. Ja laikapstākļi rada šaubas par drošību, sazinies ar Juglas Ostu par rezervācijas izmaiņām."],
      ["Kā atgriezt kajaku?","Pēc nomas beigām novieto kajaku tam paredzētajā nodalījumā, pārliecinies, ka tas ir pareizi novietots, un aizslēdz nodalījumu. Ievēro rezervācijas laikā saņemtās atgriešanas instrukcijas."],
      ["Cik ilgi var nomāt kajaku?","Kajakus iespējams nomāt uz 1, 2, 4 vai 8 stundām. Izvēlies pieejamo ilgumu rezervācijas sistēmā."],
      ["Kur atrodas Juglas Osta?","Mūsu adrese ir Kanāla iela 39, Rīga, Latvija. Atrašanās vietu vari atvērt Google Maps šīs lapas sadaļā “Atrašanās vieta”."]
    ]
       
  },
  en: {
    navRoutes: "Kayak Routes",routesEyebrow: "Explore Riga from the water",routesTitle: "Kayak Routes",routesIntro: "Approximate reach zones at a relaxed pace (round trip), starting from the Juglas Osta dock (Kanāla iela 39).",route1Label: "1 HOUR · ~3–4 KM",route1Title: "Jugla Canal",route1Desc: "A calm, sheltered ride along the Jugla Canal toward Lake Lielais Baltezers or the Brīvības gatve overpass.",route2Label: "2–4 HOURS · ~7–15 KM",route2Title: "Lake Jugla, Baltezers, or Ķīšezers",route2Desc: "Venture into wider waters on Lake Lielais Baltezers, Lake Jugla along reed beds, birdwatching spots, or the Open-Air Museum shore, or Lake Ķīšezers.",backHome: "← Back to homepage",openFullscreen: "Open map in full screen ↗",
    brandTag:"Pedal kayak rental · Jugla",navHome:"Home",navKayaks:"Kayaks",navVideos:"Videos",navHow:"How it works",navLocation:"Location",navFaq:"FAQ",bookButton:"▦ &nbsp; Book rental",heroEyebrow:"Discover another Riga from the water",heroTitle:"Pedal kayak rental on the Jugla canal",heroText:"Whether you love fishing or simply want to relax and soak up some romance on the water, there’s no better way to spend your time—just minutes from Riga.",heroCta:"▦ &nbsp; Book your kayak",heroCaption:"Pedal drive · Self-service rental · Jugla, Riga",feature1:"Enjoy nature<br>in Jugla",feature2:"Pedal drive<br>no paddles",feature3:"Single and<br>tandem kayaks",feature4:"Great for family<br>and friends",kayakEyebrow:"Choose your ride",kayakTitle:"Our kayaks",kayakIntro:"Choose your ideal pedal kayak and cruise along the Jugla Canal to wider waters.",troutSub:"Single-seater · pedal drive",carpSub:"Two-seater tandem · pedal drive",person:"person",persons:"people",oneHour:"1 hour",twoHours:"2 hours",fourHours:"4 hours",eightHours:"8 hours",chooseTrout:"Book Trout",chooseCarp:"Book Carp",priceNote:"Prices are per kayak, not per person.",safetyVideo:"Safety video",safetyDuration:"Stay safe on the water",howVideo:"How to use the kayaks",howDuration:"Pedal drive and steering",videoNoteTitle:"Before heading out",videoNoteText:"Watch the safety and operating instructions to help make your trip safe and enjoyable.",stepsEyebrow:"Simple and convenient",stepsTitle:"How does it work?",stepsIntro:"Kayak rental is self-service — book online and get ready to go.",step1Title:"Book online",step1Text:"Choose your kayak model and rental duration.",step2Title:"Make payment",step2Text:"Pay securely for your booking online.",step3Title:"Receive your PIN",step3Text:"Get the code to open your kayak compartment.",step4Title:"Unlock and go",step4Text:"Enter your PIN, collect your kayak and enjoy your trip.",locationEyebrow:"Find us",locationTitle:"Location",cityCountry:"Riga, Latvia",mapButton:"Open Google Maps ↗",faqEyebrow:"Useful information",faqTitle:"Frequently asked questions",bookingEyebrow:"Ready for a trip?",bookingTitle:"Choose your kayak and book your time.",bookingText:"Bookings and payments are handled by an external booking system.",bookingCta:"Book now →",bookingHint:"The online booking link will be added here.",footerTag:"Discover another Riga from the water",contactTitle:"Contact us",followUs:"Follow us",rights:"All rights reserved.",videoUnavailable:"Video coming soon",videoUnavailableText:"The instructional video link has not been added yet. Please review the safety rules before going on the water.",bookingMissing:"The booking link has not been added yet. Contact us at juglasosta@gmail.com",
    faq:[
      ["How does kayak rental work?","Choose your kayak model and rental duration, then book and pay online. After booking, you will receive confirmation and instructions for collecting your kayak."],
      ["How do I receive my kayak and PIN?","After a successful booking, you will receive your kayak details and access PIN. At your reserved time, enter the code into the assigned electronic lock."],
      ["Which kayaks are available?","We offer the single-seater AMBER Trout and the two-seater AMBER Carp tandem kayak. Both models feature pedal propulsion."],
      ["Do I need previous experience?","Previous experience is not required. Watch the instructional video and familiarise yourself with the kayak controls and safety rules before setting off."],
      ["Do I have to wear a life jacket?","Yes. A life jacket must be worn throughout your trip. Make sure it is correctly fitted and secured before entering the water."],
      ["What should I do in bad weather?","Do not go out during thunderstorms, strong winds or other dangerous weather. If conditions raise safety concerns, contact Juglas Osta to discuss changes to your booking."],
      ["How do I return the kayak?","At the end of your rental, place the kayak in its designated compartment, make sure it is positioned correctly and lock the compartment. Follow the return instructions provided with your booking."],
      ["How long can I rent a kayak for?","Kayaks are available for 1, 2, 4 or 8 hours. Choose an available duration in the booking system."],
      ["Where is Juglas Osta located?","Our address is Kanāla iela 39, Riga, Latvia. Open the Location section on this page to view us on Google Maps."]
    ]
     navRoutes: "Kayak Routes",
    routesEyebrow: "Explore Riga from the water",
    routesTitle: "Kayak Routes",
    routesIntro: "Approximate reach zones at a relaxed pace (round trip), starting from the Juglas Osta dock (Kanāla iela 39).",
    route1Label: "1 HOUR · ~3–4 KM",
    route1Title: "Jugla Canal",
    route1Desc: "A calm, sheltered ride along the Jugla Canal toward Lake Lielais Baltezers or the Brīvības gatve overpass.",
    route2Label: "2–4 HOURS · ~7–15 KM",
    route2Title: "Lake Jugla, Baltezers, or Ķīšezers",
    route2Desc: "Venture into wider waters on Lake Lielais Baltezers, Lake Jugla
  }
};

let currentLanguage = "lv";
const faqList = document.getElementById("faqList");
const videoModal = document.getElementById("videoModal");
const videoContainer = document.getElementById("videoContainer");

function renderFaq() {
  faqList.innerHTML = "";
  translations[currentLanguage].faq.forEach(([question, answer]) => {
    const item = document.createElement("article");
    item.className = "faq-item";
    const button = document.createElement("button");
    button.className = "faq-question";
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    const q = document.createElement("span"); q.textContent = question;
    const icon = document.createElement("span"); icon.textContent = "+";
    button.append(q, icon);
    const body = document.createElement("div"); body.className = "faq-answer"; body.textContent = answer;
    button.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
    item.append(button, body); faqList.append(item);
  });
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key] !== undefined) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll(".lang").forEach(button => button.classList.toggle("active", button.dataset.lang === language));
  renderFaq();
}
document.querySelectorAll(".lang").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

document.querySelectorAll(".video-thumb").forEach(button => button.addEventListener("click", () => {
  const id = button.dataset.video === "safety" ? SITE_CONFIG.SAFETY_VIDEO_ID : SITE_CONFIG.KAYAK_VIDEO_ID;
  videoContainer.innerHTML = "";
  if (id.trim()) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    iframe.title = button.dataset.video === "safety" ? "Juglas Osta safety video" : "How to use Juglas Osta kayaks";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    videoContainer.appendChild(iframe);
  } else {
    const placeholder = document.createElement("div"); placeholder.className = "video-placeholder";
    const title = document.createElement("h3"); title.textContent = translations[currentLanguage].videoUnavailable;
    const text = document.createElement("p"); text.textContent = translations[currentLanguage].videoUnavailableText;
    placeholder.append(title, text); videoContainer.appendChild(placeholder);
  }
  videoModal.classList.add("open"); videoModal.setAttribute("aria-hidden", "false");
}));
function closeVideo(){videoModal.classList.remove("open");videoModal.setAttribute("aria-hidden","true");videoContainer.innerHTML="";}
document.getElementById("modalClose").addEventListener("click",closeVideo);
videoModal.addEventListener("click",event=>{if(event.target===videoModal)closeVideo();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeVideo();});

function openBooking(event){
  if(!SITE_CONFIG.BOOKING_URL.trim()){
    event.preventDefault();
    document.getElementById("bookingHint").textContent=translations[currentLanguage].bookingMissing;
    document.getElementById("booking").scrollIntoView({behavior:"smooth"});
  } else {
    event.preventDefault();
    window.open(SITE_CONFIG.BOOKING_URL,"_blank","noopener");
  }
}
document.querySelectorAll(".booking-link").forEach(link=>link.addEventListener("click",openBooking));

document.getElementById("menuToggle").addEventListener("click",()=>{
  const nav=document.getElementById("mainNav");
  const open=nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll(".main-nav a").forEach(link=>link.addEventListener("click",()=>{
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent=new Date().getFullYear();
renderFaq();
