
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
