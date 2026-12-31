"""Score Master: monta assets/dados.json (clubes, ligas, seleções e jogadores).
Base: transfermarkt-datasets (CC0 1.0), retrato de junho de 2026 + elencos.txt + transferencias.txt.
As notas NÃO vêm de nenhum jogo: são calculadas aqui a partir de valor de mercado e idade."""
import pandas as pd, numpy as np, json, os, re, unicodedata, zlib
AQ = os.path.dirname(os.path.abspath(__file__)); D = os.environ.get('DADOS', AQ + '/../trabalho/dados'); HOJE = 2027.0
PAL = dict(r='#c8102e', R='#7a1f2e', b='#1546a0', B='#14213d', c='#4fb3e3', s='#93c5ea', w='#ffffff', k='#17171b', g='#0a7a3b', G='#0b4d2c', y='#f7c600', o='#f26a1b', p='#5a2d82', a='#8a8f98', d='#c9a24a', m='#f4b5cd', t='#0aa5a5', n='#5a3a22', l='#7ac142')
POS = {'Goalkeeper': 'GOL', 'Centre-Back': 'ZAG', 'Left-Back': 'LE', 'Right-Back': 'LD', 'Defensive Midfield': 'VOL', 'Central Midfield': 'MC', 'Attacking Midfield': 'MEI', 'Left Midfield': 'PE', 'Right Midfield': 'PD', 'Left Winger': 'PE', 'Right Winger': 'PD', 'Centre-Forward': 'ATA', 'Second Striker': 'ATA'}
PAIS = {l.split('=')[0]: l.split('=')[1] for l in '''Brazil=BRA|Argentina=ARG|France=FRA|England=ENG|Spain=ESP|Portugal=POR|Germany=GER|Italy=ITA|Netherlands=NED|Belgium=BEL|Croatia=CRO|Uruguay=URU|Colombia=COL|Morocco=MAR|Senegal=SEN|Japan=JPN|Korea, South=KOR|United States=USA|Mexico=MEX|Switzerland=SUI|Denmark=DEN|Sweden=SWE|Norway=NOR|Poland=POL|Austria=AUT|Türkiye=TUR|Ukraine=UKR|Serbia=SRB|Nigeria=NGA|Ghana=GHA|Cote d'Ivoire=CIV|Algeria=ALG|Egypt=EGY|Cameroon=CMR|Mali=MLI|Ecuador=ECU|Paraguay=PAR|Chile=CHI|Peru=PER|Venezuela=VEN|Bolivia=BOL|Australia=AUS|Canada=CAN|Scotland=SCO|Wales=WAL|Ireland=IRL|Czech Republic=CZE|Greece=GRE|Romania=ROU|Hungary=HUN|Slovakia=SVK|Slovenia=SVN|Russia=RUS|Saudi Arabia=KSA|Iran=IRN|Qatar=QAT|Iraq=IRQ|Tunisia=TUN|South Africa=RSA|DR Congo=COD|Cape Verde=CPV|Jamaica=JAM|Panama=PAN|Costa Rica=CRC|Honduras=HON|Georgia=GEO|Albania=ALB|Bosnia-Herzegovina=BIH|Kosovo=KOS|Montenegro=MNE|North Macedonia=MKD|Iceland=ISL|Finland=FIN|Israel=ISR|Bulgaria=BUL|Northern Ireland=NIR|Guinea=GUI|Burkina Faso=BFA|Gabon=GAB|Angola=ANG|New Zealand=NZL|Haiti=HAI|Curacao=CUW|Suriname=SUR|Jordan=JOR|Uzbekistan=UZB|Gambia=GAM|Equatorial Guinea=EQG|Zambia=ZAM|Zimbabwe=ZIM|Mozambique=MOZ|Guinea-Bissau=GNB|Togo=TOG|Benin=BEN|Comoros=COM|Dominican Republic=DOM|Armenia=ARM|Luxembourg=LUX|Cyprus=CYP|China=CHN'''.split('|')}
nf = lambda s: re.sub(r'[^a-z ]', '', unicodedata.normalize('NFD', str(s).lower().replace('ø', 'o').replace('đ', 'd').replace('ı', 'i').replace('ł', 'l'))).strip()
P = pd.read_csv(D + '/players.csv.gz'); P = P[P.current_club_id.notna()]; P['nn'] = P.name.map(nf); P['cid'] = P.current_club_id.astype(int).astype(str); P['nasc'] = pd.to_datetime(P.date_of_birth, errors='coerce').dt.year + pd.to_datetime(P.date_of_birth, errors='coerce').dt.dayofyear / 366
P['idade'] = HOJE - P.nasc; P['v'] = P.market_value_in_eur.fillna(50000)
# ---- transferências
feitas = falhas = 0
for l in open(AQ + '/transferencias.txt'):
    if l[0] == '#' or not l.strip(): continue
    n, de, para = l.strip().split(';'); m = P[(P.nn == nf(n)) & (P.last_season >= 2024)]
    if de: m2 = m[m.current_club_name.fillna('').str.contains(de)]; m = m2
    if len(m) > 1: m = m.sort_values('v', ascending=False).head(1)
    if len(m): P.loc[m.index, 'cid'] = para; P.loc[m.index, 'last_season'] = 2025; feitas += 1
    else: falhas += 1; print('  não achei', n, '|', de)
print('transferências', feitas, 'sem par', falhas)
def nota(v, i):
    r = 69 + 10.4 * (np.log10(max(v, 3e4)) - 6)
    if i >= 29: r += min(8.5, (i - 28) * .95)
    if i <= 21: r -= (22 - i) * 1.4
    return r
FORT = set(['LE', 'LD', 'PE', 'PD'])
def linha(r):
    i = r.idade if r.idade == r.idade else 26; o = nota(r.v, i); pos = POS.get(r.sub_position) or {'Goalkeeper': 'GOL', 'Defender': 'ZAG', 'Midfield': 'MC', 'Attack': 'ATA'}.get(r.position, 'MC'); return [r['name'], pos, PAIS.get(r.country_of_citizenship, 'OUT'), int(np.floor(r.nasc)) if r.nasc == r.nasc else 2000, int(r.height_in_cm) if r.height_in_cm == r.height_in_cm and r.height_in_cm > 150 else 180, 'E' if r.foot == 'left' else 'A' if r.foot == 'both' else 'D', int(round(np.clip(o, 45, 95)))]
ligas, clubes, ordem = [], {}, []
for l in open(AQ + '/clubes.txt'):
    l = l.strip()
    if not l or l[0] == '#': continue
    if l[0] == '@': a = l[1:].split('|'); ligas.append(dict(id=a[0], nome=a[1], pais=a[2], div=int(a[3]), clubes=[])); continue
    i, s, n, des, cor, cal, mei = l.split('|'); c = cor.split(); ligas[-1]['clubes'].append(i); clubes[i] = dict(s=s, n=n, d=des, c=[PAL[x] for x in c], k=PAL[cal], m=PAL[mei])
EL = {}; at = None
for l in open(AQ + '/elencos.txt'):
    l = l.strip()
    if not l or l[0] == '#': continue
    if l[0] == '@': at = l[1:]; continue
    EL[at] = [x.split(';') for x in l.split('|')]
FORCA = {'x1': 67, 'x2': 66, 'x20': 74, '33': 73, 'x21': 73, '10870': 67, '10492': 66, '897': 72}; IP = {v: k for k, v in PAIS.items()}
def h(s): return zlib.crc32(s.encode()) / 2 ** 32
elenco = {}
for i in clubes:
    if i in EL:
        o = []
        for n, p, pa, nu in EL[i]:
            m = P[(P.nn == nf(n)) & (P.country_of_citizenship == IP.get(pa, '?')) & (P.last_season >= 2021)]; g = {'GK': 'Goalkeeper', 'DF': 'Defender', 'MF': 'Midfield', 'FW': 'Attack'}[p]; m = m[m.position == g]
            if len(m) == 1: x = linha(m.iloc[0]); x[6] = int(round((x[6] + FORCA[i] * 1.0) / 2 + h(n) * 3)) if m.iloc[0].last_season < 2025 else x[6]; P.loc[m.index, 'cid'] = '_'
            else: q = {'GK': ['GOL'], 'DF': ['ZAG', 'LE', 'LD', 'ZAG'], 'MF': ['VOL', 'MC', 'MEI'], 'FW': ['ATA', 'PE', 'PD']}[p]; x = [n, q[int(h(n + 'p') * len(q))], pa, int(2027 - 21 - h(n) * 13), int(172 + h(n + 'a') * 18), 'E' if h(n + 'e') < .22 else 'D', int(FORCA[i] - 5 + h(n + 'o') * 8)]
            o.append(x + [int(nu)])
        elenco[i] = o
    else:
        q = P[(P.cid == i)]; mx = q.last_season.max() if len(q) else 0
        q = q[q.last_season >= (2025 if (q.last_season >= 2025).sum() >= 15 else 2024)]; q = q[(q.idade < 42)]
        L = [linha(r) for _, r in q.sort_values('v', ascending=False).iterrows()]; G = [x for x in L if x[1] == 'GOL'][:3]; Z = [x for x in L if x[1] != 'GOL'][:24]; elenco[i] = sorted(G + Z, key=lambda x: -x[6])
# nome curto da camisa
def curto(n):
    if ' ' not in n: return n
    t = n.split(' ')
    if t[-1] in ('Jr.', 'Júnior', 'Junior', 'Filho', 'Neto', 'Sobrinho') and len(t) > 1: return ' '.join(t[-2:]) if len(t) > 2 else n
    for k in range(1, len(t)):
        if t[k] in ('de', 'da', 'do', 'dos', 'das', 'del', 'e', 'y'): return t[-1]
        if t[k].lower() in ('van', 'von', 'de', 'da', 'do', 'dos', 'del', 'di', 'ter', 'el', 'al', 'den', 'der', 'la', 'le', 'mac', 'ben', 'dos', 'das'): return ' '.join(t[k:]) if t[k][0].islower() or t[k].lower() in ('van', 'von', 'di', 'el', 'ter') else t[-1]
    return t[-1]
BR2 = {'BRA', 'POR'}
n = 0
for i in elenco:
    for x in elenco[i]:
        n += 1; c = x[0] if x[2] in BR2 and len(x[0]) <= 15 else curto(x[0]); x.insert(1, '' if c == x[0] else c)
sel = {}
for l in '''BRA|Brasil|liso|y g g|b|w;ARG|Argentina|listras|s w k|k|w;FRA|França|liso|B w w|w|r;ENG|Inglaterra|liso|w B B|B|w;ESP|Espanha|liso|r y y|B|B;POR|Portugal|liso|r g y|g|r;GER|Alemanha|liso|w k k|k|w;ITA|Itália|liso|b w w|w|b;NED|Holanda|liso|o k k|k|o;BEL|Bélgica|liso|r k y|r|r;CRO|Croácia|xadrez|w r b|w|b;URU|Uruguai|liso|c k w|k|k;COL|Colômbia|liso|y b b|b|r;MAR|Marrocos|liso|r g w|g|r;SEN|Senegal|liso|w g g|w|w;JPN|Japão|liso|b w w|w|b;KOR|Coreia do Sul|liso|r k w|k|r;USA|Estados Unidos|liso|w B r|B|w;MEX|México|liso|g w w|w|r;SUI|Suíça|liso|r w w|w|r;DEN|Dinamarca|liso|r w w|w|r;SWE|Suécia|liso|y b b|b|y;NOR|Noruega|liso|r B w|w|B;POL|Polônia|liso|w r r|r|w;AUT|Áustria|liso|r w w|w|r;TUR|Turquia|liso|r w w|w|r;UKR|Ucrânia|liso|y b b|y|y;SRB|Sérvia|liso|r w w|b|w;NGA|Nigéria|liso|g w w|g|g;GHA|Gana|liso|w k k|w|w;CIV|Costa do Marfim|liso|o w w|w|g;ALG|Argélia|liso|w g g|w|w;EGY|Egito|liso|r k w|k|k;CMR|Camarões|liso|g r y|r|y;ECU|Equador|liso|y b b|b|r;PAR|Paraguai|listras|r w b|b|b;CHI|Chile|liso|r b w|b|w;PER|Peru|faixa|w r r|w|w;VEN|Venezuela|liso|R w w|R|R;BOL|Bolívia|liso|g w w|w|g;AUS|Austrália|liso|y g g|g|y;CAN|Canadá|liso|r w w|r|r;SCO|Escócia|liso|B w w|w|B;WAL|País de Gales|liso|r w w|r|r;CZE|Tchéquia|liso|r w w|b|r;GRE|Grécia|liso|w b b|w|w;KSA|Arábia Saudita|liso|g w w|g|g;TUN|Tunísia|liso|w r r|w|w;COD|RD Congo|liso|c r y|c|r;MLI|Mali|liso|y g k|y|y;RSA|África do Sul|liso|y g g|g|y;IRL|Irlanda|liso|g w w|w|g'''.split(';'):
    i, nm, des, cor, cal, mei = l.split('|'); sel[i] = dict(s=i, n=nm, d=des, c=[PAL[x] for x in cor.split()], k=PAL[cal], m=PAL[mei])
out = dict(ligas=ligas, clubes=clubes, sel=sel, j=elenco); s = json.dumps(out, ensure_ascii=False, separators=(',', ':')); open(AQ + '/../assets/dados.json', 'w').write(s)
print('clubes', len(clubes), 'jogadores reais', n, 'KB', len(s.encode()) // 1024)
print('elencos curtos:', {clubes[i]['n']: len(e) for i, e in elenco.items() if len(e) < 18})
tudo = sorted(((x[7], x[0], clubes[i]['n'], 2027 - x[4]) for i in elenco for x in elenco[i]), reverse=True); print(tudo[:45])
for t in ('614', '1023', '221', '199'): print(clubes[t]['n'], [(x[1] or x[0], x[2], x[7]) for x in elenco[t]][:16])
