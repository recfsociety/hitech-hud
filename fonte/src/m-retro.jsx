// HiTech HUD — MODELO "RETRÔ 2000" (janelas de PC antigo, design original)
const ME = "retro";
export const command = dataCmd(ME);
export const refreshFrequency = 2000;
export const className = "top:40px; left:24px;";
export const initialState = modelInitial;
export const updateState = modelUpdate;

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

export const render = ({ d, cpuH, dnH }) => {
  if (typeof localStorage !== "undefined" && (localStorage.getItem("hitech-hud-model") || "hitech") !== ME) return null;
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
