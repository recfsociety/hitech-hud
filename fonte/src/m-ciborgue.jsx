// HiTech HUD — MODELO "CIBORGUE" (sinais vitais biomecânicos)
const ME = "ciborgue";
export const command = dataCmd(ME);
export const refreshFrequency = 2000;
export const className = "top:40px; left:24px;";
export const initialState = modelInitial;
export const updateState = modelUpdate;

const A = "#3cffd0", B = "#9b7bff", RED = "#ff4f7b", TX = "#d8fff4", DIM = "rgba(160,255,230,.5)";
const hexClip = "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)";

const ecg = (hist, w, h) => {
  // transforma o histórico de CPU em um traçado de eletrocardiograma
  if (!hist || hist.length < 2) return "";
  const step = w / hist.length, mid = h * 0.62;
  let p = `M0 ${mid}`;
  hist.forEach((v, i) => {
    const x = i * step, amp = 6 + (clamp(v) / 100) * (h * 0.55);
    p += ` L${x + step * 0.3} ${mid} L${x + step * 0.4} ${mid - amp * 0.25} L${x + step * 0.5} ${mid + amp * 0.2} L${x + step * 0.58} ${mid - amp} L${x + step * 0.68} ${mid + amp * 0.35} L${x + step * 0.78} ${mid} L${x + step} ${mid}`;
  });
  return p;
};

const Hex = ({ label, value, unit, color = A, size = 112 }) => (
  <div style={{ width: size, height: size * 0.88, clipPath: hexClip, background: `linear-gradient(160deg, ${color}38, rgba(4,20,24,.9))`,
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
    <div style={{ position: "absolute", inset: 2, clipPath: hexClip, background: "rgba(3,16,20,.86)" }} />
    <div style={{ position: "relative", fontSize: 8, letterSpacing: 2, color: DIM }}>{label}</div>
    <div style={{ position: "relative", fontSize: 24, color, textShadow: `0 0 10px ${color}` }}>{value}<span style={{ fontSize: 10 }}>{unit}</span></div>
  </div>
);

const Vital = ({ k, v, pct, color = A }) => (
  <div style={{ marginTop: 9 }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10 }}><span style={{ color: DIM, letterSpacing: 1 }}>{k}</span><span style={{ color }}>{v}</span></div>
    <div style={{ height: 4, marginTop: 3, background: "rgba(60,255,208,.12)", borderRadius: 2 }}>
      <div style={{ width: `${clamp(pct)}%`, height: "100%", borderRadius: 2, background: `linear-gradient(90deg, ${B}, ${color})`, boxShadow: `0 0 8px ${color}` }} />
    </div>
  </div>
);

export const render = ({ d, cpuH, dnH, upH }) => {
  if (typeof localStorage !== "undefined" && (localStorage.getItem("hitech-hud-model") || "hitech") !== ME) return null;
  const font = { fontFamily: '-apple-system, "SF Pro Display", sans-serif', color: TX };
  const wrap = { ...font, width: 820, boxSizing: "border-box", padding: 20, borderRadius: 26, position: "relative", overflow: "hidden",
    background: "radial-gradient(circle at 30% 20%, rgba(20,70,70,.85), rgba(4,14,20,.92) 70%)", border: `1px solid ${A}44`, boxShadow: `0 0 30px ${A}22` };
  if (!d) return <div style={wrap}>SINCRONIZANDO SINAIS VITAIS…</div>;
  const bpm = d.fan ? Math.round(d.fan / 30) : Math.round(60 + d.cpu * 0.8);
  const [dv, du] = rate(d.dn), [uv, uu] = rate(d.up);
  const crit = d.temp > 85 || d.cpu > 90;
  return (
    <div style={wrap}>
      <style>{"@keyframes cy-scan{0%{transform:translateY(-100%)}100%{transform:translateY(600%)}} @keyframes cy-pulse{50%{transform:scale(1.18);opacity:.6}}"}</style>
      <svg width="820" height="520" style={{ position: "absolute", inset: 0, opacity: 0.18, pointerEvents: "none" }}>
        <defs><pattern id="cyhex" width="28" height="48.5" patternUnits="userSpaceOnUse" patternTransform="scale(.8)">
          <path d="M14 0 L28 8 L28 24 L14 32 L0 24 L0 8 Z M14 32 L14 48.5" fill="none" stroke={A} strokeWidth="1" /></pattern></defs>
        <rect width="820" height="520" fill="url(#cyhex)" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, height: 80, background: `linear-gradient(180deg, transparent, ${A}14, transparent)`, animation: "cy-scan 6s linear infinite", pointerEvents: "none" }} />

      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 5, color: A }}>UNIDADE CIBERNÉTICA · {d.model}</div>
          <div style={{ fontSize: 10, color: DIM, marginTop: 2 }}>ativa há {upStr(d.up_s)} · {clock()}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: crit ? RED : A, fontSize: 12, letterSpacing: 2 }}>
          <span style={{ fontSize: 18, display: "inline-block", animation: `cy-pulse ${60 / Math.max(40, bpm)}s infinite` }}>♥</span>
          {crit ? "ESTADO CRÍTICO" : "ESTÁVEL"}
        </div>
      </div>

      <div style={{ position: "relative", marginTop: 12, padding: "8px 12px", borderRadius: 14, background: "rgba(0,0,0,.35)", border: `1px solid ${A}33` }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: DIM, letterSpacing: 2 }}>
          <span>ATIVIDADE DO NÚCLEO (CPU)</span><span style={{ color: A, fontSize: 14 }}>{bpm} BPM</span>
        </div>
        <svg width="772" height="80"><path d={ecg(cpuH.slice(-26), 772, 80)} fill="none" stroke={crit ? RED : A} strokeWidth="2" style={{ filter: `drop-shadow(0 0 4px ${crit ? RED : A})` }} /></svg>
      </div>

      <div style={{ position: "relative", display: "flex", gap: 22, marginTop: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 112px)", gap: "6px 4px" }}>
          <Hex label="NÚCLEO" value={d.cpu.toFixed(0)} unit="%" color={d.cpu > 85 ? RED : A} />
          <Hex label="TEMP. CORPORAL" value={d.temp ? d.temp.toFixed(0) : "--"} unit="°C" color={d.temp > 85 ? RED : d.temp > 70 ? "#ffd166" : A} />
          <Hex label="ENERGIA" value={d.bat} unit="%" color={d.bat < 20 ? RED : B} />
          <Hex label="CÓRTEX" value={d.ram.toFixed(0)} unit="%" color={B} />
          <Hex label="LATÊNCIA" value={isNaN(d.ping) ? "--" : d.ping.toFixed(0)} unit="ms" />
          <Hex label="CONSUMO" value={Math.abs(d.watts).toFixed(1)} unit="W" color={B} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: A }}>◇ BIOMETRIA</div>
          <Vital k="MEMÓRIA NEURAL" v={`${d.usedGB.toFixed(1)} / ${d.totalGB.toFixed(0)} GB`} pct={d.ram} color={B} />
          <Vital k="ARMAZENAMENTO GENÉTICO" v={`${d.diskUsedGB.toFixed(0)} / ${d.diskTotalGB.toFixed(0)} GB`} pct={d.disk} />
          <Vital k="TEMP. SECUNDÁRIA (GPU)" v={d.gpu ? `${d.gpu.toFixed(0)} °C` : "--"} pct={(d.gpu / 105) * 100} color={d.gpu > 85 ? RED : A} />
          <Vital k="RESFRIAMENTO" v={d.fan ? `${d.fan} rpm` : "--"} pct={(d.fan / 6000) * 100} />
          <div style={{ fontSize: 10, letterSpacing: 3, color: A, marginTop: 14 }}>◇ LINK NEURAL · {d.iface}</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ fontSize: 20, color: A }}>↓ {dv}<span style={{ fontSize: 10, color: DIM }}> {du}</span></span>
            <span style={{ fontSize: 20, color: B }}>↑ {uv}<span style={{ fontSize: 10, color: DIM }}> {uu}</span></span>
          </div>
          <svg width="340" height="34"><polyline points={sparkPts(dnH, 340, 34)} fill="none" stroke={A} strokeWidth="1.5" /><polyline points={sparkPts(upH, 340, 34, Math.max(1, ...dnH, ...upH))} fill="none" stroke={B} strokeWidth="1.5" /></svg>
          <div style={{ fontSize: 10, color: DIM, marginTop: 4 }}>
            capacidade medida: <span style={{ color: TX }}>{d.sdl ? `${(d.sdl / 1e6).toFixed(0)} ↓ / ${(d.sul / 1e6).toFixed(0)} ↑ Mbps` : d.srun ? "medindo…" : "--"}</span> · IP {d.ip || "--"}
          </div>
        </div>
      </div>
    </div>
  );
};
