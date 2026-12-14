import re, os, glob, shutil
out = '../HiTech-HUD.widget'
shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
shared, models, main = open('_shared.js').read(), open('_models.js').read(), open('main.jsx').read()
order = ["hitech", "armadura", "ciborgue", "cyberpunk", "carro", "terminal", "retro"]
parts = []
for m in order:
    s = open(f'src/m-{m}.jsx').read()
    s = re.sub(r'^export const (command|refreshFrequency|className|initialState|updateState) =.*$\n', '', s, flags=re.M)
    s = re.sub(r'^.*localStorage\.getItem\("hitech-hud-model"\).*$\n', '', s, flags=re.M)
    s = s.replace('export const render =', 'const render =')
    assert 'export ' not in s, m
    parts.append(f"// ---------- modelo: {m} ----------\nconst RENDER_{m} = (() => {{\n{s}\nreturn render;\n}})();\n")
reg = "const RENDERERS = {" + ", ".join(f"{m}: RENDER_{m}" for m in order) + "};\n"
open(f'{out}/hud.jsx', 'w').write("// HiTech HUD v4 — widget único (gerado por build.py; edite os arquivos em fonte/)\n" + shared + models + "\n".join(parts) + reg + main)
open(f'{out}/log.jsx', 'w').write(shared + open('src/9-log.jsx').read())
print("ok", os.path.getsize(f'{out}/hud.jsx'))
open(f'{out}/pastas.jsx', 'w').write(open('src/pastas.jsx').read())
shutil.copy('pastas.jxa', f'{out}/pastas.jxa')
print("ok pastas")
