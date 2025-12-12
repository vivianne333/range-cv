import { useEffect, useMemo, useState } from "react";
import { CVState, Experience, Theme, Evidence, Id, Tag } from "../types";
import { initialState } from "../store/defaults";
import { loadState, resetState, saveState } from "../utils/storage";
import { migrate } from "../store/migrate";
import { newId } from "../utils/ids";
import { computeAchievements, computeProgress } from "../store/logic";
import { toMarkdown, downloadText } from "../utils/markdown";

type Tab = "Level0"|"Level1"|"Level2"|"Level3"|"Level4"|"Level5"|"Level6"|"Level7"|"Level8"|"Bonus"|"Quick";
const ALL_TABS: [Tab, string][] = [
  ["Level0","L0 Mindset"],["Level1","L1 Inventar"],["Level2","L2 Themen"],["Level3","L3 Top-5"],
  ["Level4","L4 Beschr."],["Level5","L5 Belege"],["Level6","L6 Format"],["Level7","L7 Feedback"],
  ["Level8","L8 Final"],["Bonus","Bonus"],["Quick","Quick-Start"]
];

const useCV = () => {
  const [state, setState] = useState<CVState>(() => {
    const saved = loadState();
    return saved ? migrate(saved) : initialState();
  });
  useEffect(() => { saveState(state); }, [state]);
  const progress = useMemo(()=>computeProgress(state),[state]);
  const achievements = useMemo(()=>computeAchievements(state),[state]);
  return { state, setState, progress, achievements };
};

const Section = (props: {title:string; subtitle?:string; right?:React.ReactNode; children:React.ReactNode}) => (
  <div className="panel">
    <div className="row" style={{justifyContent:"space-between"}}>
      <div>
        <h3 className="h">{props.title}</h3>
        {props.subtitle && <div className="small">{props.subtitle}</div>}
      </div>
      {props.right}
    </div>
    <div style={{marginTop:12}}>{props.children}</div>
  </div>
);
const Stepper = ({active, set}:{active:Tab; set:(t:Tab)=>void}) => (
  <div className="stepper">
    {ALL_TABS.map(([k,label])=>(
      <button key={k} className={`step ${active===k?"active":""}`} onClick={()=>set(k)}>{label}</button>
    ))}
  </div>
);

// util: reorder by id (dragged placed before target)
function reorderById<T extends {id: Id}>(arr: T[], draggedId: Id, targetId: Id): T[] {
  if (draggedId === targetId) return arr;
  const draggedIdx = arr.findIndex(x => x.id === draggedId);
  const targetIdx = arr.findIndex(x => x.id === targetId);
  if (draggedIdx < 0 || targetIdx < 0) return arr;
  const copy = arr.slice();
  const [dragged] = copy.splice(draggedIdx, 1);
  copy.splice(targetIdx, 0, dragged);
  return copy;
}

export default function App(){
  const { state, setState, progress, achievements } = useCV();
  const [tab, setTab] = useState<Tab>("Level0");

  const onExport = () => downloadText("range-cv.json", JSON.stringify(state, null, 2));
  const onImport = async (f: File) => {
    const text = await f.text();
    try { const json = JSON.parse(text); setState(migrate(json)); }
    catch { alert("Ungültige Datei"); }
  };
  const onExportMarkdown = () => downloadText("range-cv.md", toMarkdown(state));
  const insertExamples = () => {
    const exps: Experience[] = [
      { id:newId(), title:"Türsteher/Event-Security", org:"Räng, Freiburg", timeframe:"2023-2025", categories:[], tagIds:[], notes:"" },
      { id:newId(), title:"Instagram Content Creation", org:"eigener Account", timeframe:"2024-2025", categories:[], tagIds:[], notes:"" },
      { id:newId(), title:"Online-Marketing-Zertifikat", org:"OneCareer GmbH", timeframe:"2024-2025", categories:[], tagIds:[], notes:"" },
      { id:newId(), title:"Flat-Lay-Fotografie", org:"privat/Content", timeframe:"2024-2025", categories:[], tagIds:[], notes:"" },
      { id:newId(), title:"E-Bike Pendeln + Routenplanung", org:"täglich", timeframe:"2023-2025", categories:[], tagIds:[], notes:"" }
    ];
    const more = Array.from({length:10}).map((_,i)=>({ id:newId(), title:`Weitere Erfahrung ${i+1}`, categories:[], tagIds:[], notes:"" } as Experience));
    setState(s => ({...s, experiences:[...s.experiences, ...exps, ...more]}));
  };

  return (
    <div className="container">
      <div className="header">
        <div className="row">
          <h2 className="h">🎮 RANGE-CV LEVEL-SYSTEM</h2>
          <span className="small">Alle Eingaben werden lokal gespeichert.</span>
        </div>
        <div className="row">
          <button className="btn" onClick={()=>setState(s=>({...s, quickStart: !s.quickStart}))}>
            {state.quickStart ? "Quick-Start AUS" : "Quick-Start AN"}
          </button>
          <button className="btn accent" onClick={onExportMarkdown}>Export Markdown</button>
          <button className="btn" onClick={onExport}>Export JSON</button>
          <label className="btn"><input type="file" accept="application/json" style={{display:"none"}}
            onChange={e=>{const f=e.target.files?.[0]; if (f) onImport(f);}}/>Import</label>
          <button className="btn warn" onClick={insertExamples}>Beispiel-Daten</button>
          <button className="btn danger" onClick={() => { resetState(); setState(initialState()); }}>Reset</button>
        </div>
      </div>

      <div className="panel">
        <div className="kpi">
          <div className="box">Fortschritt: {Object.values(progress).filter(Boolean).length}/9 Levels</div>
          <div className="box">Quick-Start: {state.quickStart ? "✅" : "❌"}</div>
          <div className="box">Format: {state.formatChoice ?? "-"}</div>
        </div>
        <div className="badges" style={{marginTop:8}}>
          {achievements.map(b => <span key={b} className="badge done">🏆 {b}</span>)}
        </div>
      </div>

      <Stepper active={tab} set={setTab}/>

      {tab==="Level0" && <Level0 state={state} setState={setState}/>}
      {tab==="Level1" && <Level1 state={state} setState={setState}/>}
      {tab==="Level2" && <Level2 state={state} setState={setState}/>}
      {tab==="Level3" && <Level3 state={state} setState={setState}/>}
      {tab==="Level4" && <Level4 state={state} setState={setState}/>}
      {tab==="Level5" && <Level5 state={state} setState={setState}/>}
      {tab==="Level6" && <Level6 state={state} setState={setState}/>}
      {tab==="Level7" && <Level7 state={state} setState={setState}/>}
      {tab==="Level8" && <Level8 state={state} setState={setState}/>}
      {tab==="Bonus" && <Bonus/>}
      {tab==="Quick" && <QuickStart/>}
    </div>
  );
}

// ---------- Helper UI ----------
function TagChip({tag, checked, onToggle}:{tag:Tag; checked?:boolean; onToggle?:()=>void}){
  return (
    <label className="tag-colored" style={{borderColor: tag.color, color: tag.color}}>
      <span className="tag-dot" style={{backgroundColor: tag.color}}/>
      {tag.name}
      {onToggle && <input type="checkbox" style={{marginLeft:6}} checked={!!checked} onChange={onToggle}/>}
    </label>
  );
}

// ---------- Level Components ----------
function Level0({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  return (
    <Section title="LEVEL 0: Tutorial & Mindset-Shift" subtitle="Wähle die Aussage, die dich am besten beschreibt.">
      <div className="list">
        {[1,2,3].map(n=>(
          <label key={n} className="item" style={{justifyContent:"flex-start",gap:12}}>
            <input type="radio" name="l0" checked={state.level0Choice===n} onChange={()=>setState(s=>({...s, level0Choice:n as 1|2|3}))}/>
            <span>
              {n===1 && '❌ "Ich habe zu viele Interessen – ich muss mich endlich fokussieren"'}
              {n===2 && '✅ "Ich habe breite Erfahrung – das ist wertvoll in komplexen Jobs"'}
              {n===3 && '🤔 "Ich weiß nicht, ob meine Vielseitigkeit Stärke oder Schwäche ist"'}
            </span>
          </label>
        ))}
      </div>
      <hr/>
      <div className="small">Level-Up: Verstanden, dass Vielseitigkeit eine Marktlücke füllt.</div>
    </Section>
  );
}

function Level1({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  const [search, setSearch] = useState("");
  const [dragId, setDragId] = useState<Id | null>(null);
  const [tagFilter, setTagFilter] = useState<Id[]>([]);

  const add = () => setState(s=>({...s, experiences:[...s.experiences,{id:newId(),title:"",org:"",timeframe:"",categories:[],tagIds:[],notes:""}]}));
  const update = (id:Id, patch:Partial<Experience>) => setState(s=>({...s, experiences: s.experiences.map(e=>e.id===id?{...e,...patch}:e)}));
  const remove = (id:Id) => setState(s=>({...s, experiences: s.experiences.filter(e=>e.id!==id), themes: s.themes.map(t=>({...t,assignedExperienceIds:t.assignedExperienceIds.filter(x=>x!==id)})) }));
  const toggleTag = (expId:Id, tagId:Id) => setState(s=>({...s, experiences: s.experiences.map(e=>{
    if (e.id!==expId) return e;
    const curr = e.tagIds ?? [];
    return {...e, tagIds: curr.includes(tagId) ? curr.filter(x=>x!==tagId) : [...curr, tagId]};
  })}));

  const filtered = state.experiences.filter(e=>{
    const q = search.trim().toLowerCase();
    const passText = !q || [e.title,e.org,e.timeframe,e.notes].some(v=>v?.toLowerCase().includes(q));
    const passTags = tagFilter.length===0 || (e.tagIds ?? []).some(id=>tagFilter.includes(id));
    return passText && passTags;
  });

  const dndEnabled = search.trim().length === 0 && tagFilter.length===0;

  const addTag = () => setState(s=>({...s, tags:[...s.tags, {id:newId(), name:"Neuer Tag", color:"#22c55e"}]}));
  const updateTag = (id:Id, patch:Partial<Tag>) => setState(s=>({...s, tags: s.tags.map(t=>t.id===id?{...t,...patch}:t)}));
  const deleteTag = (id:Id) => setState(s=>({
    ...s,
    tags: s.tags.filter(t=>t.id!==id),
    experiences: s.experiences.map(e=>({...e, tagIds:(e.tagIds??[]).filter(tid=>tid!==id)}))
  }));

  return (
    <Section
      title="LEVEL 1: Erfahrungs-Inventar"
      subtitle={`Ziel: mind. ${state.quickStart?10:15} Einträge`}
      right={<span className="small">{state.experiences.length} Einträge</span>}
    >
      <div className="grid cols-2">
        <div>
          <div className="row" style={{justifyContent:"space-between"}}>
            <button className="btn primary" onClick={add}>+ Erfahrung</button>
            <input className="input" style={{maxWidth:280}} placeholder="Suchen (Titel/Org/…)" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>

          <div className="row" style={{marginTop:8, flexWrap:"wrap"}}>
            {state.tags.map(tag=>{
              const active = tagFilter.includes(tag.id);
              return (
                <span key={tag.id} onClick={()=>{
                  setTagFilter(p => active ? p.filter(x=>x!==tag.id) : [...p, tag.id]);
                }}>
                  <TagChip tag={tag}/>
                </span>
              );
            })}
            {tagFilter.length>0 && <span className="small">Filter aktiv: {filtered.length}/{state.experiences.length}</span>}
          </div>

          {!dndEnabled && <div className="small" style={{marginTop:6}}>Hinweis: Drag-&-Drop ist bei aktivem Filter deaktiviert.</div>}
          <div className="list" style={{marginTop:8}}>
            {filtered.map(e=>(
              <div key={e.id}
                className={`item ${dragId===e.id?"dragging":""}`}
                draggable={dndEnabled}
                onDragStart={(ev)=>{ setDragId(e.id); ev.dataTransfer.setData("text/plain", e.id); }}
                onDragOver={(ev)=>{ if(dndEnabled) ev.preventDefault(); }}
                onDrop={(ev)=>{ 
                  if (!dndEnabled) return;
                  const fromId = ev.dataTransfer.getData("text/plain") as Id;
                  setState(s=>({...s, experiences: reorderById(s.experiences, fromId, e.id)}));
                  setDragId(null);
                }}
                onDragEnd={()=>setDragId(null)}
              >
                <div style={{display:"flex",gap:8,alignItems:"center",flex:1}}>
                  <span className="handle">↕</span>
                  <div style={{flex:1}}>
                    <input className="input" placeholder="Titel (z.B. Türsteher/Event-Security)" value={e.title} onChange={ev=>update(e.id,{title:ev.target.value})}/>
                    <div className="row" style={{marginTop:8}}>
                      <input className="input" placeholder="Organisation" value={e.org??""} onChange={ev=>update(e.id,{org:ev.target.value})}/>
                      <input className="input" placeholder="Zeitraum" value={e.timeframe??""} onChange={ev=>update(e.id,{timeframe:ev.target.value})}/>
                    </div>
                    <textarea className="textarea" placeholder="Notizen (optional)" value={e.notes??""} onChange={ev=>update(e.id,{notes:ev.target.value})} style={{marginTop:8}}/>
                    <div className="row" style={{marginTop:8, flexWrap:"wrap"}}>
                      {state.tags.map(tag=>{
                        const checked = (e.tagIds ?? []).includes(tag.id);
                        return <TagChip key={tag.id} tag={tag} checked={checked} onToggle={()=>toggleTag(e.id, tag.id)}/>;
                      })}
                    </div>
                  </div>
                </div>
                <button className="btn danger" onClick={()=>remove(e.id)}>Löschen</button>
              </div>
            ))}
          </div>
          <hr/><div className="small">Tipp: Tags helfen dir beim Segmentieren (z. B. Job/Projekt/Lernen).</div>
        </div>

        <div>
          <Section title="Tag-Manager" subtitle="Eigene Farb-Tags verwalten">
            <div className="row" style={{justifyContent:"space-between"}}>
              <button className="btn primary" onClick={addTag}>+ Tag</button>
              <span className="small">{state.tags.length} Tags</span>
            </div>
            <div className="list" style={{marginTop:8}}>
              {state.tags.map(tag=>(
                <div key={tag.id} className="item" style={{alignItems:"center"}}>
                  <div className="row" style={{flex:1}}>
                    <input className="input" style={{maxWidth:240}} value={tag.name} onChange={e=>updateTag(tag.id,{name:e.target.value})}/>
                    <input className="input" type="color" style={{width:60,padding:4}} value={tag.color} onChange={e=>updateTag(tag.id,{color:e.target.value})}/>
                    <TagChip tag={tag}/>
                  </div>
                  <button className="btn danger" onClick={()=>deleteTag(tag.id)}>Entf.</button>
                </div>
              ))}
            </div>
            <div className="small" style={{marginTop:8}}>Löschen entfernt die Zuweisung aus allen Erfahrungen.</div>
          </Section>
        </div>
      </div>
    </Section>
  );
}

function Level2({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  const [themeSearch, setThemeSearch] = useState("");
  const [dragThemeId, setDragThemeId] = useState<Id | null>(null);

  const [expSearch, setExpSearch] = useState("");
  const [filterThemeIds, setFilterThemeIds] = useState<Id[]>([]);
  const [onlyUnassigned, setOnlyUnassigned] = useState(false);

  const addTheme = () => setState(s=>({...s, themes:[...s.themes,{id:newId(),name:"Neues Thema",description:"",scores:{frequency:0,strength:0,relevance:0},assignedExperienceIds:[],evidence:[]}]}));
  const updateTheme = (id:Id, patch:Partial<Theme>) => setState(s=>({...s, themes: s.themes.map(t=>t.id===id?{...t,...patch}:t)}));
  const toggleAssign = (expId:Id, themeId:Id) => setState(s=>({
    ...s,
    experiences: s.experiences.map(e=>e.id===expId?{...e, categories: e.categories.includes(themeId)? e.categories.filter(id=>id!==themeId) : [...e.categories, themeId]}:e),
    themes: s.themes.map(t=>t.id===themeId?{...t, assignedExperienceIds: t.assignedExperienceIds.includes(expId)? t.assignedExperienceIds.filter(id=>id!==expId) : [...t.assignedExperienceIds,expId]}:t)
  }));

  const filteredThemes = state.themes.filter(t =>
    !themeSearch.trim() || [t.name, t.description].some(v=>v?.toLowerCase().includes(themeSearch.toLowerCase()))
  );

  const expFilterActive = expSearch.trim().length>0 || filterThemeIds.length>0 || onlyUnassigned;
  const filteredExps = state.experiences.filter(e=>{
    if (onlyUnassigned && e.categories.length>0) return false;
    if (filterThemeIds.length>0 && !e.categories.some(c=>filterThemeIds.includes(c))) return false;
    const q = expSearch.trim().toLowerCase();
    if (!q) return true;
    return [e.title,e.org,e.timeframe,e.notes].some(v=>v?.toLowerCase().includes(q));
  });

  return (
    <div className="grid cols-2">
      <Section title="LEVEL 2: Themen-Bausteine" subtitle="Themen verwalten & sortieren">
        <div className="row" style={{justifyContent:"space-between"}}>
          <div className="row">
            <button className="btn primary" onClick={addTheme}>+ Thema</button>
            <span className="small">{state.themes.length} Themen</span>
          </div>
          <input className="input" style={{maxWidth:280}} placeholder="Themen suchen (Name/Beschr.)" value={themeSearch} onChange={e=>setThemeSearch(e.target.value)}/>
        </div>
        {themeSearch && <div className="small" style={{marginTop:6}}>Hinweis: DnD-Sortierung ist bei aktivem Filter deaktiviert.</div>}
        <div className="list">
          {filteredThemes.map(t=>(
            <div key={t.id}
              className={`item ${dragThemeId===t.id?"dragging":""}`}
              draggable={themeSearch.trim().length===0}
              onDragStart={(ev)=>{ if(themeSearch) return; setDragThemeId(t.id); ev.dataTransfer.setData("text/plain", t.id); }}
              onDragOver={(ev)=>{ if(!themeSearch) ev.preventDefault(); }}
              onDrop={(ev)=>{ 
                if (themeSearch) return;
                const fromId = ev.dataTransfer.getData("text/plain") as Id;
                setState(s=>({...s, themes: reorderById(s.themes, fromId, t.id)}));
                setDragThemeId(null);
              }}
              onDragEnd={()=>setDragThemeId(null)}
            >
              <div style={{flex:1, display:"flex", gap:8, alignItems:"center"}}>
                <span className="handle">↕</span>
                <div style={{flex:1}}>
                  <input className="input" value={t.name} onChange={e=>updateTheme(t.id,{name:e.target.value})}/>
                  <textarea className="textarea" placeholder="Kurzbeschreibung (optional)" value={t.description??""} onChange={e=>updateTheme(t.id,{description:e.target.value})} style={{marginTop:8}}/>
                  <div className="small" style={{marginTop:6}}>Zugeordnete Erfahrungen: {t.assignedExperienceIds.length}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Erfahrungen zuordnen" subtitle="Suche & Tag-Filter; jede Erfahrung → mind. 1 Thema">
        <div className="row" style={{justifyContent:"space-between"}}>
          <input className="input" style={{maxWidth:280}} placeholder="Erfahrungen suchen…" value={expSearch} onChange={e=>setExpSearch(e.target.value)}/>
          <label className="row" style={{gap:6}}>
            <input type="checkbox" checked={onlyUnassigned} onChange={e=>setOnlyUnassigned(e.target.checked)}/>
            <span className="small">Nur unzugeordnete</span>
          </label>
        </div>
        <div className="row" style={{marginTop:8,flexWrap:"wrap"}}>
          {state.themes.map(t=>{
            const checked = filterThemeIds.includes(t.id);
            return (
              <label key={t.id} className={`tag ${checked?"drop-target":""}`} style={{display:"flex",gap:6,alignItems:"center"}}>
                <input type="checkbox" checked={checked} onChange={()=>{
                  setFilterThemeIds(prev => checked ? prev.filter(x=>x!==t.id) : [...prev,t.id]);
                }}/> {t.name}
              </label>
            );
          })}
        </div>
        {expFilterActive && <div className="small" style={{marginTop:6}}>Filter aktiv: {filteredExps.length}/{state.experiences.length} angezeigt.</div>}

        <div className="list" style={{marginTop:8}}>
          {filteredExps.map(e=>(
            <div key={e.id} className="item" style={{alignItems:"flex-start"}}>
              <div style={{flex:1}}>
                <div>
                  <strong>{e.title||"(ohne Titel)"} </strong>
                  <span className="small">{[e.org,e.timeframe].filter(Boolean).join(" • ")}</span>
                </div>
                <div className="row" style={{marginTop:6,flexWrap:"wrap"}}>
                  {(e.tagIds ?? []).map(tid=>{
                    const tag = state.tags.find(t=>t.id===tid);
                    return tag ? <span key={tid}><span className="tag-colored" style={{borderColor: tag.color, color: tag.color}}><span className="tag-dot" style={{backgroundColor: tag.color}}/> {tag.name}</span></span> : null;
                  })}
                </div>
                <div className="row" style={{marginTop:8,flexWrap:"wrap"}}>
                  {state.themes.map(t=>{
                    const checked = e.categories.includes(t.id);
                    return (
                      <label key={t.id} className="tag" style={{display:"flex",gap:6,alignItems:"center"}}>
                        <input type="checkbox" checked={checked} onChange={()=>toggleAssign(e.id,t.id)}/> {t.name}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Level3({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  const [search, setSearch] = useState("");
  const setScore = (id:Id, key:"frequency"|"strength"|"relevance", v:number) =>
    setState(s=>({...s, themes:s.themes.map(t=>t.id===id?{...t, scores:{...t.scores,[key]:v}}:t)}));
  const totals = (t:Theme)=> t.scores.frequency + t.scores.strength + t.scores.relevance;
  const filtered = state.themes.filter(t => !search.trim() || t.name.toLowerCase().includes(search.toLowerCase()));
  const sorted = [...state.themes].sort((a,b)=>totals(b)-totals(a));
  const toggleTop = (id:Id) => setState(s=>{
    const has = s.topThemeIds.includes(id);
    let arr = has? s.topThemeIds.filter(x=>x!==id) : [...s.topThemeIds, id];
    if (arr.length>5) arr = arr.slice(0,5);
    return {...s, topThemeIds: arr};
  });
  const sortByTotal = () => setState(s=>{
    const byTotal = [...s.themes].sort((a,b)=>totals(b)-totals(a));
    return {...s, themes: byTotal};
  });

  return (
    <Section title="LEVEL 3: Top-5 Themen auswählen" subtitle="Bewerte & priorisiere">
      <div className="row" style={{justifyContent:"space-between"}}>
        <input className="input" style={{maxWidth:320}} placeholder="Themen suchen…" value={search} onChange={e=>setSearch(e.target.value)}/>
        <button className="btn" onClick={sortByTotal}>Nach Total sortieren</button>
      </div>
      <div className="list" style={{marginTop:8}}>
        {filtered.map(t=>(
          <div key={t.id} className="item">
            <div style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <strong>{t.name}</strong>
                <span className="tag">TOTAL: {totals(t)}</span>
              </div>
              <div className="row" style={{marginTop:8}}>
                {(["frequency","strength","relevance"] as const).map(k=>(
                  <label key={k} className="row" style={{gap:6}}>
                    <span className="small">
                      {k==="frequency"?"Häufigkeit":k==="strength"?"Stärke":"Relevanz"}
                    </span>
                    <input className="input" type="number" min={0} max={10} value={t.scores[k]}
                      onChange={e=>setScore(t.id,k, Math.max(0, Math.min(10, Number(e.target.value))))} style={{width:80}}/>
                  </label>
                ))}
              </div>
            </div>
            <button className={`btn ${state.topThemeIds.includes(t.id)?"accent":""}`} onClick={()=>toggleTop(t.id)}>
              {state.topThemeIds.includes(t.id)?"★ Top":"☆ Top"}
            </button>
          </div>
        ))}
      </div>
      <hr/>
      <div className="small">Hinweis: Ohne manuelle Auswahl werden automatisch die 5 höchsten Totals genutzt.</div>
      <div style={{marginTop:8}}>
        <strong>Aktuelle Top-Themen:</strong>{" "}
        { (state.topThemeIds.length? state.topThemeIds : sorted.slice(0,5).map(t=>t.id))
            .map(id=>state.themes.find(t=>t.id===id)?.name).filter(Boolean).join(", ") || "-" }
      </div>
    </Section>
  );
}

function Level4({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  const top = (state.topThemeIds.length? state.topThemeIds :
    [...state.themes].sort((a,b)=>(a.scores.frequency+a.scores.strength+a.scores.relevance) - (b.scores.frequency+b.scores.strength+b.scores.relevance)).slice(-5).map(t=>t.id)
  );
  const setDesc = (id:Id, v:string) => setState(s=>({...s, descriptions:{...s.descriptions,[id]:v}}));
  return (
    <Section title="LEVEL 4: Themen-Beschreibungen" subtitle="Je Thema 2–3 Sätze">
      <div className="list">
        {top.map(id=>{
          const t = state.themes.find(x=>x.id===id)!;
          return (
            <div key={id} className="item">
              <div style={{flex:1}}>
                <strong>{t.name}</strong>
                <textarea className="textarea" style={{marginTop:8}} rows={4}
                  placeholder="Was kannst du? Welche Erfahrungen? Welche Ergebnisse?"
                  value={state.descriptions[id]??""} onChange={e=>setDesc(id, e.target.value)}/>
              </div>
            </div>
          );
        })}
      </div>
      <div className="small" style={{marginTop:8}}>Mini-Tipp: Beispiele & Ergebnisse nennen.</div>
    </Section>
  );
}

function Level5({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  const addEvidence = (themeId:Id) => setState(s=>({...s, themes: s.themes.map(t=>t.id===themeId?{...t, evidence:[...t.evidence, {id:newId(), title:"", detail:"", kind:"Projekt"}]}:t)}));
  const updateEvidence = (themeId:Id, evid:Evidence) => setState(s=>({...s, themes: s.themes.map(t=>t.id===themeId?{...t, evidence: t.evidence.map(e=>e.id===evid.id?evid:e)}:t)}));
  const removeEvidence = (themeId:Id, evidId:Id) => setState(s=>({...s, themes: s.themes.map(t=>t.id===themeId?{...t, evidence: t.evidence.filter(e=>e.id!==evidId)}:t)}));
  const top = (state.topThemeIds.length? state.topThemeIds :
    [...state.themes].sort((a,b)=> (b.scores.frequency+b.scores.strength+b.scores.relevance) - (a.scores.frequency+a.scores.strength+a.scores.relevance)).slice(0,5).map(t=>t.id)
  );
  return (
    <Section title="LEVEL 5: Belege & Beispiele" subtitle="Je Top-Thema 2–4 Belege">
      <div className="list">
        {top.map(id=>{
          const t = state.themes.find(x=>x.id===id)!;
          return (
            <div key={id} className="panel" style={{background:"#0b1020"}}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <strong>{t.name}</strong>
                <button className="btn primary" onClick={()=>addEvidence(id)}>+ Beleg</button>
              </div>
              <div className="list" style={{marginTop:8}}>
                {t.evidence.map(ev=>(
                  <div key={ev.id} className="item">
                    <input className="input" placeholder="Titel" value={ev.title} onChange={e=>updateEvidence(id,{...ev,title:e.target.value})}/>
                    <select className="select" value={ev.kind} onChange={e=>updateEvidence(id,{...ev,kind:e.target.value as Evidence["kind"]})}>
                      {["Job","Projekt","Zertifikat","Training","Sonstiges"].map(k=><option key={k} value={k}>{k}</option>)}
                    </select>
                    <input className="input" placeholder="Was genau? Ergebnis?" value={ev.detail} onChange={e=>updateEvidence(id,{...ev,detail:e.target.value})}/>
                    <button className="btn danger" onClick={()=>removeEvidence(id,ev.id)}>Entf.</button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Level6({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  const setFormat = (f:"A"|"B"|"C") => setState(s=>({...s, formatChoice:f}));
  const md = toMarkdown(state);
  return (
    <div className="grid cols-2">
      <Section title="LEVEL 6: Formatierung & Design" subtitle="Format wählen">
        <div className="list">
          {[
            {k:"A", title:"LinkedIn Über-mich", desc:"Kompakt, 3–5 Absätze; Belege in Klammern"},
            {k:"B", title:"Dokument (Word/Canva)", desc:"Abschnitte je Thema, Bullets & visuelles Design"},
            {k:"C", title:"Portfolio-Website", desc:"Seiten/Sektionen je Thema, Bilder/Links"}
          ].map(opt=>(
            <label key={opt.k} className="item" style={{justifyContent:"space-between"}}>
              <div>
                <div><strong>{opt.title}</strong></div>
                <div className="small">{opt.desc}</div>
              </div>
              <input type="radio" name="format" checked={state.formatChoice===opt.k} onChange={()=>setFormat(opt.k as any)}/>
            </label>
          ))}
        </div>
        <hr/>
        <button className="btn accent" onClick={()=>downloadText("range-cv.md", md)}>Als Markdown speichern</button>
      </Section>
      <Section title="Live-Preview (Markdown)">
        <code className="block">{md}</code>
      </Section>
    </div>
  );
}

function Level7({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  const acts = ["LinkedIn-Update","Bewerbung","Netzwerk-Test","Selbst-Check"];
  const toggle = (a:string) => setState(s=>({...s, feedback:{...s.feedback, actions: s.feedback.actions.includes(a)? s.feedback.actions.filter(x=>x!==a) : [...s.feedback.actions,a]}}));
  return (
    <Section title="LEVEL 7: Test & Feedback">
      <div className="row" style={{flexWrap:"wrap"}}>
        {acts.map(a=>(
          <label key={a} className="tag" style={{display:"flex",gap:6,alignItems:"center"}}>
            <input type="checkbox" checked={state.feedback.actions.includes(a)} onChange={()=>toggle(a)}/> {a}
          </label>
        ))}
      </div>
      <textarea className="textarea" rows={5} placeholder="Feedback-Notizen" value={state.feedback.notes}
        onChange={e=>setState(s=>({...s, feedback:{...s.feedback, notes:e.target.value}}))} style={{marginTop:8}}/>
      <label className="row" style={{gap:8,marginTop:8}}>
        <input type="checkbox" checked={state.feedback.adjustmentsMade} onChange={e=>setState(s=>({...s, feedback:{...s.feedback, adjustmentsMade:e.target.checked}}))}/>
        <span>Mindestens eine Anpassung umgesetzt</span>
      </label>
    </Section>
  );
}

function Level8({state,setState}:{state:CVState;setState:React.Dispatch<React.SetStateAction<CVState>>;}){
  const toggle = (k:keyof CVState["final"]["integrated"]) =>
    setState(s=>({...s, final:{...s.final, integrated:{...s.final.integrated, [k]: !s.final.integrated[k]}}}));
  return (
    <Section title="LEVEL 8: Final Boss – Abschluss">
      <div className="row" style={{flexWrap:"wrap"}}>
        <label className="tag"><input type="checkbox" checked={state.final.saved} onChange={e=>setState(s=>({...s, final:{...s.final, saved:e.target.checked}}))}/> Endfassung gespeichert</label>
        <label className="tag"><input type="checkbox" checked={state.final.backup} onChange={e=>setState(s=>({...s, final:{...s.final, backup:e.target.checked}}))}/> Backup erstellt</label>
      </div>
      <div className="row" style={{gap:12,flexWrap:"wrap", marginTop:8}}>
        {(["linkedin","application","website","networking"] as const).map(k=>(
          <label key={k} className="tag"><input type="checkbox" checked={state.final.integrated[k]} onChange={()=>toggle(k)}/> {k}</label>
        ))}
      </div>
      <textarea className="textarea" rows={4} placeholder="2-Minuten Pitch" value={state.final.pitch}
        onChange={e=>setState(s=>({...s, final:{...s.final, pitch:e.target.value}}))} style={{marginTop:8}}/>
      <hr/>
      <div className="small">Level-Up: Fertig + in mind. 1 System integriert + Pitch bereit.</div>
    </Section>
  );
}

function Bonus(){
  return (
    <Section title="BONUS: Lebendig halten">
      <div className="list">
        <div className="item">Quarterly-Update: neue Erfahrungen hinzufügen</div>
        <div className="item">Themen neu bewerten</div>
        <div className="item">Beschreibungen aktualisieren</div>
        <div className="item">Alte Belege ausmisten</div>
      </div>
    </Section>
  );
}

function QuickStart(){
  return (
    <Section title="Quick-Start für ADHS-Brain" subtitle="30-Min Mini-Version">
      <ol>
        <li>Level 1: 10 Erfahrungen aufschreiben</li>
        <li>Level 2: 3 Haupt-Themen finden</li>
        <li>Level 4: Je Thema 2 Sätze schreiben</li>
        <li>→ Fertig! Erste Version vorhanden.</li>
      </ol>
      <div className="small" style={{marginTop:8}}>Schalte oben „Quick-Start AN“, um Anforderungen zu lockern.</div>
    </Section>
  );
}