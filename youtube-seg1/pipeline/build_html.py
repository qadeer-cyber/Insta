import re, pathlib
p=pathlib.Path('.')
def strip(f):
    s=(p/f).read_text()
    s=re.sub(r'^const \{[^}]*\}=require\([^)]*\);\s*$','',s,flags=re.M)
    s=re.sub(r'^if\(typeof module.*$','',s,flags=re.M)
    s=re.sub(r'^module\.exports.*$','',s,flags=re.M)
    return s
fs=(p/'desert.glsl').read_text()
parts=[strip('terr.js'),strip('cam.js'),strip('act1.js'),(p/'grade.js').read_text(),(p/'act2.js').read_text(),(p/'scenes.js').read_text()]
tpl=(p/'seg1.tpl.html').read_text()
out=tpl.replace('__FS__',fs).replace('__JS__',"\n".join(parts))
(p/'seg1.html').write_text(out)
print('seg1.html',len(out),'bytes')
