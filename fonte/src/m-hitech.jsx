// HiTech HUD — MODELO "HI-TECH" (cartões em grade automática, com 10 paletas)
const ME = "hitech";
export const render = ({ d, cpuH, dnH, upH, wH }) => {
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
