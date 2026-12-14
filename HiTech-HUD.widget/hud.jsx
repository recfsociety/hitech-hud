// HiTech HUD v4 — widget único (gerado por build.py; edite os arquivos em fonte/)
import { run } from "uebersicht";

// ===== HiTech HUD — temas compartilhados (gerado automaticamente) =====
const MONO = '"SF Mono", Menlo, Monaco, monospace';
const SANS = '-apple-system, "SF Pro Display", "Helvetica Neue", sans-serif';
const BASE = {
  font: MONO, radius: 14, glow: true, scan: false, corners: false,
  ok: "#39ff88", warn: "#ffb020", bad: "#ff3b5c", track: "rgba(255,255,255,.09)",
};
const THEMES = {
  cyber: { ...BASE, name: "Cyber Neon",
    bg: "linear-gradient(135deg, rgba(6,18,32,.82), rgba(12,8,28,.66))", border: "rgba(0,229,255,.38)",
    shadow: "0 0 22px rgba(0,229,255,.18), inset 0 0 24px rgba(0,229,255,.06)",
    a1: "#00e5ff", a2: "#ff2bd6", text: "#cfefff", hi: "#effcff", dim: "rgba(207,239,255,.55)" },
  matrix: { ...BASE, name: "Matrix", radius: 3, scan: true,
    bg: "rgba(0,10,2,.88)", border: "rgba(0,255,65,.45)", shadow: "0 0 18px rgba(0,255,65,.22)",
    a1: "#00ff41", a2: "#b6ff6b", ok: "#00ff41", warn: "#e6ff3d", bad: "#ff4040",
    text: "#8dffa8", hi: "#dfffe5", dim: "rgba(0,255,65,.5)", track: "rgba(0,255,65,.1)" },
  synthwave: { ...BASE, name: "Synthwave", radius: 12,
    bg: "linear-gradient(165deg, rgba(34,8,62,.88), rgba(88,16,86,.74) 62%, rgba(255,110,60,.42))",
    border: "rgba(255,94,205,.55)", shadow: "0 0 24px rgba(255,94,205,.28)",
    a1: "#ff5ecd", a2: "#ffb347", ok: "#5effd1", warn: "#ffd84d", bad: "#ff3b6b",
    text: "#ffe3f6", hi: "#ffffff", dim: "rgba(255,227,246,.6)" },
  stark: { ...BASE, name: "Stark HUD", radius: 0, corners: true,
    bg: "linear-gradient(135deg, rgba(48,6,6,.86), rgba(22,8,0,.78))", border: "rgba(255,204,51,.4)",
    shadow: "0 0 20px rgba(255,80,40,.22)", a1: "#ffcc33", a2: "#ff4d3d", ok: "#7dff7a",
    text: "#ffe9b8", hi: "#fff6dc", dim: "rgba(255,233,184,.55)" },
  bladerunner: { ...BASE, name: "Blade Runner", radius: 2, scan: true,
    bg: "linear-gradient(180deg, rgba(26,12,0,.88), rgba(12,6,0,.82))", border: "rgba(255,159,28,.45)",
    shadow: "0 0 22px rgba(255,140,0,.22)", a1: "#ff9f1c", a2: "#2ec4ff", ok: "#ffd166", warn: "#ff9f1c", bad: "#ff3d2e",
    text: "#ffd9a8", hi: "#fff1dd", dim: "rgba(255,217,168,.55)", track: "rgba(255,159,28,.12)" },
  tron: { ...BASE, name: "Tron Legacy", radius: 0, corners: true,
    bg: "rgba(0,5,12,.9)", border: "rgba(111,227,255,.55)",
    shadow: "0 0 16px rgba(111,227,255,.35), inset 0 0 14px rgba(111,227,255,.12)",
    a1: "#6fe3ff", a2: "#ff9a1f", ok: "#6fe3ff", text: "#d6f7ff", hi: "#ffffff", dim: "rgba(214,247,255,.5)" },
  glass: { ...BASE, name: "Apple Glass", font: SANS, radius: 22, glow: false,
    bg: "rgba(40,40,48,.34)", border: "rgba(255,255,255,.28)", shadow: "0 10px 34px rgba(0,0,0,.28)",
    a1: "#0a84ff", a2: "#bf5af2", ok: "#30d158", warn: "#ff9f0a", bad: "#ff453a",
    text: "rgba(255,255,255,.92)", hi: "#ffffff", dim: "rgba(255,255,255,.6)", track: "rgba(255,255,255,.18)" },
  minimal: { ...BASE, name: "Minimal Dark", font: SANS, radius: 16, glow: false,
    bg: "rgba(18,18,20,.86)", border: "rgba(255,255,255,.08)", shadow: "0 6px 24px rgba(0,0,0,.35)",
    a1: "#f5f5f7", a2: "#8e8e93", ok: "#d1d1d6", warn: "#ff9f0a", bad: "#ff453a",
    text: "#e5e5ea", hi: "#ffffff", dim: "rgba(235,235,245,.45)", track: "rgba(255,255,255,.1)" },
  vaporwave: { ...BASE, name: "Vaporwave", radius: 10,
    bg: "linear-gradient(135deg, rgba(38,30,86,.8), rgba(96,40,120,.66))", border: "rgba(126,249,255,.45)",
    shadow: "0 0 22px rgba(255,159,243,.25)", a1: "#7ef9ff", a2: "#ff9ff3", ok: "#a3ffcf", warn: "#fff59d", bad: "#ff7aa2",
    text: "#f3e8ff", hi: "#ffffff", dim: "rgba(243,232,255,.6)" },
  aurora: { ...BASE, name: "Aurora Boreal", font: SANS, radius: 18,
    bg: "linear-gradient(150deg, rgba(4,24,30,.86), rgba(14,40,48,.7) 45%, rgba(48,20,72,.7))",
    border: "rgba(80,255,190,.35)", shadow: "0 0 26px rgba(80,255,190,.16)",
    a1: "#50ffbe", a2: "#b388ff", ok: "#50ffbe", warn: "#ffd166", bad: "#ff6b8b",
    text: "#dbfff3", hi: "#ffffff", dim: "rgba(219,255,243,.55)" },
};
const THEME_KEYS = Object.keys(THEMES);
// redesenha os ícones das pastas da Mesa em segundo plano logo após trocar modelo/cor
const PASTAS_JA = `( osascript -l JavaScript "$HOME/Library/Application Support/Übersicht/widgets/HiTech-HUD.widget/pastas.jxa" >/dev/null 2>&1 & )`;
const themeName = () => { try { return localStorage.getItem("hitech-hud-theme") || "cyber"; } catch (e) { return "cyber"; } };
const T = () => THEMES[themeName()] || THEMES.cyber;
const setTheme = (name, persist = true) => {
  try { localStorage.setItem("hitech-hud-theme", name); } catch (e) {}
  if (persist) run(`echo ${name} > "$HOME/.hitech-hud-theme"; ${PASTAS_JA}`);
};

const glow = (t, c, r = 10) => (t.glow ? `0 0 ${r}px ${c}` : "none");
const heat = (t, v, a = 60, b = 80) => (v < a ? t.ok : v < b ? t.warn : t.bad);

const Corners = ({ t }) => {
  const s = { position: "absolute", width: 12, height: 12, borderColor: t.a1, borderStyle: "solid", pointerEvents: "none" };
  return (
    <div>
      <div style={{ ...s, top: 0, left: 0, borderWidth: "2px 0 0 2px" }} />
      <div style={{ ...s, top: 0, right: 0, borderWidth: "2px 2px 0 0" }} />
      <div style={{ ...s, bottom: 0, left: 0, borderWidth: "0 0 2px 2px" }} />
      <div style={{ ...s, bottom: 0, right: 0, borderWidth: "0 2px 2px 0" }} />
    </div>
  );
};

const Card = ({ t, children, onClick }) => (
  <div onClick={onClick} style={{
    position: "relative", overflow: "hidden", boxSizing: "border-box", width: "100%",
    fontFamily: t.font, color: t.text, fontSize: 11, background: t.bg,
    border: `1px solid ${t.border}`, borderRadius: t.radius, padding: "12px 14px",
    boxShadow: t.shadow, WebkitBackdropFilter: "blur(16px) saturate(140%)", backdropFilter: "blur(16px) saturate(140%)",
  }}>
    {t.scan && <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "repeating-linear-gradient(0deg, rgba(255,255,255,.035) 0 1px, transparent 1px 3px)" }} />}
    {t.corners && <Corners t={t} />}
    <div style={{ position: "relative" }}>{children}</div>
  </div>
);

const Head = ({ t, title, right, rightColor }) => (
  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, letterSpacing: 2, color: t.a1, marginBottom: 6, fontWeight: t.font === SANS ? 600 : 400 }}>
    <span>{t.font === SANS ? title : `▍${title}`}</span>
    {right ? <span style={{ color: rightColor || t.ok, textShadow: glow(t, rightColor || t.ok, 6) }}>{right}</span> : null}
  </div>
);

const Row = ({ t, label, value, color }) => (
  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
    <span style={{ color: t.dim }}>{label}</span><span style={{ color: color || t.hi }}>{value}</span>
  </div>
);

const Bar = ({ t, v, color }) => (
  <div style={{ height: 6, background: t.track, borderRadius: Math.min(3, t.radius), overflow: "hidden", marginTop: 3 }}>
    <div style={{ width: `${Math.min(100, Math.max(0, v))}%`, height: "100%", background: `linear-gradient(90deg, ${color}55, ${color})`, boxShadow: glow(t, color, 8), transition: "width .8s" }} />
  </div>
);

const Spark = ({ t, data, color, color2, data2, max, w = 270, h = 34 }) => {
  if (!data || data.length < 2) return <svg width={w} height={h} style={{ display: "block", marginTop: 6 }} />;
  const m = max || Math.max(1, ...data, ...(data2 || []));
  const pts = (arr) => arr.map((d, i) => `${((i / (arr.length - 1)) * w).toFixed(1)},${(h - (Math.min(d, m) / m) * (h - 2) - 1).toFixed(1)}`).join(" ");
  const f = (c) => (t.glow ? { filter: `drop-shadow(0 0 3px ${c})` } : {});
  return (
    <svg width={w} height={h} style={{ display: "block", marginTop: 6 }}>
      <polygon points={`0,${h} ${pts(data)} ${w},${h}`} fill={`${color}22`} />
      <polyline points={pts(data)} fill="none" stroke={color} strokeWidth="1.5" style={f(color)} />
      {data2 && data2.length > 1 ? <polyline points={pts(data2)} fill="none" stroke={color2} strokeWidth="1.5" style={f(color2)} /> : null}
    </svg>
  );
};

const Big = ({ t, value, unit, color, size = 22 }) => (
  <span>
    <span style={{ fontSize: size, color, textShadow: glow(t, color), fontWeight: t.font === SANS ? 300 : 400 }}>{value}</span>
    {unit ? <span style={{ fontSize: 10, color: t.dim }}> {unit}</span> : null}
  </span>
);

const pos = (top, left, width) => `top:${top}px; left:${left}px; width:${width}px;`;
const MODELS = [["hitech", "Hi-Tech"], ["armadura", "Armadura"], ["ciborgue", "Ciborgue"], ["cyberpunk", "Cyberpunk"], ["carro", "Painel de Carro"], ["terminal", "Terminal Hacker"], ["retro", "Retrô 2000"]];
const modelName = () => { try { return localStorage.getItem("hitech-hud-model") || "hitech"; } catch (e) { return "hitech"; } };
const setModel = (m, persist = true) => {
  try { localStorage.setItem("hitech-hud-model", m); } catch (e) {}
  if (persist) run(`echo ${m} > "$HOME/.hitech-hud-model"; ${PASTAS_JA}`);
};
const HT_GUARD = `[ "$(cat "$HOME/.hitech-hud-model" 2>/dev/null || echo hitech)" = "hitech" ] || exit 0
`;
// ===== fim do bloco compartilhado =====

// ===== bloco compartilhado dos MODELOS (painel único) =====
const dataCmd = (me) => `
export LC_ALL=C LANG=C
export PATH=$HOME/.local/bin:$HOME/.homebrew/bin:/usr/local/bin:/opt/homebrew/bin:$PATH
now() { perl -MTime::HiRes=time -e 'printf "%.3f", time'; }
IF=$(route -n get default 2>/dev/null | awk '/interface:/{print $2}'); [ -z "$IF" ] && IF=en0
IOF=$(mktemp); (iostat -d -c 2 -w 1 disk0 | tail -1 | awk '{print $3}' > "$IOF") &
T0=$(now); S1=$(netstat -ibn -I $IF | awk '/<Link/{print $(NF-4)" "$(NF-1); exit}')
CPU=$(top -l 2 -n 0 -s 1 | awk '/CPU usage/{u=$3+0; s=$5+0} END{print u+s}')
S2=$(netstat -ibn -I $IF | awk '/<Link/{print $(NF-4)" "$(NF-1); exit}'); T1=$(now)
wait; IO=$(cat "$IOF"); rm -f "$IOF"
LOAD=$(sysctl -n vm.loadavg | awk '{print $2}')
CORES=$(sysctl -n hw.logicalcpu)
MODEL=$(sysctl -n machdep.cpu.brand_string | sed 's/(R)//g; s/(TM)//g; s/CPU //')
TOTAL=$(sysctl -n hw.memsize)
USED=$(vm_stat | awk -v ps=$(pagesize) '/Pages active/{a=$3+0} /Pages wired/{w=$4+0} /occupied by compressor/{c=$5+0} END{printf "%.0f", (a+w+c)*ps}')
TEMP=""; GPU=""; FAN=""
if command -v osx-cpu-temp >/dev/null 2>&1; then
  TEMP=$(osx-cpu-temp -c | tr -dc '0-9.'); GPU=$(osx-cpu-temp -g | tr -dc '0-9.')
  FAN=$(osx-cpu-temp -f | awk '{for(i=1;i<NF;i++) if($(i+1)=="RPM"){print $i; exit}}')
fi
DF=$(df -k /System/Volumes/Data 2>/dev/null | awk 'NR==2{print $2" "$4}'); [ -z "$DF" ] && DF=$(df -k / | awk 'NR==2{print $2" "$4}')
IP=$(ipconfig getifaddr $IF 2>/dev/null)
PING=$(ping -c 1 -t 1 1.1.1.1 2>/dev/null | awk -F'time=' '/time=/{split($2,a," "); print a[1]}')
BOOT=$(sysctl -n kern.boottime | awk -F'[ ,]+' '{print $4}')
B=$(pmset -g batt); PCT=$(echo "$B" | grep -Eo '[0-9]+%' | head -1 | tr -d '%')
AC=0; echo "$B" | head -1 | grep -q "AC Power" && AC=1
BAT=$(ioreg -rn AppleSmartBattery | awk '/^ *"Voltage" = /{v=$3} /^ *"Amperage" = /{a=$3} /^ *"CycleCount" = /{c=$3} END{ if (length(a) >= 19) { l = substr(a, length(a)-6) + 0; a = -(9551616 - l) }; printf "%s %s %s", v+0, a+0, c+0 }')
PROCS=$(ps -Aceo pcpu=,comm= -r | head -5 | awk '{c=$1; $1=""; sub(/^ /,""); gsub(/"/,""); printf "%s{\\"n\\":\\"%s\\",\\"c\\":\\"%s\\"}", (NR>1?",":""), $0, c}')
F="$HOME/.hitech-hud-speed.json"; L="$HOME/.hitech-hud-speed.lock"; NOW=$(date +%s)
[ -d "$L" ] && [ $(( NOW - $(stat -f %m "$L") )) -gt 300 ] && rmdir "$L"
AGE=999999; [ -f "$F" ] && AGE=$(( NOW - $(stat -f %m "$F") ))
if [ $AGE -gt 1800 ] && mkdir "$L" 2>/dev/null; then
  ( NQ=$(networkQuality -c -s 2>/dev/null | tr -d '\\n'); IPP=$(curl -s --max-time 5 https://api.ipify.org)
    case "$NQ" in \\{*\\}) ;; *) NQ=null ;; esac; case "$IPP" in *[!0-9.:a-f]*) IPP="" ;; esac
    printf '{"nq":%s,"ip":"%s","at":%s}' "\${NQ:-null}" "$IPP" "$(date +%s)" > "$F.tmp" && mv "$F.tmp" "$F"; rmdir "$L" ) >/dev/null 2>&1 &
fi
SRUN=0; [ -d "$L" ] && SRUN=1; SP=$(cat "$F" 2>/dev/null); case "$SP" in \\{\\"nq\\"*\\}) ;; *) SP=null ;; esac
printf '{"cpu":%s,"t0":%s,"t1":%s,"s1":"%s","s2":"%s","io":"%s","load":"%s","cores":"%s","model":"%s","total":%s,"used":%s,"temp":"%s","gpu":"%s","fan":"%s","df":"%s","ip":"%s","ping":"%s","if":"%s","boot":"%s","pct":"%s","ac":%s,"bat":"%s","procs":[%s],"srun":%s,"sp":%s,"mf":"%s","tf":"%s"}' \\
 "\${CPU:-0}" "\${T0:-0}" "\${T1:-1}" "$S1" "$S2" "$IO" "$LOAD" "$CORES" "$MODEL" "\${TOTAL:-1}" "\${USED:-0}" "$TEMP" "$GPU" "$FAN" "$DF" "$IP" "$PING" "$IF" "$BOOT" "$PCT" "$AC" "$BAT" "$PROCS" "$SRUN" "\${SP:-null}" "$(cat "$HOME/.hitech-hud-model" 2>/dev/null)" "$(cat "$HOME/.hitech-hud-theme" 2>/dev/null)"
`;

const modelInitial = { d: null, cpuH: [], dnH: [], upH: [], wH: [], tH: [], totalDn: 0 };

const modelUpdate = (event, prev) => {
  if (event.type !== "UB/COMMAND_RAN") return prev;
  if (event.error) return { ...prev, err: String(event.error).slice(0, 300) };
  let r;
  try { r = JSON.parse(event.output); } catch (e) { return { ...prev, err: `dados inválidos: ${String(event.output).slice(0, 240)}` }; }
  if (r.skip) return prev;
  const dt = Math.max(0.3, (r.t1 - r.t0) || 1);
  const [i1, o1] = (r.s1 || "0 0").split(" ").map(Number);
  const [i2, o2] = (r.s2 || "0 0").split(" ").map(Number);
  const dn = Math.max(0, (i2 - i1) / dt || 0), up = Math.max(0, (o2 - o1) / dt || 0);
  const [dfT, dfA] = (r.df || "1 0").split(" ").map(Number);
  const [v, a, cyc] = (r.bat || "0 0 0").split(" ").map(Number);
  const watts = (v * a) / 1e6;
  const nq = (r.sp && r.sp.nq) || {};
  const d = {
    cpu: r.cpu, ram: (r.used / r.total) * 100, usedGB: r.used / 1073741824, totalGB: r.total / 1073741824,
    temp: parseFloat(r.temp) || 0, gpu: parseFloat(r.gpu) || 0, fan: parseInt(r.fan, 10) || 0,
    load: r.load, cores: r.cores, model: r.model,
    disk: ((dfT - dfA) / dfT) * 100, diskUsedGB: (dfT - dfA) / 1048576, diskTotalGB: dfT / 1048576, io: parseFloat(r.io) || 0,
    dn, up, ip: r.ip, ping: parseFloat(r.ping), iface: r.if, online: !!r.ip,
    up_s: r.boot ? Math.floor(Date.now() / 1000 - parseInt(r.boot, 10)) : 0,
    bat: parseInt(r.pct, 10) || 0, ac: !!r.ac, watts, cycles: cyc,
    procs: (r.procs || []).map((p) => ({ n: p.n, c: parseFloat(String(p.c).replace(",", ".")) || 0 })), srun: !!r.srun,
    sdl: nq.dl_throughput || 0, sul: nq.ul_throughput || 0, sat: r.sp && r.sp.at ? new Date(r.sp.at * 1000) : null, pubip: r.sp && r.sp.ip,
  };
  const push = (arr, x, n = 50) => [...arr, x].slice(-n);
  return {
    ...prev, err: null, mf: (r.mf || "").trim(), tf: (r.tf || "").trim(),
    d, cpuH: push(prev.cpuH, d.cpu), dnH: push(prev.dnH, dn), upH: push(prev.upH, up),
    wH: push(prev.wH, Math.abs(watts)), tH: push(prev.tH, d.temp), totalDn: prev.totalDn + dn * dt,
  };
};

const rate = (bps) => {
  const b = bps * 8;
  if (b >= 1e6) return [(b / 1e6).toFixed(1), "Mbps"];
  if (b >= 1e3) return [(b / 1e3).toFixed(0), "Kbps"];
  return [b.toFixed(0), "bps"];
};
const upStr = (s) => `${Math.floor(s / 86400)}d ${String(Math.floor((s % 86400) / 3600)).padStart(2, "0")}h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}m`;
const clock = () => { const n = new Date(); return n.toLocaleTimeString("pt-BR"); };
const polar = (cx, cy, r, a) => [cx + r * Math.cos(((a - 90) * Math.PI) / 180), cy + r * Math.sin(((a - 90) * Math.PI) / 180)];
const arcPath = (cx, cy, r, a0, a1) => {
  if (a1 - a0 >= 359.9) a1 = a0 + 359.9;
  const [x0, y0] = polar(cx, cy, r, a0), [x1, y1] = polar(cx, cy, r, a1);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};
const clamp = (v, a = 0, b = 100) => Math.min(b, Math.max(a, v || 0));
const sparkPts = (arr, w, h, max) => {
  if (!arr || arr.length < 2) return "";
  const m = max || Math.max(1, ...arr);
  return arr.map((d, i) => `${((i / (arr.length - 1)) * w).toFixed(1)},${(h - (Math.min(d, m) / m) * (h - 2) - 1).toFixed(1)}`).join(" ");
};
const Hidden = () => null;
// ===== fim do bloco dos modelos =====
// ---------- modelo: hitech ----------
const RENDER_hitech = (() => {
// HiTech HUD — MODELO "HI-TECH" (cartões em grade automática, com 10 paletas)
const ME = "hitech";
const render = ({ d, cpuH, dnH, upH, wH }) => {
  const t = T();
  if (!d) return <Card t={t}><Head t={t} title="HI-TECH" /><span style={{ color: t.dim }}>inicializando sensores…</span></Card>;
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const [dv, du] = rate(d.dn), [uv, uu] = rate(d.up);
  const col = { display: "flex", flexDirection: "column", gap: 12, width: 300 };
  const small = { display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 10 };
  const lbl = { color: t.dim };
  const wColor = !d.ac && Math.abs(d.watts) > 30 ? t.bad : !d.ac && Math.abs(d.watts) > 15 ? t.warn : t.a1;
  const testNow = () => run(`rm -f "$HOME/.hitech-hud-speed.json"`);
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <div style={col}>
        <Card t={t}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 46, fontWeight: 200, color: t.hi, letterSpacing: 2, textShadow: t.glow ? `0 0 14px ${t.a1}, 0 0 30px ${t.a1}88` : "none" }}>
              {pad(now.getHours())}:{pad(now.getMinutes())}
            </span>
            <span style={{ fontSize: 12, color: t.a2 }}>{now.toLocaleDateString("pt-BR", { weekday: "short" }).toUpperCase()}</span>
          </div>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: t.dim }}>{now.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}</div>
          <div style={{ fontSize: 10, marginTop: 6, color: t.ok, letterSpacing: 1 }}>▲ LIGADO HÁ {upStr(d.up_s)}</div>
        </Card>
        <Card t={t}>
          <Head t={t} title="SISTEMA" right="● ONLINE" />
          <div style={{ fontSize: 9, color: t.dim }}>{d.model} · {d.cores} threads</div>
          <Row t={t} label="CPU" value={`${d.cpu.toFixed(1)}%`} color={heat(t, d.cpu)} />
          <Bar t={t} v={d.cpu} color={heat(t, d.cpu)} />
          <Spark t={t} data={cpuH} color={t.a1} max={100} />
          <Row t={t} label="RAM" value={`${d.usedGB.toFixed(1)} / ${d.totalGB.toFixed(0)} GB`} color={heat(t, d.ram, 70, 88)} />
          <Bar t={t} v={d.ram} color={heat(t, d.ram, 70, 88)} />
          {d.temp > 0 ? (
            <div>
              <Row t={t} label="TEMP CPU" value={`${d.temp.toFixed(1)} °C`} color={heat(t, d.temp, 70, 88)} />
              <Bar t={t} v={d.temp} color={heat(t, d.temp, 70, 88)} />
            </div>
          ) : <Row t={t} label="TEMP" value="sensor não instalado" color={t.warn} />}
          <div style={{ ...small, marginTop: 10 }}>
            <span><span style={lbl}>FAN </span><span style={{ color: t.a2 }}>{d.fan ? `${d.fan} rpm` : "--"}</span></span>
            <span><span style={lbl}>GPU </span>{d.gpu ? `${d.gpu.toFixed(0)}°C` : "--"}</span>
            <span><span style={lbl}>LOAD </span>{d.load}</span>
          </div>
        </Card>
      </div>

      <div style={col}>
        <Card t={t}>
          <Head t={t} title={`REDE · ${d.iface}`} right={d.online ? "● CONECTADO" : "● OFFLINE"} rightColor={d.online ? t.ok : t.bad} />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div><div style={{ fontSize: 9, ...lbl }}>▼ DOWNLOAD</div><Big t={t} value={dv} unit={du} color={t.a1} /></div>
            <div style={{ textAlign: "right" }}><div style={{ fontSize: 9, ...lbl }}>▲ UPLOAD</div><Big t={t} value={uv} unit={uu} color={t.a2} /></div>
          </div>
          <Spark t={t} data={dnH} data2={upH} color={t.a1} color2={t.a2} h={40} />
          <div style={small}>
            <span><span style={lbl}>PING </span><span style={{ color: isNaN(d.ping) ? t.bad : d.ping < 40 ? t.ok : t.warn }}>{isNaN(d.ping) ? "--" : `${d.ping.toFixed(0)} ms`}</span></span>
            <span><span style={lbl}>IP </span>{d.ip || "--"}</span>
          </div>
        </Card>
        <Card t={t} onClick={testNow}>
          <Head t={t} title="SPEEDTEST" right={d.srun ? "◌ MEDINDO…" : "↻ clique p/ medir"} rightColor={d.srun ? t.warn : t.dim} />
          <div style={{ display: "flex", justifyContent: "space-between", cursor: "pointer" }}>
            <div><div style={{ fontSize: 9, ...lbl }}>▼ DOWN</div><Big t={t} value={d.sdl ? (d.sdl / 1e6).toFixed(1) : "--"} unit="Mbps" color={t.a1} size={24} /></div>
            <div style={{ textAlign: "right" }}><div style={{ fontSize: 9, ...lbl }}>▲ UP</div><Big t={t} value={d.sul ? (d.sul / 1e6).toFixed(1) : "--"} unit="Mbps" color={t.a2} size={24} /></div>
          </div>
          <div style={{ fontSize: 9, ...lbl, marginTop: 4 }}>{d.sat ? `último teste ${d.sat.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })} · IP público ${d.pubip || "--"}` : "primeiro teste leva ~30 s"}</div>
        </Card>
        <Card t={t}>
          <Head t={t} title="ARMAZENAMENTO" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span><Big t={t} value={`${d.disk.toFixed(0)}%`} color={heat(t, d.disk, 75, 90)} /><span style={lbl}> usado</span></span>
            <span>{d.diskUsedGB.toFixed(0)} / {d.diskTotalGB.toFixed(0)} GB</span>
          </div>
          <Bar t={t} v={d.disk} color={heat(t, d.disk, 75, 90)} />
          <div style={small}>
            <span><span style={lbl}>I/O </span><span style={{ color: t.a1 }}>{d.io.toFixed(1)} MB/s</span></span>
            <span><span style={lbl}>LIVRE </span>{(d.diskTotalGB - d.diskUsedGB).toFixed(0)} GB</span>
          </div>
        </Card>
      </div>

      <div style={col}>
        <Card t={t}>
          <Head t={t} title="ENERGIA" right={d.ac ? "⚡ TOMADA" : "BATERIA"} rightColor={d.ac ? t.ok : t.dim} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Big t={t} value={`${d.bat}%`} color={d.bat > 40 ? t.ok : d.bat > 20 ? t.warn : t.bad} size={24} />
            <Big t={t} value={Math.abs(d.watts).toFixed(1)} unit="W" color={wColor} size={24} />
          </div>
          <Bar t={t} v={d.bat} color={d.bat > 40 ? t.ok : d.bat > 20 ? t.warn : t.bad} />
          <Spark t={t} data={wH} color={wColor} h={26} />
          <div style={small}><span><span style={lbl}>CICLOS </span>{d.cycles || "--"}</span><span style={lbl}>{d.watts > 0.1 ? "carregando" : d.watts < -0.1 ? "consumo da bateria" : ""}</span></div>
        </Card>
        <Card t={t}>
          <Head t={t} title="PROCESSOS" />
          {d.procs.map((p, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              <span style={{ maxWidth: 200, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", color: i === 0 ? t.hi : t.dim }}>{String(i + 1).padStart(2, "0")} {p.n}</span>
              <span style={{ color: t.a1 }}>{(+p.c).toFixed(1)}%</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

return render;
})();

// ---------- modelo: armadura ----------
const RENDER_armadura = (() => {
// HiTech HUD — MODELO "ARMADURA" (HUD de armadura robótica)
const ME = "armadura";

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

const render = ({ d, cpuH, dnH }) => {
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

return render;
})();

// ---------- modelo: ciborgue ----------
const RENDER_ciborgue = (() => {
// HiTech HUD — MODELO "CIBORGUE" (sinais vitais biomecânicos)
const ME = "ciborgue";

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

const render = ({ d, cpuH, dnH, upH }) => {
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

return render;
})();

// ---------- modelo: cyberpunk ----------
const RENDER_cyberpunk = (() => {
// HiTech HUD — MODELO "CYBERPUNK" (amarelo/preto, glitch, faixas de alerta)
const ME = "cyberpunk";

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

const render = ({ d, cpuH, dnH, upH }) => {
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

return render;
})();

// ---------- modelo: carro ----------
const RENDER_carro = (() => {
// HiTech HUD — MODELO "PAINEL DE CARRO"
// Conta-giros = CPU · Velocímetro = download · Combustível = bateria · Temperatura do motor = CPU °C
const ME = "carro";

const RED = "#ff2a1f", WH = "#f4f4f4", AMB = "#ffb02e", GRN = "#3dff6e", BLU = "#3db4ff", DIM = "#8a8f98";
const A0 = -130, A1 = 130;

const Dial = ({ size = 290, value, max, majors, label, unit, big, redFrom, disp }) => {
  const c = size / 2, r = c - 14;
  const ang = A0 + ((A1 - A0) * clamp(value, 0, max)) / max;
  const ticks = [];
  const steps = majors * 5;
  for (let i = 0; i <= steps; i++) {
    const a = A0 + ((A1 - A0) * i) / steps, major = i % 5 === 0;
    const [x0, y0] = polar(c, c, r, a), [x1, y1] = polar(c, c, r - (major ? 16 : 8), a);
    const red = redFrom != null && (i / steps) * max >= redFrom;
    ticks.push(<line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={red ? RED : WH} strokeWidth={major ? 3 : 1.2} />);
    if (major) {
      const [tx, ty] = polar(c, c, r - 32, a);
      ticks.push(<text key={`t${i}`} x={tx} y={ty + 5} fill={red ? RED : WH} fontSize="15" textAnchor="middle" fontWeight="600">{Math.round(((i / steps) * max) / (big ? big : 1))}</text>);
    }
  }
  const [nx, ny] = polar(c, c, r - 8, ang), [bx, by] = polar(c, c, 22, ang + 180);
  return (
    <svg width={size} height={size}>
      <defs><radialGradient id={`dial-${label}`}><stop offset="0%" stopColor="#1c2028" /><stop offset="100%" stopColor="#07080b" /></radialGradient></defs>
      <circle cx={c} cy={c} r={c - 2} fill={`url(#dial-${label})`} stroke="#3a3f48" strokeWidth="3" />
      <circle cx={c} cy={c} r={c - 7} fill="none" stroke="#c8ccd4" strokeOpacity=".25" strokeWidth="1" />
      <path d={arcPath(c, c, r + 4, A0, ang)} stroke={BLU} strokeWidth="3" fill="none" style={{ filter: `drop-shadow(0 0 6px ${BLU})` }} />
      {ticks}
      <text x={c} y={c + 52} fill={DIM} fontSize="12" textAnchor="middle" letterSpacing="2">{label}</text>
      <text x={c} y={c + 86} fill={WH} fontSize="30" textAnchor="middle" fontWeight="300">{disp != null ? disp : value.toFixed(value < 10 ? 1 : 0)}</text>
      <text x={c} y={c + 102} fill={DIM} fontSize="11" textAnchor="middle">{unit}</text>
      <line x1={bx} y1={by} x2={nx} y2={ny} stroke={RED} strokeWidth="4" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 6px ${RED})`, transition: "all .8s cubic-bezier(.4,1.6,.6,1)" }} />
      <circle cx={c} cy={c} r="13" fill="#22262e" stroke="#555" strokeWidth="2" />
    </svg>
  );
};

const Mini = ({ v, lo, hi, warnAt, label }) => {
  const w = 120, h = 70, c = w / 2, cy = 62, r = 48;
  const a = -70 + (140 * clamp(v)) / 100;
  const [nx, ny] = polar(c, cy, r - 6, a);
  return (
    <svg width={w} height={h}>
      <path d={arcPath(c, cy, r, -70, 70)} stroke="#3a3f48" strokeWidth="6" fill="none" />
      <path d={arcPath(c, cy, r, -70 + 140 * (warnAt / 100), 70)} stroke={RED} strokeWidth="6" fill="none" opacity=".8" />
      <text x="10" y="66" fill={WH} fontSize="11" fontWeight="700">{lo}</text>
      <text x={w - 10} y="66" fill={WH} fontSize="11" fontWeight="700" textAnchor="end">{hi}</text>
      <text x={c} y="40" fill={DIM} fontSize="9" textAnchor="middle" letterSpacing="1">{label}</text>
      <line x1={c} y1={cy} x2={nx} y2={ny} stroke={AMB} strokeWidth="3" strokeLinecap="round" />
      <circle cx={c} cy={cy} r="5" fill="#22262e" stroke={AMB} />
    </svg>
  );
};

const Lamp = ({ on, color, icon, title }) => (
  <div title={title} style={{ width: 34, height: 26, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
    color: on ? color : "#2b2f36", textShadow: on ? `0 0 10px ${color}` : "none" }}>{icon}</div>
);

const render = ({ d, totalDn }) => {
  const font = { fontFamily: '-apple-system, "SF Pro Display", "Helvetica Neue", sans-serif', color: WH };
  const shell = { ...font, width: 880, boxSizing: "border-box", padding: "18px 22px", borderRadius: "120px 120px 40px 40px",
    background: "repeating-linear-gradient(45deg, #111317 0 3px, #16191e 3px 6px)", border: "2px solid #2a2e36",
    boxShadow: "inset 0 0 40px #000, 0 10px 40px rgba(0,0,0,.6)" };
  if (!d) return <div style={shell}>DANDO A PARTIDA…</div>;
  const mbps = (d.dn * 8) / 1e6;
  const vmax = d.sdl ? Math.max(20, Math.ceil(d.sdl / 1e6 / 50) * 50) : 100;
  const n = new Date();
  return (
    <div style={shell}>
      <style>{"@keyframes car-blink{50%{opacity:.2}}"}</style>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Dial value={d.cpu / 10} max={10} majors={10} label="RPM ×1000" unit="% de CPU" disp={d.cpu.toFixed(0)} redFrom={8.5} />
        <div style={{ width: 230, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 2 }}>
            <Lamp on={d.temp > 85} color={RED} icon="🌡" title="Superaquecimento" />
            <Lamp on={d.bat < 20 && !d.ac} color={AMB} icon="⛽" title="Bateria baixa" />
            <Lamp on={!d.online} color={RED} icon="⚠" title="Sem internet" />
            <Lamp on={d.ram > 90} color={AMB} icon="⚙" title="Memória alta" />
            <Lamp on={d.ac} color={GRN} icon="⚡" title="Na tomada" />
            <Lamp on={d.online} color={BLU} icon="◉" title="Online" />
          </div>
          <div style={{ margin: "10px auto", width: 200, padding: "12px 10px", borderRadius: 14, background: "linear-gradient(180deg, #0b1a24, #050a0f)", border: "1px solid #1f3442", boxShadow: `inset 0 0 18px ${BLU}33` }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: DIM }}>
              <span>{n.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span><span>{d.temp ? `${d.temp.toFixed(0)}°C` : "--"}</span>
            </div>
            <div style={{ fontSize: 46, fontWeight: 700, color: BLU, textShadow: `0 0 12px ${BLU}` }}>D</div>
            <div style={{ fontSize: 10, color: DIM, letterSpacing: 1 }}>ODÔMETRO</div>
            <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 15, letterSpacing: 2 }}>{upStr(d.up_s)}</div>
            <div style={{ fontSize: 10, color: DIM, marginTop: 6 }}>TRIP · baixado</div>
            <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 13 }}>{(totalDn / 1048576).toFixed(1)} MB</div>
            <div style={{ fontSize: 10, color: DIM, marginTop: 6 }}>CONSUMO · {Math.abs(d.watts).toFixed(1)} W</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Mini v={(d.temp / 105) * 100} lo="C" hi="H" warnAt={80} label="TEMP" />
            <Mini v={d.bat} lo="E" hi="F" warnAt={100} label={`⛽ ${d.bat}%`} />
          </div>
        </div>
        <Dial value={mbps} max={vmax} majors={vmax >= 500 ? 10 : 5} label="DOWNLOAD" unit="Mbps" />
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 6, fontSize: 11, color: DIM, letterSpacing: 1 }}>
        <span>RAM <b style={{ color: WH }}>{d.usedGB.toFixed(1)}/{d.totalGB.toFixed(0)} GB</b></span>
        <span>DISCO <b style={{ color: WH }}>{d.disk.toFixed(0)}%</b></span>
        <span>FAN <b style={{ color: WH }}>{d.fan ? `${d.fan} rpm` : "--"}</b></span>
        <span>PING <b style={{ color: WH }}>{isNaN(d.ping) ? "--" : `${d.ping.toFixed(0)} ms`}</b></span>
        <span>SPEEDTEST <b style={{ color: WH }}>{d.sdl ? `${(d.sdl / 1e6).toFixed(0)}↓ ${(d.sul / 1e6).toFixed(0)}↑` : d.srun ? "medindo" : "--"}</b></span>
        <span>UPLOAD <b style={{ color: WH }}>{rate(d.up).join(" ")}</b></span>
      </div>
    </div>
  );
};

return render;
})();

// ---------- modelo: terminal ----------
const RENDER_terminal = (() => {
// HiTech HUD — MODELO "TERMINAL HACKER"
const ME = "terminal";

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

const render = ({ d, cpuH, dnH }) => {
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

return render;
})();

// ---------- modelo: retro ----------
const RENDER_retro = (() => {
// HiTech HUD — MODELO "RETRÔ 2000" (janelas de PC antigo, design original)
const ME = "retro";

const BODY = "#e6e1d6", TXT = "#1d1d1d", OR = "#f07c1a", TEAL = "#0f8a8a";
const bevelOut = { borderTop: "2px solid #fff", borderLeft: "2px solid #fff", borderRight: "2px solid #7d786d", borderBottom: "2px solid #7d786d" };
const bevelIn = { borderTop: "2px solid #7d786d", borderLeft: "2px solid #7d786d", borderRight: "2px solid #fff", borderBottom: "2px solid #fff" };

const Win = ({ title, icon, w, children }) => (
  <div style={{ width: w, boxSizing: "border-box", background: BODY, borderRadius: "9px 9px 3px 3px", overflow: "hidden", boxShadow: "3px 4px 0 rgba(0,0,0,.35)", border: "1px solid #3a2f63" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 6px", color: "#fff", fontWeight: 700, fontSize: 12,
      background: "linear-gradient(180deg, #6d5bd0 0%, #4a37b0 45%, #3a2894 55%, #20a5a5 100%)", textShadow: "1px 1px 0 #1b1250" }}>
      <span>{icon}</span><span style={{ flex: 1 }}>{title}</span>
      {["_", "□", "×"].map((b, i) => (
        <span key={i} style={{ width: 18, height: 16, borderRadius: 4, fontSize: 11, lineHeight: "15px", textAlign: "center",
          background: i === 2 ? "linear-gradient(180deg,#ff9a7a,#d9431f)" : "linear-gradient(180deg,#a99cf0,#5a47c0)", border: "1px solid #fff" }}>{b}</span>
      ))}
    </div>
    <div style={{ padding: 10 }}>{children}</div>
  </div>
);
const Group = ({ label, children }) => (
  <fieldset style={{ border: "1px solid #a8a296", borderRadius: 3, padding: "6px 8px 8px", margin: "0 0 8px" }}>
    <legend style={{ fontSize: 11, color: TEAL, padding: "0 4px" }}>{label}</legend>{children}
  </fieldset>
);
const Prog = ({ v, color = OR }) => (
  <div style={{ ...bevelIn, height: 16, background: "#fff", padding: 1, display: "flex", gap: 2 }}>
    {Array.from({ length: 22 }).map((_, i) => (
      <div key={i} style={{ flex: 1, background: i < (clamp(v) / 100) * 22 ? `linear-gradient(180deg, #ffd3a8, ${color} 50%, #b85a0a)` : "transparent" }} />
    ))}
  </div>
);
const Line = ({ k, v }) => (<div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 3 }}><span>{k}</span><b>{v}</b></div>);

const render = ({ d, cpuH, dnH }) => {
  const font = { fontFamily: 'Tahoma, Verdana, "Lucida Grande", sans-serif', color: TXT, fontSize: 11 };
  if (!d) return <div style={font}><Win title="Carregando…" icon="⌛" w={260}>Por favor, aguarde…</Win></div>;
  const [dv, du] = rate(d.dn), [uv, uu] = rate(d.up);
  const graph = (arr, max, color) => (
    <div style={{ ...bevelIn, background: "#000", height: 60, position: "relative" }}>
      <svg width="100%" height="56" viewBox="0 0 230 56" preserveAspectRatio="none" style={{ display: "block" }}>
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 46} y1="0" x2={i * 46} y2="56" stroke="#0a4a0a" />)}
        {Array.from({ length: 4 }).map((_, i) => <line key={`h${i}`} x1="0" y1={i * 14} x2="230" y2={i * 14} stroke="#0a4a0a" />)}
        <polyline points={sparkPts(arr, 230, 56, max)} fill="none" stroke={color} strokeWidth="1.5" />
      </svg>
    </div>
  );
  return (
    <div style={{ ...font, display: "flex", gap: 14, alignItems: "flex-start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Win title="Monitor do Sistema" icon="🖥" w={280}>
          <Group label="Uso da CPU">
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ ...bevelIn, background: "#000", color: "#3f3", fontFamily: "Menlo, monospace", fontSize: 18, padding: "4px 6px", width: 64, textAlign: "center" }}>{d.cpu.toFixed(0)}%</div>
              <div style={{ flex: 1 }}>{graph(cpuH, 100, "#3f3")}</div>
            </div>
          </Group>
          <Group label="Memória"><Prog v={d.ram} /><Line k="Em uso" v={`${d.usedGB.toFixed(1)} de ${d.totalGB.toFixed(0)} GB`} /></Group>
          <Group label="Temperatura"><Prog v={(d.temp / 105) * 100} color={d.temp > 85 ? "#d22" : OR} /><Line k="Processador" v={d.temp ? `${d.temp.toFixed(0)} °C` : "--"} /><Line k="Ventoinha" v={d.fan ? `${d.fan} rpm` : "--"} /></Group>
        </Win>
        <Win title="Disco Principal" icon="💾" w={280}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ fontSize: 30 }}>💽</div>
            <div style={{ flex: 1 }}><Prog v={d.disk} color="#2c6fd1" /><Line k="Usado" v={`${d.diskUsedGB.toFixed(0)} GB`} /><Line k="Livre" v={`${(d.diskTotalGB - d.diskUsedGB).toFixed(0)} GB`} /><Line k="Velocidade" v={`${d.io.toFixed(1)} MB/s`} /></div>
          </div>
        </Win>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Win title="Conexão de Rede" icon="🌐" w={280}>
          <Group label={`Atividade · ${d.iface}`}>{graph(dnH, null, "#ff0")}<Line k="Recebidos" v={`${dv} ${du}`} /><Line k="Enviados" v={`${uv} ${uu}`} /></Group>
          <Line k="Status" v={d.online ? "Conectado" : "Desconectado"} /><Line k="Endereço IP" v={d.ip || "--"} />
          <Line k="Ping" v={isNaN(d.ping) ? "--" : `${d.ping.toFixed(0)} ms`} />
          <Line k="Velocidade medida" v={d.sdl ? `${(d.sdl / 1e6).toFixed(0)} / ${(d.sul / 1e6).toFixed(0)} Mbps` : d.srun ? "testando…" : "--"} />
        </Win>
        <Win title="Opções de Energia" icon="🔋" w={280}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ fontSize: 30 }}>{d.ac ? "🔌" : "🔋"}</div>
            <div style={{ flex: 1 }}><Prog v={d.bat} color={d.bat < 20 ? "#d22" : "#2a9d2a"} /><Line k="Carga" v={`${d.bat}%`} /><Line k="Consumo" v={`${Math.abs(d.watts).toFixed(1)} W`} /></div>
          </div>
        </Win>
        <div style={{ ...bevelOut, background: BODY, padding: "4px 8px", display: "flex", justifyContent: "space-between", boxShadow: "3px 4px 0 rgba(0,0,0,.35)" }}>
          <span style={{ ...bevelOut, padding: "1px 10px", fontWeight: 700, background: "linear-gradient(180deg,#9ce29c,#2f9d2f)", color: "#fff", borderRadius: 8 }}>◆ Menu</span>
          <span style={{ ...bevelIn, padding: "1px 8px" }}>⏱ {upStr(d.up_s)} · {new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
      </div>
    </div>
  );
};

return render;
})();
const RENDERERS = {hitech: RENDER_hitech, armadura: RENDER_armadura, ciborgue: RENDER_ciborgue, cyberpunk: RENDER_cyberpunk, carro: RENDER_carro, terminal: RENDER_terminal, retro: RENDER_retro};

// ===== WIDGET PRINCIPAL: barra de troca de modelo + modelo ativo =====
export const command = dataCmd();
export const refreshFrequency = 2000;
export const className = "top:34px; left:24px;";

export const initialState = { ...modelInitial, model: modelName(), theme: themeName(), menu: null, synced: false };

export const updateState = (e, prev) => {
  if (e.type === "HUD/MODEL") return { ...prev, model: e.model, menu: null };
  if (e.type === "HUD/THEME") return { ...prev, theme: e.theme };
  if (e.type === "HUD/MENU") return { ...prev, menu: prev.menu === e.menu ? null : e.menu };
  const s = modelUpdate(e, prev);
  if (s === prev || prev.synced) return s;
  // 1ª leitura: usa a escolha salva em disco (sobrevive a reinícios)
  let { model, theme } = s;
  if (s.mf && RENDERERS[s.mf]) { model = s.mf; setModel(model, false); }
  if (s.tf && THEMES[s.tf]) { theme = s.tf; setTheme(theme, false); }
  return { ...s, model, theme, synced: true };
};

const ModelBar = ({ model, theme, menu, dispatch }) => {
  const n = MODELS.length;
  const i = Math.max(0, MODELS.findIndex(([k]) => k === model));
  const ti = Math.max(0, THEME_KEYS.indexOf(theme));
  const goM = (k) => (ev) => { ev.stopPropagation(); setModel(k); dispatch({ type: "HUD/MODEL", model: k }); };
  const goT = (k) => (ev) => { ev.stopPropagation(); setTheme(k); dispatch({ type: "HUD/THEME", theme: k }); };
  const openMenu = (m) => (ev) => { ev.stopPropagation(); dispatch({ type: "HUD/MENU", menu: m }); };
  const pill = { display: "inline-flex", alignItems: "center", gap: 2, background: "rgba(14,16,22,.82)", border: "1px solid rgba(255,255,255,.16)",
    borderRadius: 999, padding: 3, boxShadow: "0 4px 18px rgba(0,0,0,.35)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)" };
  const b = { cursor: "pointer", userSelect: "none", padding: "5px 11px", borderRadius: 999, color: "#fff", fontSize: 12 };
  const nameBtn = { ...b, background: "rgba(255,255,255,.1)", fontWeight: 600, minWidth: 130, textAlign: "center" };
  const menuBox = { position: "absolute", top: 40, left: 0, zIndex: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, padding: 8,
    background: "rgba(14,16,22,.94)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 14, boxShadow: "0 10px 30px rgba(0,0,0,.5)", width: 330 };
  return (
    <div style={{ position: "relative", display: "flex", gap: 8, marginBottom: 10, fontFamily: SANS }}>
      <div style={pill}>
        <span style={b} onClick={goM(MODELS[(i - 1 + n) % n][0])}>◀</span>
        <span style={nameBtn} onClick={openMenu("m")}>🖥 {MODELS[i][1]} ▾</span>
        <span style={b} onClick={goM(MODELS[(i + 1) % n][0])}>▶</span>
      </div>
      {model === "hitech" ? (
        <div style={pill}>
          <span style={b} onClick={goT(THEME_KEYS[(ti - 1 + THEME_KEYS.length) % THEME_KEYS.length])}>◀</span>
          <span style={{ ...nameBtn, minWidth: 110 }} onClick={openMenu("t")}>🎨 {THEMES[theme].name} ▾</span>
          <span style={b} onClick={goT(THEME_KEYS[(ti + 1) % THEME_KEYS.length])}>▶</span>
        </div>
      ) : null}
      {menu === "m" ? (
        <div style={menuBox}>
          {MODELS.map(([k, label]) => (
            <div key={k} onClick={goM(k)} style={{ ...b, borderRadius: 10, padding: "8px 10px", background: k === model ? "rgba(10,132,255,.55)" : "rgba(255,255,255,.07)" }}>{label}</div>
          ))}
        </div>
      ) : null}
      {menu === "t" && model === "hitech" ? (
        <div style={{ ...menuBox, left: 230 }}>
          {THEME_KEYS.map((k) => {
            const th = THEMES[k];
            return (
              <div key={k} onClick={(ev) => { goT(k)(ev); dispatch({ type: "HUD/MENU", menu: "t" }); }} style={{ cursor: "pointer", padding: "6px 8px", borderRadius: 8, background: th.bg,
                border: `1px solid ${k === theme ? th.a1 : th.border}`, fontFamily: th.font, fontSize: 11, color: th.hi }}>
                <div style={{ height: 4, borderRadius: 2, marginBottom: 4, background: `linear-gradient(90deg, ${th.a1}, ${th.a2})` }} />{th.name}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

export const render = (state, dispatch) => {
  const R = RENDERERS[state.model] || RENDERERS.hitech;
  return (
    <div>
      <ModelBar model={state.model} theme={state.theme} menu={state.menu} dispatch={dispatch} />
      {!state.d && state.err ? (
        <div style={{ fontFamily: SANS, fontSize: 12, color: "#ffd0d0", background: "rgba(60,0,0,.85)", border: "1px solid #ff5a5a", borderRadius: 12, padding: 12, maxWidth: 600 }}>
          ⚠ Não consegui ler os sensores. Mande um print disto para o Claude:<br /><code style={{ fontSize: 11, wordBreak: "break-all" }}>{state.err}</code>
        </div>
      ) : R(state)}
    </div>
  );
};
