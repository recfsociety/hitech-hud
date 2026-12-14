// HiTech HUD — MODELO "ARMADURA" (HUD de armadura robótica)
const ME = "armadura";
export const command = dataCmd(ME);
export const refreshFrequency = 2000;
export const className = "top:40px; left:24px;";
export const initialState = modelInitial;
export const updateState = modelUpdate;

const R = "#ff3d2e", G = "#ffc94a", W = "#fff3d6", D = "rgba(255,226,170,.5)", OK = "#7dff9a";
const cut = "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))";
const Panel = ({ title, children, w = 230 }) => (
  <div style={{ width: w, boxSizing: "border-box", padding: "10px 14px", marginBottom: 12, clipPath: cut,
    background: "linear-gradient(135deg, rgba(90,10,8,.72), rgba(30,6,2,.82))", borderLeft: `3px solid ${G}` }}>
    <div style={{ fontSize: 10, letterSpacing: 3, color: G, marginBottom: 6 }}>◢ {title}</div>
    {children}
  </div>
);
const Seg = ({ v, n = 20, color }) => (
  <div style={{ display: "flex", gap: 2, marginTop: 4 }}>
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} style={{ flex: 1, height: 7, transform: "skewX(-20deg)", background: i < (v / 100) * n ? color : "rgba(255,201,74,.12)", boxShadow: i < (v / 100) * n ? `0 0 6px ${color}` : "none" }} />
    ))}
  </div>
);
const L = ({ k, v, c }) => (
  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 4 }}>
    <span style={{ color: D }}>{k}</span><span style={{ color: c || W }}>{v}</span>
  </div>
);

export const render = ({ d, cpuH, dnH }) => {
  if (typeof localStorage !== "undefined" && (localStorage.getItem("hitech-hud-model") || "hitech") !== ME) return null;
  const font = { fontFamily: '"Futura", "Avenir Next Condensed", "SF Mono", monospace', color: W };
  if (!d) return <div style={{ ...font, color: G, fontSize: 14, letterSpacing: 4 }}>◢ INICIALIZANDO ARMADURA…</div>;
  const S = 300, c = S / 2;
  const ring = (r, v, color, wdt) => (
    <g>
      <path d={arcPath(c, c, r, -135, 135)} stroke="rgba(255,201,74,.15)" strokeWidth={wdt} fill="none" />
      <path d={arcPath(c, c, r, -135, -135 + (270 * clamp(v)) / 100)} stroke={color} strokeWidth={wdt} fill="none" style={{ filter: `drop-shadow(0 0 5px ${color})` }} />
    </g>
  );
  const ticks = Array.from({ length: 60 }).map((_, i) => {
    const [x0, y0] = polar(c, c, 146, i * 6), [x1, y1] = polar(c, c, i % 5 ? 140 : 134, i * 6);
    return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={G} strokeOpacity={i % 5 ? 0.35 : 0.8} strokeWidth="1" />;
  });
  const alert = d.temp > 85 || d.cpu > 90 || d.ram > 92 || !d.online;
  const [dv, du] = rate(d.dn), [uv, uu] = rate(d.up);
  return (
    <div style={{ ...font, display: "flex", gap: 18, alignItems: "flex-start" }}>
      <style>{"@keyframes arm-spin{to{transform:rotate(360deg)}} @keyframes arm-spin2{to{transform:rotate(-360deg)}} @keyframes arm-blink{50%{opacity:.25}}"}</style>
      <div>
        <Panel title="NÚCLEO DE PROCESSAMENTO">
          <div style={{ fontSize: 30, color: d.cpu > 80 ? R : G, textShadow: `0 0 12px ${R}` }}>{d.cpu.toFixed(0)}<span style={{ fontSize: 12 }}>%</span></div>
          <Seg v={d.cpu} color={d.cpu > 80 ? R : G} />
          <svg width="200" height="30" style={{ marginTop: 6 }}><polyline points={sparkPts(cpuH, 200, 30, 100)} fill="none" stroke={R} strokeWidth="1.5" /></svg>
          <L k="CARGA" v={d.load} /><L k="THREADS" v={d.cores} />
        </Panel>
        <Panel title="MEMÓRIA TÁTICA">
          <L k="EM USO" v={`${d.usedGB.toFixed(1)} / ${d.totalGB.toFixed(0)} GB`} c={G} /><Seg v={d.ram} color={d.ram > 88 ? R : G} />
        </Panel>
        <Panel title="ARMAZENAMENTO">
          <L k="OCUPADO" v={`${d.disk.toFixed(0)}%`} c={G} /><Seg v={d.disk} color={d.disk > 90 ? R : G} />
          <L k="I/O" v={`${d.io.toFixed(1)} MB/s`} />
        </Panel>
      </div>

      <div style={{ position: "relative", width: S, height: S + 70, textAlign: "center" }}>
        <svg width={S} height={S} style={{ overflow: "visible" }}>
          {ticks}
          <g style={{ transformOrigin: `${c}px ${c}px`, animation: "arm-spin 18s linear infinite" }}>
            <circle cx={c} cy={c} r="124" fill="none" stroke={G} strokeOpacity=".5" strokeWidth="1" strokeDasharray="4 10" />
          </g>
          <g style={{ transformOrigin: `${c}px ${c}px`, animation: "arm-spin2 9s linear infinite" }}>
            <path d={arcPath(c, c, 58, 0, 70)} stroke={R} strokeWidth="2" fill="none" />
            <path d={arcPath(c, c, 58, 180, 250)} stroke={R} strokeWidth="2" fill="none" />
          </g>
          {ring(112, d.cpu, R, 8)}
          {ring(96, d.ram, G, 6)}
          {ring(82, (d.temp / 105) * 100, d.temp > 85 ? R : OK, 4)}
          <line x1={c - 40} y1={c} x2={c - 16} y2={c} stroke={G} /><line x1={c + 16} y1={c} x2={c + 40} y2={c} stroke={G} />
          <line x1={c} y1={c - 40} x2={c} y2={c - 16} stroke={G} /><line x1={c} y1={c + 16} x2={c} y2={c + 40} stroke={G} />
        </svg>
        <div style={{ position: "absolute", top: c - 22, left: 0, right: 0, fontSize: 30, color: W, textShadow: `0 0 14px ${R}` }}>
          {d.temp ? `${d.temp.toFixed(0)}°` : "--"}
        </div>
        <div style={{ position: "absolute", top: c + 14, left: 0, right: 0, fontSize: 9, letterSpacing: 3, color: D }}>TEMP. NÚCLEO</div>
        <div style={{ fontSize: 9, letterSpacing: 2, color: D, display: "flex", justifyContent: "center", gap: 14 }}>
          <span><span style={{ color: R }}>■</span> CPU</span><span><span style={{ color: G }}>■</span> RAM</span><span><span style={{ color: OK }}>■</span> TEMP</span>
        </div>
        <div style={{ marginTop: 10, fontSize: 13, letterSpacing: 4, color: alert ? R : OK, animation: alert ? "arm-blink 1s infinite" : "none" }}>
          {alert ? "⚠ ALERTA DE SISTEMA" : "● SISTEMAS NOMINAIS"}
        </div>
      </div>

      <div>
        <Panel title="ENLACE DE COMUNICAÇÃO">
          <L k="▼ RECEPÇÃO" v={`${dv} ${du}`} c={G} /><L k="▲ TRANSMISSÃO" v={`${uv} ${uu}`} c={R} />
          <svg width="200" height="30" style={{ marginTop: 6 }}><polyline points={sparkPts(dnH, 200, 30)} fill="none" stroke={G} strokeWidth="1.5" /></svg>
          <L k="LATÊNCIA" v={isNaN(d.ping) ? "--" : `${d.ping.toFixed(0)} ms`} c={OK} />
          <L k="TESTE" v={d.sdl ? `${(d.sdl / 1e6).toFixed(0)}↓ ${(d.sul / 1e6).toFixed(0)}↑ Mbps` : d.srun ? "medindo…" : "--"} />
        </Panel>
        <Panel title="RESERVA DE ENERGIA">
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
            <div style={{ display: "flex", flexDirection: "column-reverse", gap: 2 }}>
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} style={{ width: 34, height: 6, background: i < d.bat / 10 ? (d.bat > 20 ? G : R) : "rgba(255,201,74,.12)", boxShadow: i < d.bat / 10 ? `0 0 6px ${G}` : "none" }} />
              ))}
            </div>
            <div>
              <div style={{ fontSize: 26, color: G }}>{d.bat}%</div>
              <div style={{ fontSize: 10, color: D }}>{d.ac ? "ALIMENTAÇÃO EXTERNA" : "BATERIA INTERNA"}</div>
              <div style={{ fontSize: 12, color: W }}>{Math.abs(d.watts).toFixed(1)} W</div>
            </div>
          </div>
        </Panel>
        <Panel title="REFRIGERAÇÃO">
          <L k="TURBINA" v={d.fan ? `${d.fan} rpm` : "--"} c={G} /><L k="GPU" v={d.gpu ? `${d.gpu.toFixed(0)} °C` : "--"} />
          <L k="ATIVO HÁ" v={upStr(d.up_s)} />
        </Panel>
      </div>
    </div>
  );
};
