# Builds site/index.html from template.html + data.js. Run: python build.py
s=open('template.html',encoding='utf-8').read()
s=s.replace('<script>/*DATA*/</script>','<script>'+open('data.js',encoding='utf-8').read()+'</script>')
open('site/index.html','w',encoding='utf-8').write(s)
