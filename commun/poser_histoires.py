# Adds (or replaces) the <script type="application/json" id="histoire"> block of each demo, from histoires.json.
# Everything is read and checked first; nothing is written if a page is missing or lacks the shared frame.
# Files stay with LF line endings (no silent conversion on Windows).
# Usage: python commun/poser_histoires.py [page ...]   (no argument: every page present)
import json, os, re, sys
ici = os.path.dirname(os.path.abspath(__file__))
racine = os.path.dirname(ici)
H = json.load(open(os.path.join(ici, 'histoires.json'), encoding='utf-8'))
pages = sys.argv[1:] or [p for p in H if os.path.exists(os.path.join(racine, 'demos', p, 'index.html'))]
# the frame script, with or without its cache parameter (?v=...)
ancre_re = re.compile(r'<script src="\.\./\.\./commun/cadre\.js(?:\?v=[0-9A-Za-z]+)?"></script>')
bloc_re = re.compile(r'<script type="application/json" id="histoire">.*?</script>\n?', re.S)
a_ecrire = {}
for p in pages:
    f = os.path.join(racine, 'demos', p, 'index.html')
    s = open(f, encoding='utf-8', newline='').read().replace('\r\n', '\n')
    trouves = ancre_re.findall(s)
    assert len(trouves) == 1, p + ' : cadre.js absent ou en double'
    ancre = trouves[0]
    donnees = json.dumps(H[p], ensure_ascii=False, indent=1).replace('</', '<\\/')
    bloc = '<script type="application/json" id="histoire">\n' + donnees + '\n</script>\n'
    s = bloc_re.sub('', s)
    s = s.replace(ancre, bloc + ancre)
    a_ecrire[f] = s
for f, s in a_ecrire.items():
    open(f + '.tmp', 'w', encoding='utf-8', newline='\n').write(s)
for f in a_ecrire:
    os.replace(f + '.tmp', f)
print('histoires posees :', ', '.join(pages))
