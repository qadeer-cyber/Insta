"""render.template.html + captions.json -> render.html"""
caps = open("captions.json").read().strip()
h = open("render.template.html").read()
assert "__CAPS__" in h, "template placeholder missing"
open("render.html", "w").write(h.replace("__CAPS__", caps))
print("render.html written")
