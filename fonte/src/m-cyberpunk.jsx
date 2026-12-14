// HiTech HUD — MODELO "CYBERPUNK" (amarelo/preto, glitch, faixas de alerta)
const ME = "cyberpunk";
export const command = dataCmd(ME);
export const refreshFrequency = 2000;
export const className = "top:40px; left:24px;";
export const initialState = modelInitial;
export const updateState = modelUpdate;

const Y = "#fcee0a", CY = "#02d7f2", RD = "#ff003c", BK = "#0a0a0f";
const slant = "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)";
const HEAD = '"Impact", "Haettenschweiler", "Arial Narrow Bold", sans-serif';
const glitch = { textShadow: `2px 0 ${RD}, -2px 0 ${CY}` };

const Box = ({ title, jp, children, w = 250, accent = Y }) => (
  <div style={{ width: w, boxSizing: "border-box", clipPath: slant, background: accent, padding: 2 }}>
    <div style={{ clipPath: slant, background: "rgba(10,10,15,.94)", padding: "10px 12px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontFamily: HEAD, fontSize: 18, letterSpacing: 1, color: accent, ...glitch }}>{title}</span>
        <span style={{ fontSize: 9, color: `${accent}99` }}>{jp}</span>
      </div>
      {children}
    </div>
  </div>
);
const Blocks = ({ v, color = Y, n = 16 }) => (
  <div style={{ display: "flex", gap: 3, marginTop: 6 }}>
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} style={{ flex: 1, height: 12, background: i < (clamp(v) / 100) * n ? color : `${color}1f` }} />
    ))}
  </div>
);
const KV = ({ k, v, c = "#e8e8e8" }) => (
  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 5 }}><span style={{ color: "#8a8a99" }}>{k}</span><span style={{ color: c }}>{v}</span></div>
);
const Num = ({ v, u, c = Y, s = 44 }) => (
  <span><span style={{ fontFamily: HEAD, fontSize: s, color: c, ...glitch }}>{v}</span><span style={{ fontSize: 12, color: c, marginLeft: 4 }}>{u}</span></span>
);

export const render = ({ d, cpuH, dnH, upH }) => {
  if (typeof localStorage !== "undefined" && (localStorage.getItem("hitech-hud-model") || "hitech") !== ME) return null;
  const font = { fontFamily: '"SF Mono", Menlo, monospace', color: "#e8e8e8" };
  if (!d) return <div style={{ ...font, fontFamily: HEAD, fontSize: 28, color: Y, ...glitch }}>CONECTANDO À REDE…</div>;
  const [dv, du] = rate(d.dn), [uv, uu] = rate(d.up);
  const hot = d.temp > 85 || d.cpu > 90;
  return (
    <div style={{ ...font, width: 800 }}>
      <style>{"@keyframes cp-glitch{0%,92%,100%{transform:none}93%{transform:translate(3px,-1px) skewX(-8deg)}95%{transform:translate(-3px,1px)}97%{transform:translate(2px,0) skewX(6deg)}} @keyframes cp-move{to{background-position:40px 0}}"}</style>
      <div style={{ height: 12, background: `repeating-linear-gradient(45deg, ${Y} 0 12px, ${BK} 12px 24px)`, animation: "cp-move 1.5s linear infinite" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", background: "rgba(10,10,15,.9)", padding: "8px 14px" }}>
        <div style={{ fontFamily: HEAD, fontSize: 46, lineHeight: 1, color: Y, ...glitch, animation: "cp-glitch 4s infinite" }}>NET//RUNNER_OS</div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: HEAD, fontSize: 30, color: CY }}>{clock()}</div>
          <div style={{ fontSize: 10, color: hot ? RD : Y }}>{hot ? "▲ SUPERAQUECIMENTO DETECTADO" : `UPTIME ${upStr(d.up_s)}`}</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
        <Box title="CPU" jp="プロセッサ">
          <Num v={d.cpu.toFixed(0)} u="%" c={d.cpu > 85 ? RD : Y} />
          <Blocks v={d.cpu} color={d.cpu > 85 ? RD : Y} />
          <svg width="226" height="34" style={{ marginTop: 6 }}><polyline points={sparkPts(cpuH, 226, 34, 100)} fill="none" stroke={CY} strokeWidth="1.5" /></svg>
          <KV k="TEMP" v={d.temp ? `${d.temp.toFixed(0)}°C` : "--"} c={d.temp > 85 ? RD : CY} /><KV k="FAN" v={d.fan ? `${d.fan} rpm` : "--"} />
        </Box>
        <Box title="NETWORK" jp="ネットワーク" accent={CY}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><Num v={dv} u={du} c={CY} s={34} /><Num v={uv} u={uu} c={RD} s={22} /></div>
          <svg width="226" height="40" style={{ marginTop: 4 }}>
            <polyline points={sparkPts(dnH, 226, 40, Math.max(1, ...dnH, ...upH))} fill="none" stroke={CY} strokeWidth="1.5" />
            <polyline points={sparkPts(upH, 226, 40, Math.max(1, ...dnH, ...upH))} fill="none" stroke={RD} strokeWidth="1.5" />
          </svg>
          <KV k="PING" v={isNaN(d.ping) ? "--" : `${d.ping.toFixed(0)} ms`} c={CY} /><KV k="IP" v={d.ip || "OFFLINE"} c={d.online ? "#e8e8e8" : RD} />
          <KV k="SPEEDTEST" v={d.sdl ? `${(d.sdl / 1e6).toFixed(0)}↓ ${(d.sul / 1e6).toFixed(0)}↑` : d.srun ? "..." : "--"} c={Y} />
        </Box>
        <Box title="POWER" jp="エネルギー">
          <Num v={d.bat} u="%" c={d.bat < 20 ? RD : Y} />
          <Blocks v={d.bat} color={d.bat < 20 ? RD : Y} n={10} />
          <KV k={d.ac ? "TOMADA" : "BATERIA"} v={`${Math.abs(d.watts).toFixed(1)} W`} c={Y} /><KV k="CICLOS" v={d.cycles || "--"} />
        </Box>
        <Box title="MEMORY" jp="メモリ" w={256}>
          <Num v={d.ram.toFixed(0)} u="%" s={34} c={d.ram > 88 ? RD : Y} /><Blocks v={d.ram} color={d.ram > 88 ? RD : Y} />
          <KV k="RAM" v={`${d.usedGB.toFixed(1)} / ${d.totalGB.toFixed(0)} GB`} />
        </Box>
        <Box title="STORAGE" jp="ストレージ" w={256} accent={CY}>
          <Num v={d.disk.toFixed(0)} u="%" s={34} c={CY} /><Blocks v={d.disk} color={CY} />
          <KV k="LIVRE" v={`${(d.diskTotalGB - d.diskUsedGB).toFixed(0)} GB`} /><KV k="I/O" v={`${d.io.toFixed(1)} MB/s`} />
        </Box>
        <Box title="DAEMONS" jp="プロセス" w={256} accent={RD}>
          {d.procs.slice(0, 4).map((p, i) => <KV key={i} k={`${i + 1}. ${String(p.n).slice(0, 20)}`} v={`${(+p.c).toFixed(1)}%`} c={i === 0 ? RD : "#e8e8e8"} />)}
        </Box>
      </div>
    </div>
  );
};
