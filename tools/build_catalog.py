from pathlib import Path
from html.parser import HTMLParser
from html import escape
from urllib.parse import quote
import shutil

ROOT=Path(__file__).resolve().parent.parent
SKIP={'tools','vendor','assets','.github','.git','_site','__pycache__'}
ALLOWED={'.html','.htm','.js','.css','.json','.wasm','.png','.jpg','.jpeg','.svg','.gif','.webp','.ico','.woff','.woff2','.ttf','.pdf','.mp3','.mp4','.ogg','.wav','.txt'}

class Title(HTMLParser):
 def __init__(self):super().__init__();self.active=False;self.parts=[]
 def handle_starttag(self,tag,attrs):
  if tag=='title':self.active=True
 def handle_endtag(self,tag):
  if tag=='title':self.active=False
 def handle_data(self,data):
  if self.active:self.parts.append(data)

def build(root=ROOT,out=None):
 root=Path(root).resolve();out=Path(out or root/'_site').resolve()
 if out==root or root not in out.parents:raise ValueError('La sortie doit rester dans le dossier des supports.')
 files=[];quizzes=[]
 for p in sorted(root.rglob('*')):
  rel=p.relative_to(root)
  if p.is_symlink() or not p.is_file() or out==p or out in p.parents:continue
  if any(part.startswith('.') or part in {'tools','_site','__pycache__'} for part in rel.parts):continue
  if p.suffix.lower() not in ALLOWED or rel.as_posix()=='index.html':continue
  if p.stat().st_size>=25*1024*1024:raise ValueError('Fichier trop volumineux : '+str(rel))
  files.append((p,rel))
  if p.suffix.lower() in {'.html','.htm'} and not any(part in SKIP for part in rel.parts[:-1]):
   parser=Title();parser.feed(p.read_text(encoding='utf-8-sig'))
   title=' '.join(''.join(parser.parts).split()) or p.stem.replace('-',' ')
   quizzes.append({'path':rel.as_posix(),'title':title,'bytes':p.stat().st_size})
 # Sortie générée uniquement ; aucun support source n’est supprimé.
 if out.exists():shutil.rmtree(out)
 out.mkdir(parents=True)
 for p,rel in files:
  dest=out/rel;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,dest)
 quizzes.sort(key=lambda q:q['title'].casefold())
 rows=''.join('<a class="file" href="'+escape(quote(q['path'],safe='/'),quote=True)+'"><span aria-hidden="true">▤</span><span><strong>'+escape(q['title'])+'</strong><small>'+escape(q['path'])+'</small></span><span class="size">'+str(max(1,round(q['bytes']/1024)))+' Ko</span></a>' for q in quizzes)
 template=(root/'tools/catalog-template.html').read_text(encoding='utf-8')
 (out/'index.html').write_text(template.replace('<!-- FILE_ROWS -->',rows or '<p>Aucun quiz disponible pour le moment.</p>').replace('<!-- FILE_COUNT -->',str(len(quizzes))),encoding='utf-8')
 (out/'.nojekyll').write_text('',encoding='utf-8')
 return quizzes

if __name__=='__main__':
 result=build();print(str(len(result))+' support(s) : liste et fichiers préparés dans _site.')
