import { getProgramText } from "@/data/landing-copy";
import type { AssistanceProgram } from "@/data/programs";
import type { Language } from "@/lib/language";

/**
 * Filipino text for the program pages. It only explains: contact details,
 * document names, and official names always come from programs.ts.
 */
interface FilipinoDetails {
  overview: string;
  hospitalNote: string;
  channelSummary: string;
  /** By contact id. */
  contacts: Record<string, { label: string; helperText?: string; copyLabel: string }>;
  /** By web address. */
  links?: Record<string, { label: string; note: string }>;
  /** What each document is, by requirement id. */
  requirements: Record<string, string>;
  /** In the same order as the English steps. */
  steps: Array<{ title: string; description: string }>;
}

const STANDARD_GL_REQUIREMENTS: FilipinoDetails["requirements"] = {
  "request-letter":
    "Maikling liham para sa Senador o opisina na humihingi ng tulong medikal. Pirmado ito ng pasyente o ng kapamilyang nag-aalaga, at may tirahan at gumaganang numero ng cellphone.",
  "medical-abstract":
    "Nakasulat na buod ng kalagayan ng pasyente, pirmado ng doktor. Nakasaad dito ang diagnosis, ang kailangang gamutan, at ang PRC license number ng doktor.",
  "hospital-bill-quotation":
    "Statement of Account (SOA) ng ospital na nagpapakita ng natitirang bayarin matapos ang PhilHealth, o quotation ng presyo mula sa klinika, laboratoryo, o botika.",
  "certificate-of-indigency":
    "Libreng sertipiko mula sa Barangay Hall na nagsasabing kailangan ng pasyente at pamilya ng tulong-pinansyal para sa gastusing medikal.",
  "valid-ids":
    "Malinaw na photocopy ng ID mula sa gobyerno ng pasyente at ng kamag-anak o tagapag-alagang nagsusumite ng hiling.",
};

const GL_EMAIL_CONTACT = {
  helperText:
    "Mag-attach ng malinaw na scan o litrato ng lahat ng 5 karaniwang dokumento para sa GL.",
  copyLabel: "Kopyahin ang email",
};

function buildEmailGlSteps(
  officeLabel: string,
  emailAddress: string
): FilipinoDetails["steps"] {
  return [
    {
      title: "Alamin kung tumatanggap ng Guarantee Letter ang ospital",
      description:
        "Itanong sa Billing o Social Service desk ng ospital kung tumatanggap sila ng Guarantee Letter (GL) mula sa opisinang ito ng Senado, at isulat ang eksaktong payee name ng ospital.",
    },
    {
      title: "Ihanda at suriin ang lahat ng 5 dokumento",
      description:
        "Ipunin ang pirmadong Request Letter, Medical Abstract/Certificate mula sa doktor, Hospital Bill o Quotation, Barangay Certificate of Indigency, at mga Valid ID.",
    },
    {
      title: "Kunan ng malinaw na litrato o i-scan sa PDF ang bawat pahina",
      description:
        "Tiyaking maliwanag, buo, at madaling basahin ang lahat ng pirma, PRC number ng doktor, at halaga ng bayarin sa ospital.",
    },
    {
      title: `I-email ang mga dokumento sa ${emailAddress}`,
      description: `Gamitin ang email sa itaas para ipadala ang detalye ng pasyente at ang mga naka-attach na dokumento sa ${officeLabel} (${emailAddress}).`,
    },
    {
      title: "Ipakita ang Guarantee Letter sa billing desk",
      description:
        "Abangan ang approval sa email mo, saka i-print o i-forward ang Guarantee Letter sa billing o cashier desk ng ospital para maibawas sa bayarin mo.",
    },
  ];
}

const FILIPINO_DETAILS: Record<string, FilipinoDetails> = {
  "doh-maifip": {
    overview:
      "Tumutulong ang DOH MAIFIP na bayaran ang pagkaka-ospital, diagnostic scan, operasyon, dialysis, at gamot na hindi ganap na sagot ng PhilHealth. Pinoproseso ang tulong sa mga Malasakit Center, Medical Social Service desk, o Provincial DOH Office, at direktang ibinabawas sa bayarin mo.",
    hospitalNote:
      "Magagamit sa mga pampublikong ospital na hawak ng DOH at sa mga accredited na partner. Bago pumila, tingnan kung nakalista ang ospital mo sa opisyal na DOH Hospitals Directory.",
    channelSummary:
      "Mag-walk-in sa Malasakit Center ng ospital, Medical Social Service (MSS) Desk, o Provincial DOH Office (PDOHO).",
    contacts: {
      "doh-desk": {
        label: "Saan magsusumite nang personal",
        helperText:
          "Pumunta sa Malasakit Center o opisina ng Medical Social Service sa loob ng ospital mo.",
        copyLabel: "Kopyahin ang pangalan ng desk",
      },
    },
    links: {
      "https://doh.gov.ph/doh-hospitals-directory": {
        label: "Tingnan ang mga accredited na ospital (DOH Hospitals Directory)",
        note: "Alamin kung nakalista sa DOH ang pampubliko o partner na ospital mo.",
      },
    },
    requirements: {
      "doh-med-cert":
        "Nakasulat na buod ng doktor tungkol sa sakit ng pasyente at plano ng gamutan, pirmado at may PRC license number ng doktor.",
      "doh-soa":
        "Statement of Account (SOA) na nagpapakita ng natitirang bayarin matapos ang PhilHealth, o opisyal na quotation para sa laboratoryo o gamot.",
      "doh-ids":
        "Photocopy at orihinal na valid ID ng pasyente at ng bantay na nag-a-apply para sa kaniya.",
      "doh-indigency":
        "Libreng sertipiko mula sa Barangay Hall na nagpapatunay na kailangan ng pamilya ng tulong-pinansyal para sa gamutan.",
    },
    steps: [
      {
        title: "Tingnan kung nasa DOH directory ang ospital mo",
        description:
          "Tingnan ang doh.gov.ph/doh-hospitals-directory o itanong sa billing desk ng ospital kung nagpoproseso sila ng tulong mula sa DOH MAIFIP.",
      },
      {
        title: "Kumpletuhin ang apat na pangunahing dokumento",
        description:
          "Kunin ang pirmadong Medical Certificate/Clinical Abstract, updated na Statement of Account (SOA) o quotation, mga valid ID, at Barangay Certificate of Indigency.",
      },
      {
        title: "Pumunta sa Malasakit Center o MSS Desk",
        description:
          "Mag-walk-in sa Malasakit Center ng ospital, Medical Social Service (MSS) Desk, o Provincial DOH Office (PDOHO) dala ang kumpletong folder.",
      },
      {
        title: "Dumaan sa assessment ng social worker",
        description:
          "Sagutin ang maikling panayam ng medical social worker para masuri ang pangangailangan mo at maaprubahan ang halaga ng tulong.",
      },
      {
        title: "Ipakita ang endorsement sa billing ng ospital",
        description:
          "Kapag naaprubahan, direktang ibabawas ang MAIFIP Guarantee Letter o endorsement sa bayarin mo sa ospital o sa cashier.",
      },
    ],
  },
  "pcso-map": {
    overview:
      "Nagbibigay ang PCSO MAP ng Guarantee Letter nang direkta sa mga partner na ospital, dialysis clinic, at botika para sa pagkaka-ospital, gamutan sa cancer, at mga procedure. Online ang pag-apply gamit ang mga PDF scan na mas maliit sa 2 MB bawat file.",
    hospitalNote:
      "Magagamit sa mga PCSO Partner Health Facility, kasama ang maraming ospital ng gobyerno at accredited na pribadong ospital. Bago mag-apply, tiyakin sa Billing Desk ng ospital na tumatanggap sila ng Guarantee Letter ng PCSO.",
    channelSummary:
      "Mag-apply online sa PCSO Online MAP Application System (onlinemap.pcso.gov.ph o pcso.gov.ph sa ilalim ng E-Services).",
    contacts: {
      "pcso-portal-url": {
        label: "Web address ng PCSO Online MAP Application",
        helperText:
          "Makikita rin sa pcso.gov.ph sa ilalim ng E-Services > Online MAP Application.",
        copyLabel: "Kopyahin ang web address",
      },
    },
    links: {
      "https://www.onlinemap.pcso.gov.ph": {
        label: "Buksan ang PCSO Online MAP Portal",
        note: "Opisyal na online system para sa pag-upload ng mga PDF at pagsubaybay sa hiling.",
      },
      "https://www.pcso.gov.ph": {
        label: "Opisyal na website ng PCSO (E-Services)",
        note: "Pangunahing website ng PCSO na may mga patakaran ng MAP at listahan ng mga sangay.",
      },
    },
    requirements: {
      "pcso-app-form":
        "Opisyal na form ng PCSO para sa tulong medikal na nasagutan nang tama (makukuha sa pcso.gov.ph).",
      "pcso-identity":
        "ID ng pasyente mula sa gobyerno (o Birth Certificate para sa sanggol at maliliit na bata), at valid ID ng kinatawan.",
      "pcso-med-docs":
        "Pirmadong Medical Abstract ng doktor at Hospital Billing Statement (SOA), o reseta at quotation ng laboratoryo, depende sa gamutan.",
      "pcso-pdf-limit":
        "Dapat malinaw na PDF ang lahat ng file at mas maliit sa 2 MB bawat isa para tanggapin ng PCSO online portal.",
    },
    steps: [
      {
        title: "Maghanda ng mga PDF na mas maliit sa 2 MB bawat isa",
        description:
          "I-scan ang MAP Application Form, valid ID, Medical Abstract, at Hospital Billing Statement o quotation bilang malinaw na PDF (mas maliit sa 2 MB bawat file).",
      },
      {
        title: "Buksan ang PCSO Online MAP system at gumawa ng account",
        description:
          "Pumunta sa onlinemap.pcso.gov.ph (o pcso.gov.ph > E-Services > Online MAP Application) at irehistro ang detalye ng aplikante.",
      },
      {
        title: "I-verify ang email at mag-log in gamit ang OTP",
        description:
          "Kumpirmahin ang email address mo at mag-sign in gamit ang One-Time Password (OTP) na ipapadala sa email o cellphone mo.",
      },
      {
        title: "Sagutan ang form at i-upload ang mga PDF",
        description:
          "Piliin ang partner na ospital o klinika at ang uri ng hiling, i-upload ang bawat PDF na mas maliit sa 2 MB, at isumite.",
      },
      {
        title: "Ipakita ang Guarantee Letter sa billing ng ospital",
        description:
          "Kapag naaprubahan, i-download o i-print ang PCSO Guarantee Letter mula sa account o email mo at ibigay ito sa billing o cashier desk ng ospital.",
      },
    ],
  },
  "dswd-aics": {
    overview:
      "Tinutulungan ng DSWD AICS ang mga indibidwal at pamilyang may biglaang krisis medikal na bayaran ang ospital, laboratoryo, dialysis, chemotherapy, at iniresetang gamot. Ibinibigay ang tulong bilang Guarantee Letter sa ospital o botika, o bilang cash, matapos ang panayam ng social worker.",
    hospitalNote:
      "Tinatanggap sa mga ospital ng gobyerno at maraming kalahok na pribadong ospital, diagnostic clinic, at botika. Tiyakin sa Billing Desk ng ospital kung tumatanggap sila ng Guarantee Letter ng DSWD.",
    channelSummary:
      "Mag-walk-in sa DSWD Crisis Intervention Unit (CIU) o sa Malasakit Center ng ospital.",
    contacts: {
      "dswd-desk": {
        label: "Saan mag-a-apply nang personal",
        helperText:
          "Pumunta sa CIU ng DSWD Field Office sa rehiyon mo o sa counter ng DSWD sa loob ng Malasakit Center.",
        copyLabel: "Kopyahin ang pangalan ng desk",
      },
    },
    links: {
      "https://www.dswd.gov.ph": {
        label: "Opisyal na website ng DSWD (dswd.gov.ph)",
        note: "Tingnan ang lokasyon ng mga DSWD Field Office at ang mga patakaran ng AICS.",
      },
    },
    requirements: {
      "dswd-abstract":
        "Bagong buod ng kalagayan ng pasyente, pirmado ng doktor, na may diagnosis at PRC license number ng doktor.",
      "dswd-bill-quote":
        "Detalyadong Statement of Account (SOA) para sa pagkaka-ospital, o opisyal na quotation ng laboratoryo o botika para sa outpatient.",
      "dswd-ids":
        "Kopya ng ID mula sa gobyerno ng pasyente at ng tagapag-alagang kukuha ng tulong.",
      "dswd-indigency":
        "Patunay mula sa Barangay Hall ng tirahan at ng pangangailangan sa tulong-pinansyal para sa gamutan.",
    },
    steps: [
      {
        title: "Ihanda ang folder ng dokumentong medikal at pambarangay",
        description:
          "Ipunin ang Medical Certificate/Clinical Abstract, Hospital Bill o quotation ng laboratoryo o gamot, mga Valid ID, at Barangay Certificate of Indigency.",
      },
      {
        title: "Kung pribadong klinika, alamin kung tumatanggap sila",
        description:
          "Bago pumila, itanong sa pribadong ospital, laboratoryo, o botika kung tumatanggap sila ng Guarantee Letter ng DSWD.",
      },
      {
        title: "Mag-walk-in sa DSWD CIU o Malasakit Center",
        description:
          "Pumila nang maaga sa pinakamalapit na DSWD Crisis Intervention Unit (CIU) o sa DSWD desk ng Malasakit Center para makakuha ng queue number.",
      },
      {
        title: "Dumaan sa panayam ng social worker",
        description:
          "Susuriin ng lisensyadong social worker ng DSWD ang mga dokumento mo at tutukuyin ang halaga ng Guarantee Letter o cash na tulong.",
      },
      {
        title: "Ipakita ang Guarantee Letter o kunin ang tulong",
        description:
          "Ibigay ang Guarantee Letter sa billing o cashier desk ng ospital o sa botika, o kunin ang naaprubahang cash sa cashier ng DSWD.",
      },
    ],
  },
  "philhealth-konsulta": {
    overview:
      "Nagbibigay ang PhilHealth Konsulta sa mga rehistradong Pilipino ng libreng outpatient checkup, karaniwang laboratoryo, at pangunahing gamot bago pa lumala ang sakit at maospital. Magparehistro lang sa accredited na Konsulta clinic o Rural Health Unit (RHU) at pumunta nang personal.",
    hospitalNote:
      "Available sa mga accredited na Rural Health Unit (RHU), city health center, at accredited na pampubliko o pribadong Konsulta clinic sa buong bansa. Hindi kailangan ng Guarantee Letter.",
    channelSummary:
      "Mag-walk-in sa accredited na Konsulta clinic o Rural Health Unit (RHU) matapos irehistro ang napili mong provider.",
    contacts: {
      "philhealth-desk": {
        label: "Saan pupunta",
        helperText:
          "Irehistro ang napili mong klinika sa PhilHealth Member Portal o sa desk ng RHU sa inyong lugar.",
        copyLabel: "Kopyahin ang uri ng pasilidad",
      },
    },
    links: {
      "https://www.philhealth.gov.ph": {
        label: "Opisyal na website ng PhilHealth (philhealth.gov.ph)",
        note: "Mag-log in sa Online Services > Member Portal para pumili ng accredited na Konsulta provider.",
      },
    },
    requirements: {
      "konsulta-pin":
        "Ang 12-digit na PhilHealth member number mo (makikita sa PhilHealth ID o Member Data Record).",
      "konsulta-provider":
        "Ang napili mong primary care clinic na naka-save sa Konsulta module ng PhilHealth Member Portal (o nakarehistro sa RHU).",
      "konsulta-atc":
        "Code para sa pagbisita na makukuha sa PhilHealth Member Portal o sa tulong ng staff ng klinika sa mismong araw ng checkup.",
      "konsulta-id":
        "Anumang opisyal na ID para makumpirma ng reception ng klinika ang pagkakakilanlan mo bago ang checkup o laboratoryo.",
    },
    steps: [
      {
        title: "Tingnan ang PhilHealth PIN at membership mo",
        description:
          "Ihanda ang 12-digit na PhilHealth Identification Number bago pumunta o mag-log in sa portal.",
      },
      {
        title: "Magparehistro sa malapit na Konsulta clinic o RHU",
        description:
          "Buksan ang philhealth.gov.ph (Online Services > Member Portal) para piliin ang gusto mong accredited na Konsulta clinic o Rural Health Unit (RHU).",
      },
      {
        title: "Kumuha ng code para sa pagbisita (ATC)",
        description:
          "Kumuha ng Authorization Transaction Code (ATC) sa Member Portal, o magpatulong sa desk ng Konsulta clinic pagdating mo.",
      },
      {
        title: "Mag-walk-in para sa konsultasyon sa doktor",
        description:
          "Ipakita ang ID at ATC sa reception ng klinika para sa libreng unang health screening at checkup ng doktor.",
      },
      {
        title: "Kumpletuhin ang mga sagot na laboratoryo at kunin ang gamot",
        description:
          "Ipakita ang order ng doktor sa accredited na laboratoryo o botika ng klinika para maibigay nang libre ang mga sagot na test at gamot.",
      },
    ],
  },
  "sen-joel-villanueva": {
    overview:
      "Direktang tumatanggap sa Viber ang Office of Sen. Joel Villanueva ng mga hiling para sa Guarantee Letter (GL), kaya hindi na kailangang bumiyahe ng pamilya sa Pasay City para lang magtanong. Ipadala sa isang mensahe ang detalye ng pasyente, kasama ang malinaw na litrato ng mga dokumento ng ospital at ID.",
    hospitalNote:
      "Tiyakin muna sa Billing o Social Service desk ng ospital na tumatanggap sila ng Guarantee Letter ng Senado, at itanong ang eksaktong payee name.",
    channelSummary:
      "Ipadala ang detalye ng pasyente at malinaw na litrato ng mga dokumento sa Viber sa 0917-874-7362.",
    contacts: {
      "villanueva-viber": {
        label: "Opisyal na numero sa Viber",
        helperText:
          "Mag-message sa Viber kasama ang kumpletong detalye ng pasyente at litrato ng mga dokumento.",
        copyLabel: "Kopyahin ang numero sa Viber",
      },
    },
    requirements: {
      "jv-bill":
        "Opisyal na billing statement ng ospital na nagpapakita ng hindi pa nababayarang halaga ng pasyente.",
      "jv-med-cert":
        "Pirmadong buod mula sa doktor na may diagnosis at license number.",
      "jv-case-study":
        "Maikling ulat tungkol sa kalagayang pinansyal at pamilya, gawa ng social worker ng ospital o ng City/Municipal Social Welfare Office (CSWDO/MSWDO).",
      "jv-patient-id":
        "Malinaw na kopya o litrato ng ID ng pasyente mula sa gobyerno.",
      "jv-relative-id-3sig":
        "Photocopy ng valid ID ng tagapag-alaga o kamag-anak na may tatlong (3) sulat-kamay na pirma sa tabi o ibaba mismo ng kopya ng ID.",
    },
    steps: [
      {
        title: "Alamin kung tumatanggap ng Guarantee Letter ang ospital",
        description:
          "Itanong sa Billing Desk ng ospital kung tumatanggap sila ng Guarantee Letter ng Senado para alam mong maibabawas ito bago ang singilan.",
      },
      {
        title: "Ihanda ang 5 dokumento, kasama ang 3 pirma",
        description:
          "Ipunin ang Hospital Bill, Medical Certificate, Social Case Study, photocopy ng ID ng pasyente, at photocopy ng ID ng kamag-anak na may 3 pirma.",
      },
      {
        title: "Ilagay ang detalye ng pasyente",
        description:
          "Ilagay sa form sa itaas ang buong pangalan, kapanganakan, tirahan, numero ng cellphone, email, diagnosis, at halaga ng bayarin sa ospital, saka pindutin ang Kopyahin ang mensahe.",
      },
      {
        title: "Ipadala ang mensahe at malinaw na litrato sa Viber (0917-874-7362)",
        description:
          "I-paste sa Viber ang detalye ng pasyente at mag-attach ng malinaw at maliwanag na litrato ng lahat ng 5 dokumento.",
      },
      {
        title: "Ipakita ang Guarantee Letter sa billing ng ospital",
        description:
          "Hintayin ang kumpirmasyon at tagubilin ng opisina, saka ibigay ang Guarantee Letter sa billing o cashier desk ng ospital.",
      },
    ],
  },
  "sen-bong-go": {
    overview:
      "Nagpoproseso ang Office of Sen. Bong Go ng Guarantee Letter para sa bayarin sa ospital, diagnostic test, at gamutan sa pamamagitan ng email, dropbox, o courier. Tiyaking nasa DOH directory ang ospital mo at isumite nang malinaw ang lahat ng limang dokumento.",
    hospitalNote:
      "Tingnan kung nakalista ang ospital mo sa opisyal na DOH Hospitals Directory (doh.gov.ph/doh-hospitals-directory), at tiyakin sa billing ng ospital na tumatanggap sila ng Guarantee Letter ng Senado.",
    channelSummary:
      "Mag-email sa malasakit@senatorbonggo.ph (para sa mga concern: senbgconcerns@gmail.com) o ipadala sa LBC / JRS / J&T o sa Senate PAC Dropbox sa Pasay City.",
    contacts: {
      "bong-go-email": {
        label: "Pangunahing email para sa tulong medikal",
        helperText: "Dito ipadala ang mga na-scan na dokumento para sa tulong medikal.",
        copyLabel: "Kopyahin ang email",
      },
      "bong-go-concerns": {
        label: "Email para sa mga tanong at follow-up",
        helperText: "Para sa follow-up o iba pang tanong tungkol sa tulong.",
        copyLabel: "Kopyahin ang email",
      },
      "bong-go-courier": {
        label: "Address para sa courier (LBC / JRS / J&T) o Senate PAC Dropbox",
        helperText: "Telepono ng opisina: (632) 8552-6601 Loc 5581",
        copyLabel: "Kopyahin ang address",
      },
      "bong-go-phone": {
        label: "Telepono ng opisina",
        copyLabel: "Kopyahin ang numero",
      },
    },
    links: {
      "https://doh.gov.ph/doh-hospitals-directory": {
        label: "Tingnan kung nakalista ang ospital (DOH Hospitals Directory)",
        note: "Tiyaking nakalista ang ospital mo bago humiling ng Guarantee Letter.",
      },
    },
    requirements: {
      "bg-request-letter":
        "Pirmadong liham na humihingi ng tulong medikal, may orihinal na sulat-kamay na pirma ng pasyente o tagapag-alaga, tirahan, at gumaganang numero ng cellphone.",
      "bg-med-abstract":
        "Pirmadong buod mula sa doktor na nagpapaliwanag ng diagnosis at gamutan ng pasyente.",
      "bg-hospital-bill":
        "Updated na bayarin sa ospital na nagpapakita ng natitirang halagang kailangang bayaran.",
      "bg-indigency":
        "Libreng sertipiko mula sa Barangay Hall na nagpapatunay ng pangangailangan sa tulong-pinansyal para sa gamutan.",
      "bg-ids":
        "Malinaw na kopya ng valid ID mula sa gobyerno ng pasyente at ng kinatawan ng pamilya.",
    },
    steps: [
      {
        title: "Tingnan ang listahan ng ospital ng DOH",
        description:
          "Tiyaking nasa doh.gov.ph/doh-hospitals-directory ang ospital mo at itanong sa billing kung tumatanggap sila ng Guarantee Letter ng Senado.",
      },
      {
        title: "Ihanda ang lahat ng 5 dokumento na may orihinal na pirma",
        description:
          "Isulat at pirmahan ang Request Letter (isama ang tirahan at numero ng cellphone), at ilakip ang Medical Abstract, Hospital Bill, Certificate of Indigency, at parehong ID.",
      },
      {
        title: "Pumili: email, o courier / dropbox",
        description:
          "I-email ang malinaw na scan sa malasakit@senatorbonggo.ph, O magpadala ng malinaw na papel na kopya sa LBC / JRS / J&T o sa Senate PAC Dropbox sa Pasay City.",
      },
      {
        title: "Mag-follow up kung kailangan",
        description:
          "Panatilihing bukas ang cellphone para sa mga update, o mag-follow up sa senbgconcerns@gmail.com o (632) 8552-6601 Loc 5581.",
      },
      {
        title: "Ipakita ang Guarantee Letter sa billing ng ospital",
        description:
          "Kapag naibigay na, dalhin o i-forward ang Guarantee Letter sa billing o cashier desk ng ospital para maibawas sa bayarin mo.",
      },
    ],
  },
  "cong-carlos-bolilia": {
    overview:
      "Maaaring magbigay ng Guarantee Letter ang opisina ng inyong kongresista sa distrito para sa mga residenteng may bayarin sa ospital. Iba-iba ang opisina depende sa bayan o distrito kung saan nakarehistro ang pasyente. Nasa ibaba ang beripikadong halimbawa ng proseso sa District Office ni Cong. Carlos Bolilia.",
    hospitalNote:
      "Tiyaking rehistradong residente o botante ng distrito ang pasyente, at itanong sa Billing Desk ng ospital kung tumatanggap sila ng Guarantee Letter ng kongresista.",
    channelSummary:
      "Mag-walk-in sa Congressional District Office (hal., malapit sa Jollibee Bayan, Rosario, Batangas; depende sa distrito ng pasyente).",
    contacts: {
      "bolilia-office": {
        label: "Lokasyon ng District Office (halimbawa)",
        helperText:
          "Paalala: Iba-iba ang Congressional District Office depende sa bayan o distrito kung saan nakarehistro ang pasyente.",
        copyLabel: "Kopyahin ang lokasyon",
      },
    },
    requirements: {
      "cb-final-bill":
        "Ang opisyal na Statement of Account (SOA) mo, mas mabuti kung final billing matapos ang PhilHealth at mga diskuwento para sa senior o PWD.",
      "cb-med-cert":
        "Medical Certificate o Clinical Abstract na pirmado ng doktor, may diagnosis at PRC license number.",
      "cb-case-study":
        "Pagsusuri sa kalagayang pinansyal ng pamilya, gawa ng Municipal/City Social Welfare Office (MSWDO/CSWDO) o social worker ng ospital.",
      "cb-patient-id":
        "Malinaw na photocopy ng ID ng pasyente mula sa gobyerno na nagpapakitang residente siya ng distrito.",
      "cb-relative-id-3sig":
        "Photocopy ng valid ID ng kinatawan na may tatlong (3) pirma sa tabi o ibaba ng larawan ng ID.",
    },
    steps: [
      {
        title: "Alamin ang distrito kung saan nakarehistro ang pasyente",
        description:
          "Tingnan kung aling Congressional District ang sumasakop sa bayan o lungsod ng pasyente (halimbawa, Rosario, Batangas para kay Cong. Carlos Bolilia).",
      },
      {
        title: "Humingi ng Final Billing at Social Case Study",
        description:
          "Hingin sa billing ng ospital ang Hospital Bill (mas mabuti kung Final Billing), at kumuha ng Medical Certificate at Social Case Study.",
      },
      {
        title: "Ihanda ang photocopy ng mga ID na may 3 pirma",
        description:
          "I-photocopy ang Valid ID ng pasyente at ng kamag-anak, at papirmahin ang kamag-anak nang 3 beses sa photocopy ng ID niya.",
      },
      {
        title: "Isumite nang personal sa District Office",
        description:
          "Mag-walk-in sa Congressional District Office (hal., malapit sa Jollibee Bayan, Rosario, Batangas) para isumite ang mga dokumento mo.",
      },
      {
        title: "Ipakita ang Guarantee Letter sa billing ng ospital",
        description:
          "Kapag nailabas na, dalhin ang Guarantee Letter o endorsement sa billing o cashier desk ng ospital bago ma-discharge ang pasyente.",
      },
    ],
  },
  "sen-chiz-escudero": {
    overview:
      "Tumatanggap sa email ang Office of Sen. Chiz Escudero ng mga aplikasyon para sa Guarantee Letter (GL) para sa bayarin sa ospital, laboratoryo, at mga procedure. Ihanda ang lahat ng limang karaniwang dokumento at ipadala ang malinaw na kopya sa opisyal na email.",
    hospitalNote:
      "Itanong muna sa Billing o Social Service desk ng ospital kung tumatanggap sila ng Guarantee Letter ng Senado, at alamin ang eksaktong payee name ng ospital.",
    channelSummary:
      "Ipadala ang kumpletong dokumento sa email na sen.escudero@gmail.com.",
    contacts: {
      "escudero-email": { label: "Opisyal na email para sa tulong", ...GL_EMAIL_CONTACT },
    },
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: buildEmailGlSteps("Office of Sen. Chiz Escudero", "sen.escudero@gmail.com"),
  },
  "sen-raffy-tulfo": {
    overview:
      "Tumatanggap ang Office of Sen. Raffy Tulfo ng mga hiling ng tulong medikal para sa pagkaka-ospital, quotation ng diagnostic test, at mga procedure sa nakalaang email. Ihanda muna ang lahat ng limang karaniwang dokumento bago mag-email para iwas-antala.",
    hospitalNote:
      "Bago mag-email, tiyakin sa Billing Desk ng ospital na tumatanggap sila ng Guarantee Letter ng Senado.",
    channelSummary:
      "Ipadala ang kumpletong dokumento sa email na medical.assistance@teamtulfo.com.",
    contacts: {
      "tulfo-email": {
        label: "Opisyal na email para sa tulong medikal",
        ...GL_EMAIL_CONTACT,
      },
    },
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: buildEmailGlSteps(
      "Office of Sen. Raffy Tulfo",
      "medical.assistance@teamtulfo.com"
    ),
  },
  "sen-tito-sotto": {
    overview:
      "Tumatanggap sa email ang Office of Sen. Tito Sotto ng mga hiling para sa Guarantee Letter (GL) para sa bayarin sa ospital, diagnostic test, at mga procedure. Magpadala ng malinaw na scan o litrato ng lahat ng limang karaniwang dokumento, kasama ang gumaganang contact details.",
    hospitalNote:
      "Tiyakin sa Billing o Social Service desk ng ospital na tumatanggap sila ng Guarantee Letter ng Senado.",
    channelSummary:
      "Ipadala ang kumpletong dokumento sa email na spao.sottomaip@gmail.com.",
    contacts: {
      "sotto-email": { label: "Opisyal na email para sa tulong", ...GL_EMAIL_CONTACT },
    },
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: buildEmailGlSteps("Office of Sen. Tito Sotto", "spao.sottomaip@gmail.com"),
  },
  "sen-win-gatchalian": {
    overview:
      "Tumatanggap sa email ang Office of Sen. Win Gatchalian ng mga hiling para sa Guarantee Letter para sa bayarin sa ospital, laboratoryo, at quotation ng gamutan. Kumpletuhin ang lahat ng limang karaniwang dokumento bago i-email ang hiling mo.",
    hospitalNote:
      "Itanong muna sa Billing Desk ng ospital kung tumatanggap sila ng Guarantee Letter ng Senado, at alamin ang eksaktong payee name.",
    channelSummary:
      "Ipadala ang kumpletong dokumento sa email na winassistancediv@gmail.com.",
    contacts: {
      "gatchalian-email": {
        label: "Opisyal na email para sa tulong",
        ...GL_EMAIL_CONTACT,
      },
    },
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: buildEmailGlSteps(
      "Office of Sen. Win Gatchalian",
      "winassistancediv@gmail.com"
    ),
  },
  "office-of-the-president": {
    overview:
      "Tumatanggap ang Presidential Action Center (PACE) sa ilalim ng Office of the President ng mga hiling ng tulong medikal na ipinadala sa koreo o courier tulad ng LBC. Ilagay ang malinaw na kopya ng lahat ng limang karaniwang dokumento sa selyadong sobre para sa Presidential Help Desk.",
    hospitalNote:
      "Tinatanggap sa mga ospital ng gobyerno at kalahok na pribadong ospital. Itanong sa Billing Desk ng ospital kung tumatanggap sila ng Guarantee Letter mula sa Office of the President / PACE.",
    channelSummary:
      "Ipadala sa koreo o courier (LBC) sa Presidential Help Desk / Presidential Action Center, Malacañang Complex, Manila.",
    contacts: {
      "pace-address": {
        label: "Address para sa koreo o courier (LBC)",
        helperText:
          "Isulat nang malinaw sa Request Letter ang gumaganang numero ng cellphone mo para makontak ka ng PACE.",
        copyLabel: "Kopyahin ang address",
      },
    },
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: [
      {
        title: "Alamin kung tumatanggap ang ospital ng Guarantee Letter ng PACE",
        description:
          "Tiyakin sa Billing Desk ng ospital na tumatanggap sila ng Guarantee Letter mula sa Office of the President / PACE, at isulat ang eksaktong payee name.",
      },
      {
        title: "Ipunin ang lahat ng 5 karaniwang dokumento",
        description:
          "Ihanda ang pirmadong Request Letter (may gumaganang numero ng cellphone), Medical Abstract/Certificate, Hospital Bill o Quotation, Barangay Certificate of Indigency, at mga Valid ID.",
      },
      {
        title: "Isulat nang malinaw ang address sa sobre",
        description:
          "Ipangalan ang pouch o sobre sa Presidential Help Desk / Presidential Action Center, Malacañang Complex, Manila, at isama ang return address at numero ng cellphone mo.",
      },
      {
        title: "Ipadala sa LBC o maaasahang courier at itago ang resibo",
        description:
          "Ipadala ang mga dokumento sa LBC o koreo, at itago ang tracking number para matiyak na nakarating ito sa Malacañang Complex.",
      },
      {
        title: "Ipakita ang Guarantee Letter sa billing ng ospital",
        description:
          "Kapag naaprubahan at nailabas na, ibigay ang Guarantee Letter sa billing o cashier desk ng ospital para maibawas sa bayarin mo.",
      },
    ],
  },
};

/** The program with its explanations in the chosen language. */
export function getLocalizedProgram(
  program: AssistanceProgram,
  language: Language
): AssistanceProgram {
  const text = language === "fil" ? FILIPINO_DETAILS[program.slug] : undefined;
  if (!text) {
    return program;
  }

  const { title, summary } = getProgramText(program, language);
  return {
    ...program,
    plainTitle: title,
    oneLineSummary: summary,
    overviewSummary: text.overview,
    hospitalEligibilityNote: text.hospitalNote,
    channelSummary: text.channelSummary,
    contacts: program.contacts.map((contact) => ({
      ...contact,
      ...text.contacts[contact.id],
    })),
    officialLinks: program.officialLinks.map((link) => ({
      ...link,
      ...text.links?.[link.url],
    })),
    requirements: program.requirements.map((item) => ({
      ...item,
      plainMeaning: text.requirements[item.id] ?? item.plainMeaning,
    })),
    steps: program.steps.map((step, index) => ({ ...step, ...text.steps[index] })),
  };
}
