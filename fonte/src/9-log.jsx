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
