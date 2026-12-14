// HiTech HUD — MODELO "TERMINAL HACKER"
const ME = "terminal";
export const command = dataCmd(ME);
export const refreshFrequency = 2000;
export const className = "top:40px; left:24px;";
export const initialState = modelInitial;
export const updateState = modelUpdate;

const G = "#33ff66", GD = "#1a9e3f", W = "#d7ffe0", RD = "#ff5555", YL = "#f1fa8c", CY = "#8be9fd";
const ascii = (v, n = 32) => { const f = Math.round((clamp(v) / 100) * n); return "|".repeat(f) + " ".repeat(n - f); };
const bc = (v) => (v > 85 ? RD : v > 65 ? YL : G);
const BLK = "▁▂▃▄▅▆▇█";
const spark = (arr, max) => { const m = max || Math.max(1, ...arr); return arr.slice(-40).map((v) => BLK[Math.min(7, Math.floor((v / m) * 7.99))]).join(""); };

const TBar = ({ k, v, txt }) => (
  <div style={{ whiteSpace: "pre" }}>
    <span style={{ color: CY }}>{k.padEnd(5)}</span><span style={{ color: GD }}>[</span>
    <span style={{ color: bc(v) }}>{ascii(v)}</span><span style={{ color: GD }}>]</span> <span style={{ color: W }}>{txt}</span>
  </div>
);

export const render = ({ d, cpuH, dnH }) => {
  if (typeof localStorage !== "undefined" && (localStorage.getItem("hitech-hud-model") || "hitech") !== ME) return null;
  const box = { fontFamily: '"SF Mono", Menlo, Monaco, monospace', fontSize: 12, lineHeight: 1.55, color: G, width: 720, boxSizing: "border-box",
    background: "rgba(2,8,4,.9)", border: `1px solid ${GD}`, borderRadius: 10, overflow: "hidden", boxShadow: `0 0 26px ${G}22`, textShadow: `0 0 5px ${G}66` };
  const bar = (
    <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 10px", background: "rgba(20,40,24,.9)", borderBottom: `1px solid ${GD}` }}>
      <span style={{ width: 10, height: 10, borderRadius: 5, background: "#ff5f56" }} /><span style={{ width: 10, height: 10, borderRadius: 5, background: "#ffbd2e" }} /><span style={{ width: 10, height: 10, borderRadius: 5, background: "#27c93f" }} />
      <span style={{ flex: 1, textAlign: "center", fontSize: 11, color: W, textShadow: "none" }}>root@macbook: ~/hud — zsh — 120×32</span>
    </div>
  );
  if (!d) return <div style={box}>{bar}<div style={{ padding: 14 }}>$ ./hud --live<br />carregando módulos…</div></div>;
  const [dv, du] = rate(d.dn), [uv, uu] = rate(d.up);
  return (
    <div style={box}>
      <style>{"@keyframes tm-blink{50%{opacity:0}} @keyframes tm-flick{0%,100%{opacity:1}50%{opacity:.96}}"}</style>
      {bar}
      <div style={{ padding: "10px 14px", position: "relative", animation: "tm-flick .15s infinite" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 1px, transparent 1px 3px)" }} />
        <div><span style={{ color: CY }}>otimar@macbook</span>:<span style={{ color: YL }}>~/hud</span>$ ./hud --live --interval=2s</div>
        <div style={{ color: GD }}>[{clock()}] host={d.model} threads={d.cores} if={d.iface} uptime={upStr(d.up_s)}</div>
        <div style={{ marginTop: 8 }} />
        <TBar k="CPU" v={d.cpu} txt={`${d.cpu.toFixed(1).padStart(5)}%  load ${d.load}`} />
        <TBar k="MEM" v={d.ram} txt={`${d.usedGB.toFixed(1)}G/${d.totalGB.toFixed(0)}G`} />
        <TBar k="DISK" v={d.disk} txt={`${d.diskUsedGB.toFixed(0)}G/${d.diskTotalGB.toFixed(0)}G  io ${d.io.toFixed(1)}MB/s`} />
        <TBar k="TEMP" v={(d.temp / 105) * 100} txt={d.temp ? `${d.temp.toFixed(1)}°C  gpu ${d.gpu ? d.gpu.toFixed(0) + "°C" : "--"}  fan ${d.fan || "--"}rpm` : "sensor n/d"} />
        <TBar k="BAT" v={d.bat} txt={`${d.bat}%  ${d.ac ? "AC" : "BAT"}  ${Math.abs(d.watts).toFixed(1)}W  cycles ${d.cycles}`} />
        <div style={{ marginTop: 8, whiteSpace: "pre" }}><span style={{ color: CY }}>cpu  </span><span style={{ color: G }}>{spark(cpuH, 100)}</span></div>
        <div style={{ whiteSpace: "pre" }}><span style={{ color: CY }}>net  </span><span style={{ color: YL }}>{spark(dnH)}</span>  <span style={{ color: W }}>↓{dv}{du} ↑{uv}{uu}</span></div>
        <div style={{ marginTop: 8, color: GD }}>$ ping -c1 1.1.1.1 && speedtest</div>
        <div>{d.online ? <span>64 bytes from 1.1.1.1: time=<span style={{ color: W }}>{isNaN(d.ping) ? "--" : d.ping.toFixed(1)} ms</span>  ip={d.ip}</span> : <span style={{ color: RD }}>network unreachable</span>}</div>
        <div>speed: <span style={{ color: W }}>{d.sdl ? `${(d.sdl / 1e6).toFixed(1)} Mbps down / ${(d.sul / 1e6).toFixed(1)} Mbps up` : d.srun ? "running…" : "pending"}</span></div>
        <div style={{ marginTop: 8, color: GD }}>$ ps -r | head -4</div>
        {d.procs.slice(0, 4).map((p, i) => (
          <div key={i} style={{ whiteSpace: "pre" }}><span style={{ color: YL }}>{(+p.c).toFixed(1).padStart(6)}%</span>  {String(p.n).slice(0, 40)}</div>
        ))}
        <div style={{ marginTop: 6 }}>$ <span style={{ display: "inline-block", width: 8, height: 14, background: G, verticalAlign: "middle", animation: "tm-blink 1s steps(1) infinite" }} /></div>
      </div>
    </div>
  );
};
