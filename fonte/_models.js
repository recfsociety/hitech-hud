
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
