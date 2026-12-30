from pathlib import Path
from PIL import Image, ImageOps
from pillow_heif import register_heif_opener
import hashlib,json,datetime,re,threading,time,uuid,os
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import unquote
register_heif_opener()
root=Path(__file__).resolve().parent
calendar=root/'src/data/malvern.json'
records=json.loads(calendar.read_text()) if calendar.exists() else json.loads((root/'src/example.json').read_text())['malvern']
dates=sorted(set(x['date'] for x in records))
inbox=root/'photo-inbox'
store=root/'.albums'
db=store/'index.json'
formats={'.jpg','.jpeg','.heic','.heif','.png','.webp'}
lock=threading.RLock()
items=json.loads(db.read_text()) if db.exists() else []
errors={}
duplicates=[]
cache={}
def save():
 tmp=db.with_suffix('.tmp')
 tmp.write_text(json.dumps(items,indent=2))
 tmp.replace(db)
def target(id,date):
 return store/date/(id+'.jpg')
def capture(im):
 ex=im.getexif()
 values={str(v).strip(' \x00') for v in (ex.get(36867),ex.get_ifd(34665).get(36867)) if v}
 if len(values)!=1:return '', 'Conflicting dates' if values else 'No EXIF capture date'
 try:day=datetime.datetime.strptime(values.pop(),'%Y:%m:%d %H:%M:%S').date().isoformat()
 except ValueError:return '', 'Invalid capture date'
 return day,'' if day in dates else 'Outside memory dates'
def scan():
 seen=set()
 dup=[]
 failures={}
 for p in sorted(inbox.rglob('*')):
  if p.suffix.lower() not in formats or not p.is_file() or p.is_symlink() or inbox not in p.resolve().parents:continue
  name=str(p.relative_to(inbox))
  try:
   st=p.stat()
   # Only cache invalidation uses filesystem times.
   key=(name,st.st_size,st.st_mtime_ns,st.st_ctime_ns)
   id=cache.get(key) or hashlib.sha256(p.read_bytes()).hexdigest()
   if id in seen:dup.append(name);continue
   seen.add(id)
   if any(i['id']==id for i in items):cache[key]=id;continue
   with Image.open(p) as im:
    im.load()
    day,reason=capture(im)
    date=day if not reason else 'review'
    # libheif handles container transforms. Restore EXIF for EXIF-only files.
    if im.format=='HEIF' and im.info.get('original_orientation') in range(2,9):
     data=p.read_bytes()
     if b'irot' not in data and b'imir' not in data:
      im.getexif()[274]=im.info['original_orientation']
    picture=ImageOps.exif_transpose(im).convert('RGB')
    picture.thumbnail((1920,1920),Image.Resampling.LANCZOS)
    picture.info.clear()
    out=target(id,date)
    out.parent.mkdir(exist_ok=True)
    picture.save(out,'JPEG',quality=87,optimize=True,progressive=True)
    with lock:
     items.append(dict(id=id,name=name,captured=day,date=date,reason=reason,manual=False))
     save()
    cache[key]=id
  except Exception as e:failures[name]=str(e)
 with lock:
  duplicates[:]=dup
  errors.clear();errors.update(failures)
def move(id,date,shift=0):
 with lock:
  assert date in dates+['review'] and shift in (-1,0,1)
  i=next(x for x in items if x['id']==id)
  if shift:
   group=[x for x in items if x['date']==date]
   n=group.index(i)+shift
   if 0<=n<len(group):
    a,b=items.index(i),items.index(group[n])
    items[a],items[b]=items[b],items[a]
  else:
   dest=target(id,date)
   dest.parent.mkdir(exist_ok=True)
   target(id,i['date']).replace(dest)
   i.update(date=date,manual=True)
   items.remove(i);items.append(i)
  save()
local='http://127.0.0.1:5188'
game='http://127.0.0.1:5173'
class Handler(BaseHTTPRequestHandler):
 def reply(self,data,mime='application/json'):
  self.send_response(200)
  self.send_header('Content-Type',mime)
  self.send_header('Cache-Control','no-store')
  self.send_header('X-Frame-Options','DENY')
  self.send_header('Cross-Origin-Resource-Policy','same-site')
  if self.path.startswith(('/album/','/image/')):self.send_header('Access-Control-Allow-Origin',game)
  self.end_headers()
  self.wfile.write(data if isinstance(data,bytes) else json.dumps(data).encode())
 def allowed(self):
  return self.headers.get('Host')=='127.0.0.1:5188' and self.headers.get('Sec-Fetch-Site')!='cross-site'
 def do_GET(self):
  if not self.allowed():return self.send_error(403)
  if self.path=='/':return self.reply((root/'manager.html').read_bytes(),'text/html; charset=utf-8')
  with lock:
   if self.path=='/list':return self.reply(dict(items=items,dates=dates,duplicates=duplicates,errors=errors))
   if self.path.startswith('/album/') and self.path[7:] in dates:return self.reply([local+'/image/'+i['id'] for i in items if i['date']==self.path[7:]])
   for i in items:
    if self.path=='/image/'+i['id']:return self.reply(target(i['id'],i['date']).read_bytes(),'image/jpeg')
  self.send_error(404)
 def do_POST(self):
  if not self.allowed() or self.headers.get('Origin')!=local or self.headers.get('X-Local')!='1':return self.send_error(403)
  try:
   size=int(self.headers['Content-Length'])
   if not 0<size<=150000000:raise ValueError()
   body=self.rfile.read(size)
   if self.path=='/move':move(**json.loads(body))
   elif self.path=='/upload':
    name=Path(unquote(self.headers['X-Name'])).name
    if Path(name).suffix.lower() not in formats:raise ValueError()
    folder=inbox/'Drops'/uuid.uuid4().hex
    folder.mkdir(parents=True)
    temp=folder/'upload.tmp'
    temp.write_bytes(body);temp.rename(folder/name)
   else:raise ValueError()
   self.reply(True)
  except Exception:self.send_error(400)
def watch():
 while True:
  try:scan()
  except Exception as e:print(e)
  time.sleep(3)
if __name__=='__main__':
 server=ThreadingHTTPServer(('127.0.0.1',5188),Handler)
 threading.Thread(target=watch,daemon=True).start()
 server.serve_forever()
