<div align="center">

# ⚡ HiTech HUD

**Monitor do sistema com cara de ficção científica, fixo na área de trabalho do macOS.**

CPU · RAM · temperatura · ventoinha · disco · rede em tempo real · speedtest · bateria e consumo em watts

7 modelos visuais · 10 paletas de cor · ícones de pasta que mostram o tamanho

![macOS](https://img.shields.io/badge/macOS-Intel-000?logo=apple&logoColor=white)
![Übersicht](https://img.shields.io/badge/Übersicht-widgets-00e5ff)
![React](https://img.shields.io/badge/JSX-React-61dafb?logo=react&logoColor=black)
![Licença MIT](https://img.shields.io/badge/licença-MIT-39ff88)

<img src="docs/hitech-cyber.png" alt="Modelo Hi-Tech" width="900">

</div>

---

## 🖥 Modelos

Troque pela barra no topo do painel: ◀ ▶, ou clique no nome para abrir a lista.

| Armadura | Ciborgue |
|---|---|
| <img src="docs/armadura-cyber.png" width="440"> | <img src="docs/ciborgue-cyber.png" width="440"> |
| **Cyberpunk** | **Painel de Carro** |
| <img src="docs/cyberpunk-cyber.png" width="440"> | <img src="docs/carro-cyber.png" width="440"> |
| **Terminal Hacker** | **Retrô 2000** |
| <img src="docs/terminal-cyber.png" width="440"> | <img src="docs/retro-cyber.png" width="440"> |

### 🎨 Paletas do modelo Hi-Tech
Cyber Neon · Matrix · Synthwave · Stark HUD · Blade Runner · Tron Legacy · Apple Glass · Minimal Dark · Vaporwave · Aurora Boreal

| Synthwave | Matrix |
|---|---|
| <img src="docs/hitech-synthwave.png" width="440"> | <img src="docs/hitech-matrix.png" width="440"> |

### 📁 Ícones das pastas da Mesa
Cada pasta da Mesa ganha um ícone com o **tamanho no centro**, a quantidade de itens e uma barrinha colorida (azul até 1 GB, amarela até 20 GB, vermelha acima disso). O visual acompanha o modelo escolhido e se atualiza sozinho a cada 10 minutos.

<img src="docs/pastas-7-modelos.png" alt="Ícones de pasta" width="640">

---

## 🚀 Instalação

```bash
git clone https://github.com/recfsociety/hitech-hud.git
bash hitech-hud/"Instalar HiTech HUD.command"
```

Não precisa de Homebrew. O instalador:
1. baixa o [Übersicht](https://tracesof.net/uebersicht/), o app que deixa os widgets fixos na tela;
2. compila o sensor de temperatura e ventoinha ([osx-cpu-temp](https://github.com/lavoiesl/osx-cpu-temp)), que exige as ferramentas de desenvolvedor da Apple;
3. copia os widgets e faz o Übersicht abrir junto com o Mac.

**Ícones das pastas:** aplicar agora / voltar ao normal
```bash
osascript -l JavaScript ~/Library/Application\ Support/Übersicht/widgets/HiTech-HUD.widget/pastas.jxa
osascript -l JavaScript ~/Library/Application\ Support/Übersicht/widgets/HiTech-HUD.widget/pastas.jxa --reset
```

> Feito e testado em MacBook Pro Intel. Em Macs com chip Apple, tudo funciona, menos a leitura de temperatura e ventoinha.

## 🔒 Logs e privacidade
- `~/Library/Logs/HiTech-HUD/instalacao.log`: dados do Mac no momento da instalação (ficam só no seu Mac).
- `~/Library/Logs/HiTech-HUD/metricas.csv`: histórico a cada 5 minutos, guardado por cerca de 30 dias (fica só no seu Mac).
- **Estatísticas anônimas são opcionais**: o instalador pergunta antes. Quem aceita envia 1 resumo por dia (modelo do Mac, versão do macOS, CPU, RAM, médias de uso e de temperatura). Nunca envia nome, IP, arquivos ou senhas. Para mudar depois, edite `TELEMETRIA=sim|nao` em `~/.hitech-hud-config`.
- `servidor/coletor.php`: receptor para quem quiser hospedar as estatísticas. Ele só recebe dados (não tem como ler por ele), grava fora da pasta pública e aceita apenas os campos previstos.

## 🛠 Desenvolvimento
```
fonte/
├── _shared.js      paletas, componentes visuais (Card, Bar, Spark…)
├── _models.js      coleta de dados (1 comando shell) e histórico
├── main.jsx        barra de troca de modelo + widget principal
├── pastas.jxa      ícones das pastas (JavaScript for Automation)
└── src/m-*.jsx     um arquivo por modelo visual
```
Edite em `fonte/` e rode `python3 fonte/build.py` para gerar `HiTech-HUD.widget/`.

Para criar um modelo novo, copie um `src/m-*.jsx`, exporte `render(estado)` e adicione o nome em `MODELS` (`_shared.js`) e em `order` (`build.py`).

---

<div align="center">Feito por <a href="https://github.com/recfsociety">Otimar Moura</a> · Rec Inteligent</div>
