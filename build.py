# Builds site/index.html from template.html + all content files. Run: python build.py
# Content files, in order: data.js, data2.js, data3.js, then nightly batches data/batch-YYYY-MM-DD.js (sorted by date).
import glob
s=open('template.html',encoding='utf-8').read()
files=['data.js','data2.js','data3.js']+sorted(glob.glob('data/batch-*.js'))+sorted(glob.glob('data/feature-*.js'))+sorted(glob.glob('data/pron-*.js'))+sorted(glob.glob('data/lib-*.js'))+sorted(glob.glob('data/myths-*.js'))+sorted(glob.glob('data/blog-*.js'))+(['data/images.js'] if __import__('os').path.exists('data/images.js') else [])
data=''.join(open(f,encoding='utf-8').read()+'\n' for f in files)
# The data goes in its own file. Google reads only the first 2 MB of a page, so with the data inside the page
# (12 MB) it saw a broken, empty home page. pages.js then fills <!--HOME--> with a plain home page for search
# engines and for the moment before the data has loaded.
import hashlib
open('site/data.js','w',encoding='utf-8').write(data)
s=s.replace('<script>/*DATA*/</script>','<script src="/data.js?v='+hashlib.md5(data.encode()).hexdigest()[:10]+'"></script>')
open('site/index.html','w',encoding='utf-8').write(s)
print('built from',len(files),'content files')
# Search-friendly pages (site/mythology, /document, /parallel, /story, /blog) and the sitemap, made from the same content.
import subprocess
subprocess.run(['node','pages.js'],check=True)
import os
size=os.path.getsize('site/index.html')
if size>1_500_000: raise SystemExit(f'site/index.html is {size:,} bytes. Google stops reading at 2 MB: move content out of the page.')
if '<!--HOME-->' in open('site/index.html',encoding='utf-8').read(): raise SystemExit('pages.js did not fill in the home page')
