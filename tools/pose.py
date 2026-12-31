"""Animação por poses: descreve o corpo em medidas de gente (graus e fração do comprimento da perna) e resolve para o esqueleto do jogo.
Convenção: +z à frente, +y para cima, +x é a esquerda do jogador. Todas as poses são para a perna direita; o jogo espelha."""
import numpy as np
from scipy.interpolate import PchipInterpolator, CubicSpline
rad = np.radians
def RX(g): c, s = np.cos(rad(g)), np.sin(rad(g)); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
def RY(g): c, s = np.cos(rad(g)), np.sin(rad(g)); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def RZ(g): c, s = np.cos(rad(g)), np.sin(rad(g)); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
def quadro(d, s): y = d / np.linalg.norm(d); x = np.cross(y, s); x /= np.linalg.norm(x); return np.stack([x, y, np.cross(x, y)], 1)
Zf = np.array([0, 0, 1.]); BX = np.array([0, -1., 0])
class Corpo:
    def __init__(s, NB, PA, J, chao):
        s.NB, s.PA, s.J, s.ix = NB, PA, J, {n: i for i, n in enumerate(NB)}; j = lambda n: J[s.ix[n]]; s.j = j; s.chao = chao
        s.lc = np.linalg.norm(j('canelaE') - j('coxaE')); s.lk = np.linalg.norm(j('peE') - j('canelaE')); s.L = s.lc + s.lk; s.hq = j('quadril')[1] - chao; s.A = {}
        for S in 'ED':
            s.A['coxa' + S] = quadro(BX, Zf) @ quadro(j('canela' + S) - j('coxa' + S), Zf).T; s.A['canela' + S] = quadro(BX, Zf) @ quadro(j('pe' + S) - j('canela' + S), Zf).T
            s.A['braco' + S] = quadro(BX, Zf) @ quadro(j('antebraco' + S) - j('braco' + S), Zf).T; s.A['antebraco' + S] = quadro(BX, Zf) @ quadro(j('mao' + S) - j('antebraco' + S), Zf).T
        s.bola = {S: np.array([0, chao - j('pe' + S)[1], j('ponta' + S)[2] - j('pe' + S)[2]]) for S in 'ED'}; s.calc = {S: np.array([0, chao - j('pe' + S)[1], -.052 / .1 * .1 * 1.0]) for S in 'ED'}
    # pé apoiado: (x, z, altura, inclinação [+ = calcanhar no alto], giro) em frações de L -> tornozelo e rotação
    def pe(s, S, p):
        x, z, alt, inc, gi = p; R = RY(gi) @ RX(inc); piv = s.bola[S] if inc >= 0 else s.calc[S]; ponto = np.array([x * s.L, alt * s.L, z * s.L]); rep = RY(gi) @ piv   # x,z é onde a planta fica com o pé chato
        return ponto + rep * [1, 0, 1] - R @ piv, R
    def ik(s, G, P, S, tor, Rp, fora=6):
        """dois ossos: põe o tornozelo no ponto pedido, joelho para a frente"""
        a = P['coxa' + S]; d = tor - a; D = np.linalg.norm(d); M = (s.lc + s.lk) * .9985
        if D > M: d = d * M / D; D = M
        u = d / D; f = Rp @ RY((1 if S == 'E' else -1) * fora) @ Zf; n = f - u * (f @ u); n /= np.linalg.norm(n); ca = np.clip((s.lc ** 2 + D * D - s.lk ** 2) / (2 * s.lc * D), -1, 1); k = a + u * ca * s.lc + n * np.sqrt(1 - ca * ca) * s.lc
        G['coxa' + S] = quadro(k - a, f) @ quadro(BX, Zf).T @ s.A['coxa' + S]; G['canela' + S] = quadro(a + d - k, f) @ quadro(BX, Zf).T @ s.A['canela' + S]; P['canela' + S] = k; P['pe' + S] = a + d
    def monta(s, k):
        G, P = {}, {}; q = k.get('q', (0, 0, 0)); R = RY(q[1]) @ RX(q[0]) @ RZ(q[2]) @ RY(k.get('eixo', 0)); p = k.get('p', (0, 1, 0)); P['quadril'] = np.array([p[0] * s.L, p[1] * s.hq, p[2] * s.L]); G['quadril'] = R; t = k.get('t', (0, 0, 0)); c = k.get('c', (0, 0, 0)); T = R
        for n, w in (('lombar', .30), ('torax', .35), ('peito', .35)): T = T @ RY(t[1] * w) @ RX(t[0] * w) @ RZ(t[2] * w); G[n] = T
        C = T
        for n, w in (('pescoco', .45), ('cabeca', .55)): C = C @ RY(c[1] * w) @ RX(c[0] * w) @ RZ(c[2] * w); G[n] = C
        for S, sg in (('E', 1), ('D', -1)):
            fl, ab, tw, co, *m = k.get('b' + S, (0, 8, 10, 25)); m = m + [0, 0][len(m):]; A = RX(-fl) @ RZ(sg * ab) @ RY(-sg * tw); alto = -(A @ BX)[1] * -1; sobe = 24 * np.clip((alto + .45) / 1.3, 0, 1) - 3 + k.get('om', 0); K = T @ RZ(sg * sobe); G['clav' + S] = K
            G['braco' + S] = T @ A @ s.A['braco' + S]; F = T @ A @ RX(-co); G['antebraco' + S] = F @ s.A['antebraco' + S]; G['mao' + S] = F @ RY(-sg * m[0]) @ RX(-m[1]) @ s.A['antebraco' + S]
            P['coxa' + S] = P['quadril'] + R @ (s.j('coxa' + S) - s.j('quadril')); l = k[S]
            if len(l) == 5 and k.get('ik' + S, 1) and not k.get('fk' + S): tor, Rf = s.pe(S, l); s.ik(G, P, S, tor, RY(q[1]), k.get('fora' + S, 6)); G['pe' + S] = Rf
            else:
                fx, ab, ro, jo, to = l; H = R @ RX(-fx) @ RZ(sg * ab) @ RY(sg * ro); G['coxa' + S] = H @ s.A['coxa' + S]; N = H @ RX(jo); G['canela' + S] = N @ s.A['canela' + S]; G['pe' + S] = N @ RX(to)
                P['canela' + S] = P['coxa' + S] + G['coxa' + S] @ (s.j('canela' + S) - s.j('coxa' + S)); P['pe' + S] = P['canela' + S] + G['canela' + S] @ (s.j('pe' + S) - s.j('canela' + S))
            G['ponta' + S] = G['pe' + S] @ RX(-k.get('dedo' + S, max(0, l[3]) * .75 if not k.get('fk' + S) else 0))
        return G, P['quadril']
