# Builds site/index.html from template.html + data.js + data2.js. Run: python build.py
s=open('template.html',encoding='utf-8').read()
data=''.join(open(f,encoding='utf-8').read()+'\n' for f in ('data.js','data2.js','data3.js'))
s=s.replace('<script>/*DATA*/</script>','<script>'+data+'</script>')
open('site/index.html','w',encoding='utf-8').write(s)
