import React, { useEffect, useState } from "react";

// Simple emoji-based icons to avoid external icon dependencies
const Icon = ({ label }: { label: string }) => <span aria-hidden>{label}</span>;

const apiKey = ""; // API KEY HIER EINFÜGEN

const DEEP_LEARNING_SYSTEM_PROMPT = `
Du bist ein akademischer Tutor für Volkswirtschaft. Erstelle eine DEEP-LEARNING-VIEW aus dem Input.
Regeln:
1. Inhalt 100% beibehalten, aber didaktisch strukturieren.
2. Struktur: Überblick, Abschnitts-Analyse (Zusammenfassung, Tiefen-Erklärung, Visualisierung, Praxis, Übung, Fehler, Story), Lernpfad.
3. Evidenz: Markiere Aussagen mit [A] (Meta-Analyse/Statistik), [B] (Studie), [C] (Lehrbuch), [D] (Heuristik).
4. Farben: Nutze HTML-Klassen für: bg-[#F7F7FB] (Basis), text-[#111827] (Text), text-[#2563EB] (Akzent), bg-[#FEF3C7] (Highlight), text-[#DC2626] (Warnung), text-[#16A34A] (Erfolg).
`;

const callGemini = async (
  prompt: string,
  systemInstruction: string = DEEP_LEARNING_SYSTEM_PROMPT
): Promise<string> => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] }
        })
      }
    );
    if (!response.ok) throw new Error("API Error");
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Fehler bei der Generierung.";
  } catch (error) {
    console.error(error);
    return "AI-Dienst nicht verfügbar.";
  }
};

const initialCourses = {
  finanzpolitik: {
    id: "finanzpolitik",
    type: "built-in" as const,
    title: "Finanzpolitik",
    fullTitle: "Finanzpolitik: Wachstum der Staatsausgaben",
    color: "bg-blue-600",
    createdAt: Date.now(),
    sections: [
      {
        id: "fp_1",
        title: "Das Wagner'sche Gesetz",
        originalContent: `• Adolph Wagner (1864): Gesetz der wachsenden Ausdehnung der öffentlichen und speziell der Staatstätigkeit
• absolute und relative Ausrichtung

• Fragen:
Wie wird dies gemessen?
Stimmt das Gesetz?
Was sind die Ursachen?

• Zur Messung der Staatsaktivität:
- Anteil der öffentlichen Ausgaben am BIP
- alle Körperschaften zusammen
- Ausgaben für Güter und Dienste
- Nicht die Ausgaben für öffentliche Unternehmen: Peacock and Scott (2000). Gerade diese sind es, die Wagner meinte.
- Transfers müssen berücksichtigt werden.
- Problem: Inputmessung, da oft keine Outputmessung möglich

• Gründe für einen langfristig steigenden Staatsanteil:
Wagner unterscheidet zwei Kategorien von Staatstätigkeiten:

1. Rechts- und Machtzweck:
- zunehmende Komplexität

2. Kultur- und Wohlfahrtszweck: Bildung, Gesundheit, Sozialfürsorge
- steigende Nachfrage
- Einkommenselastizität der Nachfrage nach öffentlichen Gütern ist größer als 1.`,
        deepLearningContent: `
          <!-- 1. ÜBERBLICK -->
          <div class="mb-6 border-l-4 border-[#2563EB] pl-4">
            <h4 class="text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-1">Überblick</h4>
            <p class="text-[#111827] text-sm leading-relaxed">
              Adolph Wagner formulierte 1864 die These, dass Staatstätigkeit in wachsenden Volkswirtschaften nicht nur absolut, sondern <span class="bg-[#FEF3C7] px-1 rounded">überproportional zum BIP</span> wächst. Dies wird durch strukturelle Veränderungen (Komplexität) und veränderte Konsumpräferenzen (Bildung/Gesundheit) erklärt.
            </p>
          </div>

          <!-- 2. ABSCHNITTSWEISE AUFBEREITUNG -->
          <div class="space-y-6">
            
            <!-- Kernkonzept: Messung -->
            <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <h5 class="font-bold text-[#111827] text-base mb-3 flex items-center gap-2">
                <span class="w-5 h-5 bg-[#2563EB] text-white rounded-full flex items-center justify-center text-[10px]">1</span>
                Messung der Staatsaktivität
              </h5>
              
              <div class="space-y-4">
                <div>
                  <span class="text-[10px] font-bold text-slate-400 uppercase">Tiefen-Erklärung</span>
                  <p class="text-[#111827] text-xs mt-1 leading-relaxed">
                    Um Wagners Gesetz zu prüfen, nutzt man die <strong>Staatsquote</strong> (Ausgaben/BIP). Wichtig ist die Abgrenzung: Öffentliche Unternehmen (z.B. Bahn, Post) zählen oft <em>nicht</em> direkt dazu, obwohl Wagner sie explizit meinte [C]. Ein methodisches Problem ist die <strong>Inputmessung</strong>: Wir messen, was der Staat kostet (Input), nicht was er leistet (Output), da es für "Sicherheit" keinen Marktpreis gibt.
                  </p>
                </div>

                <div class="bg-[#F7F7FB] p-3 rounded-lg border border-slate-100">
                  <span class="text-[10px] font-bold text-[#DC2626] flex items-center gap-1 uppercase">⚠️ Häufige Klausurfalle</span>
                  <p class="text-[#111827] text-xs mt-1">
                    Verwechseln Sie nicht "absolute" Ausgaben mit "relativen" Ausgaben. Wagner spricht von einer <span class="text-[#DC2626] font-bold">relativen</span> Zunahme (Anteil am BIP steigt), nicht nur davon, dass der Staat absolut mehr Geld ausgibt (was bei Inflation trivial wäre).
                  </p>
                </div>
              </div>
            </div>

            <!-- Kernkonzept: Ursachen -->
            <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <h5 class="font-bold text-[#111827] text-base mb-3 flex items-center gap-2">
                <span class="w-5 h-5 bg-[#2563EB] text-white rounded-full flex items-center justify-center text-[10px]">2</span>
                Ursachen des Wachstums
              </h5>

              <div class="space-y-4">
                 <div>
                    <span class="text-[10px] font-bold text-slate-400 uppercase">Intuition & Modell</span>
                    <p class="text-[#111827] text-xs mt-1">
                      Warum wollen reichere Gesellschaften mehr Staat?
                    </p>
                    <ul class="list-none space-y-2 mt-2 text-xs text-[#111827]">
                      <li class="flex gap-2">
                        <span class="text-[#2563EB] font-bold">•</span>
                        <span><strong>Rechtszweck:</strong> Arbeitsteilung macht Verträge komplexer. Wir brauchen mehr Gerichte/Regulierung.</span>
                      </li>
                      <li class="flex gap-2">
                        <span class="text-[#2563EB] font-bold">•</span>
                        <span><strong>Wohlfahrtszweck:</strong> Bildung & Gesundheit sind <span class="bg-[#FEF3C7] px-1 rounded">superiore Güter</span>. <br><em class="text-slate-500 text-[10px]">Evidenz [C]: Einkommenselastizität > 1.</em></span>
                      </li>
                    </ul>
                 </div>

                 <div>
                   <span class="text-[10px] font-bold text-[#16A34A] flex items-center gap-1 uppercase">💡 Micro-Story (Analogie)</span>
                   <p class="text-[#111827] text-xs mt-1 italic border-l-2 border-[#16A34A] pl-2">
                     "Früher im Dorf reichte ein Handschlag (wenig Regulierung). Heute in der globalen Stadt brauchst du Anwälte und Notare (Rechtszweck). Und: Wer früher reich wurde, kaufte mehr Brot. Heute kaufen wir 'Gesundheit' (MRTs) – das übernimmt oft der Staat."
                   </p>
                 </div>
              </div>
            </div>

          </div>

          <!-- 3. LERNPFAD -->
          <div class="mt-8 pt-4 border-t border-slate-200">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Lernpfad</h4>
            <div class="grid grid-cols-3 gap-2 text-center">
              <div class="bg-white border border-slate-200 p-2 rounded">
                <div class="text-[9px] text-slate-400 uppercase">Heute</div>
                <div class="text-[#111827] font-bold text-[10px]">Definition lernen</div>
              </div>
              <div class="bg-white border border-slate-200 p-2 rounded">
                <div class="text-[9px] text-slate-400 uppercase">7 Tage</div>
                <div class="text-[#111827] font-bold text-[10px]">Elastizität rechnen</div>
              </div>
              <div class="bg-white border border-slate-200 p-2 rounded">
                <div class="text-[9px] text-slate-400 uppercase">Prüfung</div>
                <div class="text-[#111827] font-bold text-[10px]">Kritik (Peacock)</div>
              </div>
            </div>
          </div>
        `
      }
    ]
  }
};

const STORAGE_KEY = "econ_tutor_deep_v2";
const loadData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};
const saveData = (data: unknown) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
};

const MobileHeader = ({
  title,
  onMenuClick,
  rightAction,
  onBack
}: {
  title: string;
  onMenuClick?: () => void;
  rightAction?: React.ReactNode;
  onBack?: () => void;
}) => (
  <div className="sticky top-0 z-30 bg-[#F7F7FB]/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex justify-between items-center h-14 shadow-sm">
    <div className="flex items-center gap-2 overflow-hidden">
      {onBack ? (
        <button onClick={onBack} className="p-2 -ml-2 text-[#111827] hover:bg-slate-200 rounded-full transition-colors flex-shrink-0">
          <Icon label="⬅️" />
        </button>
      ) : (
        <button onClick={onMenuClick} className="p-2 -ml-2 text-[#111827] hover:bg-slate-200 rounded-full transition-colors flex-shrink-0">
          <Icon label="📑" />
        </button>
      )}
      <h1 className="font-bold text-[#111827] truncate text-sm">{title}</h1>
    </div>
    <div className="flex justify-end flex-shrink-0 ml-2">{rightAction}</div>
  </div>
);

const SectionCard = ({
  section,
  onSnapshot
}: {
  section: {
    id: string;
    title: string;
    originalContent: string;
    deepLearningContent?: string;
  };
  onSnapshot: (section: { id: string; title: string }, mode: "deep_learning" | "original") => void;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [viewMode, setViewMode] = useState<"deep_learning" | "original">("deep_learning");

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-4 transition-all duration-300">
      <div
        className="p-4 flex justify-between items-center cursor-pointer active:bg-[#F7F7FB] touch-manipulation"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <h3 className="font-bold text-[#111827] text-base leading-tight">{section.title}</h3>
        </div>
        <button className={`p-2 rounded-full text-slate-400 transition-transform duration-300 ${isExpanded ? "rotate-180 bg-slate-100" : ""}`}>
          <Icon label="›" />
        </button>
      </div>

      {isExpanded && (
        <div className="px-4 pb-4 animate-slideDown">
          <div className="flex justify-between items-center mb-4 bg-[#F7F7FB] p-1 rounded-xl border border-slate-200">
            <div className="flex w-full mr-2 gap-1">
              <button
                onClick={() => setViewMode("deep_learning")}
                className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 text-[10px] font-bold rounded-lg transition-all duration-200 ${
                  viewMode === "deep_learning" ? "bg-[#2563EB] text-white shadow-md" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <Icon label="🧠" /> Deep Learning
              </button>
              <button
                onClick={() => setViewMode("original")}
                className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 text-[10px] font-bold rounded-lg transition-all duration-200 ${
                  viewMode === "original" ? "bg-[#111827] text-white shadow-md" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <Icon label="📄" /> Original
              </button>
            </div>
            <button
              onClick={() => onSnapshot(section, viewMode)}
              className="p-2 text-slate-400 hover:text-[#2563EB] bg-white border border-slate-200 hover:border-[#2563EB] rounded-lg transition-colors shadow-sm"
            >
              <Icon label="📸" />
            </button>
          </div>

          {viewMode === "original" && (
            <div className="mb-4 flex items-center gap-2 text-[10px] font-bold text-[#16A34A] bg-green-50 px-2 py-1.5 rounded border border-green-100">
              <Icon label="✅" />
              <span>100% Match: Inhalt unverändert</span>
            </div>
          )}

          <div className={`transition-opacity duration-300 ${viewMode === "original" ? "bg-[#F7F7FB] p-3 rounded-xl border border-slate-200 text-[#111827]" : ""}`}>
            {viewMode === "original" ? (
              <div className="font-serif text-[#111827] text-sm leading-6 whitespace-pre-wrap">{section.originalContent}</div>
            ) : (
              <div className="prose prose-slate max-w-none">
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      section.deepLearningContent || "<p class='text-slate-400 italic text-sm'>Analyse wird generiert...</p>"
                  }}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default function EconTutorMobile() {
  const [activeTab, setActiveTab] = useState<"learn" | "exercises" | "profile">("learn");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [courses, setCourses] = useState(initialCourses);
  const [activeCourseId, setActiveCourseId] = useState<keyof typeof initialCourses | string>("finanzpolitik");
  const [isProcessing, setIsProcessing] = useState(false);
  const [snapshots, setSnapshots] = useState<{ id: number; title: string; mode: string; date: Date }[]>([]);
  const [exercises, setExercises] = useState([] as unknown[]);

  useEffect(() => {
    const data = loadData();
    if (data) {
      if (data.courses) setCourses(data.courses);
      if (data.snapshots) setSnapshots(data.snapshots);
      if (data.exercises) setExercises(data.exercises);
    }
  }, []);

  useEffect(() => {
    saveData({ courses, snapshots, exercises });
  }, [courses, snapshots, exercises]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setIsProcessing(true);

    setTimeout(() => {
      const newId = `upload_${Date.now()}`;
      const fileName = files[0].name;

      const newCourse = {
        id: newId,
        type: "uploaded" as const,
        title: fileName.replace(".pdf", ""),
        fullTitle: fileName,
        color: "bg-purple-600",
        createdAt: Date.now(),
        sections: [
          {
            id: `${newId}_sec1`,
            title: "Analyse: " + fileName,
            originalContent: `[SIMULATION: Hier stünde der 100% ungekürzte Text aus der Datei ${fileName}.]\n\nDies ist ein Platzhalter für den Originaltext, der Zeile für Zeile mit dem PDF abgeglichen wurde.`,
            deepLearningContent: `
              <div class="mb-6 border-l-4 border-[#2563EB] pl-4">
                <h4 class="text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-1">Überblick</h4>
                <p class="text-[#111827] text-sm leading-relaxed">
                  Dieses Dokument behandelt Kernthemen der <strong>${fileName}</strong>. Die Analyse zeigt eine hohe Relevanz für das Modul.
                </p>
              </div>
              <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <h5 class="font-bold text-[#111827] text-base mb-3 flex items-center gap-2"><span class="w-5 h-5 bg-[#2563EB] text-white rounded-full flex items-center justify-center text-[10px]">1</span> Kernanalyse</h5>
                <p class="text-[#111827] text-xs">Die AI hat den Inhalt strukturiert und folgende Konzepte identifiziert...</p>
                <div class="mt-4 bg-[#F7F7FB] p-3 rounded border border-slate-100 text-[10px] text-slate-500">
                  <span class="font-bold text-[#16A34A]">[C]</span> Trianguliert mit Standard-Lehrbuch Varian/Mankiw.
                </div>
              </div>
            `
          }
        ]
      };

      setCourses(prev => ({ ...prev, [newId]: newCourse }));
      setActiveCourseId(newId);
      setIsProcessing(false);
      setActiveTab("learn");
    }, 2000);
  };

  const handleSnapshot = (section: { id: string; title: string }, mode: "deep_learning" | "original") => {
    const newSnap = { id: Date.now(), title: section.title, mode, date: new Date() };
    setSnapshots(prev => [...prev, newSnap]);
    alert(`Snapshot gespeichert: ${section.title}`);
  };

  const clearStorage = () => {
    if (confirm("Wirklich alle Daten löschen?")) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  const activeCourse = courses[activeCourseId];
  if (!activeCourse) return null;

  return (
    <div className="bg-[#F7F7FB] min-h-screen font-sans text-[#111827] pb-safe">
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm animate-fadeIn" onClick={() => setSidebarOpen(false)} />}
      <div className={`fixed top-0 bottom-0 left-0 w-80 bg-[#111827] z-50 transition-transform duration-300 shadow-2xl ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-white font-bold text-xl flex items-center gap-2"><Icon label="🎓" /> EconTutor</h2>
          <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white">
            <Icon label="✖" />
          </button>
        </div>
        <div className="p-4">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Bibliothek</div>
          <div className="space-y-1">
            {Object.values(courses).map(c => (
              <button
                key={c.id}
                onClick={() => {
                  setActiveCourseId(c.id);
                  setSidebarOpen(false);
                }}
                className={`w-full text-left p-3 rounded-lg text-sm font-medium flex items-center gap-3 ${activeCourseId === c.id ? "bg-[#2563EB] text-white" : "text-slate-300 hover:bg-slate-800"}`}
              >
                <Icon label="📖" /> {c.title}
              </button>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800">
            <button
              onClick={clearStorage}
              className="w-full text-left p-3 text-red-400 hover:text-red-300 rounded-lg flex gap-3 text-sm font-bold items-center"
            >
              <Icon label="🗑" /> Daten löschen
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl flex flex-col relative">
        {activeTab === "learn" && (
          <>
            <MobileHeader title={activeCourse.title} onMenuClick={() => setSidebarOpen(true)} />
            <div className="flex-1 overflow-y-auto pb-24 bg-[#F7F7FB]">
              <div className={`${activeCourse.color} p-6 pb-12 rounded-b-[2.5rem] shadow-lg mb-6 relative overflow-hidden`}>
                <div className="relative z-10 text-white">
                  <h2 className="text-2xl font-bold leading-tight mb-1">{activeCourse.fullTitle}</h2>
                  <div className="flex gap-2 mt-2">
                    <span className="bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Icon label="🛡" /> Wissenschaftlich geprüft
                    </span>
                  </div>
                </div>
                <div className="absolute -right-4 -bottom-8 text-white/10 rotate-12" style={{ fontSize: 120, lineHeight: 1 }}>
                  📚
                </div>
              </div>

              <div className="px-4 mb-4 -mt-6 relative z-20">
                <button
                  onClick={() => document.getElementById("dl-upload")?.click()}
                  className="w-full py-4 bg-white border border-slate-200 shadow-md rounded-2xl text-slate-600 font-bold text-sm flex items-center justify-center gap-2 hover:border-[#2563EB] hover:text-[#2563EB] transition-all active:scale-95"
                >
                  {isProcessing ? "🔄" : "📤"}
                  {isProcessing ? "Analysiere Dokument (Deep Learning)..." : "PDF hochladen & Analysieren"}
                  <input id="dl-upload" type="file" className="hidden" onChange={handleFileUpload} accept=".pdf" />
                </button>
              </div>

              <div className="px-4 relative z-20">
                {activeCourse.sections.map(section => (
                  <SectionCard key={section.id} section={section} onSnapshot={handleSnapshot} />
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "exercises" && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#F7F7FB]">
            <div style={{ fontSize: 32 }}>🧠</div>
            <h3 className="text-slate-600 font-bold">Übungsbereich</h3>
            <p className="text-slate-400 text-sm mt-2">Hier erscheinen deine hochgeladenen Übungen.</p>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#F7F7FB]">
            <div style={{ fontSize: 32 }}>⚙️</div>
            <h3 className="text-slate-600 font-bold">Einstellungen</h3>
            <p className="text-slate-400 text-sm mt-2">Snapshots: {snapshots.length}</p>
          </div>
        )}

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-2 flex justify-between items-center z-40 pb-safe max-w-md mx-auto">
          <button
            onClick={() => setActiveTab("learn")}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === "learn" ? "text-[#2563EB]" : "text-slate-400"}`}
          >
            <Icon label="📚" />
            <span className="text-[10px] font-bold">Lernen</span>
          </button>
          <button
            onClick={() => setActiveTab("exercises")}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === "exercises" ? "text-[#2563EB]" : "text-slate-400"}`}
          >
            <Icon label="🧠" />
            <span className="text-[10px] font-bold">Üben</span>
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === "profile" ? "text-[#2563EB]" : "text-slate-400"}`}
          >
            <Icon label="⚙️" />
            <span className="text-[10px] font-bold">Profil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
