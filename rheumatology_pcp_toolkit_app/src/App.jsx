import React from "react";

const sleCriteria = [
  "Malar rash",
  "Discoid rash",
  "Photosensitivity",
  "Oral or nasopharyngeal ulcers",
  "Non-erosive arthritis",
  "Serositis",
  "Renal disorder",
  "Neurologic disorder",
  "Hematologic disorder",
  "Immunologic disorder",
  "Positive ANA"
];

const raCriteria = [
  "Inflammatory joint pain > 6 weeks",
  "Morning stiffness > 30 minutes",
  "Symmetrical small-joint swelling",
  "MCP/PIP/wrist involvement",
  "Elevated ESR/CRP (if available)",
  "Functional difficulty using hands",
  "Progressive swelling/tenderness despite NSAIDs",
  "Systemic features suggesting inflammatory disease",
];

const languages = {
  en: {
    title: "Rheumatology PCP Toolkit",
    sub: "SLE classifier, RA screening, referral alerts, and export for audit/research",
    patientId: "Patient ID",
    patientName: "Patient Name (optional)",
    date: "Date",
    clinician: "Clinician / Facility",
    modeSLE: "SLE ACR 1987",
    modeRA: "RA Early Screening",
    yes: "Yes",
    no: "No",
    reset: "Reset",
    print: "Print / Save PDF",
    export: "Export CSV",
    referral: "Referral Advice",
    summary: "Summary",
    result: "Result",
    score: "Score",
    classify: "Meets classification threshold (≥4/11). Refer to rheumatology.",
    notClassify: "Does not meet SLE classification threshold yet. Use clinical judgement and refer if suspicion remains high.",
    raUrgent: "Likely inflammatory arthritis. Refer early to rheumatology / internal medicine.",
    raRoutine: "Monitor closely. If symptoms persist or worsen, refer early.",
    danger: "Red flags",
    redflags: [
      "Reduced urine output / heavy proteinuria",
      "Seizures / psychosis / focal neurologic symptoms",
      "Severe chest pain / dyspnea / suspected serositis",
      "Severe anemia / thrombocytopenia / bleeding",
      "Rapidly progressive joint swelling or functional loss"
    ],
    notes: "Classification tools support structured assessment; they do not replace full clinical diagnosis.",
    gs1: "Google Sheets / Research Export",
    gs2: "Export CSV from this app and upload to your study sheet. For live syncing, connect a Google Apps Script web app URL in the source code README.",
    install: "Offline use",
    install2: "Open the deployed link on a phone, then use 'Add to Home Screen'. The app includes a basic service worker for repeat offline opening."
  },
  ha: {
    title: "Kayan Aikin PCP na Rheumatology",
    sub: "Na'urar tantance SLE, RA, gaggawar tura mara lafiya, da fitar da bayanai don bincike",
    patientId: "Lambar Mara Lafiya",
    patientName: "Sunan Mara Lafiya (na zaɓi)",
    date: "Kwanan wata",
    clinician: "Likita / Asibiti",
    modeSLE: "SLE ACR 1987",
    modeRA: "Binciken Farko na RA",
    yes: "Eh",
    no: "A'a",
    reset: "Sake farawa",
    print: "Buga / Ajiye PDF",
    export: "Fitar da CSV",
    referral: "Shawarar Tura Mara Lafiya",
    summary: "Takaitawa",
    result: "Sakamako",
    score: "Maki",
    classify: "Ya cika sharuddan rarrabuwa (≥4/11). A tura zuwa sashen rheumatology.",
    notClassify: "Bai kai sharuddan rarrabuwar SLE ba tukuna. A yi amfani da ƙwararren hukunci kuma a tura idan har ana zargi sosai.",
    raUrgent: "Akwai yiwuwar inflammatory arthritis. A tura da wuri zuwa rheumatology / internal medicine.",
    raRoutine: "A sa ido sosai. Idan alamomi suka ci gaba ko suka tsananta, a tura da wuri.",
    danger: "Alamomin haɗari",
    redflags: [
      "Raguwar fitsari / yawan protein a fitsari",
      "Farfadiya / rikicewar hankali / matsalar jijiyoyi",
      "Matsanancin ciwon kirji / wahalar numfashi / serositis",
      "Matsanancin rashin jini / thrombocytopenia / zubar jini",
      "Saurin kumburin gabobi ko rasa aiki"
    ],
    notes: "Wannan kayan aiki na taimaka wa tantancewa ne; ba ya maye gurbin cikakken ganewar likita.",
    gs1: "Fitar da bayanai don bincike",
    gs2: "A fitar da CSV daga wannan manhaja sannan a ɗora a takardar binciken ku. Don haɗawa kai tsaye da Google Sheets, a yi amfani da Google Apps Script kamar yadda README ya bayyana.",
    install: "Amfani ba tare da intanet ba",
    install2: "A buɗe link ɗin da aka deploy a waya sannan a yi 'Add to Home Screen'."
  }
};

function todayValue() {
  return new Date().toISOString().slice(0, 10);
}

function csvEscape(value) {
  const s = String(value ?? "");
  return /[,"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export default function App() {
  const [lang, setLang] = React.useState("en");
  const [mode, setMode] = React.useState("sle");
  const [patientId, setPatientId] = React.useState("");
  const [patientName, setPatientName] = React.useState("");
  const [date, setDate] = React.useState(todayValue());
  const [clinician, setClinician] = React.useState("");
  const [sle, setSle] = React.useState(Array(sleCriteria.length).fill(null));
  const [ra, setRa] = React.useState(Array(raCriteria.length).fill(null));

  const L = languages[lang];
  const answers = mode === "sle" ? sle : ra;
  const setAnswers = mode === "sle" ? setSle : setRa;
  const criteria = mode === "sle" ? sleCriteria : raCriteria;
  const yesCount = answers.filter(v => v === true).length;
  const completed = answers.filter(v => v !== null).length;

  const advice = mode === "sle"
    ? (yesCount >= 4 ? L.classify : L.notClassify)
    : (yesCount >= 4 ? L.raUrgent : L.raRoutine);

  const handleAnswer = (idx, val) => {
    const copy = [...answers];
    copy[idx] = val;
    setAnswers(copy);
  };

  const resetCurrent = () => {
    if (mode === "sle") setSle(Array(sleCriteria.length).fill(null));
    if (mode === "ra") setRa(Array(raCriteria.length).fill(null));
  };

  const buildSummary = () => {
    const lines = [];
    lines.push(`Tool: ${mode === "sle" ? "SLE ACR 1987" : "RA Early Screening"}`);
    lines.push(`Patient ID: ${patientId}`);
    lines.push(`Patient Name: ${patientName}`);
    lines.push(`Date: ${date}`);
    lines.push(`Clinician/Facility: ${clinician}`);
    lines.push(`Score: ${yesCount}/${criteria.length}`);
    lines.push(`Advice: ${advice}`);
    lines.push("");
    criteria.forEach((c, i) => {
      lines.push(`${i + 1}. ${c}: ${answers[i] === true ? "Yes" : answers[i] === false ? "No" : "Not answered"}`);
    });
    return lines.join("\n");
  };

  const exportCsv = () => {
    const headers = [
      "tool","patient_id","patient_name","date","clinician_facility","score","advice",
      ...criteria.map((c, i) => `item_${i+1}_${c.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`)
    ];
    const row = [
      mode === "sle" ? "SLE_ACR_1987" : "RA_SCREENING",
      patientId,
      patientName,
      date,
      clinician,
      yesCount,
      advice,
      ...answers.map(v => v === true ? "Yes" : v === false ? "No" : "")
    ];
    const csv = headers.map(csvEscape).join(",") + "\n" + row.map(csvEscape).join(",");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${mode}_${patientId || "patient"}_${date}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const printSummary = () => {
    const popup = window.open("", "_blank");
    if (!popup) return;
    popup.document.write(`
      <html>
        <head><title>Rheumatology Summary</title></head>
        <body style="font-family: Arial, sans-serif; padding: 24px; white-space: pre-wrap;">
          <h2>Rheumatology PCP Toolkit Summary</h2>
          <pre style="font-family: Arial, sans-serif; white-space: pre-wrap;">${buildSummary()}</pre>
        </body>
      </html>
    `);
    popup.document.close();
    popup.focus();
    popup.print();
  };

  return (
    <div className="app-shell">
      <header className="top-card">
        <div>
          <h1>{L.title}</h1>
          <p>{L.sub}</p>
        </div>
        <div className="top-actions">
          <button onClick={() => setLang(lang === "en" ? "ha" : "en")} className="secondary-btn">
            {lang === "en" ? "Hausa" : "English"}
          </button>
        </div>
      </header>

      <section className="meta-card">
        <div className="grid">
          <label>
            <span>{L.patientId}</span>
            <input value={patientId} onChange={e => setPatientId(e.target.value)} />
          </label>
          <label>
            <span>{L.patientName}</span>
            <input value={patientName} onChange={e => setPatientName(e.target.value)} />
          </label>
          <label>
            <span>{L.date}</span>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </label>
          <label>
            <span>{L.clinician}</span>
            <input value={clinician} onChange={e => setClinician(e.target.value)} />
          </label>
        </div>
      </section>

      <section className="tab-row">
        <button className={mode === "sle" ? "tab active" : "tab"} onClick={() => setMode("sle")}>{L.modeSLE}</button>
        <button className={mode === "ra" ? "tab active" : "tab"} onClick={() => setMode("ra")}>{L.modeRA}</button>
      </section>

      <section className="summary-grid">
        <div className="mini-card">
          <div className="label">{L.score}</div>
          <div className="value">{yesCount}/{criteria.length}</div>
        </div>
        <div className="mini-card">
          <div className="label">Completed</div>
          <div className="value">{completed}/{criteria.length}</div>
        </div>
        <div className="mini-card wide">
          <div className="label">{L.referral}</div>
          <div className="advice">{advice}</div>
        </div>
      </section>

      <section className="criteria-list">
        {criteria.map((item, i) => (
          <div key={i} className="criterion-card">
            <div className="criterion-title">{i + 1}. {item}</div>
            <div className="btn-row">
              <button
                className={answers[i] === true ? "yes active-yes" : "yes"}
                onClick={() => handleAnswer(i, true)}
              >
                {L.yes}
              </button>
              <button
                className={answers[i] === false ? "no active-no" : "no"}
                onClick={() => handleAnswer(i, false)}
              >
                {L.no}
              </button>
            </div>
          </div>
        ))}
      </section>

      <section className="action-row">
        <button onClick={resetCurrent} className="dark-btn">{L.reset}</button>
        <button onClick={printSummary} className="primary-btn">{L.print}</button>
        <button onClick={exportCsv} className="primary-btn">{L.export}</button>
      </section>

      <section className="info-card">
        <h3>{L.danger}</h3>
        <ul>
          {L.redflags.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
      </section>

      <section className="info-card">
        <h3>{L.gs1}</h3>
        <p>{L.gs2}</p>
      </section>

      <section className="info-card">
        <h3>{L.install}</h3>
        <p>{L.install2}</p>
      </section>

      <section className="footer-note">
        {L.notes}
      </section>
    </div>
  );
}
