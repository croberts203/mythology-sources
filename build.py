# Builds site/index.html from template.html + all content files. Run: python build.py
# Content files, in order: data.js, data2.js, data3.js, then nightly batches data/batch-YYYY-MM-DD.js (sorted by date).
import glob
s=open('template.html',encoding='utf-8').read()
files=['data.js','data2.js','data3.js']+sorted(glob.glob('data/batch-*.js'))+sorted(glob.glob('data/feature-*.js'))+sorted(glob.glob('data/pron-*.js'))+sorted(glob.glob('data/lib-*.js'))+sorted(glob.glob('data/myths-*.js'))+sorted(glob.glob('data/blog-*.js'))+(['data/images.js'] if __import__('os').path.exists('data/images.js') else [])
data=''.join(open(f,encoding='utf-8').read()+'\n' for f in files)
s=s.replace('<script>/*DATA*/</script>','<script>'+data+'</script>')
open('site/index.html','w',encoding='utf-8').write(s)
print('built from',len(files),'content files')
# Search-friendly pages (site/mythology, /document, /parallel, /story, /blog) and the sitemap, made from the same content.
import subprocess
subprocess.run(['node','pages.js'],check=True)
