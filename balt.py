from photos import Handler,store,root,Image,ImageOps,capture,json,datetime,ThreadingHTTPServer,lock
folder=store/'balt'
db=folder/'days.json'
local='http://127.0.0.1:5189'
def init():
 rows=json.loads(db.read_text()) if db.exists() else []
 for p in sorted((folder/'originals').glob('*.jpeg')):
  if any(r['name']==p.name for r in rows):continue
  with Image.open(p) as im:
   day=capture(im)[0]
   stamp=im.getexif().get_ifd(34665).get(36867,'')
   view=ImageOps.exif_transpose(im)
   if p.stem=='DSC05980':view=view.transpose(Image.Transpose.ROTATE_270)
   view.info.clear()
   for size,key in [(1800,'image'),(330,'thumb')]:
    view.thumbnail((size,size))
    view.save(folder/(key+p.name),quality=89)
   rows.append(dict(name=p.name,date='',event='',capture=day,stamp=stamp))
 rows.sort(key=lambda r:r['stamp'])
 save(rows)
 return rows
def save(rows):
 tmp=db.with_suffix('.tmp')
 tmp.write_text(json.dumps(rows,ensure_ascii=False,indent=2))
 tmp.replace(db)
def groups(rows):
 days={}
 for r in rows:
  d=r['date']
  if not d:continue
  g=days.setdefault(d,dict(date=d,events=[],photos=[]))
  if r['event'] and r['event'] not in g['events']:g['events'].append(r['event'])
  g['photos'].append(local+'/image/'+r['name'])
 return [days[d] for d in sorted(days)]
class Balt(Handler):
 def allowed(self):
  return self.headers.get('Host')==local[7:] and self.headers.get('Sec-Fetch-Site')!='cross-site'
 def do_GET(self):
  if not self.allowed():return self.send_error(403)
  if self.path=='/':return self.reply((root/'balt.html').read_bytes(),'text/html; charset=utf-8')
  with lock:
   if self.path=='/list':return self.reply(rows)
   if self.path=='/album/all':return self.reply(groups(rows))
   for key in ('image','thumb'):
    for r in rows:
     if self.path=='/'+key+'/'+r['name']:return self.reply((folder/(key+r['name'])).read_bytes(),'image/jpeg')
  self.send_error(404)
 def do_POST(self):
  if not self.allowed() or self.headers.get('Origin')!=local or self.headers.get('X-Local')!='1' or self.path!='/tag':return self.send_error(403)
  try:
   size=int(self.headers['Content-Length'])
   if not 0<size<100000:raise ValueError()
   data=json.loads(self.rfile.read(size))
   day,event,names=data['date'],data['event'].strip(),set(data['names'])
   if day!='' and datetime.date.fromisoformat(day).isoformat()!=day:raise ValueError()
   with lock:
    if not names or names-set(r['name'] for r in rows):raise ValueError()
    new=[dict(r,date=day,event=event if day else '') if r['name'] in names else r for r in rows]
    save(new)
    rows[:]=new
  except Exception:return self.send_error(400)
  self.reply(True)
if __name__=='__main__':
 rows=init()
 ThreadingHTTPServer(('127.0.0.1',5189),Balt).serve_forever()
