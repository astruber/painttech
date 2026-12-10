#!/usr/bin/env python3
"""PIN ändern:  python3 pin_setzen.py 1234   (aktualisiert cd/index.html und js/main.js)"""
import sys, re, pathlib
def h(s):
    M=0xFFFFFFFF
    def imul(x,y): return (x*y)&M
    a,b=3735928559,1103547991
    for ch in s:
        c=ord(ch); a=imul(a^c,2654435761); b=imul(b^c,1597334677)
    a=imul(a^(a>>16),2246822507)^imul(b^(b>>13),3266489909)
    b=imul(b^(b>>16),2246822507)^imul(a^(a>>13),3266489909)
    n=(4294967296*(b&2097151))+(a&M)
    d="0123456789abcdefghijklmnopqrstuvwxyz"; r=""
    while n: n,m=divmod(n,36); r=d[m]+r
    return r or "0"
if __name__=="__main__":
    if len(sys.argv)<2: sys.exit(__doc__)
    new=h(sys.argv[1]); root=pathlib.Path(__file__).resolve().parent.parent
    for f in (root/"cd/index.html", root/"js/main.js"):
        s=f.read_text(encoding="utf-8")
        s=re.sub(r'(var H|const H) ?= ?"[^"]*"', lambda m: f'{m.group(1)}{"=" if m.group(1)=="var H" else " ="} "{new}"' if False else m.group(1)+(' = ' if m.group(1)=="const H" else '=')+f'"{new}"', s, count=1)
        f.write_text(s,encoding="utf-8")
    print("PIN gesetzt.")
