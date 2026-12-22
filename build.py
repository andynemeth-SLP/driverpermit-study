"""Joins the files in src/ into one index.html. Run: python3 build.py"""
from pathlib import Path
s=Path(__file__).parent/"src"; r=lambda n:(s/n).read_text()
js="\n".join(r(f) for f in ["words.js","questions.js","core.js","p-home.js","p-car.js","p-words.js","p-questions.js","p-road.js","p-signs.js","p-teen.js","p-test.js"])
(s.parent/"index.html").write_text(r("shell.html").replace("/*STYLE*/",r("style.css")).replace("/*SCRIPT*/",js))
