// HiTech HUD — atualiza os ícones das pastas da Mesa (tamanho no centro) a cada 10 min, em segundo plano
export const command = `
S="$HOME/Library/Application Support/Übersicht/widgets/HiTech-HUD.widget/pastas.jxa"
[ -f "$S" ] || S="HiTech-HUD.widget/pastas.jxa"
mkdir -p "$HOME/Library/Logs/HiTech-HUD"; L="$HOME/.hitech-hud-folders.lock"
[ -d "$L" ] && [ $(( $(date +%s) - $(stat -f %m "$L") )) -gt 900 ] && rmdir "$L"
if mkdir "$L" 2>/dev/null; then
  ( osascript -l JavaScript "$S" >> "$HOME/Library/Logs/HiTech-HUD/pastas.log" 2>&1; rmdir "$L" ) >/dev/null 2>&1 &
fi
echo ok
`;
export const refreshFrequency = 10 * 60 * 1000;
export const className = "display:none;";
export const render = () => null;
