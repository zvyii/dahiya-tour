"""Run once:  python3 set_phone.py 9876543210
Puts your real mobile number on every page (call buttons, WhatsApp, booking, app)."""
import sys,glob,re
if len(sys.argv)<2 or not re.fullmatch(r'[6-9]\d{9}',sys.argv[1]): sys.exit('Usage: python3 set_phone.py 10-digit-mobile-number')
n=sys.argv[1]
for f in glob.glob('**/*',recursive=True):
    if f.endswith(('.html','.js','.webmanifest')):
        s=open(f,encoding='utf-8').read()
        t=s.replace('919999999999','91'+n).replace('99999 99999',n[:5]+' '+n[5:])
        if t!=s: open(f,'w',encoding='utf-8').write(t)
print('Done. Phone set to',n,'— also raise VERSION in sw.js so phones refresh.')
