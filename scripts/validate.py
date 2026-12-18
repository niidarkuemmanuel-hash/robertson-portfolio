from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
root = Path(__file__).resolve().parents[1]
errors = []
class Check(HTMLParser):
    def __init__(self, file):
        super().__init__(); self.file=file; self.ids=set()
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if a.get('id'):
            if a['id'] in self.ids: errors.append(f'{self.file}: duplicate id {a["id"]}')
            self.ids.add(a['id'])
        if tag=='img' and 'alt' not in a: errors.append(f'{self.file}: missing alt')
        for key in ('src','href','data-lightbox'):
            v=a.get(key,''); u=urlsplit(v)
            if not v or u.scheme or u.netloc or not u.path: continue
            dest=self.file.parent / unquote(u.path)
            if not dest.exists(): errors.append(f'{self.file}: missing {v}')
files=[root/'index.html', root/'privacy.html', *sorted((root/'projects').glob('*.html'))]
for f in files: Check(f).feed(f.read_text(encoding='utf-8'))
if errors: raise SystemExit('\n'.join(errors))
print(f'PASS: {len(files)} HTML pages; local paths, duplicate IDs and image alt attributes')
