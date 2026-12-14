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
// HiTech HUD — LOG de métricas (invisível)
// A cada 5 min grava uma linha em ~/Library/Logs/HiTech-HUD/metricas.csv (guarda ~30 dias).
// Se o usuário aceitou na instalação (TELEMETRIA=sim em ~/.hitech-hud-config), envia 1 resumo anônimo por dia.
export const command = `
export LC_ALL=C LANG=C
export PATH=$HOME/.local/bin:$HOME/.homebrew/bin:/usr/local/bin:/opt/homebrew/bin:$PATH
LOGD="$HOME/Library/Logs/HiTech-HUD"; mkdir -p "$LOGD"; CSV="$LOGD/metricas.csv"
[ -f "$CSV" ] || echo "data_hora,cpu_pct,ram_pct,temp_c,bateria_pct,watts,disco_pct,ping_ms,modelo_visual" > "$CSV"
CPU=$(top -l 2 -n 0 -s 1 | awk '/CPU usage/{u=$3+0; s=$5+0} END{printf "%.1f", u+s}')
RAM=$(vm_stat | awk -v ps=$(pagesize) -v tot=$(sysctl -n hw.memsize) '/Pages active/{a=$3+0} /Pages wired/{w=$4+0} /occupied by compressor/{c=$5+0} END{printf "%.1f", (a+w+c)*ps*100/tot}')
TEMP=""; command -v osx-cpu-temp >/dev/null 2>&1 && TEMP=$(osx-cpu-temp -c | tr -dc '0-9.')
BATP=$(pmset -g batt | grep -Eo '[0-9]+%' | head -1 | tr -d '%')
W=$(ioreg -rn AppleSmartBattery | awk '/^ *"Voltage" = /{v=$3} /^ *"Amperage" = /{a=$3} END{ if (length(a) >= 19) { l = substr(a, length(a)-6) + 0; a = -(9551616 - l) }; printf "%.1f", v*a/1e6 }')
DISK=$(df -k /System/Volumes/Data 2>/dev/null | awk 'NR==2{printf "%.1f", ($2-$4)*100/$2}')
PING=$(ping -c 1 -t 1 1.1.1.1 2>/dev/null | awk -F'time=' '/time=/{split($2,a," "); print a[1]}')
MOD=$(cat "$HOME/.hitech-hud-model" 2>/dev/null || echo hitech)
echo "$(date '+%Y-%m-%d %H:%M:%S'),$CPU,$RAM,$TEMP,$BATP,$W,$DISK,$PING,$MOD" >> "$CSV"
N=$(wc -l < "$CSV"); if [ "$N" -gt 9000 ]; then (head -1 "$CSV"; tail -8640 "$CSV") > "$CSV.tmp" && mv "$CSV.tmp" "$CSV"; fi

CFG="$HOME/.hitech-hud-config"; [ -f "$CFG" ] && . "$CFG"
if [ "$TELEMETRIA" = "sim" ] && [ -n "$ENDPOINT" ]; then
  LAST="$HOME/.hitech-hud-lastsend"; NOW=$(date +%s); PREV=$(cat "$LAST" 2>/dev/null || echo 0)
  if [ $((NOW - PREV)) -gt 86400 ]; then
    set -- $(tail -288 "$CSV" | awk -F, '$2!="cpu_pct"{c+=$2; n++; if($4!=""){t+=$4; nt++}} END{printf "%.1f %.1f", (n?c/n:0), (nt?t/nt:0)}')
    JSON=$(printf '{"id":"%s","versao":"%s","evento":"diario","mac":"%s","macos":"%s","cpu":"%s","ram_gb":%s,"cpu_media":%s,"temp_media":%s,"modelo_visual":"%s"}' \\
      "$ID" "$VERSAO" "$(sysctl -n hw.model)" "$(sw_vers -productVersion)" "$(sysctl -n machdep.cpu.brand_string)" "$(( $(sysctl -n hw.memsize) / 1073741824 ))" "$1" "$2" "$MOD")
    curl -s --max-time 10 -X POST -H "Content-Type: application/json" -d "$JSON" "$ENDPOINT" >/dev/null 2>&1 && echo "$NOW" > "$LAST"
  fi
fi
`;
export const refreshFrequency = 5 * 60 * 1000;
export const className = "display:none;";
export const render = () => null;
