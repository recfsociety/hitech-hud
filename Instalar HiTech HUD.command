#!/bin/bash
# Instalador do HiTech HUD v4 — não precisa de Homebrew
VERSAO="4.0"
# Endereço que recebe as estatísticas anônimas (só usado se a pessoa aceitar). Deixe vazio para desligar.
ENDPOINT=""

DIR="$(cd "$(dirname "$0")" && pwd)"
TMP="$(mktemp -d)"
LOGD="$HOME/Library/Logs/HiTech-HUD"; mkdir -p "$LOGD"; ILOG="$LOGD/instalacao.log"

echo "=== HiTech HUD v$VERSAO ==="

# 1) Log local da máquina (fica só no seu Mac)
{
  echo "===== Instalação em $(date '+%Y-%m-%d %H:%M:%S') ====="
  echo "Versão HUD:  $VERSAO"
  echo "Mac:         $(sysctl -n hw.model)"
  echo "macOS:       $(sw_vers -productVersion) ($(sw_vers -buildVersion))"
  echo "Processador: $(sysctl -n machdep.cpu.brand_string) · $(sysctl -n hw.logicalcpu) threads"
  echo "RAM:         $(( $(sysctl -n hw.memsize) / 1073741824 )) GB"
  echo "Disco:       $(df -h /System/Volumes/Data 2>/dev/null | awk 'NR==2{print $2" total, "$4" livres"}')"
  echo "Bateria:     $(ioreg -rn AppleSmartBattery | awk '/^ *"CycleCount" = /{print $3" ciclos"}')"
} >> "$ILOG"
echo "> Informações do Mac salvas em: $ILOG"

# 2) Übersicht direto do site oficial
APP="/Applications/Übersicht.app"
if [ ! -d "$APP" ] && [ ! -d "$HOME/Applications/Übersicht.app" ]; then
  echo "> Baixando Übersicht…"
  curl -fL --progress-bar -o "$TMP/ub.zip" "https://tracesof.net/uebersicht/releases/Uebersicht-1.6.82.app.zip" || { echo "Falha ao baixar o Übersicht." | tee -a "$ILOG"; read -p "Enter"; exit 1; }
  ditto -x -k "$TMP/ub.zip" "$TMP/ub"
  SRC="$(find "$TMP/ub" -maxdepth 2 -name '*.app' | head -1)"
  if ! ditto "$SRC" "$APP" 2>/dev/null; then
    mkdir -p "$HOME/Applications"; APP="$HOME/Applications/Übersicht.app"; ditto "$SRC" "$APP"
  fi
  xattr -dr com.apple.quarantine "$APP" 2>/dev/null
  echo "Übersicht instalado em $APP" >> "$ILOG"
else
  [ -d "$APP" ] || APP="$HOME/Applications/Übersicht.app"
  echo "> Übersicht já instalado."
fi

# 3) Sensor de temperatura/ventoinha
mkdir -p "$HOME/.local/bin"
if [ ! -x "$HOME/.local/bin/osx-cpu-temp" ]; then
  if xcode-select -p >/dev/null 2>&1; then
    echo "> Compilando sensor de temperatura…"
    curl -fsL -o "$TMP/smc.c" https://raw.githubusercontent.com/lavoiesl/osx-cpu-temp/master/smc.c
    curl -fsL -o "$TMP/smc.h" https://raw.githubusercontent.com/lavoiesl/osx-cpu-temp/master/smc.h
    if cc -O2 -framework IOKit -o "$HOME/.local/bin/osx-cpu-temp" "$TMP/smc.c" 2>/dev/null; then echo "  ok"; echo "Sensor: ok" >> "$ILOG"
    else echo "  não consegui compilar (só a temperatura fica de fora)"; echo "Sensor: falhou" >> "$ILOG"; fi
  else
    echo "> Ferramentas de desenvolvedor da Apple não encontradas."
    echo "  Vai abrir uma janela pedindo para instalar: aceite e rode este instalador de novo"
    echo "  (só é preciso para temperatura e ventoinha)."
    xcode-select --install 2>/dev/null
  fi
fi

# 4) Consentimento para estatísticas anônimas
CFG="$HOME/.hitech-hud-config"
ID=$( [ -f "$CFG" ] && . "$CFG" && echo "$ID" ); [ -z "$ID" ] && ID=$(uuidgen | tr 'A-Z' 'a-z')
echo ""
echo "----------------------------------------------------------------"
echo " Deseja compartilhar dados ANÔNIMOS de desempenho para ajudar"
echo " a melhorar o HiTech HUD?"
echo ""
echo " Enviado 1x por dia: modelo do Mac, versão do macOS, processador,"
echo " RAM, média de uso da CPU e temperatura, e o modelo visual em uso."
echo " NUNCA enviamos: nome, IP, arquivos, senhas ou sites acessados."
echo " Você pode mudar isso depois em ~/.hitech-hud-config"
echo "----------------------------------------------------------------"
read -p " Compartilhar? (s/n): " R
case "$R" in s|S|sim|SIM|y|Y) TEL="sim" ;; *) TEL="nao" ;; esac
cat > "$CFG" <<EOF
# HiTech HUD — configuração
# TELEMETRIA=sim envia 1 resumo anônimo por dia; TELEMETRIA=nao não envia nada.
TELEMETRIA=$TEL
ENDPOINT="$ENDPOINT"
ID=$ID
VERSAO=$VERSAO
EOF
echo "Telemetria: $TEL" >> "$ILOG"
if [ "$TEL" = "sim" ] && [ -n "$ENDPOINT" ]; then
  curl -s --max-time 10 -X POST -H "Content-Type: application/json" \
    -d "{\"id\":\"$ID\",\"versao\":\"$VERSAO\",\"evento\":\"instalacao\",\"mac\":\"$(sysctl -n hw.model)\",\"macos\":\"$(sw_vers -productVersion)\",\"cpu\":\"$(sysctl -n machdep.cpu.brand_string)\",\"ram_gb\":$(( $(sysctl -n hw.memsize) / 1073741824 ))}" \
    "$ENDPOINT" >/dev/null 2>&1
fi

# 5) Copia os widgets
DEST="$HOME/Library/Application Support/Übersicht/widgets"
mkdir -p "$DEST"
rm -rf "$DEST/HiTech-HUD.widget"
cp -R "$DIR/HiTech-HUD.widget" "$DEST/"
mv "$DEST/GettingStarted.jsx" "$DEST/GettingStarted.jsx.off" 2>/dev/null
[ -f "$HOME/.hitech-hud-model" ] || echo hitech > "$HOME/.hitech-hud-model"

# 6) Abre e inicia junto com o Mac
echo "> Abrindo o Übersicht…"
open "$APP"
osascript -e "tell application \"System Events\" to make login item at end with properties {path:\"$APP\", hidden:true}" >/dev/null 2>&1
echo "Instalação concluída." >> "$ILOG"

rm -rf "$TMP"
echo ""
echo "Pronto! Troque de modelo na barra no topo do painel (◀ ▶ ou clique no nome)."
echo "Logs: $LOGD"
read -p "Enter para fechar"
