// Made from https://github.com/lichess-org/chess-openings (CC0). See README.md.
const OPENING_DATA = `
1jg60a3w3x0	Amar Opening
land4ytg1d
g5e685bye2
c7ytafdich
1h3bfgyqy29	Amar Opening: Paris Gambit
29je6beffg3
60nw2ju7bv
1edlvbvjt7w
1vamuctyz3h	Hungarian Opening: Paris Gambit
8wfc95lpas
1tgnrttv35q	Amar Opening: Paris Gambit, Gent Gambit
zbfm7pukt0	Van't Kruijs Opening
oalguv8c3i
dnizj35uvo
21gjqmpigc1
cv086rvoyk
ozl8f139xo
11lqfjle65u
280ld0d95h9	Amsterdam Attack
uqdpt1rd4m	Anderssen's Opening
1hgi74mzo5
226w3jcmgcg	Anderssen's Opening: Polish Gambit
2dat59xxdsx	Barnes Opening
dskvsehyqw
1ss92tjz91j
1vzdcuzb1ha	Barnes Opening: Fool's Mate
1lrhkee2gym
2gg1xcfqp1c
10d5pkk4i3l
cpg4cnkial
1fd22qt8v2r
y61ewkl91y	Barnes Opening: Gedult Gambit
22a4la6ybtl
1f2mcl1h80s
1ec2x4s7ctm
23ylhwj1qkh	Barnes Opening: Gedult Gambit
xofb1yviie	Barnes Opening: Hammerschlag
1dqqafjpccp	Clemenz Opening
c9yvtm29ej
7zpjl28zoj	Clemenz Opening: Spike Lee Gambit
1w27qux9h67
11z5l6511rj
g0z2ngh2zi	Creepy Crawly Formation: Classical Defense
1ar5nmsiiwr
117rcf1cisi
r4fkm2k5gt
4ree5ee512
1cuujw56vad
s4wmp5lxce
1e4z632oy5a
20et0ee3ib6
10m1hjbet5z
11wueghppdj
1lkvr6oelrd
20x1hl9hnr2	Formation: Hippopotamus Attack
mucot5hba8
ocolq00qqg
982pfxoo0u
1mxsw9sab9p
294ymiw6lv5
24mxvmy919p
2bizfrd3xjs
1xow0m4bcoc
9defun4wh6
1ii3p991lau
14f6i5acspo	Formation: Shy Attack
12av44bi2wa
2g9czupkaje	Global Opening
14d1r596644	Grob Opening
120gui8235q	Grob Opening: Alessi Gambit
28yr618zzin	Grob Opening: Double Grob
4g2lbkhr7u	Grob Opening: Double Grob, Coca-Cola Gambit
22tx8sgngbl
1y9oftlr4px	Grob Opening: Grob Gambit
1s1taiv47k0	Grob Opening: Grob Gambit Declined
kwz81vlcxn
13vinmksmlz	Grob Opening: Grob Gambit, Basman Gambit
1xgio14u3oj
1ndh5hetyif	Grob Opening: Grob Gambit, Fritz Gambit
1ubwk4vkgg3	Grob Opening: Romford Countergambit
299el412fjh
107i9s836pu
8rcq7o4u2r
1t9sk8m9z85	Grob Opening: Grob Gambit, Fritz Gambit, Romford Countergambit
rxtg7nvb0h
p630kamgbc
897bolnuqx
1pbyakh1to5	Grob Opening: Grob Gambit, Keres Gambit
1fr3ez74lwu
zw45f2k0hn
1fljk5oy3nz	Grob Opening: Grob Gambit, Richter-Grob Gambit
magho1a7m5
btey2zgpwo
23z7ko6ylxg
g5d8ss003m	Grob Opening: Keene Defense
1shxegk009u
b5svkl4ucd
1m6l1xsy01s
19lnoxcvadt
16927k2e6mk
gg0h3psuof	Grob Opening: Keene Defense, Main Line
dsvnksia4d
1zgvtwgydj
1hlyuy5qeyi	Grob Opening: London Defense
6aslnup57i	Grob Opening: Spike Attack
ye69x77v2y
os997ogs9u	Grob Opening: Spike, Hurst Attack
28ehpegopnu
6h13iup5n0
1n6ost3fj6w	Grob Opening: Zilbermints Gambit
2bv5h3v2dfo	Grob Opening: Zilbermints Gambit, Schiller Defense
23zk5msjhcd
90fnsp9gon	Grob Opening: Zilbermints Gambit, Zilbermints-Hartlaub Gambit
1lgzilekng	Hungarian Opening
1s7k0l5uzde
1v6164k43m5
952f5nik59
1pphwv8ffxx
qcarn189uz
1eabmrvbplp
1q11k875jem
11po7zyxn27
lsom0qb48w	Hungarian Opening: Asten Gambit
1qu15ukjf6k
bquy97f1st
tw9tigp9sa
v1lb9qmmkj
125qpnf0y2w
g0x1qy6nld	Hungarian Opening: Burk Gambit
t1jqrzs7x9
1qx8afyzzio
19mhm4papmj
xc4ptb0j3u	Hungarian Opening: Bücker Gambit
hvi404yzc0	Hungarian Opening: Catalan Formation
1jpbn65yrr2	Hungarian Opening: Dutch Defense
f9n2dphdx9	Hungarian Opening: Indian Defense
28wrtru5bt	Hungarian Opening: Myers Defense
2cijdxhzy9y
24ewxspx0t9
1tj12165mfb
1dotzzbd5r7	Hungarian Opening: Pachman Gambit
1zp2qr0nl2
1zgu8jmu4gn	Hungarian Opening: Reversed Alekhine
tauznarsim
22xyv1hboqs
2a1ezoouav8
1ib8mvbty24	Hungarian Opening: Reversed Brooklyn Defense, Brooklyn Benko Gambit
29d0s292q8b	Hungarian Opening: Reversed Modern Defense
10cpfhrkzoi	Hungarian Opening: Reversed Norwegian Defense
1roykqmary5	Hungarian Opening: Sicilian Invitation
1zhxvfey3by	Hungarian Opening: Slav Formation
1al4doik9z6	Hungarian Opening: Symmetrical Variation
270xjmfzdgs	Lasker Simul Special
1ppyfqeuh5a
21y8dm9wl4v	Hungarian Opening: Van Kuijk Gambit
1c3g1owt2sw
7pjzwq6z09
1tzsl42zcx7	Hungarian Opening: Winterberg Gambit
1kabn7cheus	Kádas Opening
1gsysw7k0ix
kyp4izpdsv	Kádas Opening: Beginner's Trap
27lh68cidvo	Kádas Opening: Koola-Koola Variation
1e6knh5hw6v
1d82pu1yta7	Kádas Opening: Kádas Gambit
1s69k95ktof
y1pr0lhguv
26fnr0qq6tr
gi9gds89ae
20zw9bio1fb	Kádas Opening: Kádas Gambit
1cgnuwkg0wq
ijzbl4wxsr
1uflbto4391
1sjztabbkjs	Kádas Opening: Kádas Gambit
vo9vvqdpjw	Kádas Opening: Myers Variation
1hbju70nait	Kádas Opening: Schneider Gambit
1yqxoeq762c
z0e2p6eubb
17nbcgbjz3k
1cmn2vzvaow	Kádas Opening: Steinbok Gambit
ijv1hixu6k	Mieses Opening
51v10227ji
zyo36wf7hi	Mieses Opening: Myers Spike Attack
24eytjmbclp	Mieses Opening: Reversed Rat
1h23hzvu3bd
1d5wkdze11e
osdrq0u1vy
2c42tg8o1uu	Mieses Opening: Venezolana Variation
1nqz9dtjmr8	Polish Opening
boplj28qpz	Polish Opening, with d5
2dyw11m1zdd
ido5t9deya
omyafdw5j1	Polish Opening, with d5
1w6hi4gug2u	Polish Opening: Baltic Defense
25a9034f9fj	Polish Opening: Birmingham Gambit
1r8wdvxr2bl
6ospbfh31z
15f0h0l4u4r
1gmpp9uam0a	Polish Opening: Bugayev Advance Variation
qavnwvwfbz	Polish Opening: Bugayev Attack
13na4s4f025	Polish Opening: Czech Defense
47tlkvst37	Polish Opening: Dutch Defense
71rfmz4bjz	Polish Opening: German Defense
upf7l5s8mc	Polish Opening: Grigorian Variation
226ltg8fjt7	Polish Opening: Karniewski Variation
2bd9o8oxv1o
hu4jgig40y
57an6j41t6	Polish Opening: King's Indian Variation
25u94msqtsw	Polish Opening: King's Indian Variation, Schiffler Attack
1nubtnagb4k
ibn98q3xvp
3klebzrskb
1cf3x2dko0k
7kgnzg8s20
2dq5ertiddu
1zqzwk1hlkf	Polish Opening: King's Indian Variation, Sokolsky Attack
yjownzpf5q
1zlrhcpcvq4	Polish Opening: Myers Variation
hh9pfxtyst	Polish Opening: Outflank Variation
1iwb4gx76ql
1k0vis7n4wd
27eqt35qm8o	Polish Opening: Outflank Variation, Schuehler Gambit
62lhkzz5lb
3br49l9u4b
sb9tn8cjgm
j14ihu5ek2
1t6630ly8jg	Polish Opening: Queen's Indian Variation
1j6atw5akng	Polish Opening: Queenside Defense
2a91dnb9mfk
sp0ugi2u0r
5stus2pl0j
1rdld5g32ij
1luo7udg8nn	Polish Opening: Rooks Swap Line
isvgc5wvwy
27hzjhafrjp	Polish Opening: Schiffler-Sokolsky Variation
hdrlibzbjn
1tff8w92ha3	Polish Opening: Schuehler Gambit
1a1two9gp0z	Polish Opening: Symmetrical Variation
26e2njbw7z1	Polish Opening: Tartakower Gambit
igfwp5rt5n	Polish Opening: Wolferts Gambit
1t7vd8zicwp	Saragossa Opening
2f36ao26dob	Sodium Attack
1e68u4wgwaf
1axfe5ni36x
10i6sq8wlwg
1ns0nygp4ss
1h3usgtm48n
1cbbjzquxbz
164u7rwbckl
1ez31t3wp3n	Sodium Attack: Celadon Variation
1na1dcjjqzm
3t32s8olej	Sodium Attack: Chenoboskion Variation
1apkbrarbvn
2c63gqyrx28
1p0pboi4iz7
1ygzkjq3v6q	Sodium Attack: Durkin Gambit
1uez0mb4acn	Valencia Opening
2edh6nyel3x	Van Geet Opening
1trflkt3csa	Van Geet Opening: Battambang Variation
1z3wus408ve	Van Geet Opening: Reversed Nimzowitsch
20f3urfr0eu
218s1gw1btp	Van Geet Opening: Billockus-Johansen Gambit
1o1ygka517a
2b95fov48wo
1vds4j0osxp	Van Geet Opening: Damhaug Gambit
2fyy0bafrql
24in30g14n6
27jaglivhxb	Van Geet Opening: Dougherty Gambit
8gsjbvi0yo	Van Geet Opening: Dunst-Perrenet Gambit
10ybvvp1s5g
gzzvy32uq0	Van Geet Opening: Düsseldorf Gambit
1824a70hwx0
13m8orqy98g
p2pcvtu6dl
751tbvcqp6
umx9o11o4j	Van Geet Opening: Gladbacher Gambit
orvotc7n1l	Van Geet Opening: Hector Gambit
1ks4r5hnwoh
77tdpj65yu
7mooniyt1n
2g9fnv59dm7
24vlkbrpcvl	Van Geet Opening: Hergert Gambit
25o7r7r3yan
w0rit1zfm7
13npacrk6gl
200s3gp8r1	Van Geet Opening: Hulsemann Gambit
jdflgr0twj
59rplm6xp5
xw1adacq0u
209k4k0jyuv
1reiqb7554c
1p08eiriwwn
1p30ioz31zr
pni4hpj99y	Van Geet Opening: Jendrossek Gambit
vcwjtn5gd9
j8wc73r3u2
1tb7z3zxo1b
dc0yyp878k	Van Geet Opening: Kluever Gambit
m0aihavxpv	Van Geet Opening: Laroche Gambit
2auizim9knu	Van Geet Opening: Liebig Gambit
2mqh1ao156	Van Geet Opening: Melleby Gambit
1hf9kmpgkcw
8u8cinuf93	Van Geet Opening: Myers Attack
qma9luvart
j5s7aq8ils	Van Geet Opening: Napoleon Attack
y9izmbphk7
gxe4jpviky
2e352qw864r
yf40j32d2l
1r5z9br7m09	Van Geet Opening: Novosibirsk Variation
igcfr60hfy	Bird Opening: From's Gambit, Bahr Gambit
158x62txye
4m41rxuuxy	Van Geet Opening: Nowokunski Gambit
1cuq28enphh	Van Geet Opening: Pfeiffer Gambit
27lpdvh9pcy	Van Geet Opening: Pfeiffer Gambit, Sleipnir Countergambit
128f3cbbiib
1xlcecp6s8d
6qcmlbj9dj
qe3a97a3w3
2e6azu6pz46	Van Geet Opening: Reversed Scandinavian
15ad6d0hz7i
4s6o8wekgt
1a9mtshj3x9
4qzhopu0hx
bs02u6ud1r	Van Geet Opening: Sicilian Two Knights
ko651uhe6o
1ubizhxuipl
1upm5hkgb8p	Van Geet Opening: Sleipnir Gambit
1nv94x5cxi3	Van Geet Opening: Twyble Attack
26t1ph9ea40
64udhtgidy	Van Geet Opening: Tübingen Gambit
1g2u5v6lqih
1uxgx4tjiuk
13eraswitcc	Van Geet Opening: Venezolana Variation
1toj30i3fq9	Van Geet Opening: Warsteiner Gambit
2349mmoxzoz
2ed5wke3se5
2cm3zi26y0z	Van't Kruijs Opening: Bouncing Bishop Variation
1otzf2dkx9i
2ev4b566or1
22d94xvzwoj
e7kbjbsplc	Van't Kruijs Opening: Keoni-Hiva Gambit, Akahi Variation
itlhs0flgo
slj3qd73z6
1tqaek8kxu4
1q01sspn69l	Van't Kruijs Opening: Keoni-Hiva Gambit, Alua Variation
18fdhzvx1pt
88509p1mge
25ujeyrluge	Van't Kruijs Opening: Keoni-Hiva Gambit, Ekolu Variation
cmqxvn0oti	Ware Opening
zep5ipp03j
u5tqgd839p
1oq61uc3cyz
14a51csp2rh
u14pg3fqqg	Ware Opening: Cologne Gambit
1qbnguxvpqb
2e22elrjk5g	Ware Opening: Crab Variation
6svoem2ky9	Ware Opening: Meadow Hay Trap
2dhcmmukau2	Ware Opening: Symmetric Variation
yck0v4kxz5
197qoul6gzh
k3vg67wbuo
1j6maj7q7eu
26f1g48lzsk	Ware Opening: Ware Gambit
1ize93f4m3u
20uytixdr6a
sbg0bc28kl	Ware Opening: Wing Gambit
2fxqc06t6r7	Nimzo-Larsen Attack
15e31r1vj6m	Nimzo-Larsen Attack: Classical Variation
dbjj8xjoui	Nimzo-Larsen Attack: Dutch Variation
2g88v5qfzth	Nimzo-Larsen Attack: English Variation
24v3uc69v8q	Nimzo-Larsen Attack: Graz Attack
cjfukehgrf	Nimzo-Larsen Attack: Indian Variation
a5fobw53lu	Nimzo-Larsen Attack: Modern Variation
2ef21kflour
i5pil70o6u	Nimzo-Larsen Attack: Modern Variation
zudjzrpvq9	Nimzo-Larsen Attack: Modern Variation
19htgrwix2m
20yceih5omn	Nimzo-Larsen Attack: Modern Variation
vdiczkt621	Nimzo-Larsen Attack: Pachman Gambit
286qwdpeige	Nimzo-Larsen Attack: Polish Variation
orhuwatimp
1sw6xyo2oqh
23pozqt92il	Nimzo-Larsen Attack: Ringelbach Gambit
1ks5q8gphq
nuw7g9mgi2
wqjuk9zij2	Nimzo-Larsen Attack: Spike Variation
1w3aajf1dxm	Nimzo-Larsen Attack: Symmetrical Variation
1dekeijj4t2	Bird Opening
2031zg3thc4
2b103wlf1tg
ju321lpeon
1xv3na60o3u	Bird Opening: Batavo-Polish Attack
92hckuoayc
lskuszyqz0
16kwbzouucg	Bird Opening: Double Duck Formation
25z0n02jimx	Bird Opening: From's Gambit
2ezqtotcz7o
l91dv8upub
1ae66fok6vy
1dg79t1yzur	Bird Opening: From's Gambit, Langheld Gambit
1jch0r7itg0
1qp96qwy2rw
yor6d005og	Bird Opening: From's Gambit, Lasker Variation
f8t3ivb4lo
1huapr2q5ir	Bird Opening: From's Gambit, Lipke Variation
1jmq7c8fkod	Bird Opening: Hobbs Gambit
131e3ivtbg5
9dtdfjlmfw
1slddfk3j69	Bird Opening: Hobbs-Zilbermints Gambit
jlkjbzrpg5	Bird Opening: Horsefly Defense
9udc5ecda1	Bird Opening: Lasker Gambit
25l17bikkgx	Bird Opening: Mujannah
1a6z8f0axir	Bird Opening: Myers Defense
2focfvdew0i	Bird Opening: Platz Gambit
eid3j6dtnv	Bird Opening: Schlechter Gambit
24cue9wzk90
1x5aob92omd
2825hxnq64l
1hutd8yrt13
2ca5mbmvjbv	Bird Opening: Siegener Gambit
1pfhozbg4r2	Bird Opening: Wagner-Zwitersch Gambit
2dnrrwmecwr
2bnjq4jbrbb
2bixc6ppgle
9iqnzakgzt	Bird Opening: Swiss Gambit
28nnisckykm	Bird Opening: Dutch Variation
kvqqcpokjd	Bird Opening: Dutch Variation, Dudweiler Gambit
i2qdjtx9qq
jqezmfko7n
2167s0vkkz7
chs7f22ytk	Bird Opening: Lasker Variation
fbafaayc7a	Bird Opening: Sturm Gambit
1x09adc4yx0
25ad5djm2t6
a073nyimmi
1seub746mp5
q4p074ewr4
1dr7eazp57k
4w7ufi0rx2	Bird Opening: Thomas Gambit
1karf7ucury	Bird Opening: Williams Gambit
2bjnd4o1owq
20nj1r3a439
19tm0pdx4mv
epuz8999j4	Bird Opening: Williams Gambit
1zh03ki6v2v	Bird Opening: Williams-Zilbermints Gambit
1bc5n6nf3r3	Zukertort Opening
1jzzbx4wihr	Zukertort Opening: Sicilian Invitation
9o2nsd6hfb
2176jrvcwm5
n1ejujv8cf
1mmulpgk99w
6memscvmvp
dpol65dbjn	Colle System: Rhamphorhynchus Variation
1nz11eqwtdt	English Opening: Symmetrical Variation
mwlk267rdb
1c5y2l8cyn4
1f6t0wspvwn
uieelca5ii
1ktwlh2ygd2	Modern Defense: Semi-Averbakh Variation, Polish Variation
24ojq3io0m	Modern Defense: Semi-Averbakh Variation, Pterodactyl Variation
2cz4vnw9xi5	Zukertort Opening: Kingside Fianchetto
wd2ngt52cx
p58cv9y4y1
515yfwxwja
1hgjpkfb34n
23lhifsi6ld
2flfm3t8bbi
16v5mqpoioa
e9ywg82qzr	Modern Defense: Semi-Averbakh Variation, Pterodactyl Variation Accepted
199ic54peb8
2cnpx6ew8uf
1xtfbau4wzu	Zukertort Defense: Kingside Variation
1uu7nb77f8p
pmufo7qwru
24bqcjqrwi6	Zukertort Defense: Sicilian Knight Variation
2frn3bmoet5	Zukertort Opening: Arctic Defense
sahzpi96a3
r4ta1nubmy
15dd5zddlxx
1jubbisjigl	Zukertort Opening: Arctic Defense, Drunken Knight Variation
2bnwxpzxsfu	Zukertort Opening: Basman Defense
w0n0vbvh79	Zukertort Opening: Black Mustang Defense
1tqcz2607pg	Zukertort Opening: Drunken Cavalry Variation
1al0fp3i4hc	Zukertort Opening: Dutch Variation
9znwamggoj	Zukertort Opening: Herrstrom Gambit
1scsls6r0lg	Zukertort Opening: Lisitsyn Gambit
10sxgoyrmv4
22ugytp8d08
2gc4tba3mvb	Zukertort Opening: Lisitsyn Gambit Deferred
18ojtnkggkc	Zukertort Opening: Pirc Invitation
c5s0on6qme	Zukertort Opening: Polish Defense
s0y2psjuhi	Zukertort Opening: Queen's Gambit Invitation
d74ct4g32i	Zukertort Opening: Queenside Fianchetto Variation
oq4sut83fc	Zukertort Opening: Ross Gambit
1cq210r0bbo	English Opening: Agincourt Defense
exfhofr9st
xwobl8cahy
tgid93gxvv
1glqhfacxut
i5jw8rcem2	Zukertort Opening: Shabalov Gambit
175bm8xuipj	Zukertort Opening: Slav Invitation
2a1plbntm35
93s7lzbmsi
1d5v5bvzb2e	Zukertort Opening: Speelsmet Gambit
2781xmtnivd	Zukertort Opening: St. George Defense
1zwo752jqku
27og6hj42e9
ivff84d2qt
1t3cklvv0t9	Zukertort Opening: The Walrus
1j0wigfhrf1
28ojpxjtx3a	Zukertort Opening: Vos Gambit
ohsn5t4139
1jg7gt7f5lz	Zukertort Opening: Wade Defense
ca0x2wqs4i	Zukertort Opening: Ware Defense
9liup54mdz	Zukertort Opening
20w2cwcjilu
sicodar3it	King's Indian Attack
z7qnrzx95e	King's Indian Attack: Symmetrical Defense
xh9kx9yk0w	King's Indian Attack: Smyslov Variation
1y0ujtl22wz	King's Indian Attack: Spassky Variation
ojr8wm0oky
1zfjqgp31qo
19hnai1aq5j
1zj3wbzvdp5
g8pfojo5cp
187o6l4cf7e	King's Indian Attack: Wahls Defense
2ghpjdu8scw
1drscxgwx7t
1m46kyzf5ac	Polish Opening: Zukertort System
ln0foe94qv
f4wkdlwwbn	Zukertort Opening
1c2ni4oo1c7
22rsotjkj6p
f0od9fmipb
khb5se4q9t
1e8rv4u4021
uanmfofl07
2dsqzegams7	Zukertort Opening: Double Fianchetto Attack
2dsoqfq0w27	Zukertort Opening: Lemberger Gambit
6s83nm5q5n
rnqn9oo78o
ehu9nfgq06	Zukertort Opening: Myers Polish Attack
18i88bh2tsi	Zukertort Opening: Nimzo-Larsen Variation
10r9ft2fpqu	Zukertort Opening: Quiet System
uulwzjfomp	Zukertort Opening
c9kezl09a6	Nimzo-Larsen Attack: Classical Variation
14srose6oni
1wc5nff85bt	Nimzo-Larsen Attack: Norfolk Gambit
1n45s0xh655
29kjrhv876b
1n5io1bsamo
1hw00dwjygd	Nimzo-Larsen Attack: Norfolk Gambit
10i3ltpetbu	Zukertort Opening: Ampel Variation
1hnlu8eb4o6	Zukertort Opening: Old Indian Attack
g7fntajbpn
1awnx1hmiin
1dxxrnxwzwp
1nuofllcfvu
ldpz2b5vs1	Zukertort Opening: Pachman Gambit
15j0u35x1v4
kiki7g423b
2c5ya6oor97	Zukertort Opening: Regina-Nu Gambit
v72w6bbzj8	Zukertort Opening: Reversed Mexican Defense
l33w5ot1fx	Zukertort Opening: Santasiere's Folly
26i371dy5mx	King's Pawn Game
2eln9782heu	Scandinavian Defense
2dwdl0npofm	Zukertort Opening: Tennison Gambit
1742ctekh4d
1xc4qjv0b5r
1tua1vghkgv
6y9nioduby
at0bpxool0
12amk97gg8t
9snalyv9z0	Zukertort Opening: Tennison Gambit, Brigg's Trap
44ki0zlx1m	Zukertort Opening: The Potato
z7io91cztd	King's Indian Attack
q7zcfw3bo7	Hungarian Opening: Wiedenhagen-Beta Gambit
1ip1bphpf0n
r93rykul42
2cd21isy399
4v5nzbdtq8	King's Indian Attack, with Bf5
1uyc826i98w
p9l54vwkbg	King's Indian Attack, with Bf5
dksv59ijz9
ty9or7iy5k	King's Indian Attack, with Bf5
dy7q9v4nq4
nr7ody9w8	King's Indian Attack, with Bf5
1188umflyfd	King's Indian Attack, with Bf5
1uae0myxkyp	King's Indian Attack, with e6
15tl9fhvru8
15t72ieu9nz	King's Indian Attack, with e6
1tz479junpj	King's Indian Attack: Double Fianchetto
1e1225pkcz0	King's Indian Attack: Keres Variation
1rhfedd2vkd
l3gagvlour	King's Indian Attack: Keres Variation
5jstfpq8s5
1c9ykuwh5d2
2bkvzmhrno6
1c1kq14lh30
22o2x5485t1	King's Indian Attack: Keres Variation
4s7zznbaxa
p3oiug545o
kf0e0dz7da	Slav Defense: Modern Line
27ikcnamfq9
6qbd5qqmgq
sjgwue815j
2nc2cf6ghx
172345pnnfk	King's Indian Attack: Keres Variation
19xzbm2zuei	King's Indian Attack: Omega-Delta Gambit
1oq1236pf1f
1j14b0ex2sd
1dqngexaz5f
2bpj05eodf7
odzfm0o1a3
1z15g0ee2h4	King's Indian Attack: Pachman System
1k07xyepskq	King's Indian Attack: Sicilian Variation
249eexporhh	King's Indian Attack: Yugoslav Variation
qmjelxuyzs	English Opening
kp74c3wkl9	English Opening: Agincourt Defense
2fxwym9i6hi	English Opening: Agincourt Defense
fdtcegoej6
1z66mhrf9ls	English Opening: Neo-Catalan
xldq29rkd1
d0c5p3cw0l
ito4n5ay7k	King's Indian Attack: Yugoslav Variation
21y6w1dqcwp	King's Indian Attack: Sicilian Variation
oacc03p5zj	King's Indian Attack: French Variation
1nv2j0vmxrx	French Defense
1fi0ls48b24	French Defense: King's Indian Attack
275f9vnosyv
29pe4lqcs2w
1cjok6z1rhn
661ocfwtov
1gzpmvqad81
xgnp9t1gks
1ggwu460yoq
1179jkf4f4j
131go3223y8
hky3gdvty4
gk9flffh6d
1v50n5wlb7z	King's Indian Attack: Sicilian Variation
2fplwov1xgj
2chlxbqx7dg
1lezpstq1lq
3uuybct72i	King's Indian Attack: Sicilian Variation
szqz57zasd	Zukertort Opening: Reversed Grünfeld
4ibhei9pfm	Zukertort Opening: Reversed Grünfeld
twcze12dsz	Zukertort Opening: Reversed Grünfeld
am3xumx52h
6mvo42ajre	Zukertort Opening: Reversed Grünfeld
avr05bk3th	Réti Opening
1c858f8ke93	Réti Opening: Advance Variation
9pa4bbuvsf
1iraqs3gp7y	Réti Opening: Advance Variation, Michel Gambit
2bawugz9tbw	Réti Opening: Advance Variation, Navara Gambit
13jyl30dy3	Réti Opening: Penguin Variation
1c8tg9ry1vl
1fyuxhbmwp0
1ygt8ufk7mh	Réti Opening: Reversed Blumenfeld Gambit
151kuwhkip5	Réti Opening: Réti Accepted
ed6cdgfado
1z0jqmyojg2	Réti Opening: Réti Gambit, Keres Variation
1bmlnbu3t3o	Réti Opening: Zilbermints Gambit
hciipx63p3	English Opening: Anglo-Indian Defense
1de7qll6e3	English Opening: Achilles-Omega Gambit
1hdl6ahbu9x	English Opening: Great Snake Variation
8lyls1ajk8
8h5p3ehc40	English Opening: Adorjan Defense
1lb70l69m64	English Opening: Anglo-Dutch Defense
1yokpbxr8cb	English Opening: Anglo-Dutch Defense, Hickmann Gambit
1x634hpw2kz
5uihhmtj82
1pljhdsyckd	English Opening: Anglo-Dutch Variation, Chabanon Gambit
1fgm4c5d46e
1cbgx0gri0k
1iq7gorf5s4	English Opening: Anglo-Dutch Variation, Ferenc Gambit
2cqqqjijfwv	English Opening: Anglo-Lithuanian Variation
e6sbwmhzm8	English Opening: Anglo-Scandinavian Defense
btkxape9g4
23kqdbmoxvf	English Opening: Anglo-Scandinavian Defense, Löhn Gambit
nfet1povpn
2bel79k6fhe
1ms99puofd5	English Opening: Anglo-Scandinavian Defense, Malvinas Variation
1v8txq05odm	English Opening: Anglo-Scandinavian Defense, Schulz Gambit
2a4rcknzc7s	English Opening: Jaenisch Gambit
idwdr2gq7g
21k3ro1mzq1
1zhxdv528iy
1zkyx7v1b53
ufgubfjdsh
1kz0jj8m4dp
8l7dyoocqj
pialh6mxax
2gohbrvz82k
15u48izu7hc
1td00maybn3
1sxawzm7tp8
eloxny7wqn
2d9piujlexh	English Opening: King's English Variation, Botvinnik System, Prickly Pawn Pass System
mow7qzyco	English Opening: Myers Defense
1w3sy2wutlg
h1zrlptki2	English Opening: Myers Gambit
2468mdqh8da
2c6x65s85f8	English Opening: Porcupine Variation
8dj7vhkigi	English Opening: Wade Gambit
1s9krweauhd	English Opening: Zilbermints Gambit
qg1us9tegt	English Opening: Caro-Kann Defensive System
23wiuwhp30a
1uuiahzaq4v
cq7g1badqm	Réti Opening: Anglo-Slav Variation, Gurevich System
l6ot4t542o
1oovx80cvti	Réti Opening: Anglo-Slav Variation, Gurevich System
2bqggdtrgsz
29swwqliuh8
2ag404lljjx	Réti Opening: Anglo-Slav Variation, Gurevich System
20mh3oi6zip
973ihalou2	Réti Opening: Anglo-Slav Variation, Gurevich System
2c37n4zipty
1q7b4w6pzcq
m2ec90x7mx	Réti Opening: Anglo-Slav Variation, Gurevich System
13v3fth82ef
1ig7rhmnyic
1sj0qrpby5x	Réti Opening: Anglo-Slav Variation
25bavjvpd5y	Réti Opening: Anglo-Slav Variation, with g3
bgy0nwm6oj	Réti Opening: Anglo-Slav Variation, with g3
1q6akv318mf	Réti Opening: Anglo-Slav Variation, with g3
72r1dk5ytx	Réti Opening: Anglo-Slav Variation, with g3
254p3cw3hx2
170ysjc4obw
vztehehf9u	Réti Opening: Anglo-Slav Variation, with g3
1yhbeq9xib6	Réti Opening: Anglo-Slav Variation, with g3
29d0gxl9f2r
14u2wvejzlf
233u49s2ezn
178ut7t4hyo
v28he8c3hu
191u880e9f4	Réti Opening: Anglo-Slav Variation, Bled Variation
b72bogdsj2	Réti Opening: Anglo-Slav Variation, Bogoljubow Variation
hto1leyjun	Réti Opening: Anglo-Slav Variation, Bogoljubow Variation
1rp92lv66f0	Réti Opening: Anglo-Slav Variation, Bogoljubow Variation
9mbjmu4j5x	Réti Opening: Anglo-Slav Variation, Bogoljubow Variation
qp6zmgz4xd	English Opening: Anglo-Indian Defense, King's Knight Variation
1ewnosrgxx
16lgcpwn1f4
2faymbyrs5f
pvgtvuyumm
1l66ioy6028	Réti Opening: Anglo-Slav Variation, Capablanca Variation
2g7z86poc60	Réti Opening: Anglo-Slav Variation, Capablanca Variation
azk37i0shm	Réti Opening: Anglo-Slav Variation, Capablanca Variation
13z1n8ezdby	Réti Opening: Anglo-Slav Variation, London Defensive System
1c2g3uwtbvf	Réti Opening: Anglo-Slav Variation, London Defensive System
ymfjianjlp
dtf8gtvzfc	Réti Opening: Anglo-Slav Variation, London Defensive System
ptqfi7qedb	Réti Opening: Anglo-Slav Variation, London Defensive System
qynbqkeay0	Réti Opening: Anglo-Slav Variation, New York System
q3zv3yibms	Réti Opening: Anglo-Slav Variation, New York System
o4krf65bbn	Réti Opening: Anglo-Slav Variation, New York System
1ujazn963yf	Réti Opening: Anglo-Slav Variation, Torre System
1mdf4c5yrlf	Réti Opening: Anglo-Slav Variation, Torre System
9b3lub9mzo
1p5z5jngc4b	Réti Opening: Anglo-Slav Variation, Torre System
16ijputpyrf	Réti Opening: Anglo-Slav Variation, Torre System
p70qk1nhfh	Réti Opening: Anglo-Slav Variation, with dxc4
28f6xh4hid8
1vveof2mqz8
1ftp9rsugyf
1p8v45vcfk
15c3vz0gs02
1v5po49c55i	English Opening: Agincourt Defense
xymu5yhja8	English Opening: Agincourt Defense
1uq1crj8ug1	English Opening: Agincourt Defense, Bogoljubow Defense
29n97rho4q8
2bkl3jqu4nq
7e5nq7iwsn
1en0grb3541	English Opening: Agincourt Defense, Catalan Defense
1zey5lx2972	English Opening: Agincourt Defense, Catalan Defense
1fg3ni5frwi
cdexohmqfj
1oaycg7oddt	English Opening: Agincourt Defense, Catalan Defense Accepted
15wn4iqrsuo	English Opening: Agincourt Defense, Catalan Defense, Semi-Slav Defense
3utupun3sz	English Opening: Agincourt Defense, Kurajica Defense
1hazfu1j9ce
1jjgbhcxnzb
90aqsf88uk
8t9wv3dx9e
1xs66qjh5z0	English Opening: Agincourt Defense, Tarrasch Defense
z74tateg4x
1dbji5llglv
1qturzg11u6	English Opening: Agincourt Defense, Wimpy System
1ma3mbrjo31	English Opening: Neo-Catalan Declined
1alcgmhfaek	English Opening: Anglo-Indian Defense, Romanishin Variation
1z48bhft7hz
1qk91vcgoa6	English Opening: Romanishin Gambit
2dk91kvuzve	English Opening: Agincourt Defense, Neo-Catalan Declined
1vmf0fdgxa0
1gp97zpth59
lmx2xbzaa5
1fffheyrd4a
1jfz2gh9218	English Opening: Agincourt Defense, Keres Defense
1albbx41zme
2agkddk37sp	English Opening: Agincourt Defense, Neo-Catalan Declined
1ujf592gmco	English Opening: Agincourt Defense, Neo-Catalan Declined
1m1pjkbjrnf	English Opening: Agincourt Defense, Neo-Catalan Declined
2x1gzvr2od	English Opening: Agincourt Defense, Neo-Catalan Declined
1keafzpu8gr	English Opening: Agincourt Defense, Neo-Catalan Declined
95l5ec9hs6	English Opening: Agincourt Defense, Neo-Catalan Declined, Early b3
1ja6kzzbbih	English Opening: Agincourt Defense, Neo-Catalan Declined, Early b3
20dfjvjd76c	English Opening: Agincourt Defense, Neo-Catalan Declined, Early b3
xcyuxpkr6p
1uyp60fubwh
1r86secpkg0	Réti Opening: Anglo-Slav Variation
7s97mvwsj6
1w6oce4pg03	Réti Opening: Anglo-Slav Variation, Bogoljubow Variation, Stonewall Line
gx55zhnx7o	English Opening: Anglo-Indian Defense, Queen's Knight Variation
26k6ukir1h6
l9qjmsr6nz
1fhlqm2l8f3
1c3ttoonj35	English Opening: Anglo-Indian Defense, Anti-Anti-Grünfeld
17j856h77a	English Opening: Anglo-Indian Defense, King's Indian Formation
ccdsn4uscq
2au01ig5pj5	English Opening: Anglo-Indian Defense, Grünfeld Formation
1ma54qtx0ad
1pcmtman9o1
1uvj5z2tnyi	English Opening: Anglo-Indian Defense, King's Indian Formation, Double Fianchetto
2359o9vdxiz	English Opening: Anglo-Indian Defense, Old Indian Formation
1ebpz6pf07o	English Opening: Anglo-Indian Defense, Queen's Indian Formation
1q6dcodwl15
h5a9fcxtle
z0cpi2b1dm	English Opening: Anglo-Indian Defense, Queen's Indian Formation
1ospgyqjfnb	English Opening: Anglo-Indian Defense, Scandinavian Defense
1m9s3t0lozx
pomqr9g7pb	English Opening: Anglo-Indian Defense, Scandinavian Defense, Exchange Variation
19z8c8enxfk	English Opening: Anglo-Indian Defense, Slav Formation
jwom4yqrer	English Orangutan
22o1nddbb5	English Orangutan
1yjo3x1ijdm	English Opening: Anglo-Grünfeld Defense
2g2dufry6d6
goajsnpysp
2cx4h0mgq2w	English Opening: Anglo-Indian Defense, Anglo-Grünfeld Variation
mw1eovfo5f	English Opening: Anglo-Indian Defense, Anglo-Grünfeld Variation
1cpzv3sgke9
bh4ohex30k
l0l9ro75x0
2584y8ov5ia	English Opening: Anglo-Grünfeld Defense, Korchnoi Variation
1icnbqhz54a
1apfiowbqmg
133ywbtqao0
8vssgkin7g	English Opening: Anglo-Indian Defense, Anglo-Grünfeld Variation
27wtskno5xr	English Opening: Anglo-Indian Defense, Anglo-Grünfeld Variation
1ebla4t3qfq
eom4psgw5k
2cja1xvn3jz	English Opening: Anglo-Indian Defense
26bmr3ea3hz	English Opening: Anglo-Indian Defense, Hedgehog System
dynghz71gf
heiwukiy7i	English Opening: Anglo-Indian Defense, Nimzo-English
ib3czyswxn
1xvg8daadph	English Opening: Anglo-Indian Defense, Queen's Indian Formation
1virw6izxwm
87ea9rzz8b
1a4ct3mvi0e	English Opening: Anglo-Indian Defense, Queen's Indian Variation
wizl53xkln	English Opening: Anglo-Indian Defense, Zvjaginsev-Krasenkow Attack
bdiiwkb8q	English Opening: Mikenas-Carls Variation
1lfskwboh7y	English Opening: Mikenas-Carls Variation
161f8j40ol
1yu5p1cev1	English Opening: Mikenas-Carls Variation
23277lpt5ja	English Opening: Mikenas-Carls, Sicilian
eefkmt6be
24inqgf0irs	English Opening: Anglo-Indian Defense, Flohr-Mikenas-Carls Variation, Nei Gambit
e2p2154r5r	English Opening: King's English Variation
2facupbizqo
chgv6ufwh8	English Opening: Drill Variation
4moiq56yzv
dtcjrn63ah
1euy4jdsj0q
21gsf08m4fo	English Opening: King's English Variation, Kahiko-Hula Gambit
x4irxo40dp	English Opening: King's English Variation, Nimzowitsch Variation
7qhz90sjug	English Opening: King's English Variation, Nimzowitsch-Flohr Variation
22p7ghfe0q2	English Opening: King's English Variation, Reversed Sicilian
tt0mzoixee
d6uwu147v2	English Opening: King's English Variation
8538ragbsq
lpsp4p19ns	English Opening: King's English Variation, Keres Defense
26xe1o9q72y	English Opening: King's English Variation, Kramnik-Shirov Counterattack
1kneg86ke28	English Opening: King's English Variation, Smyslov Defense
m18hhqqvti	English Opening: King's English Variation, Reversed Closed Sicilian
wz6hxm7427
2ae440mp15f
1dgazh0bxe3
1e89fjoy96	English Opening: King's English Variation, Troger Defense
1wm7dy977wg	English Opening: King's English Variation, Two Knights Variation
3ui21xb65h	English Opening: Carls-Bremen System
a8m99ng47h
a8r4bh8bq3
14zmoa73mim
uqlhzxgfk0	English Opening: King's English Variation, Adhiban Gambit
6vl1gic2v2	English Opening: King's English Variation, Bellon Gambit
qqh5aqr9mj	English Opening: King's English Variation, Two Knights Variation, Reversed Dragon
icestunn9o	English Opening: King's English Variation, Two Knights Variation, Smyslov System
25gzb2rpsdg	English Opening: King's English, Erbenheimer Gambit
1i7t53878or	English Opening: King's English, Mazedonisch
1mvsmn0ovij	English Opening: King's English Variation, Two Knights Variation, Keres Variation
i6s5pluopu
x6lwdn3nkr
7wrh1mduua	English Opening: King's English Variation, Two Knights Variation, Keres Variation
16buus6n9o2	English Opening: King's English Variation, Two Knights Variation, Fianchetto Line
8euaygwwf1
9um8jbhl50
1s8q78hoyht
e334ccdv6m
tcrv5f4ipz	English Opening: Closed, Taimanov Variation
gq9almt9e8
1paeszxc5un	English Opening: King's English Variation, Taimanov Variation
16400ojcg8e
168bbumfcmp
p0i64z8499
1jzbupy0cjn	English Opening: Closed, Taimanov Variation
761n2c5232	English Opening: King's English Variation, Bremen-Hort Variation
29lcr0oacch	English Opening: King's English Variation, Closed System
ysi8cazkmc	English Opening: King's English Variation, Hungarian Attack
184q3flosa2
2b8dz4awbvx
22s2ncf9u0m
5uw9nns69m
1kwkmvodlrg
1zmyr6yj77j	English Opening: King's English Variation, Reversed Closed Sicilian
ub35q71wnt
1wq6nn9lk4o
59fvh2f64p	English Opening: King's English Variation, Reversed Closed Sicilian
23fpzntgtsn	English Opening: King's English Variation, Reversed Closed Sicilian
1txplhenylv
11smzf81zb6
s5cyjlstd5
1nynhazdc7w
1jg6087z5it	English Opening: King's English Variation, Reversed Closed Sicilian
29oekn9tc6o	English Opening: King's English Variation, Closed System, Full Symmetry
1mpabkyg369	English Opening: King's English Variation, Botvinnik System
s70cck6t9p	English Opening: King's English Variation, Three Knights System
13q4dh7rjk6	English Opening: King's English Variation, Four Knights Variation
c46t345brf	English Opening: Four Knights System, Nimzowitsch Variation
37ht3qvqh5
mttc5nq3oy
1o2lio2p9z9
2geqmb8jsaa
kv6j77j7sf
1gp7psnaqw8
1wl1z9goz9z
g95i3bppa5
gt357q4grd
1acsyex0r2d	English Opening: King's English Variation, Four Knights Variation
1phyvwh2owh	English Opening: King's English Variation, Four Knights Variation, Bradley Beach Variation
1bsnn1yn9e6	English Opening: King's English Variation, Four Knights Variation, Flexible Line
e899tqca5e	English Opening: King's English Variation, Four Knights Variation, Korchnoi Line
qcazrddwlk	English Opening: King's English Variation, Four Knights Variation, Quiet Line
1pkuf2cd94g
mhktozsn72
1o6oywcx1ex	English Opening: King's English Variation, Four Knights Variation, Quiet Line
1hr3617eshf
j7udpedlhy
5abenr45vd
26sym5g8sqk	English Opening: King's English Variation, Four Knights Variation, Quiet Line
25m6ylluoci	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line
14hl1i238w8	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line
1psb572uf7g
lk6dv02nbg
13e32amt87z
b93ubmz7bs
7lfrkixrao
273wtovp94p	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line
fih7rh3gpi
nd69e2os14
os313ue16z
20bzb4hjh7e
fb5ipp0m0f	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line
2j12or690b	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line
1q3pfn5ttgl
eoss5tq7th
1acwmmhb6tu	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line
3dkxi9eey6
1lcxbl8lx7u
272f776i1lm
2ruupvrk6a
1gm2snu07as
1j4ekgx2acw
1kwynm86xfl
1a1gar0kajb	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, Delayed .. Nc6
1v0vgiwqi7
1l7ebea04ei
31htu09f7i
2dohyxj1sn9	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6
1jwcc1zifpj
130ytem1pd0	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6
kul19qwal8
135eid8usb5
14philnpczq
1esftesleh0
wtdb54isjr
1ifyrdkbx1a	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6, Be7
2d5pwo3givh	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6, a6
iaxwtjw9dw	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6, h6
no7e85v9ln
26qcl6a6r0v
rk49s08wj4
2f3sesaqj7c
203lv0a993y	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with Bc5
1eax5aidyl1	English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with Nb6
funt96uy8t	English Opening: Symmetrical Variation
2d679st52us
b4hxntt1og
l282e5jdqb
2f7evu0kjpz
1tkb2j77opf
10uyvo6einr
248qwbwlrac	English Opening: Symmetrical Variation, Hedgehog Defense
1xk1efvxsce
miz00mxxig	English Opening: Symmetrical Variation, Napolitano Gambit
1rj5ex3ta8p
1mwf561sluk
2bvmmvhr58u
23qerxwrki8
1wg2eized8t
29qb7sc05ma
2aabrra4y1g
26qrp0722h
fmfb71svv8
138n9gslmn7	English Opening: Symmetrical, Hedgehog, Flexible Formation
1zbuw73935q	English Opening: Wing Gambit
v6i7vo36wz	Indian Defense: Normal Variation
1tojvz3iqgu	Benoni Defense
q01weh13dt	English Opening: Symmetrical Variation, Anti-Benoni Variation
1j7dwkii7l8	Queen's Pawn Game
bbdv6lnjgh	Indian Defense
b13s5fzqww
1452ne9w12q
fxy5b11qa9
1xt5k407fe4
gcdyoeep6e	English Opening: Symmetrical Variation, Anti-Benoni Variation, Kasparov-Vaganian Gambit
1tbw0cp4v5s
cu447ut13n
ayt4i0tqf8
1ok7xkgylle
mwfentkgmj
1p5p96i7zff	English Opening: Symmetrical Variation, Anti-Benoni Variation, Spielmann Defense
a6ded8qkbe
18wyunbfq5p
8iqedei7kd
16g4d6bx7um
3mza6k5vb7
239dhmrcjua	English Opening: Symmetrical Variation, Anti-Benoni Variation, Geller Variation
1ng63xj3shv
2eetc7vjw7v
1jbh7sitkg3	English Opening: Symmetrical Variation, Anti-Benoni Variation, Spielmann Defense
12vjxmpk489	English Opening: Symmetrical Variation, Three Knights Variation
2ff3hqs1hh	English Opening: Symmetrical Variation, Four Knights Variation
1rabzu8am21
11h7fc8l4fh
1evbol4kika
118xz851pzg	English Opening: Symmetrical Variation
26lsr6o9ozo
12fyjyrgljn	English Opening: Symmetrical Variation, Fianchetto Variation
1k8isb073sm	English Opening: Symmetrical Variation, Normal Variation
w77855hwhf
1tqm14sawa
1k0n60cnqpm
nievxfts5b
10pkb593uju	English Opening: Symmetrical Variation, Rubinstein Variation
fudomsvxtp
2ag6qhlyxpc
2fy1kh3nifb
11fkyezg9pg
on9hchbo8a
23it2gmvs4a	English Opening: Symmetrical Variation, Rubinstein Variation
11p55i3flfm	English Opening: Symmetrical Variation
290hbhxppsu	English Opening: Symmetrical Variation, Four Knights Variation, Keres-Parma System
2q5o0sfxwq	English Opening: Symmetrical Variation, Two Knights Variation
2ea27p6084q	Sicilian Defense: Staunton-Cochrane Variation
brsryt9de4
25qxyrtcvld
1wc72v2iaaj
1sdo1rzybgo
1zbwq5dheik
1hpt2il0fqk	English Opening: Symmetrical Variation, Botvinnik System
1o3h1louq04	English Opening: Symmetrical Variation, Two Knights, Fianchetto Variation
1bcsoua8y8r
1lzs5j7y2gr
pwk61wbife	English Opening: Symmetrical Variation, Ultra-Symmetrical Variation
1oih0zq78qi
1o1wxmy96zz	English Opening: Symmetrical Variation, Botvinnik System Reversed, with e3
whdyx2sqgz
xc43g0sptf
6uegzpx2qc
20ku7lyxdh9
2ex3x24i5h1
n2e4w0h1iv	English Opening: Symmetrical Variation, Three Knights, Fianchetto Variation
1u5lauui0d2	English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3
1u1wf5qmok5
287pdtbp71n	English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3
og9yddil96	English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3
1g09bywzo78	English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3
7562ewbjwn	English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3
kg9fezdhrn	English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3
21ba0ib2bh2
xlxeoeh7uo
h9lt3rmxjx
1coun57nzrj
3n2x6ds9l8
9uuhm8qts7
2fj0q02a1t7
257x48dem0n	English Opening: Symmetrical Variation, Three Knights, Fianchetto Variation
wx4wcjmq0w
vwucgr7l0v	English Opening: Symmetrical Variation, Three Knights, Fianchetto Variation
su0uowqvc8	English Opening: Symmetrical Variation, Full Symmetry Line
1s9t7c2vyh7
ic6w6x2bm4
q2wykio8nn	English Opening: Symmetrical Variation, Double Fianchetto
1za0nysyo3d
19q6czy6q9f
2afyh4l2oqp
m403byu2q8
bu2zwb9gvx
16yac2roscj
4gjt6fkbvn	English Opening: Symmetrical Variation, Duchamp Variation
gd0laptiml
1lfevo7dcv6
2ek55rvrzlr	English Opening: Symmetrical Variation, Mecking Variation
lsjgb1y1ek	Australian Defense
n3x8cthdsw	Horwitz Defense
v88tnpqhi6
2e63au3sb10
1pd5fctmpq3
1a8znceet0f
1b95wmlslxb
27lgaost426
81srf567qf
1k51h3a7cqu
ly7q7iwsme
ukbvxbcguo	Benoni Defense: Franco-Sicilian Hybrid
14fxafaxilu	Borg Defense: Borg Gambit
25v0v0x1ohq	Queen's Pawn Game: Modern Defense
1nzh2bdt1xn
nr41u8uc7t
1gwicinrh6c	Colle System: Pterodactyl Variation
uc89u3p3hd
sop02jaffc
1c68zx7220	Colle System: Siroccopteryx Variation
29c25xb9r33	English Defense
1x27wh9m070	English Defense
20hxg1o36hy
1utbz2cd592
25f9nvm802a
1s69wq9uode	English Defense: Eastbourne Gambit
25cbpe6xivn
1vidmti5zen
ijwjf5v15o
1kgurraoi6f
1a9aotecujw
2fmoagzd63y	English Defense: Hartlaub Gambit Accepted
1w4sn9ztjjr	English Defense: Hartlaub Gambit Declined
12jjv4g24uy
209mypyl62h
1vrlouw3svb
y4p8cxour6	English Defense: Perrin Variation
2ez8dhu3gr6
2db1yd2c0nr
1bv2yz8womh
25lv2tmym3w	English Defense: Poli Gambit
1yc3pkhfx1y	Englund Gambit
ohoib1trp3	Englund Gambit Declined
d5p5f5jnrx
ix8o1v7rcm
1o37riapa3s	Englund Gambit Declined: Diemer Counterattack
gsw5wivoh1	Englund Gambit Declined: Reversed Alekhine
1aifso7m2mi	Englund Gambit Declined: Reversed Krebs
13ck8okao8v	Englund Gambit Declined: Reversed Brooklyn
1s470q85nu3	Englund Gambit Declined: Reversed French
n1flj6qhyi	Englund Gambit Declined: Reversed Mokele Mbembe
1cjzodm3r40
9a9uiqaebd
1rjiz3z81up
23o81qaez0j	Englund Gambit: Felbecker Gambit
101sgun28rl	Englund Gambit: Hartlaub-Charlick Gambit
1tp9xm188n9	Englund Gambit: Main Line
11mconwtia5	Englund Gambit: Mosquito Gambit
2b0d1ad3mjo	Englund Gambit: Soller Gambit
q44zlsd9or	Englund Gambit: Soller Gambit Deferred
19fht1pq4an	Englund Gambit: Stockholm Variation
hg4al1smlx	Englund Gambit: Zilbermints Gambit
1tlt7x8l2bb	Horwitz Defense: Zilbermints Gambit
1yc61yyq218	Kangaroo Defense
112lggolho2	Kangaroo Defense: Keres Defense, Transpositional Variation
b1ofddi0bw	Mikenas Defense
1hendq5ofj0
e81ojjalx1
1v90jrzqm14
1zz5dl3vrnc	Mikenas Defense: Cannstatter Variation
1vsuz44cuei	Mikenas Defense: Lithuanian Variation
15v88c4arda
121aujkhm9e
3lcjrc7ecr
1z1b0e7mnxy	Mikenas Defense: Pozarek Gambit
1xx09isej1h
29il406o7xe
2dycrllrwi7
zlg9mvmnh4
j2r9jwrb8d
wuj2gfkx2x
1e2cluyn9yy
2gftgzvb4vu	Modern Defense: Beefeater Variation
dm9zkfjj8l
6ezxrn2hhd
lhec0hswa8	Modern Defense: Lizard Defense, Pirc-Diemer Gambit
1tisu9onsr3
4tp0bnjbzo	Montevideo Defense
7l882eb3c1	Polish Defense
27burrcxg0z
mme3it34tl
1ejyz7fk7nt	Polish Defense: Spassky Gambit Accepted
15evq7s0twv
17dflqsqkb4
2fofrzdkdrx
1t6qxdftlmq
iq29dbo1cj	Pterodactyl Defense: Central, Benoni Beefeater Pterodactyl
u6sxe76twq
1ueafwg11a5
1p0zp2ox4qb
dkfu9g3m0n	Pterodactyl Defense: Central, Benoni Pterodactyl
jwf24w8ulg	Pterodactyl Defense: Fianchetto, Queen Benoni Pterodactyl
gpklilubn7	Pterodactyl Defense: Fianchetto, Queen Pteranodon
1tg1xq4kf9k
20cy6yanhnn
1lc4359jac7
dk4gfcctog	Pterodactyl Defense: Fianchetto, Queen Pterodactyl
qf7k5xz019	Pterodactyl Defense: Queen Pterodactyl, Quiet Line
x6266j2zhl
246meyv5yur
y80m2rea09	Queen's Pawn Game: Anglo-Slav Opening
12s5j4vhub9
omqdnyq82y	Indian Defense: Czech-Indian
h9p2uw1lfx
1on4zp6f2k5	Slav Indian: Kudischewitsch Gambit
u4h4igijw8
2f0mhqs9ni8
1616k6f4uvm
203plnoa2ww	Zaire Defense
1eqpyo9cu8v	Modern Defense
1lg333tmvse	Modern Defense: Neo-Modern Defense
1ruo67xwoqv	Queen's Pawn Game
160iykry9if	Old Indian Defense
150wn9y7exc	Queen's Pawn Game: Rossolimo Variation
2f471n9hf81	Rat Defense: English Rat
agaxs2bkke
e9q1ym7qcb	Rat Defense: English Rat, Lisbon Gambit
5nhkq5kk33	Rat Defense: English Rat, Pounds Gambit
vi0xtskttc
124j5nz1q2
9tyax4y60u	Robatsch Defense: Rossolimo Variation
zfz5csvvie	Wade Defense
1rxv72xduhr
7kfpcbbht9
1i4m95psq7i
1hhnjii7b4a	Zukertort Opening: Wade Defense, Chigorin Plan
1jhwke036ag	Modern Defense: Averbakh System
1le2lje3v8a
1gn5eb3tjic
1oozo21snzo
1soi6phtult	Modern Defense: Averbakh Variation, Pseudo-Sämisch
x483j4srfs	Modern Defense: Kotov Variation
ghffnptd6g	Modern Defense: Randspringer Variation
65mtvtefnq
1u6h2t0k3y	Pterodactyl Defense
2okjj5l0n8
pkhkvdyt1p
svadscwgth	Pterodactyl Defense: Central, Bogolubovia
zekvjel7cl	Benoni Defense: Old Benoni
1kpufxj6ox3	Benoni Defense: Benoni Gambit Accepted
174okgqmhwn	Benoni Defense: Benoni Gambit, Schlenker Defense
1fsdu8xlk34	Benoni Defense: Old Benoni
62z4fe9024	Benoni Defense: Benoni-Indian Defense
2659namngok	Benoni Defense: Benoni-Indian Defense, Kingside Move Order
w5k9zllash	Benoni Defense: Old Benoni, Mujannah Formation
1r80qnnb7db	Benoni Defense: Benoni-Staunton Gambit
9a6cntisly	Benoni Defense: Cormorant Gambit
11s4bop6wyx	French Defense: Normal Variation
27aqupdbu31	French Defense: Franco-Sicilian Defense
1iwvmrki1bt	Benoni Defense: French Benoni
27btagtmtpq	Indian Defense: Knights Variation
19mmu4xuehh	Indian Defense: Spielmann-Indian
1qh96ajlek1	Benoni Defense: Hawk Variation
1nyt995nqd0	Benoni Defense: Old Benoni
zwa2lw8ler
t3cfygfcuz	Benoni Defense: Old Benoni, Schmid Variation
1bp7me9bhxt	Benoni Defense: Snail Variation
12rl2h9vfx1
qgas51gnfr	Benoni Defense: Woozle
21xbmshi9uf	Benoni Defense: Zilbermints-Benoni Gambit
1h2zxa06dj4	Benoni Defense: Zilbermints-Benoni Gambit
3oujleo3ly	Benoni Defense: Zilbermints-Benoni Gambit, Tamarkin Countergambit
14f6cwpeesp	Indian Defense: Pseudo-Benko
29hzkvqhscf
c4n0s5btjm
2dqxq74jzqg	Queen's Pawn Game: Liedmann Gambit
1f61aygbpp	Benoni Defense: Old Benoni
1zzp9yuk7f9
cznl6lgsqx	Benoni Defense: Semi-Benoni
1095u4ard6y
x80nivbqoj	Queen's Pawn Game: Chigorin Variation
azt9u10rg3	Amazon Attack: Siberian Attack
125spuihxae	Basque Opening
1mv5uidwjj1	Canard Opening
91va36y2o1	Indian Defense: Accelerated London System
bhzicmp3c4	Paleface Attack
1z6wd8mwq38
1y62vi0v7j7	Indian Defense: Gedult Attack
1dze76q39wm	Indian Defense: Gibbins-Weidenhagen Gambit
26esl5cuywi	Indian Defense: Gibbins-Weidenhagen Gambit Accepted
jlxtnt9csf
2eqcozvyz9q
169n1wkr72a	Indian Defense: Gibbins-Weidenhagen Gambit, Maltese Falcon
4ijvei38je	Indian Defense: Gibbins-Weidenhagen Gambit, Oshima Defense
1a20kbogzbd
1q7jwxk0p3i
121ofkd6tun
2sxapwz8zs
cjioz6nprn	Indian Defense: Gibbins-Weidenhagen Gambit, Stummer Gambit
19y8dmsk4i8
1pzok6azx1c	Indian Defense: Lazard Gambit
28vff1y7689	Indian Defense: Maddigan Gambit
ybropn6qau	Indian Defense: Omega Gambit
engn8ey22c
8m4o71vvfm
2000ag100l5
twrp7cavlr	Indian Defense: Omega Gambit, Arafat Gambit
tiqe523uil	Indian Defense: Paleface Attack, Blackmar-Diemer Gambit Deferred
1s8dho39ffo	Indian Defense: Pawn Push Variation
vnagzts0nm	Indian Defense: Reversed Chigorin Defense
2dufoztqyfz	Indian Defense: Tartakower Attack
2fcotloaqaz	Queen's Pawn Game: Veresov, Richter Attack
5esqu2zgq2	Trompowsky Attack
26skjik9ote
npjwxrx1w4
16gyg3it2vd	Trompowsky Attack: Borg Variation
14w551ytvu6	Trompowsky Attack: Classical Defense
2dodtzr4jn8	Trompowsky Attack: Classical Defense, Big Center Variation
hta22h70v9	Trompowsky Attack: Edge Variation
kcpehndheb
25hjeua0h19
krwp427nxd
144pwuo1ok1
1wzhx0g0jty
6aoufvv5w2
17kg9d0jrl8
1yo8v7xsvzs	Trompowsky Attack: Edge Variation, Hergert Gambit
eqanljh8bx
236dxmpbv4v
12g8dp8yrnt
s3t6zhzo6s
ebdsnl8l3w
1ft5wfrbkcu	Trompowsky Attack: Edge Variation, Hergert Gambit
ylrrxglc3y
1y0ixj6m412
1w70h0s078z
16xzylbvcl5	Trompowsky Attack: Poisoned Pawn Variation
1gwk5lveg6y	Trompowsky Attack: Raptor Variation
v5753czxbu
1oyx1j5r4uc
1c91sz8enqn	Trompowsky Attack: Raptor Variation, Hergert Gambit
2c5cdbm31pz	Döry Defense
1jybb01eb70	Indian Defense: Knights Variation, Alburt-Miles Variation
83i6r94l9m
19ez22emqer	Indian Defense: London System
y0twkb9kft	Indian Defense: Polish Variation
xmt2f6e7fq	Indian Defense: Wade-Tartakower Defense
25tq5aypvo5	Torre Attack: Classical Defense
1zf5oln4hpd
l9j131i5cv
16rpat73j7o
ovsawvv6df
po2tod7fnh	Queen's Pawn Game: Torre Attack, Breyer Variation
1bksm4hlyvt
tdqi4oqmt6
dbgjjrxqcu	Queen's Pawn Game: Veresov Attack, Classical Defense
222anf6jk3u	Torre Attack: Classical Defense, Nimzowitsch Variation
9w57tgs2oi
181n1h1prud
23xy79gvpfs
j63t38m848	Torre Attack: Classical Defense, Petrosian Gambit
qss6xf35x2	Torre Attack: Wagner Gambit
1vaas9nvcel	Yusupov-Rubinstein System
1ztjqyms0y2	Pseudo Queen's Indian Defense
6y5gniqzvg
2vl4u7i591	Indian Defense: Schnepper Gambit
23ms53fp3n1
20y71dnsdwa
1156ur54hru
hvr42vqel5	Marienbad System
3b3lwm6pa6
20dnaz1g8ib
9whh7yxpnk	Marienbad System: Berg Variation
2aayhxa78l2
kgu0nxtphe
y2lvclxk9q
1mdcxek0nta
206bt7udhx3
1fdk11b54jb
5wo2r4neqh
lqb953fbc9	Pseudo Queen's Indian Defense
1wqvrhc33q3	East Indian Defense
xlpq5i1muh
7h9nrn2jof
2g72ntwvr69
1ft55vm2ax1	Indian Defense: Colle System, King's Indian Variation
25ysr4mh1xk	London System
1wy561p2mmo
140t6tm7t9j	London System
14w14kv1eqf	London System
bh5mdx8k0y	London System, with Bd3
28vw7bwz655	London System, with Be2
2d0oiedze6r	London System, with Be2
1ngs7bxe7tm
1yq6gjb9fgi
m5s69dzflh	London System, with Be2
1t48t2wm7ty
1pbxpto0w2p
28uvxm0gfb8	Queen's Pawn Game: Barry Attack
1fdl4ckrhcl	Queen's Pawn Game: Barry Attack
1sh1pi3tmkq
2a3q6g8quy2
opwngevfqs	Queen's Pawn Game: Barry Attack, Grünfeld Variation
dv5syhspxn	Queen's Pawn Game: Barry Attack, Tarzan Attack
3mbiapxx93	Torre Attack: Fianchetto Defense
13t4ncw0l15
6y6gqgvub1
1gftk1c040u
tj3llfwwf9
1p6i22i4r3i	Queen's Pawn Game: Torre Attack, Grünfeld Variation, Main Line
123bf6pio2f	Torre Attack: Fianchetto Defense, Euwe Variation
e9db09ahxp	Indian Defense: Przepiorka Variation
1hez63ow9gl	Indian Defense: Medusa Gambit
2fj0w6u7307	Indian Defense: Pyrenees Gambit
1gywb07exnn	Mexican Defense
9nkevlaher
256tlimb7dw
1w77g421r3i	Mexican Defense: Horsefly Gambit
1dj3quxaywm	Queen's Indian Accelerated
ufgcvju0tr	Slav Indian
1qd42nt64ob	Indian Defense: Budapest Gambit
1pn1t3rqnr4	Indian Defense: Budapest Gambit Accepted
zrnbyziz0m	Indian Defense: Budapest Gambit Accepted, Fajarowicz Defense
j2i05wweud	Indian Defense: Budapest Gambit Accepted, Fajarowicz Defense, Bonsdorf Variation
1c144ntx9d1	Indian Defense: Budapest Gambit Accepted, Fajarowicz Defense, Steiner Variation
10p8f1yh40w	Indian Defense: Budapest Gambit Accepted, Main Line
2290e01f5i3	Indian Defense: Budapest Gambit Accepted, Main Line, Adler Variation
1mfz0059ndu	Indian Defense: Budapest Gambit Accepted, Main Line, Alekhine Variation
2fxc4vtgzo0	Indian Defense: Budapest Gambit Accepted, Main Line, Alekhine Variation, Abonyi Variation
kdniawh9d0	Indian Defense: Budapest Gambit Accepted, Main Line, Alekhine Variation, Tartakower Defense
1vhptohqow2	Indian Defense: Budapest Gambit Accepted, Main Line, Rubinstein Variation
1rwwtscyto	Old Indian Defense
20ebb42iyba	Old Indian Defense: Aged Gibbon Gambit
ukuenhvcby
ig1bu9sp1m	Old Indian Defense: Czech Variation, with Nc3
2cb48d92cl0
eo642dx9vr	Old Indian Defense: Czech Variation, with Nf3
ty6x7bwmbf	Old Indian Defense: Janowski Variation
27ob9njvlxr	Old Indian Defense: Janowski Variation, Fianchetto Variation
18k1tasf9nj	Old Indian Defense: Janowski Variation, Grinberg Gambit
w4xhgbcgxc	Old Indian Defense: Janowski Variation, Main Line
zw1aowe2kk	Old Indian Defense: Ukrainian Variation
2fu7uf35959
vnd91paw52
1l3y5q2l446	Old Indian Defense: Duz-Khotimirsky Variation
1hnlu9e6qg0	Old Indian Defense: Tartakower-Indian
1eca4iphvj7	Old Indian Defense: Two Knights Variation
21dxkpb0fza
1blzwdjzsfb
10c1f1c61e6
2burubof1yc	Old Indian Defense: Normal Variation
3bzb6l02we
2cwlcpj8q3u	Benoni Defense: Czech Benoni Defense
vp4w9pd5du	Benoni Defense: Hromádka System
qnpuvaain1
26zmujahtm8
21l3qwpdudk
79n2oss0mf	Benoni Defense: King's Indian System
1pzjsauhtkw
1f9v02d9nzl	Benoni Defense: Weenink Variation
1p6hqyshwqm
1ugjy4vyv82
q75wn06si6
2bbphoz3xgh
3j6n72hskk
874f9yyeax
8nsc8b46nv
2db2j2qnk70
h976g3tdn7
1320xy0mxym
bhm1dlpb7r
18ompgp94ah	Grünfeld Defense: Three Knights Variation, Burille Variation, Reversed Tarrasch
izrdx8l2wm	Vulture Defense
iged6476jz	Benko Gambit
udljneo1vz
4p2tn86evm	Benko Gambit Accepted
1i8u256vb49	Benko Gambit Accepted: Dlugy Variation
1fz4l0narl6	Benko Gambit Accepted: Modern Variation
2b9oyvk980s	Benko Gambit Accepted: Pawn Return Variation
195lbe3goun	Benko Gambit Declined: Bishop Attack
567v9ileiz	Benko Gambit Declined: Hjørring Countergambit
2bfhxjjiykf	Benko Gambit Declined: Main Line
uc90vud66m	Benko Gambit Declined: Pseudo-Sämisch
u3qgbfdnm7	Benko Gambit Declined: Quiet Line
1kcafshkkz8	Benko Gambit Declined: Sosonko Variation
20krslyqd9x	Benko Gambit: Mutkin Countergambit
idk94hd56l	Benko Gambit: Zaitsev System
2dg29q6tudu
1e07p28u9u4
2brt0wflba8
11ic2oww6e6	Benko Gambit: Zaitsev Variation, Nescafe Frappe Attack
136fv83xanz
9281r574qu	Benko Gambit: Nescafe Frappe Attack
26kwbsyfys7	Benko Gambit Accepted: Fully Accepted Variation
88o1b06rpq
16b853dd5qf
vy0w7h2ek6
62htacn1jd	Benko Gambit Accepted: Central Storming Variation
2e8009x1i9k
bbkr8nlaru
2aozurqefy6
1cugvh9wxs7
2bodk8qq75y	Benko Gambit Accepted: Fianchetto Variation
881n5ler8q
matz2vp8up
28e5cfqpdmk
1ypgqjl07tv
r734r1d622
1vcsnwnt6er	Benko Gambit: Fianchetto Variation
27ya9ndbngf	Benko Gambit: Nd2 Variation
ik2nkwk0cq
rzywo9yebx
11tp4s1jyjo
7uudccanjp
cgrpg9ymwm	Benko Gambit
1liuj7b9y84
11tezn6x47b
1fo79qgqqtf
sa70hyhqyl
n1xae3vjq4
czm136b6vv
3nez9u8tym
12g7slatw3y	Benko Gambit Accepted: King Walk Variation
28u07euooyk	Benko Gambit Accepted: Yugoslav
1s0g383r7qa	Benko Gambit Accepted: Yugoslav
1egbb55tgs8	Benoni Defense: Modern Variation
1d4xt4fl5oc
vnwq8j3x2o
289okguurqr
1wqq054amwh	Benoni Defense: Modern Variation, Snake Variation
23yn1alm11u
207ooo78wjv	Indian Defense: Anti-Nimzo-Indian
199rv52nn6t
jiic1ai6q0
1jsfetqda4j
1gl19193om4
2gdrgabu2ye
lkxl6v53q8
21xo25thwjo	Benoni Defense
gx9js2qkrf	Benoni Defense: Fianchetto Variation
5qhcs0vn4g	Benoni Defense: Knight's Tour Variation
684d3s1tge	Benoni Defense: Uhlmann Variation
m429ry57c7	Catalan Opening
yf11b3uumm
1mjy22tjwds
te825pdk0s
1dihj06482x
15cxh7nqnsy
qc14kqpi4w
1nsul7ae0e5
g9jkigcjyr
1zkeuuo35lk
oa2qoga328
28m9tmz7h6m	Benoni Defense: Fianchetto Variation
17dpmoszw2p
2i06lv53o4	Benoni Defense: Fianchetto Variation, Hastings Defense
7adhmkd92j
415p3let7h
20jb8v9sgum
rvestr1osn
1mutrwzqzvt	Benoni Defense: Fianchetto Variation, Hastings Defense, Main Line
cl92b5wxsc
ffxzbcqj6r	Benoni Defense: King's Pawn Line
dkn2toymda
238em89cpvy
1mtcijuyuzr	Benoni Defense: King's Pawn Line
29ux8vyb6xe	Indian Defense: West Indian Defense
179hhgntmb6	Indian Defense: Anti-Grünfeld, Alekhine Variation
13yx1mlkuu1
bts2xw54yu
xvssn4ir5i
fmjv23rq3j
x7wgvwvk0w
u104r60azf
f7bbru7gpn
gdsqaippw5
avvd3dqdad
aqh5fh63x7
24qr50r5rtd
1epkfx6xy36	Benoni Defense: King's Pawn Line
12g0msujbif	Benoni Defense: King's Pawn Line, with Be3
i7xc8a8yw9	King's Indian Defense
2g0k67jonc2
237to8nzh9x	King's Indian Defense: Normal Variation
1u15ebglzh4	King's Indian Defense: Normal Variation
1beahd2jrrw	King's Indian Defense: Sämisch Variation
t5xxhibn7e	King's Indian Defense: Sämisch Variation, Normal Defense
qlvkmic12x	King's Indian Defense: Steiner Attack
12icre9g02q
26osw64kupr	Benoni Defense: King's Pawn Line, with Bg5
24jhiz2mc04	Benoni Defense: King's Pawn Line, with Bg5
1eqd8w707fn
n6yllhrb5j
1yvnx1hxmqa
31xt7nqf2t	Benoni Defense: King's Pawn Line, with Bg5
1018qn0s44z	Benoni Defense: King's Pawn Line, with Nge2
1zezcwsmhog	King's Indian Defense: Sämisch Variation, Bobotsov-Korchnoi-Petrosian Variation
28xu0b3qjbb
1rz9fv715pl
1z5n0zrdaxj
cfhxz6ognt
273aij5bf0t
1yb02kmb3n0	Benoni Defense: King's Pawn Line, with Nge2
29ed5kc3fes	Benoni Defense: Pawn Storm Variation
2cz9gcyp4ko
kpd5ft8tn0	Benoni Defense: Mikenas Variation
3tm9h4lroo	Benoni Defense: Taimanov Variation
1jobcof0ucz
1q6tippdjkr	Benoni Defense: Four Pawns Attack
1fgg064raz5	Benoni Defense: Four Pawns Attack
2f9v3evlj9j	Benoni Defense: Four Pawns Attack, Main Line
1d2hunb5677
25ommh8amws
2go69yr7lvj	Benoni Defense: Four Pawns Attack, Main Line
tvh76zob4m	Benoni Defense: Four Pawns Attack, Main Line
ulgilf1xj3
1v60gqayc3k
4uohw53kh0
1jwhcfrwdbh	Benoni Defense: Four Pawns Attack, Main Line
xh18c1s7a1	Benoni Defense: Classical Variation
vi3xet0veo
382tsgasaa	Benoni Defense: Classical Variation, New York Variation
2d8l4kcee33	Benoni Defense: Classical Variation, Traditional Variation
22y7qshto0s	Benoni Defense: Classical Variation, Averbakh-Grivas Attack
hx4za4vttk	Benoni Defense: Classical Variation
1wx6h2bt753	Benoni Defense: Classical Variation, Main Line
v81s97f6ah
zkxvopg26m	Benoni Defense: Classical Variation, Full Line
q05ccrvo4j	Benoni Defense: Classical Variation, Argentine Counterattack
1muo5vmxka4	Benoni Defense: Classical Variation, Czerniak Defense
1g18y415sk8	Benoni Defense: Classical Variation, Czerniak Defense, Tal Line
7948ofx1w4	Benoni Defense: Classical Variation, Czerniak Defense, Tal Line
1frobs4wkux	Benoni Defense: Classical Variation, Czerniak Defense
20a1cwzm798	Benoni Defense: Classical Variation, Czerniak Defense
ilqnknrlbr	Dutch Defense
sd9tlfuehk	Dutch Defense: Alapin Variation
15x6v790q72
1dxcyxgsxde
q3629t6kn	Dutch Defense: Barcza Variation
coa6qy09g7	Dutch Defense: Krejcik Gambit
jp1ofkyd0a	Dutch Defense: Hevendehl Gambit
okuwbyk95t	Dutch Defense: Hopton Attack
20nn84xi4gy	Dutch Defense: Korchnoi Attack
13ibzhrv0mg
289gjbb6ypf	Dutch Defense: Janzen-Korchnoi Gambit
1zl2i6gtkt5	Dutch Defense: Raphael Variation
1tkixnj1czd	Queen's Pawn Game: Veresov Attack, Dutch System
jk5zehajij	Dutch Defense: Kingfisher Gambit
2bk4rj7fjtn
10fqbngy6nb
2ffxa25nom0
sqh7fiqe6m	Dutch Defense: Krejcik Gambit, Tate Gambit
1a9xokkw9xo
qpjza1me40	Dutch Defense: Manhattan Gambit, Anti-Classical Line
zo8m2olfp9
o3hx21ug72	Dutch Defense: Manhattan Gambit, Anti-Leningrad
1098soti22d
16wnze5r42	Dutch Defense: Manhattan Gambit, Anti-Modern
v80gu5x86m
251jp6mjvec	Dutch Defense: Manhattan Gambit, Anti-Stonewall
1y60d3ec29k	Dutch Defense: Omega-Isis Gambit
h7ckbbiq1h
20c00fyui79
15gag5sycxz	Dutch Defense: Senechaud Gambit
zn2gwlt06v
1j8c2h8tptp	Dutch Defense: Spielmann Gambit
1nsp3pthfgr	Dutch Defense: Fianchetto Attack
wgjhwp9i77
27f6e74bs0a
20broie1g5e
193vr2yj9n8	Dutch Defense: Blackburne Variation
2ermkqzrrqq
1c9wmmknsq9
odj9onmyqc
1ily8ynvxjt	Dutch Defense: Leningrad Variation, Carlsbad Variation
29accs1c9zs
1ugdadnrnn5
1j8x8fba0m1
1rzjp86h2jh
f5uf6ybhgf
23ae5iddrn5
3qmtdjqbqx	Dutch Defense: Leningrad, Basman System
1e9yhinvg61	Dutch Defense: Semi-Leningrad Variation
1mprm50n3h6	Dutch Defense: Staunton Gambit
m3nu0p0fxz	Dutch Defense: Staunton Gambit Accepted
v1dg86njbd
mukt2v2y4k
sr8uq8rf6n	Dutch Defense: Blackmar's Second Gambit
1hnxqc0llzg	Dutch Defense: Staunton Gambit, American Attack
13yt0fh5db1	Dutch Defense: Staunton Gambit, Tartakower Variation
1sjt9o8xjay	Pirc Defense
l1gic8hboj	Pirc Defense
1crwi3w3tnx	Rat Defense: Balogh Defense
1evt4ti4a6f	Dutch Defense: Staunton Gambit
e7aa7n7npn
281rrqw0ir	Dutch Defense: Staunton Gambit, Alekhine Variation
b9suvdiv19	Dutch Defense: Staunton Gambit, Chigorin Variation
k95idr1spi	Dutch Defense: Staunton Gambit, Lasker Variation
21ly2sgcljr	Dutch Defense: Staunton Gambit, Nimzowitsch Variation
2e8u1pve11l	Dutch Defense
1axqde8c6d4	Dutch Defense: Classical Variation
2dvr6iabd8t	Dutch Defense: Bellon Gambit
ef9l7ssexu
1ujs4wxmh1k
22a51f24fg9	Dutch Defense: Bladel Variation
1ibp6pe8z2r	Dutch Defense: Normal Variation
wpk7ua4kfc	Dutch Defense: Queen's Knight Variation
229ufmkisqv
1oe5lef6cf9
1ao9yvszchp	Dutch Defense: Krause Variation
b8p3jm1iaz	Dutch Defense: Rubinstein Variation
1wpjuf43tnb	Dutch Defense: Fianchetto Variation
o8883jd659
a75z5mzgo9
244e06s5864
g5r1pvx836
121bgmfp6l0	Dutch Defense: Hort-Antoshin System
1d38xwc8klo	Dutch Defense: Leningrad Variation
1i1yn06nq17
1y01xh1ajyh
k7aduv51pz	Dutch Defense: Leningrad Variation
1896ptbydlr
1480dkihf6i
23e5ktyud4w
mjfpakjbpw
152pukwarlj
1l5r2z4ulwg
ib6l33cq2g
1ypopxpod8c	Dutch Defense: Leningrad Variation, Warsaw Variation
gtfbbyk4q	Dutch Defense: Leningrad Variation, Matulovic Variation
vjwctrmqda
1mhu9yqcmgw	Dutch Defense: Classical Variation
2ba5rzn7i4f
wwst65dwpm	Dutch Defense: Classical Variation
2a138ff93sf	Dutch Defense: Nimzo-Dutch Variation
22zapaangud
13bdtnfvtpr	Dutch Defense: Nimzo-Dutch Variation, Alekhine Variation
1wb7ygr5zet
12gk0h8dsy6
12g53a8xw2y
lx30u6xe0t
22gv0g5vjvk
og9pl97p77
11lejn3b97n
1vrv8l6nml0	Dutch Defense: Stonewall Variation, Modern Variation
2b4y4syispl	Dutch Defense: Classical Variation
1a57y6zkp04	Dutch Defense: Classical Variation, Blackburne Attack
utm2u2wp26
1q5nxzbuyx9	Dutch Defense: Classical Variation
ei7439wuso
1q0c4vswz3	Dutch Defense: Alekhine Variation
1uncd3ayyct	Dutch Defense: Stonewall Variation
21fcr93ivvk	Dutch Defense: Stonewall Variation
pbmim9nhsu	Dutch Defense: Stonewall Variation, Botvinnik Variation
diocmuksez
1txayvah0v8	Dutch Defense: Stonewall Variation
112gw4593pw	Dutch Defense: Stonewall Variation
2003nsjkitv
10imw9z5oiz
1i9m4kzvzdd	Dutch Defense: Stonewall Variation, Chekhover Variation
1gmvajvxs07	Dutch Defense: Classical Variation
eil49mektq
ta2bjx916z	Dutch Defense: Classical Variation, Buenos Aires Variation
8yaw787eda	Dutch Defense: Classical Variation, Huisl Variation
1xahrnp7598	Dutch Defense: Classical Variation, Ilyin-Zhenevsky Variation
10ffx156u58	Dutch Defense: Classical Variation, Ilyin-Zhenevsky Variation, Winter Variation
hf4qegbc80	Dutch Defense: Classical Variation, Ilyin-Zhenevsky Variation, Alatortsev-Lisitsyn Line
1xofq6pkf1x	Dutch Defense: Classical Variation, Ilyin-Zhenevsky Variation, Modern Main Line
r207f00491	Barnes Defense
ucm1qpu7hx	Borg Defense
18fqd5orb1c
18m2aannqnd	Borg Defense: Borg Gambit
1ha8i6btmz9
1z5qubvpkgt
1789dbc0dnz	Borg Defense: Troon Gambit
uxwta9dwwy	Borg Defense: Zilbermints Gambit
nwdk7ms3f	Carr Defense
1tujxhu6uhx
dx5yt6nu25	Carr Defense: Zilbermints Gambit
1qvwpvz8lxl	Duras Gambit
10a2ka4nj3v
278m2tzbtlf	Fried Fox Defense
19vo072z88z	Goldsmith Defense
1e234tqjmph
1far0j74l9p	Goldsmith Defense: Picklepuss Defense
bcbb7a83tj	Hippopotamus Defense
ad0yovrfq6
1m9s2i0t6en
wvmuzx0n9i
zsw99fjhy6	Hippopotamus Defense
k2pbelprax	Lemming Defense
1ux7nsyhbtx	Pirc Defense
1ndjn2rl1qg	Lion Defense: Lion's Jaw
w35wkb8anm	Nimzowitsch Defense
1ontakombaz	Nimzowitsch Defense
1g0hmh3oeo0
22n6hhp0ut1
1hleypl60t7
i4fhqq71w9	Nimzowitsch Defense: Breyer Variation
25lhpmis440	Nimzowitsch Defense: Declined Variation
o9sox4sm4k	Nimzowitsch Defense: Colorado Countergambit
195453ycqkp	Nimzowitsch Defense: Colorado Countergambit Accepted
16ggg110ura
jt7oj1prsp
2e9wxn1z4za	Nimzowitsch Defense: El Columpio Defense
sop3xz4ffi
pc1ho08slk
21ue3iuooes
1xs8cblbde0
1np8yiptoas	Nimzowitsch Defense: El Columpio Defense, El Columpio Gambit
16axlohc2bt	Nimzowitsch Defense: El Columpio Defense, Exchange Variation
qkkt87j348	Nimzowitsch Defense: El Columpio Defense, Pin Variation
2chcwixvp6t	Nimzowitsch Defense: Franco-Nimzowitsch Variation
1eochciycbi	Nimzowitsch Defense: French Connection
14u25hvgsm4	Nimzowitsch Defense: Scandinavian Variation
1850xoz3id3	Nimzowitsch Defense: Hornung Gambit
1c9iw6wcy01	Nimzowitsch Defense: Kennedy Variation
1u0jhk9yxet
1ler9m4uz6o	Nimzowitsch Defense: Kennedy Variation, Bielefelder Gambit
2946jwdih12	Nimzowitsch Defense: Kennedy Variation, Hammer Gambit
1ho5orzi1tb	Nimzowitsch Defense: Kennedy Variation, Herford Gambit
10wph8229fy
faun6p1pn0	Nimzowitsch Defense: Kennedy Variation, Keres Attack
1sp4a9uan2e	Nimzowitsch Defense: Kennedy Variation, Linksspringer Variation
yidxo9bwb
toloyms5ys	Nimzowitsch Defense: Kennedy Variation, Main Line
kp0x18s20f	Nimzowitsch Defense: Kennedy Variation, Paulsen Attack
1k0jr5o5ldg	Nimzowitsch Defense: Kennedy Variation, Riemann Defense
26ll1448wz7	Nimzowitsch Defense: Kennedy Variation, de Smet Gambit
hz2zchzxzz	Nimzowitsch Defense: Mikenas Variation
lfmfecq5w6	Nimzowitsch Defense: Neo-Mongoloid Defense
2a8c0rqsn5s	Nimzowitsch Defense: Pirc Connection
23u3qvz307i	Nimzowitsch Defense: Pseudo-Spanish Variation
1kv6fzeb7ia
1hcw10drz3i	Nimzowitsch Defense: Scandinavian Variation, Aachen Gambit
12zxc957vya	Nimzowitsch Defense: Scandinavian Variation, Advance Variation
uq8ptfooyk	Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation
1xsvbz5htu6	Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation
zm0vqfkrhy	Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation, Brandics Gambit
jsp4yjnhez	Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation, Erben Gambit
1snis4kcczw	Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation, Heinola-Deppe Gambit
1v0e0jhul7t	Van Geet Opening: Berlin Gambit
2g3h2b4rizk	Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation, Nimzowitsch Gambit
1abfgkp2uut
165vwmnof4b	Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation, Richter Gambit
1n2vi0b65so	Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation, Vehre Variation
2bmi4xlir6v	Nimzowitsch Defense: Scandinavian Variation, Exchange Variation
aoq0xez2h0	Nimzowitsch Defense: Scandinavian Variation, Exchange Variation, Marshall Gambit
suo1ei7b2x	Nimzowitsch Defense: Wheeler Gambit
2eddl9wfz0f	Nimzowitsch Defense: Williams Variation
1tup9f3v98c	Nimzowitsch Defense: Woodchuck Variation
2d30vud3iaq	Owen Defense
27cz6gnb980
2e5nm50h99	Owen Defense: Guatemala Defense
pkuq318zox
e65w28io3s
gnde0nols7	Owen Defense: Hekili-Loa Gambit
130thudjace
1z6ip7tswnw
d4g9lhwltm
ov6xrovjov
1woso9aw9l3
1us1647oxbp
2chkefo7ikh	Owen Defense: Matovinsky Gambit
1hzcuuj9p48	Owen Defense: Naselwaus Gambit
10txvdvxwas	Owen Defense: Smith Gambit
2d7ctdkbhic
8v1jxo9bic
w4kd13dpch	Owen Defense: Unicorn Variation
wda3nzi9in
2ftncjsp1x9	Owen Defense: Wind Gambit
emh9hwchas	Pirc Defense: Roscher Gambit
2adthmohwjq	Rat Defense: Antal Defense
19db3gmbbka	Rat Defense: Harmonist
1otu4bnru5t
1ml2bc409zl
1b58nlvmoul	Rat Defense: Fuller Gambit
1496uw55ruk	Rat Defense: Petruccioli Attack
2awuj5omyn3	Rat Defense: Spike Attack
1us3fsar5pb	St. George Defense
4lnk74dekt
10hed0ouw0k
3kzznvaqgg
ueoixr1jgi
1ufdybput7n
152044odurh	St. George Defense: Polish Variation
1zc8x9gkuv9
1juf8dhm8pg
1xn1gxwuvsq
lti9k3cpgu
1xqrvbmtxnd	St. George Defense: San Jorge Variation
1v0ru65qiy3	St. George Defense: Zilbermints Gambit
2ayumiiwif9	Ware Defense
yal92xpzqy
13kesgquu2p	Ware Defense: Snagglepuss Defense
1xd95nlfmwz	Scandinavian Defense
1r0ln3e96b3
fvnq3zug36	Scandinavian Defense: Mieses-Kotrč Variation
1iz7qbr7a92
jvd8ubmft7	Scandinavian Defense: Main Line
21jirnvzui
2289rjxhy9a	Scandinavian Defense: Anderssen Counterattack
1xbuc74w2n6	Scandinavian Defense: Anderssen Counterattack, Goteborg System
b1hxtktk25	Scandinavian Defense: Anderssen Counterattack, Collijn Variation
1o7p6hlc38n
1n3xdx0xk9m
wfvw1hp04
1qzzr2bntcz
1tatep52fmj	Scandinavian Defense: Anderssen Counterattack, Orthodox Attack
1xwk3cy6xa6	Scandinavian Defense: Blackburne-Kloosterboer Gambit
19n1crt5fd3
1tcwl346w8b	Scandinavian Defense: Blackburne Gambit
17453jkw7b4
zvvecih4lr
17t3jzb0gy0	Scandinavian Defense: Boehnke Gambit
3zhscp30r7	Scandinavian Defense: Gubinsky-Melts Defense
1f1y5dvwu9a
1xojtqh38w7
r125dqz5eb
dih35cedqt	Scandinavian Defense: Bronstein Variation
jrf87p7ywe	Scandinavian Defense: Main Line, Mieses Variation
165o0gc8mun
28vqapplimc	Scandinavian Defense: Classical Variation
2ffl9zjo4bq
2efqcvv6lxs
idshoxntr9	Scandinavian Defense: Grünfeld Variation
1xfpeu4mfrm	Scandinavian Defense: Modern Variation
25f5if80c4n
1pouoj1iqlc	Scandinavian Defense: Icelandic-Palme Gambit
1kh1d561tk1	Scandinavian Defense: Modern Variation
216nxr0ewjv	Scandinavian Defense: Marshall Variation
v2disw0f84
2cvappp8vab	Scandinavian Defense: Kiel Variation
t22qu2ygat	Scandinavian Defense: Kloosterboer Gambit
2a1tfkmbr8a
16eti4ek0i1
2872un033tl	Scandinavian Defense: Kádas Gambit
2egiohqz8ug
115iuf55qss	Scandinavian Defense: Lasker Variation
nxy04bshh7	Scandinavian Defense: Main Line, Leonhardt Gambit
1mxl2t9sjzb
u7vyc9lpey	Scandinavian Defense: Modern Variation, Gipslis Variation
p90lgrxvww	Scandinavian Defense: Richter Variation
1eb2s72ne4w
12mpafcpce7	Scandinavian Defense: Modern Variation, Wing Gambit
14l3sj5j4w3	Scandinavian Defense: Panov Transfer
196hrjvfj9d	Scandinavian Defense: Portuguese Gambit
1077u26efxo
yxybemutgf
1l5m67dqcvy	Scandinavian Defense: Portuguese Gambit, Banker Variation
p8p4mw08vw	Scandinavian Defense: Portuguese Gambit, Classical Variation
b3b98cczm6	Scandinavian Defense: Portuguese Gambit, Correspondence Refutation
1k999ygfbq7
1kgx7ry8k8a	Scandinavian Defense: Portuguese Gambit, Elbow Variation
1xri4fb3lb9
1gys958vjvt
uor08k5hvn	Scandinavian Defense: Portuguese Gambit, Jadoul Variation
ttz48xc9pd
an03i0p4re	Scandinavian Defense: Portuguese Gambit, Lusophobe Variation
12lg5sfodts	Scandinavian Defense: Portuguese Gambit, Melbourne Shuffle Variation
1dr8kc1pbnx	Scandinavian Defense: Portuguese Gambit, Wuss Variation
49etqyhx7b	Scandinavian Defense: Richter Variation
2abdbu9s8j9	Scandinavian Defense: Schiller-Pytel Variation
ow294pc7hi
miq1nv6ivy
v4ny58df8l
1ko7up6upe6
1klbn03o3il
2auowg68e7h	Scandinavian Defense: Schiller-Pytel Variation, Modern Variation
200gwpa6wkc	Scandinavian Defense: Valencian Variation
1x664gj1g1g
krqdrxnk1r
b7qbh91gao
28scv79t4tb	Scandinavian Defense: Valencian Variation, Ilundain Variation
omkunlhacd	Scandinavian Defense: Valencian Variation, Main Line
t0eish6pqy	Scandinavian Defense: Zilbermints Gambit
zl318bd2ml
26rp5h8x44c	Van Geet Opening: Grünfeld Defense
z63y1rerej	Alekhine Defense
28e5ba9t9e4
mmbt2chtcr	Alekhine Defense: Brooklyn Variation
n1z041fpn5
27ew40rkrj4	Alekhine Defense: Brooklyn Variation, Everglades Variation
193qxmse043	Alekhine Defense: Normal Variation
u522f6vpa9	Alekhine Defense: Buckley Attack
n46s1vvilt	Alekhine Defense: Two Pawns Attack
6yfcwlzost
2clx6olbpf7	Alekhine Defense: Two Pawns Attack, Lasker Variation
25a83wczmeu
1hazq9vb8j
1k6lq58mh00
yes5cwf8ar	Alekhine Defense: Hunt Variation, Lasker Simul Gambit
ydainlswz4
1kwp6xbnqbn
251wkjfqsoy
wwbgsz79w1
2b57s2gb1ym	Alekhine Defense: Hunt Variation, Matsukevich Gambit
3rg88sohfj	Alekhine Defense: Two Pawns Attack, Mikenas Variation
mvkabvwmni
pjzf3saiv
23qvob6ss0r	Alekhine Defense: Hunt Variation, Mikenas Gambit
1r2dxet9bgb
2feepkks5sz
14vnfb9zxe1
k1lindgfwq
tsqk6bgqhd	Alekhine Defense: Kmoch Variation
22ewdxojvon	Alekhine Defense: Krejcik Variation
177yme7hoio
13zwaiooq7a	Alekhine Defense: Krejcik Variation, Krejcik Gambit
aztd8kzqpt	Alekhine Defense: Maróczy Variation
1fh3j2glie7	Alekhine Defense: Mokele Mbembe
2delxa66w2
22zyaustfaw	Alekhine Defense: Mokele Mbembe, Modern Line
hgninixq4i	Alekhine Defense: Mokele Mbembe, Vavra Defense
1n291pohagp
wzmedvosb1	Alekhine Defense: Scandinavian Variation
2ewvxv2qnfj
k36v9clqec	Alekhine Defense: Scandinavian Variation, Geschev Gambit
1y79l1n9r60
6ift5kc9gk
2cmmip84i8z	Alekhine Defense: Scandinavian Variation, Myers Gambit
153k03ebb9x
1i0agas77mz
lliwvabe81	Alekhine Defense: Spielmann Gambit
1r5dcg9tbnm	Alekhine Defense: Steiner Variation
3rto0cg111	Alekhine Defense: Sämisch Attack
fc7usemadp	Alekhine Defense: The Squirrel
b08foopeh1	Alekhine Defense: Two Pawns Attack, Tate Variation
2c8ujeeaj4m	Alekhine Defense: Welling Variation
1w4aqbjr8du	Alekhine Defense
28790eql0tq	Alekhine Defense
26njxzl5z02	Alekhine Defense
1oeehdberhy	Alekhine Defense: Balogh Variation
t8janogslx
1fp0yw7ix8a	Alekhine Defense: Exchange Variation
683ojgnhzm
28xsemftmwb
1w6j1ssaxby
sazxjg0d9w
ks8b4m4jcn
2a6ojfrzn3w
1t4r6o5dfia
erddicvtf
wyjj19tbpr
22v6eiau2rt
1cuoxzboohi
o1oo7jm4mu	Alekhine Defense: Exchange Variation, Karpov Variation
218d34e5v7p
1c5p1dlp5nm
yghf883n9s
1vu6y71gflu
12ipn7ok91t	Alekhine Defense: Exchange Variation, Voronezh Variation
wxe31g8783	Alekhine Defense: Four Pawns Attack
bh9c9vi7nb	Alekhine Defense: Four Pawns Attack, Cambridge Gambit
128d1lqbe6d	Alekhine Defense: Four Pawns Attack, Fianchetto Variation
bv4hqpdiwl
1m4xhk7zxx2
1ehs1yjvos
1e49x9ntpn6
n0gr36eh1q
1pte4qh4rh0
wakuuc4hf0
1im7vhu57sa	Alekhine Defense: Four Pawns Attack, Ilyin-Zhenevsky Variation
20e05vyku0m
ook68ftrv2
svdph01y53
lydpa6rcjd
12o8r5b2c9l
1j1airln65a
7u7clw1qaa
caannc0abh
16r2msd0fwy	Alekhine Defense: Four Pawns Attack, Korchnoi Variation
xq7ik4fxj0	Alekhine Defense: Four Pawns Attack, Main Line
mssj7fompm
zhowup7l2r
zel18j31vi
2a43ayxoq1p
tj3i61k3lm
12p4ehfsq18
1yvgiweerx
oelu5j7ma1
1rkwn9p20sm	Alekhine Defense: Four Pawns Attack, Tartakower Variation
2cbrqqpimak	Alekhine Defense: Four Pawns Attack, Trifunovic Variation
1to64oxq5iv	Alekhine Defense: Hunt Variation
haa9vf6to9
1y725gg1lk2
1o5ljj5wgsz	Alekhine Defense: Modern Variation, Alekhine Gambit
1xiz9893qmq	Alekhine Defense: O'Sullivan Gambit
26w5sui7cke	Alekhine Defense: Modern Variation
24d2wqfol9i	Alekhine Defense: Modern Variation, Alburt Variation
mvl1mkl4bp
oix2ju767j
1hrl66a8tqr
75azw2fqn6
1m75sdfhseo	Alekhine Defense: Modern Variation, Keres Variation
n24x2vi9k5	Alekhine Defense: Modern Variation, Larsen Variation
721s5bas20	Alekhine Defense: Modern Variation, Larsen-Haakert Variation
1cs15iwcrj5	Alekhine Defense: Modern Variation, Schmid Variation
1be3qxpamow	Alekhine Defense: Modern Variation, Main Line
1tz3kmlorvj	Alekhine Defense: Modern Variation, Alekhine Variation
20phhqjpa9j
24mnvwx1t0c	Alekhine Defense: Modern Variation, Flohr Variation
1dw1lzzmg8m	Alekhine Defense: Modern Variation, Panov Variation
m01l1uhhjz	Alekhine Defense: Modern Variation, Vitolins Attack
20mssva1y0n	Modern Defense
znvo3chw2r
1xul2d36vw8	Modern Defense
4y0oaom3a0	Modern Defense: Standard Line
2gspeno1bo
1rejmh74g0t
82s63plqni
1xr7mycnhtv	Modern Defense: Anti-Modern
1skoz1qia9u	Modern Defense: Bishop Attack
255c6t0bx48	Modern Defense: Bishop Attack, Bücker Gambit
1b5i2t1epg5
p786ux3d00
1l3yw91sk54
1lv2435kfjd
egbo59ezds
h2ksyb19k	Modern Defense: Bishop Attack, Monkey's Bum
d1m5y54roo
29k1zogdex5
akiaxblh81
1h6jsdqkyf9
s5xuxoscl6	Modern Defense: Dunworthy Variation
1kamwklma5j	Modern Defense: Fianchetto Gambit
1rzcdqp3ct8
25g4mkulrym
154alreuw43
1b9ab1c63yi	Modern Defense: Gurgenidze Defense
27ncb6getdu	Modern Defense: Lizard Defense, Mittenberger Gambit
e47gbv69yf
2ggf38g5cd9
z6f0gse9rl
uto38ejexj
15fms3qrul1
ym4bm9u9fj	Modern Defense: Masur Gambit
2eiizy9me7y	Modern Defense: Modern Pterodactyl
1ydengd84bx	Modern Defense: Mongredien Defense, with Nc3
1fsums8i8hn	Modern Defense: Mongredien Defense, with Nf3
248oai0h342	Modern Defense: Norwegian Defense
1yro0q3t3tx
1btujo7j6v4
1nqhs3v2s6z
1wkhzmiri3r	Modern Defense: Norwegian Defense, Norwegian Gambit
1ulnwmyhkr3	Modern Defense: Standard Defense
116pusngu6h	Modern Defense: Pseudo-Austrian Attack
2d1578t2hix
2ezzccnzo8r	Modern Defense: Semi-Averbakh Variation, Pterodactyl Variation Declined
mv4w4dhahf	Modern Defense: Three Pawns Attack
k8vo071dzj	Modern Defense: Two Knights Variation
233axs7ylu1
1esbmxrdk43	Modern Defense: Two Knights Variation, Suttles Variation
4djly57dll
16mrgmfyf
81lg9n98ia
1jf7ei080y1	Modern Defense: Two Knights Variation, Suttles Variation, Tal Gambit
jbscnwfjh2	Modern Defense: Westermann Gambit
fh27gtpgbh	Modern Defense: Wind Gambit
1yfpb2zc91y
1s2u1rmj304
ec6wnyv6ph	Pterodactyl Defense: Austrian, Austriadactylus Western
lm2n7fllrf
1y11uj5om85
14eua9ycovg
cedymqulvb
1ygpjh6uiop
hoixst8m8i	Pterodactyl Defense: Austrian, Grand Prix Pterodactyl
1uoe4tyxxgv
1mnva8d7rkv	Pterodactyl Defense: Austrian, Pteranodon
o4lc769tuf
r2rqioa4zz
y0exnakdlk	Pterodactyl Defense: Central, Anhanguera
1frhclj82m9
yy3zlrmjz8	Pterodactyl Defense: Central, Benoni Quetzalcoatlus
pgkzc9uftq
ktuhny7erf	Pterodactyl Defense: Central, Quetzalcoatlus Gambit
2dke76p886	Pterodactyl Defense: Eastern, Anhanguera
1c52pky4u2s	Pterodactyl Defense: Eastern, Benoni
21fq9uplhbn
x83nmo2hn5
2cwacbobkay	Pterodactyl Defense: Eastern, Benoni Pteranodon
7iklsiv4yu
hi0607632o
16wv82bjrbw	Pterodactyl Defense: Eastern, Benoni Pterodactyl
bhgv393asf
24v1k6jz28u
1xzphr88hso
27z4mlhbs5k	Pterodactyl Defense: Eastern, Pteranodon
1dxuwkwx9f4	Pterodactyl Defense: Eastern, Rhamphorhynchus
17gztjfgz3o
26ese74a33e
2857ptdgaxi
1fpwuuwaarc	Pterodactyl Defense: Fianchetto, King Pterodactyl
c9mn1f33bb
k5rb7o5ui3	Pterodactyl Defense: Fianchetto, Rhamphorhynchus
147jpjr0wlj
23x7a1lxhgh	Modern Defense: Pterodactyl Variation
1ss0e4fi3lb
1lyyrwx3nqu	Pterodactyl Defense: Sicilian, Quetzalcoatlus
1thcir619v5	Pterodactyl Defense: Sicilian, Siroccopteryx
1frm8msnnrj	Sicilian Defense: Hyperaccelerated Pterodactyl
1k6kr59en60
1rlbcu7zdgq	Pterodactyl Defense: Western, Anhanguera
148pczia6me
1yse8bt8gfw
1cagri1c5a
11r5tv6rd4g
1zlsb2m7bam
pd93qgn3kb	Pterodactyl Defense: Western, Siroccopteryx
1uj1u2nexd1
yaijvhgb51
1qlmpc2ipmg	Rat Defense: Accelerated Gurgenidze
kxui5qjqkv
10nj621vhtf	Czech Defense
27gb2i0q5q	King's Pawn Game: Maróczy Defense
x8qzs91dyy	Lion Defense
71qqa2nr8c	Lion Defense: Anti-Philidor
1hgchfss5iv	Lion Defense: Anti-Philidor, Lion's Cave
1xk7c61r6zn
5vwasb8d78
15fngqvhpkp
279jcsq0m0h
lzga9bbn14
2a3x9ria0l6	Lion Defense: Anti-Philidor, Lion's Cave, Lion Claw Gambit
j1rn5kb3p4	Lion Defense: Bayonet Attack
p949i3s3vo	Modern Defense: Geller's System
6ldayegadb	Pirc Defense
huntf5fg9f
12lseq6hfgi
1kwqa603msb	Pirc Defense: 150 Attack
23ck871agvs	Pirc Defense: 150 Attack, Inner Doll Defense
5y0d68ne2m	Pirc Defense: 150 Attack, Sveshnikov-Jansa Attack
1xhzrphsy0u
1egxcnqs7e5
14x402yaja	Pirc Defense: Bayonet Attack
2dk14av7l6u	Pirc Defense: Byrne Variation
tw5m2umcf7	Pirc Defense: Chinese Variation
11cmvc08yfn	Pirc Defense: Kholmov System
1bdvlkx4lrw	Pirc Defense: Sveshnikov System
1veyqijlhsg	Pirc Defense: Classical Variation
1lbxwljszy	Pirc Defense: Classical Variation
lz5k7nmwn4	Pirc Defense: Classical Variation, Quiet System
b2gjj5orh1
d0yl6yaq29
a2u81mxyas	Pirc Defense: Classical Variation, Quiet System, Chigorin Line
1zzupvelkt5	Pirc Defense: Classical Variation, Quiet System, Czech Defense
1qic8lkzakg	Pirc Defense: Classical Variation, Quiet System, Parma Defense
wh4fnvnnct	Pirc Defense: Classical Variation, Schlechter Variation
1tcapzosgo0	Pirc Defense: Austrian Attack
1lcf3a8ic92
25cn35vbn1d
ck0zhenydt	Pirc Defense: Austrian Attack
jaz4qjyi8m	Pirc Defense: Austrian Attack, Dragon Formation
ug9l6us7jc	Pirc Defense: Austrian Attack, Kurajica Variation
1z2mskth4b3	Pirc Defense: Austrian Attack, Ljubojevic Variation
juz0sk4nbc	Pirc Defense: Austrian Attack, Unzicker Attack
1ejqs7fypre
1obkt5njh42	Pirc Defense: Austrian Attack, Unzicker Attack, Bronstein Variation
13nw52g4i82	Pirc Defense: Austrian Attack, Weiss Variation
fzprtuw2ub	Caro-Kann Defense
1ia80ynycfc	Caro-Kann Defense
6cykki481w	Caro-Kann Defense
h8fih0tvqp	Caro-Kann Defense: Accelerated Panov Attack
zr5w9ya2bt	Caro-Kann Defense: Accelerated Panov Attack
10fne0rpq09
btj2t6jqnv
10o108o2vsa
hckxqdi7b6	Caro-Kann Defense: Accelerated Panov Attack, Modern Variation
1dedru2fs0h	Caro-Kann Defense: Accelerated Panov Attack, Open Variation
2gcee33jxed	Caro-Kann Defense: Accelerated Panov Attack, Pseudo-Scandinavian
2fz5s60tacu
sgx1q5366f
ov39oeoow6	Caro-Kann Defense: Accelerated Panov Attack, Van Weersel Attack
omo6d1bx10
agjnfs8le3
uqangf9ixg
2e6hbur7k1m
29moqkx6o4u	Caro-Kann Defense: Apocalypse Attack
1y5t3zj0bap	Caro-Kann Defense: Breyer Variation
1hpvmqojxry
cb9qzvmub5
1m2za29f622
10uneoaqdgk
y1vav1mkc0
2316vqhm1g8
1rkhyghsjto
zih65b2axx
1dhci80vsfp
1eqvy1t6bmw
2e4j3ecjewy
1gy4dhx5sa2	Caro-Kann Defense: Breyer Variation, Stein Attack
ibr7aaamqb	Caro-Kann Defense: Endgame Offer
1si8p8fj7j6
3xat47wxyq	Caro-Kann Defense: Dinic Gambit
1ey9dft8tpp
8rfkgk27fa
1fh2upushkm	Caro-Kann Defense: Endgame Variation
1js7y2h201v	Caro-Kann Defense: Euwe Attack
1x7kmjpk2nw	Caro-Kann Defense: Goldman Variation
zl21j0elth	Caro-Kann Defense: Two Knights Attack
2bwvusyajat
71f727c70s	Caro-Kann Defense: Hector Gambit
7cn5jmea4g	Caro-Kann Defense: Hillbilly Attack
2f7kvuevc51
hsz7d95c2u
i1sgww0bbm
ypn74s0x39	Caro-Kann Defense: Hillbilly Attack, Schaeffer Gambit
2a65535z5zy	Caro-Kann Defense: Labahn Attack
tyjge18djj
1wbgi2lgpe8	Caro-Kann Defense: Labahn Attack, Double Gambit
20jdkw5mfgr
1r2vc2qtnqo	Caro-Kann Defense: Labahn Attack, Polish Variation
25yph5bbzau
1lds4px8sax
1osqptt01md	Caro-Kann Defense: Scorpion-Horus Gambit
22ynx7sk7kn	Caro-Kann Defense: Spike Variation
b04ykq0h0r
1q0wwitde9
1ikelopaxpd
1gz8h2sbynh	Caro-Kann Defense: Spike Variation, Scorpion-Grob Gambit
uxp0k18ncz	Caro-Kann Defense: St. Patrick's Attack
ldi5ic1ou4	Caro-Kann Defense: Toikkanen Gambit
14rab8hv7xs	Caro-Kann Defense: Two Knights Attack, Mindeno Variation
dhc4s8nsvu
1yf5ilo1ytl	Caro-Kann Defense: Two Knights Attack, Mindeno Variation, Exchange Line
4iqdnchful	Caro-Kann Defense: Two Knights Attack, Mindeno Variation, Retreat Line
12ysa1fk7pk	Caro-Kann Defense
o295h04hr9	Caro-Kann Defense
28d8l8i5rlt	Caro-Kann Defense: Advance Variation
2alkfv4yf4a
23f9s9o6ya1	Caro-Kann Defense: Advance Variation, Bayonet Attack
1fs7j1nv4fb	Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense
z7dpkhajky	Caro-Kann Defense: Advance Variation, Bronstein Variation
1wjf50dt2hg	Caro-Kann Defense: Advance Variation, Prins Attack
2bvlsckkeru	Caro-Kann Defense: Advance Variation, Short Variation
1ut1zp1jfg8	Caro-Kann Defense: Advance Variation, Tal Variation
15zf0imcpnx	Caro-Kann Defense: Advance Variation, Van der Wiel Attack
4r7tj2q874
279mqy1ueiz
18nayh9rv7d
1ksybhykqz2
2b1o2y6bd1
urd0yp4hoa	Caro-Kann Defense: Advance Variation, Van der Wiel Attack
d2wg00mtql	Caro-Kann Defense: Advance Variation, Van der Wiel Attack, Dreyev Defense
sc2knyfivw
1ecroxhisn5
1pgsuqh6hdk	Caro-Kann Defense: Advance, Short Variation
1trw957yerr	Caro-Kann Defense: De Bruycker Defense
2atwa3p2oen
16br640n0c7	Caro-Kann Defense: De Bruycker Defense
2exqwqeitoi	Caro-Kann Defense: Modern Variation
xd5rlbq326	Caro-Kann Defense: Edinburgh Variation
s0u503y0mm	Caro-Kann Defense: Maróczy Variation
2073clxww91
andd61q0g6
28wdhoae5wp
1dytcaa5ays
14za7q9kr4c
2aqy2mhjfk7	Caro-Kann Defense: Maróczy Variation, Maróczy Gambit
1hiqh95k5e4	Caro-Kann Defense: Masi Variation
xfud0l6g5x	Caro-Kann Defense: Massachusetts Defense
15r7bq5o9bw
17dpe6zr6x9
1apss7njjr1
1fb7mcuf5s5
272t200e9av	Caro-Kann Defense: Mieses Attack, Landau Gambit
2ux9119c5q	Caro-Kann Defense: Mieses Gambit
x7dmhn2d9f
1qt0n4e4vgt
14ndfpiry0k	Caro-Kann Defense: Ulysses Gambit
ijl914b471	Caro-Kann Defense: Exchange Variation
2g5bogebhgc	Caro-Kann Defense: Exchange Variation
1cif5oj4mz8	Caro-Kann Defense: Exchange Variation
3x22y5tjiv
1hw25khbkw3	Caro-Kann Defense: Exchange Variation
znl9jyak7n	Caro-Kann Defense: Exchange Variation, Bulla Attack
18pfdmuq3b2
1d42hhs9ih9
1vm8ve5p3f3
291mn62zn7i
29c8jwbjiwn	Caro-Kann Defense: Exchange Variation, Rubinstein Variation
2c3kz17g03x	Caro-Kann Defense: Panov Attack
2b37q5f5kkf
1tvhyia501n	Caro-Kann Defense: Panov Attack
19uqodcejo0	Caro-Kann Defense: Panov Attack, Gunderam Attack
byjtc7tx8b	Caro-Kann Defense: Panov Attack, Modern Defense
1qsc076ffi9
7de6bns7dd	Caro-Kann Defense: Panov Attack, Modern Defense, Carlsbad Line
124mx1zzop3	Caro-Kann Defense: Panov Attack, Modern Defense, Czerniak Line
6p3vfywvxw
1utq05yn17b	Caro-Kann Defense: Panov Attack, Modern Defense, Mieses Line
pu65o8vg2v	Caro-Kann Defense: Panov Attack, Modern Defense, Reifir-Spielmann Line
1zhyeedx5yv
21ys3lcy1fx
26y0dxnkrgz	Caro-Kann Defense: Panov-Botvinnik, Herzog Defense
1jbk65m192s	Caro-Kann Defense: Panov Attack
1typcvn39ka
o010nfupot
1sb1xhnxqye
zuxtbpu3jj
dg8myj3u51
1fmy608z27q
1f7bbwezner	Caro-Kann Defense: Panov Attack
1dhyp9v1rv3
1b90d9deqwl
12fjfbgt2x6
102f5jdofm0	Caro-Kann Defense: Panov Attack
20jltm8xq86	Caro-Kann Defense: Panov Attack
w6uwhjkwox	Caro-Kann Defense: Panov Attack, Fianchetto Defense
bm5g9cgfri
hchik6lgiq	Caro-Kann Defense: Panov Attack, Fianchetto Defense, Fianchetto Gambit
g97apftok4
28ixt7u8aiu	Caro-Kann Defense: Panov Attack, Main Line
rpzu39d9nq	Caro-Kann Defense
1pp1rrxn28c	Caro-Kann Defense
18dasyzcncu	Caro-Kann Defense: Main Line
2f8uzn3ivzh
qsvusnkwkt	Caro-Kann Defense: Alekhine Gambit
1484njr74v9
r30fzpbi89
1aqdidbymkd	Caro-Kann Defense: Alien Gambit
1c1faubal2t	Caro-Kann Defense: Campomanes Attack
1c7fw2apaj0
rbi22n2b94	Caro-Kann Defense: Tartakower Variation
2af57uazwjr	Caro-Kann Defense: Forgacs Variation
2g8akydu9qf	Caro-Kann Defense: Gurgenidze Counterattack
mq0moo1s7j	Caro-Kann Defense: Gurgenidze System
1yntoqc4x92
1r8hdogw0if	Caro-Kann Defense: Rasa-Studier Gambit
91j5i4e8md
1548qmkb2f3
1yqlvmifwo1
m70804h2ce
1o68lxyfk78
qhydx9kctp	Caro-Kann Defense: Tartakower Variation, Perlis Line
2feh88set02	Caro-Kann Defense: von Hennig Gambit
1ylx64t6p41	Caro-Kann Defense: Bronstein-Larsen Variation
pz2qwbgig1	Caro-Kann Defense: Finnish Variation
x0ko4defvh	Caro-Kann Defense: Karpov Variation
23sskms3oqx	Caro-Kann Defense: Karpov Variation, Modern Variation
q9ezd9e4ou
1ijp0q80ey4
gqqmpo88mr
1cc1i1jyhpy
kblcjt3vmw
2g5ps5ia739
xtlug9msln
2br2kt2gh7
qsbubxf27p
of6taptz6p	Caro-Kann Defense: Karpov Variation, Modern Main Line
19fs52m1f5j	Caro-Kann Defense: Karpov Variation, Modern Variation, Ivanchuk Defense
23c5ldnu5kt
air5m9vkd4
lo3lsnmtq6	Caro-Kann Defense: Karpov Variation, Modern Variation, Kasparov Attack
vxle13qmwk
1cm6n5gsbd
ow6g0gyzh3
4ej3bg6dd8
xlgvllyezh
1ygemwxhkmo	Caro-Kann Defense: Karpov Variation, Smyslov Variation
24yz1t3xwvp	Caro-Kann Defense: Karpov Variation, Smyslov Variation, Main Line
22k52mgca4s
16xh9jhaa2p	Caro-Kann Defense: Karpov Variation, Tiviakov-Fischer Attack
5e5azethb6	Caro-Kann Defense: Classical Variation
26wsawpbelv
yzjmouftnn
7jv2ytcyr7	Caro-Kann Defense: Classical Variation, Flohr Variation
abaiq262z9	Caro-Kann Defense: Classical Variation, Main Line
zz0hqtmgm3	Caro-Kann Defense: Classical Variation, Maróczy Attack
1lblfjz5fmi
1b3gskohdbv
1k2gfwbulyc
146y2og53sx
2bc2kb9yvif	Caro-Kann Defense: Martian Gambit
cppptzrp9v
m6j9th26oc
w3cpnsakrt	Caro-Kann Defense: Classical Variation
1wfgr2sqwmf	Caro-Kann Defense: Classical Variation, Spassky Variation
16m62jcshqg
24h8xau506e
z9u7fg6lhh
1r4bbdv7rhk
1lgvg2wg1vg
7vr50ro4zz
3jegkcne2t
hloeobuq9o
1o1wn3kmfok	Caro-Kann Defense: Classical Variation, Lobron System
uhszlgtxgh
vhmcjmw1nv
gibwlib5au	Caro-Kann Defense: Classical Variation, Seirawan Variation
2101e1u0gnm	Sicilian Defense
1psyu566b2e	Sicilian Defense: Amazon Attack
vme9gq2ld
1rpd1j18m8l
1dwj3hktc32
2d4qrv51k75
1glwm7138s1	Sicilian Defense: Big Clamp Formation
1fur35aojxp	Sicilian Defense: Bowdler Attack
x7878binv	Sicilian Defense: Brick Variation
1gw2125rvjr	Sicilian Defense: Czerniak Attack
1e9juacx7xw	Sicilian Defense: Czerniak Attack, Queen Fianchetto Variation
7bqlz58gcf
j12uuxvwv0	Sicilian Defense: Euwe Attack, Prins Gambit
2ddjd72vl28
zugoocxbys
xwgure332l
403iecnkfx
r6ezej9bgl	Sicilian Defense: Gloria Variation
1ofcmbgpmby	Sicilian Defense: Grob Variation
1z831vla0sr	Sicilian Defense: Keres Variation
1xtf2vkftlk	Sicilian Defense: King David's Opening
9y9zhz3yq2	Sicilian Defense: Kronberger Variation
lzvz5y9nm5
22eh693si67
15t9mux93qz
1nvnffxd3lk	Sicilian Defense: Kronberger Variation, Nemeth Gambit
1smr1v8smox	Sicilian Defense: Lasker-Dunne Attack
2cpnd0h06c2	Sicilian Defense: Mengarini Variation
224yhqudjo5	Sicilian Defense: Myers Attack, with a4
hvc20oiwnt	Sicilian Defense: Myers Attack, with h4
oc0zeb57kk	Sicilian Defense: Wing Gambit
gh0x14grsv
7mgcozurl	Sicilian Defense: Wing Gambit, Abrahams Variation
26qxhneie2r	Sicilian Defense: Wing Gambit, Marshall Variation
1o3xipuwd2v	Sicilian Defense: Wing Gambit, Carlsbad Variation
2d4cuor2uka
aw8nxy26wn
1nb8f4rpg4p
hva75gmrqp	Sicilian Defense: Wing Gambit, Marienbad Variation
bgd6ddnkya
7ex2c5ljm5
1brf8uej3lv
d0oeop02fh
2b2l3g4ftsv	Sicilian Defense: Wing Gambit, Nanu Gambit
1cmio4a9mac
127wxro8sib
iqjlcdr8vk
e2ap5i50b4	Sicilian Defense: Wing Gambit, Romanian Defense
w9efvrfaix	Sicilian Defense: Wing Gambit, Santasiere Variation
ht18x1dgjk	Sicilian Defense: McDonnell Attack
1euxmqsivq7
1ihnyotg7bm
1jv9mf35fw5	Bird Opening: Dutch Variation, Batavo Gambit
1sm3g4onpqt	Sicilian Defense: Smith-Morra Gambit
3z14bda21l
tckgsx48lt
u49zcc2062
1fskf0bq0lz
18nw83l6ziw
1lz1tt6zeoo	Sicilian Defense: Coles Sicilian Gambit
29hm2g1owl9	Sicilian Defense: Halasz Gambit
1q12c1eli6b
z52mvjgmdp
2anv2p80tu5	Sicilian Defense: McDonnell Attack
i7flzppudu	Sicilian Defense: McDonnell Attack
f5lw1rjlqx
1b1fwhurmfg
23lz9nnfwug	Sicilian Defense: McDonnell Attack
2dpl3a3k94s
1xiwy2fp0bh	Sicilian Defense: McDonnell Attack
1h1ta52n2ai
23xsdor5us8
2arvumshsms
1j4swbk8zzu
22dlrut9z6u
1v8occ774l3	Sicilian Defense: McDonnell Attack
1vtlmjqpkm2
2esm3wtlk3v	Sicilian Defense: McDonnell Attack, Tal Gambit
xhw8s6geas	Sicilian Defense: McDonnell Attack, Toilet Variation
mowv8ldd60	Sicilian Defense: Morphy Gambit
1yj15p8px9n
1ptyilfvz6h	Sicilian Defense: Morphy Gambit, Andreaschek Gambit
9mkhvj1zwh	Sicilian Defense: Smith-Morra Gambit
pk0xkspjfy	Sicilian Defense: Smith-Morra Gambit Accepted
1waqmgqjnqv
eg1d2q7v4l
2g0ymh2waj8
2axm18nbzun
1e77k9jo8or
2g44t73t3ex	Sicilian Defense: Smith-Morra Gambit Accepted, Scheveningen Formation
ob18z82v3k
g88537g9sy
1pbfku2uf5r
1jlaf610vcr	Sicilian Defense: Smith-Morra Gambit Accepted, Sozin Formation
4ojwl6f9zw
p9e21yvjs4	Sicilian Defense: Smith-Morra Gambit Accepted, Chicago Defense
1bgw96rrxi9
smf4agmn8g
1nvrn5hny6i
2bjxf1u668p
h0t8p9or7e
2080pnkxzgh
1pb70c6erl3	Sicilian Defense: Smith-Morra Gambit Accepted, Chicago Defense
1zcz28r3jd1
1evwuh90z6u
a2pp2lx91e
9h4fwerh5e
njsczbhs4v
2af3w9rnu3v	Sicilian Defense: Smith-Morra Gambit Accepted, Classical Formation
15titrcujiu	Sicilian Defense: Smith-Morra Gambit Accepted, Danish Variation
okk5gtudv3	Sicilian Defense: Smith-Morra Gambit Accepted, Fianchetto Defense
1f6ee5a2xv9	Sicilian Defense: Smith-Morra Gambit Accepted, Fianchetto Defense
m863o5t9mk	Sicilian Defense: Smith-Morra Gambit Accepted, Fianchetto Defense
3jwgjaruq8	Sicilian Defense: Smith-Morra Gambit Accepted, Fianchetto Defense
9odhg4vkk0
1vn28sbefz
4k27mvkrfq
22mzzxzcevt
1eq0w28nctq
1q24uqxqmn
11z5v0geyb6	Sicilian Defense: Smith-Morra Gambit Accepted, Finegold Defense
i0fil62nji	Sicilian Defense: Smith-Morra Gambit Accepted, Kan Formation
3hoasalaze
7kt6lggqdb	Sicilian Defense: Smith-Morra Gambit Accepted, Siberian Variation
lysc9k3k0d
246iaa0nkgh
pdnt3hmck6
qy57m9b7he	Sicilian Defense: Smith-Morra Gambit Accepted, Larsen Defense
4ukj7a8gue	Sicilian Defense: Smith-Morra Gambit Accepted, Morphy Defense
1yiq96qalx5	Sicilian Defense: Smith-Morra Gambit Accepted, Paulsen Formation
15j2z1ft4pi
1gm6yeiieng
c5h10iz1rm
z7r60f4lld	Sicilian Defense: Smith-Morra Gambit Accepted, Morphy Defense Deferred
1fxdjr2ryz0	Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense
1f4g6pk36xn
2a3kx81nmq0
d1aw2xv95v	Sicilian Defense: Smith-Morra Gambit Accepted, Siberian Variation, Siberian Trap
1crw0l296j5
arl19d7t2r
237hdx4z7ud
nk4it9ay52	Sicilian Defense: Smith-Morra Gambit Accepted, Taimanov Formation
abnqq57z26	Sicilian Defense: Smith-Morra Gambit Declined, Alapin Formation
2bxnym6vi4n	Sicilian Defense: Smith-Morra Gambit Declined, Center Formation
dcr2s4qvzh	Sicilian Defense: Smith-Morra Gambit Declined, Push Variation
2dfk0m9jjcw	Sicilian Defense: Smith-Morra Gambit Declined, Dubois Variation
2216aabuu3v	Sicilian Defense: Smith-Morra Gambit Declined, Scandinavian Formation
27dyz6h7srg	Sicilian Defense: Smith-Morra Gambit Declined, Wing Formation
10dgdvyamwp	Sicilian Defense: Alapin Variation
1h42sfk78ix
j8r7nb16mb
1f0bfaq7w8l	Sicilian Defense: Alapin Variation, Anti-Alapin Gambit
bldnjqrj5w	Sicilian Defense: Alapin Variation, Barmen Defense
1skzxp2ei05
xf3gq1vtyn
29w3xye5cqi	Sicilian Defense: Alapin Variation, Barmen Defense
ujnf764mup
i1f4plie2m	Sicilian Defense: Alapin Variation, Barmen Defense
1832l8mnto8
1j2br6ufm6
1p7gqdzzgl8
2dtmg6gvt3y
16cqlobj6i6	Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange
ujmi9qann4
1zik98ivs61
bw12hm405y
1wk1ysmwbma
15w3hamltad
5wr71xf2cm	Sicilian Defense: Alapin Variation, Barmen Defense, Endgame Variation
1gjtc2myva4
103g3w4djw5
og5rc12p9a
2g0mwxxzx39
ntm2zv3770	Sicilian Defense: Alapin Variation, Barmen Defense, Milner-Barry Attack
1gn56f7sqfo
1i97siuvhby
6izglfjz1q	Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line
1asoqeuib5h
2emosccceza
6t56bwfikt
17oy8yaquq9
1w45wty9aay	Sicilian Defense: Alapin Variation, Smith-Morra Declined
1fim2r2z78g
iznzl374mw
1e7s7tnmhdx
phagksxe35
kalz4z3y1e	Sicilian Defense: Alapin Variation, Stoltz Attack
1ld28yie1wk
2g6mxuju7sq
25gathxefyw
19ihhi6e93u
g3v4rdu5u7	Sicilian Defense: Alapin Variation, Stoltz Attack, Ivanchuk Line
1u4vehyv2ve	Sicilian Defense
4wk0ixwpmr	Sicilian Defense: French Variation
6ivmlcs1do	Sicilian Defense: Delayed Alapin Variation, with e6
biehoh1fc9
1o9lgbabx7s
27v1dur20cz
8iwuc6lce
1t7qsl4ns82	Sicilian Defense: Delayed Alapin Variation
2bz1eyohiu4
1252dqqyuhb
1h11fh2438
hga3v16dqy
25w6d4dfg30
19d6wz1jnnt	Sicilian Defense: Delayed Alapin Variation
1izzui4uo0b	Sicilian Defense: Heidenfeld Variation
15sznerc8ts	Sicilian Defense: Closed
i9xi760lrw	Sicilian Defense: Closed
15ya3kbrlr3	Sicilian Defense: Closed
11s6bv2havb
6ws7ucmod1
1o12t3a70xz
s68cmx0v16	Sicilian Defense: Closed
k6hpgidqea	Sicilian Defense: Closed
1eu2aqwp6hx
n0u4f4gzwx
1bsk1cnd7h9	Sicilian Defense: Closed
37rhr5zbk9
6dgxf4yr9h
1a8uygmc8j9
27op5dw3xqw
k553ilsv9p
1ykgb7kebyt	Sicilian Defense: Closed, Carlsen Variation
dxgqflsd99	Sicilian Defense: Closed, Traditional
natlzt1fej	Sicilian Defense: Closed, Chameleon Variation
1gbak905j0u	Sicilian Defense: Closed, Grob Attack
1ee5z2grfh	Sicilian Defense: Closed, Korchnoi Defense
10ex4m0ykwv
6230wrqw3w
1m8c46z0wm6	Sicilian Defense: Closed, Portland Attack
s7dhlqo8gi	Sicilian Defense: Grand Prix Attack
1b4x2vaqxx3
chkciwkebf
10kkjulmswy
lxosa7o6io
16nvzua7ofn
1htu2tkddzc	Sicilian Defense: Grand Prix Attack, Schofman Variation
11iokn9t6t2	Sicilian Defense: Closed, Fianchetto Variation
1iyzt2umwvg	Sicilian Defense: Closed
1i78c7fserh
l1g7vtxcpw	Sicilian Defense: Closed
ocygz0w298
29oqo7cdxbl
3155qp64t1
xpufwvqjhf
2dkuu10zyf3	Sicilian Defense: Closed, Smyslov Variation
9e4clddcrd	Sicilian Defense: Closed
1kt8h4zn0pb	Sicilian Defense: Closed
1msx5t74fy4	Sicilian Defense: Closed, Botvinnik Defense, with f4
1wyur9rqrip
kb6wpsitha	Sicilian Defense: Closed, Botvinnik Defense, Edge Variation
1mxf7ijcymv
6o5uf1du09	Sicilian Defense: Closed, Botvinnik Defense, with Nge2
duzph6v2wd	Sicilian Defense: Closed
ittz55z9hn	Sicilian Defense: Hyperaccelerated Dragon
nuejmcz071	Sicilian Defense: Hyperaccelerated Dragon
2328ytzwxbw	Pterodactyl Defense: Sicilian, Anhanguera
1e98zt55kos	Pterodactyl Defense: Sicilian, Benoni Gambit
17d9kastdu6
1s18s23ot9o	Pterodactyl Defense: Western, Rhamphorhynchus
13jjowtwe6j	Pterodactyl Defense: Sicilian, Rhamphorhynchus
w4p26fgtdj
vm789ghtuy	Pterodactyl Defense: Sicilian, Pteranodon
25gyuv361fq	Pterodactyl Defense: Sicilian, Unpin
754lwrfz4d
28nsa817xv2
vt38xrdous
1moe5lkj1yq	Pterodactyl Defense: Western, Pterodactyl
1ul8f9r6s67
216fkl9sj5l	Sicilian Defense: Acton Extension
1vmtn5gh1u9	Sicilian Defense: Brussels Gambit
29mdl4awgpu	Sicilian Defense: Bücker Variation
1af0c7r2mh9
10pvyk35epz	Sicilian Defense: Double-Dutch Gambit
1sccurqdfr1	Sicilian Defense: Frederico Variation
1b4oi5jouch	Sicilian Defense: Hyperaccelerated Pterodactyl, Exchange Variation
2ejw3anu3zx	Sicilian Defense: Jalalabad Variation
2fx8fxrqm7k	Sicilian Defense: Katalimov Variation
gs8opq2cdx	Sicilian Defense: Mongoose Variation
1kxearuilf9	Sicilian Defense: Polish Gambit
1rp0ou0vdxh	Sicilian Defense: Quinteros Variation
mf2ofj2rtl	Sicilian Defense: O'Kelly Variation
zqmtmjdzmf	Sicilian Defense: O'Kelly Variation, Aronin System
p2zerq0dyl	Sicilian Defense: O'Kelly Variation, Kieseritzky System
tw6ijug85t	Sicilian Defense: O'Kelly Variation, Maróczy Bind
w1y6t178td	Sicilian Defense: O'Kelly Variation, Maróczy Bind, Paulsen Line
1zajsqf0mh3	Sicilian Defense: O'Kelly Variation, Maróczy Bind, Robatsch Line
13jcgap3qbx	Sicilian Defense: O'Kelly Variation, Normal System
b6sbfrupp4
mq3b5apte4	Sicilian Defense: O'Kelly Variation, Normal System, Cortlever Gambit
19ar7n2yoey	Sicilian Defense: O'Kelly Variation, Normal System, Smith-Morra Line
c3d9256nc1
17nefb0q16e	Sicilian Defense: O'Kelly Variation, Normal System, Taimanov Line
18or1kfzabz	Sicilian Defense: O'Kelly Variation, Normal System, Zagorovsky Line
28lqxqvzseo	Sicilian Defense: O'Kelly Variation, Quiet System
kwteqaqao7	Sicilian Defense: O'Kelly Variation, Réti System
12e4grw26mp	Sicilian Defense: O'Kelly Variation, Venice System
4xg9jvwyuc	Sicilian Defense: O'Kelly Variation, Venice System, Barcza Line
13bcxwddawb
alzwcvmwy8
2b2w6dthjcp	Sicilian Defense: O'Kelly Variation, Venice System, Gambit Line
1xe8re1weas	Sicilian Defense: O'Kelly Variation, Venice System, Ljubojevic Line
1m3an1hj0pt	Sicilian Defense: O'Kelly Variation, Venice System, Steiner Line
25jykdqedwn	Sicilian Defense: O'Kelly Variation, Wing Gambit
9ejn73beam	Sicilian Defense: O'Kelly Variation, Yerevan System
1xy6ic5c2go	Sicilian Defense: Nimzowitsch Variation
15zr19a0czu	Sicilian Defense: Nimzowitsch Variation, Advance Variation
1y71zu32yi1	Sicilian Defense: Nimzowitsch Variation, Closed Variation
olnpmihgg9
12prg8hure1
xls7p90zrl	Sicilian Defense: Nimzowitsch Variation, Exchange Variation
1ynvkm8zwns
125iank6g5o
n5wcihhyqw
13f82yqjc03
223rtqgn3fi	Sicilian Defense: Nimzowitsch Variation, Main Line
24smly6meo4	Sicilian Defense: Old Sicilian
7i4l42yvsy
1e9vo2asgxp	Sicilian Defense: Closed, Anti-Sveshnikov Variation
1htpygwf99w
1t17i6mtj5t
14o5qj2wu1c
pxr96xv4g5	Sicilian Defense: Closed, Anti-Sveshnikov Variation, with d6
1dy3d4c87aw
1jgcbz6ybu1	Sicilian Defense: Closed, Anti-Sveshnikov Variation, Kharlov-Kramnik Line
kkv7gomccq	Sicilian Defense: Closed, Anti-Sveshnikov Variation, with Nf6
1gqgje5t34k	Sicilian Defense: Nyezhmetdinov-Rossolimo Attack
26gci2sk712	Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Brooklyn Retreat Defense
xasmxek2ep
igi5r7vthk	Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, San Francisco Gambit
2ffq3k998ct	Sicilian Defense: Portsmouth Gambit
2bbc1fpvmap	Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation
4zsjb3zweg
171gnvbd5i2
zxdmohdzz2
1ev6l3253xj
6lbxk2pqvi	Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation, Gufeld Gambit
ihhctqqq8n
r00i6cnccp	Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation, Lutikov Gambit
zuhd6yigh	Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation, Totsky Attack
zulpw6qaoc
24u5ig8h0hk
xxuqtr7tvy	Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Gurgenidze Variation
10nc7mqkf8h	Sicilian Defense: Open
dbx7uq4r3i	Sicilian Defense: Open
sqsofgcjm5	Sicilian Defense: Open
1ejtbm54lpa	Sicilian Defense: Accelerated Dragon
15pya2yohiu	Sicilian Defense: Flohr Variation
27cfpraz6vi	Sicilian Defense: Franco-Sicilian Variation
66bkwk142d	Sicilian Defense: Godiva Variation
d4mspqel8r	Sicilian Defense: Löwenthal Variation
8t7jmytwer
10q96rst3oy	Sicilian Defense: Kalashnikov Variation
243rixrm576	Sicilian Defense: Nimzo-American Variation
g41ibjkjw4
1si4k6yufje
1bbsnx706uh	Sicilian Defense: O'Kelly Variation, Maróczy Bind, Geller Line
frpftj7uox	Sicilian Defense: Open
1y7kefjpvtq
1mqq4agr1hb	Sicilian Defense: Lasker-Pelikan Variation
js5po6rfi8
ey70xk0c0t
1nw15afixx1
1cc6wihrhr0
y0ti448r1v
1a1jbipeytf	Sicilian Defense: Lasker-Pelikan Variation, Bird Variation
1jqxzer3chm	Sicilian Defense: Lasker-Pelikan Variation, Exchange Variation
8pealmgp58	Sicilian Defense: Lasker-Pelikan Variation, Retreat Variation
v36sukw0bw	Sicilian Defense: Lasker-Pelikan Variation, Schlechter Variation
1sxd30jr582	Sicilian Defense: Lasker-Pelikan Variation, Sveshnikov Variation
huuo15boy3
8cm40p319i
1hkgatlgbr2
713jgj17yb	Sicilian Defense: Lasker-Pelikan Variation, Sveshnikov Variation
4vd06wd616	Sicilian Defense: Lasker-Pelikan Variation, Sveshnikov Variation, Chelyabinsk Variation
2201wj7mmr9	Sicilian Defense: Lasker-Pelikan Variation, Sveshnikov Variation, Novosibirsk Variation
15gayzvtaen	Sicilian Defense: Lasker-Pelikan Variation, Sveshnikov Variation, Peresypkin's Sacrifice
12cty24rtio	Sicilian Defense: Accelerated Dragon, Exchange Variation
9ipgb4qijk	Sicilian Defense: Accelerated Dragon, Modern Variation
1ngfxhtzfp
syka190pq9
1xs107a30hk
18hflahid74	Sicilian Defense: Accelerated Dragon, Modern Bc4 Variation
y3fo3afvdy	Sicilian Defense: Dragon Variation, Modern Bc4 Variation
10ysn5z8f6d	Sicilian Defense: Accelerated Dragon, Maróczy Bind
5vmch0d0o9
vmuyyiwtrx
p5ipdwjej0
1kpsh4lun3q
1tw7b5ji8vd	Sicilian Defense: Accelerated Dragon, Maróczy Bind, Gurgenidze Variation
29sk94px4ot	Sicilian Defense: Accelerated Dragon, Maróczy Bind
1hhhpfy1u5e
1zottjghjxy
14wmho33cfo
1qj99oninpd	Sicilian Defense: Accelerated Dragon, Simagin Variation
1fd9kk75k5v	Sicilian Defense: Accelerated Dragon, Maróczy Bind
1196h8vdmi9
17ktoip1ki6
1vhl0x7ifnx	Sicilian Defense: Accelerated Dragon, Maróczy Bind, Breyer Variation
23ruqlr5982
118aympa9ir
twmlemg6fm
z8z9ugwy1c
1cpiczmiqce	Sicilian Defense: Alapin Variation, Sherzer Variation
1vclqx4vqsl
xau9mwgqri	Sicilian Defense: Drazic Variation
bd01clq7l8	Sicilian Defense: French Variation, Open
1kkk9wikeqo
119q3y87nxa	Sicilian Defense: French Variation, Normal
pw8pzs20ih	Sicilian Defense: French Variation, Westerinen Attack
x7bu8ro5md
16xl5sh89v5	Sicilian Defense: Gaw-Paw Variation
2e1i773c05i
20rss8lt26c
194gwphv555
hjq0pguywo
124o6xfvstk
1bgft9r1ig7
p2ns32z4ul	Sicilian Defense: Kan Variation, Wing Attack, Fianchetto Variation
4p7wg2qxlz	Sicilian Defense: Kramnik Variation
b3khamyhvd	Sicilian Defense: Kveinis Variation
k5nalzknek	Sicilian Defense: Marshall Counterattack
hf7w49g35z	Sicilian Defense: Paulsen-Basman Defense
1haubhczz8w	Sicilian Defense: Pin Variation
u44smesyiv
ej7iop5x1g	Sicilian Defense: Pin Variation, Jaffe Variation
c2r0schm7w	Sicilian Defense: Pin Variation, Koch Variation
155dff77iew	Sicilian Defense: Smith-Morra Gambit Deferred
2cfs97u4ttr	Sicilian Defense: Wing Gambit Deferred
6az9u9j9u6	Sicilian Defense: Kan Variation
4l827b8j5j	Sicilian Defense: Kan Variation, Maróczy Bind, Réti Variation
2fvg7f4elfu
2agyzt68jne
2go929jmbv2
1dqq4r082zb
20zomwlu1d1	Sicilian Defense: Kan Variation, Maróczy Bind, Bronstein Variation
vo5uquej3n	Sicilian Defense: Kan Variation, Maróczy Bind, Bronstein Variation
jooz3615tm	Sicilian Defense: Kan Variation, Maróczy Bind, Hedgehog Variation
tyjbym2pbt	Sicilian Defense: Kan Variation, Modern Variation
1ffwlht4wsg
12r13elvi2u
4s6lbqr33b
18bvylp5opg
yoeu59lu2b	Sicilian Defense: Kan Variation, Gipslis Variation
2bb0o3xu26c	Sicilian Defense: Kan Variation, Polugaevsky Variation
a5n08g0597	Sicilian Defense: Kan Variation, Swiss Cheese Variation
1jm0hyoioyn	Sicilian Defense: Kan Variation, Knight Variation
qaesuk9mm4	Sicilian Defense: Kan Variation, Wing Attack
28pq0a3jucg
yl01dzs7yd	Sicilian Defense: Kan Variation, Knight Variation
28f9khy9l8l
hx41qg6x64
vr5glawmgp
1jzubayil4f
239dl2ce0ra	Sicilian Defense: Kan Variation, Wing Attack, Christiansen's Dream
18e7cc9ay2f	Sicilian Defense: Kan Variation, Wing Attack, Spraggett Attack
1ejszon3a8c	Sicilian Defense: Taimanov Variation
1q3dj94l0o2	Sicilian Defense: Taimanov Variation, Szén Variation
14lhao1xwja
ig1tz4uis2
25e1akqt99f
1q3mquvzhq7
ow3d8kxmj
23u5tpwyay6
k3dcgosl40	Sicilian Defense: Taimanov Variation, Gary Gambit
1x2u3lir3im
kdfztjpi2d
pucex1xa09
1ikgnjnte3h
1ha7xlh89hm	Sicilian Defense: Taimanov Variation, Modern Line
18sllygn581	Sicilian Defense: Taimanov Variation
1hwzg8eews4	Sicilian Defense: Four Knights Variation
231dvzq3icv
1y61r1urbk
1n06virdxp6	Sicilian Defense: Four Knights Variation, American Attack
56elc6q30y	Sicilian Defense: Four Knights Variation, Cobra Variation
12m2j84v9pw	Sicilian Defense: Four Knights Variation, Exchange Variation
22jps96klo8	Sicilian Defense: Four Knights Variation, Sveshnikov Transfer
qeuuwd3rcd	Sicilian Defense: Taimanov Variation
v14gmhxe5l	Sicilian Defense: Taimanov Variation, Bastrikov Variation
j854kq1xn4
utclp6irte
2aki1bn4hx6
1udjh5uko6b
22ioxyn5gqj	Sicilian Defense: Taimanov Variation, Bastrikov Variation, Ponomariov Gambit
1mjgs23fgoq	Sicilian Defense: Taimanov Variation, Bastrikov Variation, English Attack
29wev9rmbyk
28t7eudmxi5	Sicilian Defense: Taimanov Variation, Bastrikov Variation
243w10rvd0n	Sicilian Defense: Modern Variations
97r4679g2a	Sicilian Defense
ioq9dq9q5d	Sicilian Defense
1mhxcasxxd2	Sicilian Defense: Delayed Alapin Variation, with d6
sh45uj0ll7
z5u2fuacmz
1zqe9mu5qpn
bi0a4wt65c
1eh3tbsm440
1f9vxxa113f
nepejyp7kf	Sicilian Defense: Delayed Alapin Variation, Basman-Palatnik Gambit
20f71xin3gk
103k4l12sx4
2carv7xezlp
24eglgiyqe4
1an88yv7nim	Sicilian Defense: Delayed Alapin Variation, Basman-Palatnik Double Gambit
9wdc3x7y15	Sicilian Defense: Kopec System
2a9tduwa84x
new0nuuw6i	Sicilian Defense: Kotov Gambit
hdf99dx0ol	Sicilian Defense: Modern Variations, Anti-Qxd4 Move Order
mtvl05axqq
1hu1to1jwly	Sicilian Defense: Modern Variations, Anti-Qxd4 Move Order Accepted
1o83jvrz6cm	Sicilian Defense: Modern Variations, Tartakower
n85fz578hg	Sicilian Defense: Wing Gambit, Deferred Variation
1k8dem9g59v	Sicilian Defense: Moscow Variation
2a15br1znis
13j0ig1tep2
776p69ob9u
fo2qc88ga5
knu3w0hdui
dltlm35jwf	Sicilian Defense: Moscow Variation, Dorfman Gambit
ftmvlpekda
c33dqhbv0e
fpxepacp11
o4lx4nwxj3
7ca3r7waal
ihkr530qug
1alvvakaybf
wu40is4y2t
1vw3xoqnfhe	Sicilian Defense: Moscow Variation, Moscow Gambit
vxlw8mjyby	Sicilian Defense: Moscow Variation, Main Line
6tsxz8xmnp
1h7ydfsg9jg
732nbdiwug
ywf4978ruk
23phbcfrtaj
17f716hek0n
22nm6m2sdoq	Sicilian Defense: Moscow Variation, Haag Gambit
1709tgkrsbf	Sicilian Defense: Moscow Variation, Sokolsky Variation
1o2vxwmzz3g	Sicilian Defense: Chekhover Variation
1vc8dqi4ppl
22uw7dh5jdb
ff6m0lxtga	Sicilian Defense: Chekhover Variation, Zaitsev Defense
1i5aensoa86
1bcje9y0e7y	Sicilian Defense: Dragon Variation, Accelerated Dragon
nqyu3axzew	Sicilian Defense: Modern Variations, Main Line
7x3zq3nhuc	Sicilian Defense: Modern Variations, Ginsberg Gambit
1s4jyedkuxn	Sicilian Defense: Prins Variation
pxb5s5yv02
20138ca3bcb	Sicilian Defense: Prins Variation, Venice Attack
189q1sk42gi
29bc7jndup7	Sicilian Defense: Classical Variation
245lifujhcm	Sicilian Defense: Classical Variation, Fianchetto Variation
1yfnddwx6en	Sicilian Defense: Kupreichik Variation
ae6ltujukz	Sicilian Defense: Spielmann Variation
1x9vqxj5d5w
bawjin6l2s	Sicilian Defense: Venice Attack
26d1wdjhqt8	Sicilian Defense: Classical Variation, Sozin Attack
1slb12590ts	Sicilian Defense: Classical Variation, Anti-Sozin Variation
bgoyht7h16
1bhj587fqc5
9nsss3cn0x
26jq6gim0yz	Sicilian Defense: Magnus Smith Trap
z9cgw3lwr2	Sicilian Defense: Classical Variation
26s9kvat3og	Sicilian Defense: Boleslavsky Variation
1e4qjsgqaa7	Sicilian Defense: Boleslavsky Variation, Louma Variation
kmi9vgkvc8
b7aog4877q
19kq8tykul5	Sicilian Defense: Classical Variation, Dragon Transfer
1nc5homdwvx	Sicilian Defense: Boleslavsky Variation
20oyt4ayzk3	Sicilian Defense: Richter-Rauzer Variation
273iml03ahs	Sicilian Defense: Richter-Rauzer Variation, Dragon Variation
1gyiqyvvep1	Sicilian Defense: Richter-Rauzer Variation, Modern Variation
1d8fm8vtp0t	Sicilian Defense: Richter-Rauzer Variation, Modern Variation
wiyp56uddj	Sicilian Defense: Richter-Rauzer Variation
1ngwjejz3r8	Sicilian Defense: Richter-Rauzer Variation
3trrk1u40p	Sicilian Defense: Richter-Rauzer Variation, Exchange Variation
27k8ka5ubsz	Sicilian Defense: Richter-Rauzer Variation, Podebrady Variation
lpul5utrdh	Sicilian Defense: Richter-Rauzer Variation, Vitolins Variation
hanubfrtsr	Sicilian Defense: Richter-Rauzer Variation, Traditional Variation
gd5ir371af	Sicilian Defense: Richter-Rauzer Variation, Classical Variation
1783pyn151t
zkgi2pxz92
khw35wypce
1f46lzb1yop
1qdhkolq98u
1qbt6hjnp0n	Sicilian Defense: Richter-Rauzer Variation, Classical Variation, Kantscher Line
nlj5f5ojir	Sicilian Defense: Richter-Rauzer Variation, Ivanov Variation
xippx3c86g
xnl9a0m5qt	Sicilian Defense: Richter-Rauzer Variation, Classical Variation
1pqlv39azzc	Sicilian Defense: Richter-Rauzer Variation, Classical Variation
13lygjt37cd	Sicilian Defense: Richter-Rauzer Variation, Rauzer Attack
z5ce4f3p4k	Sicilian Defense: Richter-Rauzer Variation, Classical Variation
ni05q529hi	Sicilian Defense: Richter-Rauzer Variation, Neo-Modern Variation, Early Deviations
cky5qpv6ke
12djw1q1maq	Sicilian Defense: Richter-Rauzer Variation, Neo-Modern Variation
zgajt8qe80
1s347qfb9v3	Sicilian Defense: Richter-Rauzer Variation, Neo-Modern Variation
p5rn59wqz4
tqhbqv1xl6
2einoquzl78	Sicilian Defense: Richter-Rauzer Variation, Neo-Modern Variation, Nyezhmetdinov Attack
2f6rssbh7p1	Sicilian Defense: Dragon Variation
s90rh014bl	Sicilian Defense: Dragon Variation, Classical Variation
1gcaywqpd4q	Sicilian Defense: Dragon Variation, Fianchetto Variation
1mxxlj13gpm	Sicilian Defense: Dragon Variation, Levenfish Variation
d9jiefap1b	Sicilian Defense: Dragon Variation, Levenfish Variation, Main Line
2dnenyu7moo	Sicilian Defense: Dragon Variation
1d4t1tyfh2s
2barzaahd7z	Sicilian Defense: Dragon Variation, Classical Variation
1kmz5ciwz5w	Sicilian Defense: Dragon Variation, Classical Variation
2b3jh6sg11i	Sicilian Defense: Dragon Variation, Classical Variation
dukm5uxtkf
2ghdz0hy2f3
1hb5tmq8abb	Sicilian Defense: Dragon Variation, Classical Variation, Amsterdam Variation
2f39kds25rx
1zpqn4bpgk2	Sicilian Defense: Dragon Variation, Classical Variation, Grigoriev Variation
1vu9kbo40lf
27256y8ykqw
1sok8p7saxt
1dl13rnz5ok	Sicilian Defense: Dragon Variation, Classical Variation
9do0n9vqfn
12cz9un7ykm
2ti9scq83p
11nv25wp3uq	Sicilian Defense: Dragon Variation, Classical Variation, Battery Variation
xrkc7n5670
1wuxqbeh3xe
15kokb6nfzd
32vs2mcest
a9my7ugq75
1kmek9hos3s
kmw7fy6248
114ebqpmi6x
1s2uhvr9pef
1110losln2l	Sicilian Defense: Dragon Variation, Classical Variation, Zollner Gambit
1tqjncn69gi	Sicilian Defense: Dragon Variation, Classical Variation, Normal Line
63vd9v6n2i	Sicilian Defense: Dragon Variation, Classical Variation, Alekhine Line
pjptrl35g8
2az6xmpg3zy
13jajdvzc3y
27ptxjpm6v2
167jh82arr3
vu00m2uxv
1p55dg0tpdq	Sicilian Defense: Dragon Variation, Classical Variation, Maróczy Line
2afk8svm65a
1h50lywcubu
1xrgdlox3ar	Sicilian Defense: Dragon Variation, Classical Variation, Spielmann Variation
1xy9926dwap
yfr5yci2vp
i7bq5rirzc	Sicilian Defense: Dragon Variation, Classical Variation, Bernard Defense
1869il5ke51
x6ygd4mr7y
1v4v8stcla9
1zdth49pbma
1q5frksn9ga
1y15a4cs1uw
vr1kewq97
r966oaawhv
k7mlsi6luz
32y6dbe5z8
1yd7d1z2866
1wlpm6mqiwj
1vi8t71ab7e
2afwuxyeh2i
c9v47un163
13591kwfg6w
14r97g61w6x
5a4asek3ja
155nkb7go3h
1gg9gy2pv1q
72ws62oge2	Sicilian Defense: Dragon Variation, Classical Variation, Stockholm Attack
jbfrrjchc4	Sicilian Defense: Dragon Variation, Classical Variation, Tartakower Line
z55z15kllv	Sicilian Defense: Dragon Variation, Yugoslav Attack, Early Deviations
1fz5wf31asl	Sicilian Defense: Dragon Variation, Yugoslav Attack, Belezky Line
11cy8jwg57u
16us1ad5jtn
25i8vvswooz	Sicilian Defense: Dragon Variation, Yugoslav Attack, Hungarian Dragon
1g50qux4zj5	Sicilian Defense: Dragon Variation, Yugoslav Attack
d5jekw5cd2
2511cbguvwp	Sicilian Defense: Dragon Variation, Yugoslav Attack
1bx8l0h2xtp
28wpjhm68jf	Sicilian Defense: Dragon Variation, Yugoslav Attack, Modern Line
18w9h9kisam	Sicilian Defense: Dragon Variation, Yugoslav Attack, Panov Variation
28hxnyxj181	Sicilian Defense: Dragon Variation, Yugoslav Attack, Main Line
a4mmamb19d	Sicilian Defense: Dragon Variation, Yugoslav Attack, Byrne Variation
d4vd6zfzs5
1epn68kmhvl
1hxzouh3v3q	Sicilian Defense: Dragon Variation, Yugoslav Attack, Czerniak Variation
1ekj6tdz6qk
6lry4sjn6j	Sicilian Defense: Dragon Variation, Yugoslav Attack, Czerniak Variation
vazfch6t0	Sicilian Defense: Dragon Variation, Yugoslav Attack, Main Line
2ga37tu9bzs	Sicilian Defense: Dragon Variation, Yugoslav Attack, Main Line
mlf26335r	Sicilian Defense: Dragon Variation, Yugoslav Attack, Sosonko Variation
17yighag2mt	Sicilian Defense: Dragon Variation, Yugoslav Attack
1shw7zygk5t	Sicilian Defense: Dragon Variation, Yugoslav Attack, Chinese Dragon
uggma7l80o	Sicilian Defense: Dragon Variation, Yugoslav Attack, Old Line
26re6m93sp6
8e9vu9touq
17nx1l0i69n	Sicilian Defense: Dragon Variation, Yugoslav Attack, Topalov Variation
1iy9srb8d20
196bemm3v0v
2322pyxk4qu
kt01bdjgiq
1wflqv2dvj3	Sicilian Defense: Dragon Variation, Yugoslav Attack
1ux8hb9t67w
zt79vgleq4	Sicilian Defense: Dragon Variation, Yugoslav Attack, Soltis Variation
1glqspnhibl	Sicilian Defense: Scheveningen Variation
28vkydvwgmq	Sicilian Defense: Najdorf Variation
2gkr8rhye5w	Sicilian Defense: Najdorf Variation, English Attack
tge39q9gby
2efeay0e7d1	Sicilian Defense: Scheveningen Variation, English Attack, with Qd2
2fjbper7sfi	Sicilian Defense: Scheveningen Variation, Fianchetto Variation
fy09c9aups	Sicilian Defense: Scheveningen Variation, Vitolins Variation
2dzjpl2qhfs	Sicilian Defense: Scheveningen Variation, Keres Attack
m1ussdqo6a	Sicilian Defense: Scheveningen Variation, Matanovic Attack
2acgyekhlb6
1bmhnm61ktk
1ki3psztyvw
27jmyo0e2sc	Sicilian Defense: Scheveningen Variation, Tal Variation
29mhbvlb3ld	Sicilian Defense: Scheveningen Variation, Classical Variation
c2ua783ijg
zryv7ns0hz
mu0w744sab	Sicilian Defense: Scheveningen Variation, Modern Variation
fzs82wqar6
1mk0cxsnrv
t81iq7ikbd
qd6xtr3a2r
1ztvghzy5te
ej72kbllhw	Sicilian Defense: Scheveningen Variation, Modern Variation
1b5zgedm4yb
1rrbf0o68gg	Sicilian Defense: Scheveningen Variation, Modern Variation
1b4tfscbx0h	Sicilian Defense: Najdorf Variation, Opocensky Variation
12psncyatsv	Sicilian Defense: Scheveningen Variation, Classical Variation
1g0ghlgc94a
1idm96wcjsz	Sicilian Defense: Najdorf Variation, Scheveningen Variation
113re9sdi19	Sicilian Defense: Scheveningen Variation, Classical Variation
1sxbkk43cqk
steb8gsqge
z97jq6rw7a
1i4bth5sevp
1k36u9w23cu
oo239tfu5x
8nojt21nxl
1p3mvpeclzd
1nm78wxnx7c
wz02qrl6xa	Sicilian Defense: Scheveningen Variation, Classical Main Line
1l6kj50i1rr	Sicilian Defense: Najdorf Variation, Amsterdam Variation
251oq9j6paz
18y7p7rnbmg
2643mqoc4nv
2a9v1s8v08w
13s1rqoob12	Sicilian Defense: Scheveningen Variation, Classical Variation, Paulsen Variation
19b26lyeg9j
1wm3x98ql5y	Sicilian Defense: Scheveningen Variation, Classical Variation, Paulsen Variation
1yi0mxy8i0n
rjpyyya8d4
1xc3abyqawy
ilgz2tb7if
2gcswubq3vk	Sicilian Defense: Scheveningen Variation, Classical Variation, Paulsen Variation
22v7zg64gpe	Sicilian Defense: Sozin Attack
10jvm070t61	Sicilian Defense: Najdorf Variation, Lipnitsky Attack
1470ce4dcdj
i3uo2k9nyg
14m5awgul7o	Sicilian Defense: Sozin Attack, Flank Variation
1b8ebzfq6qu	Sicilian Defense: Sozin Attack, Leonhardt Variation
10l2ekjqkda
23duuiipdv0
1vumvkzdbum
egz29fxblm
10edxw3sslo	Sicilian Defense: Sozin Attack, Fischer Variation
lte171list	Sicilian Defense: Sozin Attack, Main Line
8zxb263kdo
srqy8bh0sy
d7g0ojmms5
k93gtavqwj
1fr4gjnu84g	Sicilian Defense: Sozin Attack, Main Line, Sherbakov Variation
j8htz7ttvy	Sicilian Defense: Velimirovic Attack
czqa6o5ho1	Sicilian Defense: Najdorf Variation, Adams Attack
2ly0d9r015	Sicilian Defense: Najdorf Variation, Dekker Gambit
9jfjxd29ni
1oee4204kqg
12fbl9k597n
15er1fbzydj	Sicilian Defense: Najdorf Variation, English Attack
1owthv7xp0z
1nk24ebtrub	Sicilian Defense: Najdorf Variation, English Attack
fnxh7pdh93	Sicilian Defense: Najdorf Variation, English Attack
1bofofkhofi	Sicilian Defense: Najdorf Variation, English Attack
1khbzo3g8dm	Sicilian Defense: Najdorf Variation, English Attack, Anti-English
1yx3nul0re4	Sicilian Defense: Najdorf Variation, Petronić Attack
c0mkupg1gs	Sicilian Defense: Najdorf Variation, Yates Variation
bf6gc6jdns	Sicilian Defense: Scheveningen Variation, Delayed Keres Attack
1k82c8r0z99
ljr4gr9kt3
eno2vuahwo
pki9qj1ra3	Sicilian Defense: Scheveningen Variation, Delayed Keres Attack, Perenyi Gambit
125q7sq1sd1	Sicilian Defense: Scheveningen Variation, English Attack, with f3
1xhujezo0qk	Sicilian Defense: Najdorf Variation, Zagreb Variation
42iuquxlsu
1pb37v4gwr3
m7u0sqn7mp
r2z288fvpk
1rfr2zrlufe
1qwc9m7wm6q
3fsjvpac6i	Sicilian Defense: Najdorf Variation, Opocensky Variation
uvem3b34f4
fcq1ctvdrx
19a75vuqkkc	Sicilian Defense: Najdorf Variation, Opocensky Variation, Modern Line
27oor0molom	Sicilian Defense: Najdorf Variation, Opocensky Variation, Traditional Line
3czf08tmw5	Sicilian Defense: Najdorf Variation
1twhr4fn23n
1m4e1102y4q
1rkfil59jbf
170692kis23
17akgtkp34g
154v773n8m
13qz5jwxc5
fh4633dp7a
1ojn7124hwo
236e8ii950
1y0hnfy9c2h
1uwvug4zo24	Sicilian Defense: Najdorf Variation, Ivkov Variation
1p4v3heyyou	Sicilian Defense: Najdorf Variation
lc4tii2ov5	Sicilian Defense: Najdorf Variation
1j5x7x83hye	Sicilian Defense: Najdorf Variation, Neo-Classical Defense
102uvvq1ve7	Sicilian Defense: Najdorf Variation, Polugaevsky Variation
ldzo9czvsw
9nhu6hey76
1lu2eu31b6v
20yptq1hbv7
1l4f8iivwxc	Sicilian Defense: Najdorf Variation, Polugaevsky Variation, Simagin Line
srynrgq5iw	Sicilian Defense: Najdorf Variation, Poisoned Pawn Variation
e8n0ga2vd4
nw75tpj72u
5hn9aw8i4h
2342hiqy29y	Sicilian Defense: Najdorf Variation, Poisoned Pawn Accepted
rr4m1p75ad	Sicilian Defense: Najdorf Variation
1m82r9ilhc7
1kv5yqulrnm
1umkuruwhrd
ordogzerxd	Sicilian Defense: Najdorf Variation, Browne Variation
121b1heavel	Sicilian Defense: Najdorf Variation, Goteborg Variation
1e3jgcppzqv	Sicilian Defense: Najdorf Variation, Traditional Line
2euikh6fw2t
sa3bapjhpk	Sicilian Defense: Najdorf Variation, Main Line
zelana3bzl	French Defense
1gac7pzt646	French Defense: Alapin Gambit
1mt6mraf5yh	French Defense: Baeuerle Gambit
1owljym6ie3	French Defense: Banzai-Leong Gambit
wggeb3ju33
1fn9p0nkdhe	French Defense: Banzai-Leong Gambit, Pinova Gambit
18yv8uya2uq	French Defense: Bird Invitation
1qjoxafps9o	French Defense: Perseus Gambit
1i0azup3g6o
12oo3r9b5f5	French Defense: Carlson Gambit
bbkugtixhf	French Defense: Chigorin Variation
26t55pew723	French Defense: Diemer-Duhm Gambit
19ht2m6797p	French Defense: Diemer-Duhm Gambit Accepted
7v33xe2xhd	French Defense: Franco-Hiva Gambit
292zw0g0gpg	French Defense: Franco-Hiva Gambit Accepted
2aoevf6jaw0
1ebdj5gg26y
kgyff6251c
2548ksnvhd3	French Defense: Hoffmann Gambit
ky0tk5ewh2	French Defense: Horwitz Attack
114elx2r103
2dd8mj5x0lx	French Defense: Horwitz Attack, Papa-Ticulat Gambit
7lmpm2v75f	French Defense: King's Indian Attack, Franco-Hiva Gambit
lptf7ugpvb	French Defense: Knight Variation
18uwxhaq2ao	French Defense: Knight Variation, Franco-Hiva Gambit
fmtt5g6bqi	French Defense: La Bourdonnais Variation
1xzhlgv5xwf
1joy5wss9zv
1auge5aflq2	French Defense: La Bourdonnais Variation, Reuter Gambit
2d85aqafrj6	French Defense: Mediterranean Defense
1e551bdqs5p	French Defense: Morphy Gambit
vmvvqmoswv	French Defense: Steiner Variation
27zr4s0gpo
1su8t5e6k7h
1v6b42w8ftf
20pm89ukht8	French Defense: Orthoschnapp Gambit
m1xce46nbk	French Defense: Queen's Knight
15m9ys7b8mo
nc0my179zz	French Defense: Pelikan Variation
8zs8a1efq4
hbbm7rxreo	French Defense: Reversed Philidor Formation
106gxsszev1	French Defense: Réti-Spielmann Attack
mqnd7z1xzb	French Defense: Schlechter Variation
qiyo5rd8y9	French Defense: St. George Defense
t0iwv09uei	French Defense: St. George Defense, Three Pawn Attack
2cr97s946t	French Defense: St. George Defense, Sanky-George Gambit
1w6bblm9fqu
1u1srauhjwf	French Defense: St. George Defense, St. George Gambit
1wd2v6rlqum
1922idfh0gy
hwved0494q
113ywomauuv
23dalm8jcis
1ryziyvevy6
2d4w9kpei6l
1fnoe46om54	French Defense: St. George Defense, Traditional Line
100aq8l2mdw	French Defense: Steinitz Attack
6tfyxtt3tv
t58ifcu8i6	French Defense: Two Knights Variation
24oa87e7nmk
1dqlu5a7gwa
1u3s9dfvybv	French Defense: Wing Gambit
miupbyx16s	Rat Defense: Small Center Defense
glwqy9qyp0	French Defense: Exchange Variation
o0c9ahyqdr
a8szcdrw5n	French Defense: Exchange Variation
215dexe3ddk	French Defense: Exchange Variation
1zuiugq389n
1ojg2g5upvy	French Defense: Exchange Variation, Svenonius Variation
1qva7g2t2de	French Defense: Exchange Variation, Bogoljubow Variation
1e5m8fddijp	French Defense: Exchange Variation, Monte Carlo Variation
1zud15q4ia7	French Defense: Paulsen Variation
23tu3m1ytpq	French Defense: Classical Variation
2b7zm9ttwet	French Defense: Classical Variation, Delayed Exchange Variation
dt18rjezj4	French Defense: Advance Variation
1mpduo7n76r	French Defense: Advance Variation
1uaw1f2tl6x	French Defense: Advance Variation
vimivjcnjg	French Defense: Advance Variation
1lolkk3nf9f	French Defense: Advance Variation, Paulsen Attack
2cwrezjexc6	French Defense: Advance Variation, Euwe Variation
1bls8jtnsty	French Defense: Advance Variation, Extended Bishop Swap
1ocy6jvbwfv	French Defense: Advance Variation, Frenkel Gambit
1brnvqnfkq7	French Defense: Advance Variation, Kupreichik Variation
1w2j7cuk463
kdwcg1a15x	French Defense: Advance Variation, Main Line
1rp8j05aoz5	French Defense: Advance Variation, Lputian Variation
hiahk3gs80	French Defense: Advance Variation, Milner-Barry Gambit
2bc22afb0og
1h60kbpib5u	French Defense: Advance Variation, Milner-Barry Gambit, Hector Variation
p6o1mj7qbx
6dsuiz975w	French Defense: Advance Variation, Milner-Barry Gambit, Hector Variation
yf46qxjobi
d4hh330bkt
264lwwhl4r2	French Defense: Advance Variation, Milner-Barry Gambit, Main Line
2d5aockl0jk
1jbjaacalo9	French Defense: Advance Variation, Milner-Barry Gambit, Sørensen Variation
uzxvxdbrsi	French Defense: Advance Variation, Nimzowitsch Attack
u15bg7k83c
16uf5l2mcdo	French Defense: Advance Variation, Nimzowitsch Gambit
11259muya2a	French Defense: Advance Variation, Nimzowitsch System
nwf5ypn84v
1fk21tnuuyt	French Defense: Advance Variation, Ruisdonk Gambit
1g1cursbepl	French Defense: Advance Variation, Steinitz Variation
20dep5z5vkc
2dzg8hu066r
ltmkgrzqs	French Defense: Advance Variation, Wade Variation
2590lmkb7ul	French Defense: Tarrasch Variation
1k8yvx2mo5l	French Defense: Tarrasch Variation, Guimard Defense
zt7w227rfl
b0bwiuua0k
1uhys0qtk3u
jj8xzueyuw	French Defense: Tarrasch Variation, Guimard Defense, Thunderbunny Variation
1i9qmozm6ip	French Defense: Tarrasch Variation, Haberditz Variation
w0rijbjbjt	French Defense: Tarrasch Variation, Modern System
2d1j2mfc9vj	French Defense: Tarrasch Variation, Morozevich Variation
b5ku70rl19
23bktksdgj2	French Defense: Tarrasch Variation, Guimard Defense, Main Line
255xy5h88di	French Defense: Tarrasch Variation, Closed Variation
3pqbxufs33
2e04v5hcuyb
ucvhbypf5
2eac29qty44
23wgt9n7afi
15iovfeq67a	French Defense: Tarrasch Variation, Botvinnik Variation
1mj36uh0s0r	French Defense: Tarrasch Variation, Closed Variation
pea94004vn	French Defense: Tarrasch Variation, Pawn Center Variation
24pyyi3oenw
3nhh1seuqf
23e62x98x72	French Defense: Tarrasch Variation, Closed Variation, Main Line
zznjxm7bv4	French Defense: Tarrasch Variation, Leningrad Variation
2du8abwnqye	French Defense: Tarrasch Variation, Open System
12tsdtmzoc8
1s4t43igb2a	French Defense: Tarrasch Variation, Chistyakov Defense
nw1z3vmxr8
1at9l1uuhci
8ou8y78xl
h8zlay8t3h
16v7iz1h782
1xm88cps4e0
17ywmktauw
kxt8p56s4p
iq3g9jj6in
1mpdaknizll
tldix9tu7c
1shz4ffbivu	French Defense: Tarrasch Variation, Chistyakov Defense, Modern Line
bcmb66k3zq	French Defense: Tarrasch Variation, Eliskases Variation
10hf30gti5p	French Defense: Tarrasch Variation, Open System, Euwe-Keres Line
hho0pnkrqw	French Defense: Tarrasch Variation, Open System, Shaposhnikov Gambit
1aaoi4mig82	French Defense: Tarrasch Variation, Open System, Süchting Line
1tgsw4w95l1	French Defense: Tarrasch Variation, Open System
hts0xtlbci
1nkz5ot9umm	French Defense: Tarrasch Variation, Open System, Advance Line
owvywlgwfa	French Defense: Tarrasch Variation, Open System, Main Line
2bjxnzjbu98
coyqr1wcyy
ya44hh44jw
1f3k49bk3fb
h7b68g9gcc
o0lgdzrfrh
29xd1rxduw7	French Defense: Tarrasch Variation, Open System, Main Line
1jpqw25gbxo	French Defense: Hecht-Reefschläger Variation
15jroezm9pd	French Defense: Marshall Gambit
g86wm4odcq	French Defense: Rubinstein Variation
1mgdmj6va1c
1iqi8u4qwz9	French Defense: Rubinstein Variation, Blackburne Defense
a68tf7cui1
bjfjlzfq20
2eicfnx8v8u
14dj7tb1fm7
25k48o2gvh8	French Defense: Rubinstein Variation, Capablanca Line
2btfljlnxqn	French Defense: Rubinstein Variation, Ellis Gambit
6s6s99sdmm
1th7k0uiz11
15sfeavsm31	French Defense: Rubinstein Variation, Fort Knox Variation
ubfcdhzdt7
1fhxvud18un	French Defense: Rubinstein Variation, Kasparov Attack
imgsy342qd	French Defense: Rubinstein Variation, Maric Variation
1wiq39l45id	French Defense: Classical Variation, Steinitz Variation
20ib09jsdzn
511filt2ed	French Defense: Classical Variation, Shirov-Anand Variation
16lpxfax5lc	French Defense: Classical Variation, Swiss Variation
jk3ze0fjkn	French Defense: Henneberger Variation
2d3d3wy6s0b
ok3hitrxnc
1m6ld6myfoh
1uc1jo3id1k
odtecr94k5	French Defense: Steinitz Variation
28w7jb181ru	French Defense: Steinitz Variation
pt1y3y8ji7	French Defense: Steinitz Variation
xb1gg12sfz
104zxqux17r
ywalqxhyq1
23lqugjkf1j	French Defense: Steinitz Variation
2c3b2thtpj0	French Defense: Steinitz Variation
23m6nxfo6th
1tkqyl4q6r9	French Defense: Steinitz Variation, Boleslavsky Variation
xo11ofughp
1laieihkmrj	French Defense: Steinitz Variation, Bradford Attack Variation
vre6k28a5r
nd3d9yq1eu
27gy50ree9c
edjni8ech0
20hlxw1ro1e
whuyxjx7ww	French Defense: Steinitz Variation, Brodsky-Jones Variation
1bcpzf2ww7z	French Defense: Steinitz Variation, Gledhill Attack
1g6vwrcr30t	French Defense: Classical, 4. Bg5
2b6h1vr14n3	French Defense: McCutcheon Variation
c4udnwonjk	French Defense: McCutcheon Variation, Advance Variation
1ko1tfhvab5
2be21aytuf0	French Defense: McCutcheon Variation, Bernstein Variation
1cpy7q055cg	French Defense: McCutcheon Variation, Exchange Variation
27fm90kvksc
1j111w80nb5
lp7vy1j7i1
l6w94ncyl4
mrm1khtu5u	French Defense: McCutcheon Variation, Bogoljubow Variation
w0ilo2y2ml	French Defense: McCutcheon Variation, Chigorin Variation
2506j5ohkf	French Defense: McCutcheon Variation, Dr. Olland Variation
z4x74dlzzz
26obydbj04z	French Defense: McCutcheon Variation, Lasker Variation
2e3hu6bqrd3
j2amliwds8
aj1jjkh503
1s53zqveto
i0gyqvpeyc	French Defense: McCutcheon Variation, Duras Variation
8zl86whgkl
lfwauh777e
123td2z3ypq
2bk0iakq7ka
p2nev42lh8
2czo9lbd60o	French Defense: McCutcheon Variation, Grigoriev Variation
28yrn1aid28	French Defense: McCutcheon Variation, Janowski Variation
wwwrcd4vs6	French Defense: McCutcheon Variation, Lasker Variation
2fpiqazedal	French Defense: McCutcheon Variation, Tartakower Variation
1oy7oian97i	French Defense: Classical Variation, Normal Variation
1dthq2f0qj7
v210puao5g
1pgmxt0nrk0	French Defense: Alekhine-Chatard Attack
1n3zwyk2pmk
1pim04lxzro
1hsnf3vjltt	French Defense: Alekhine-Chatard Attack, Albin-Chatard Gambit
1psjdgb8sbo	French Defense: Alekhine-Chatard Attack, Breyer Variation
5vqddmhpis	French Defense: Alekhine-Chatard Attack, Maróczy Variation
2527cd7b4ii	French Defense: Alekhine-Chatard Attack, Spielmann Variation
13ba64jdjus	French Defense: Alekhine-Chatard Attack, Teichmann Variation
1onezfduef9	French Defense: Classical Variation, Burn Variation
1pwyik20365
193f2s6jn1y	French Defense: Classical Variation
i81ikqngh8
1j5af49ab0f
1gb2mw0kd9m
m1pp9lvdoa	French Defense: Classical Variation, Burn Variation, Main Line
m45soz9zcd	French Defense: Classical Variation, Burn Variation, Morozevich Line
1opqosmj20n	French Defense: Classical Variation, Vistaneckis Variation
r96ib2ozy3
vnj4g4bjoi	French Defense: Classical Variation, Frankfurt Variation
lqx8n1xqzr	French Defense: Classical Variation, Richter Attack
j1wk0lvfjz
243qk8j9rlv
1479yclz8zb
owv9tzy47w	French Defense: Classical Variation, Richter Attack
1uryg2q6eow	French Defense: Classical Variation, Tartakower Variation
8xn3m2b2bc	French Defense: Classical Variation
21cvw0auim8
9isui5pboh	French Defense: Classical Variation
a4cczir7z7	French Defense: Classical Variation, Alapin Variation
168w8e1g430	French Defense: Classical Variation, Pollock Variation
2ggorxx3kkb	French Defense: Classical Variation, Rubinstein Variation
1tx6cptnwpl	French Defense: Classical Variation, Steinitz Variation
qrqnvsdjxt
6nv3if2xf6
lsjs4lk9jk
27s9jpuqrdj
2cv9legnazs
1jzeqmuolnx
y7wdmv3y50	French Defense: Classical Variation, Stahlberg Variation
23nw3ni8vux	French Defense: Classical Variation, Tarrasch Variation
xx238fhe3x	French Defense: Winawer Variation
2fx1nhajfca	French Defense: Winawer Variation, Alekhine-Maróczy Gambit
1bwfrjenbhn
20e1j6jvv36	French Defense: McCutcheon Variation, Wolf Gambit
eb5iflet7u
1s9514llg4o
eo9aoitcj7	French Defense: Winawer Variation, Alekhine Gambit Accepted
ygur77vmhu
bgx7o2lh4n
11r0cz9brcb
2f0ptzxsevz
b3zbla8cha
2qaddc9078
23vqq4oop9h	French Defense: Winawer Variation, Alekhine Gambit, Alatortsev Variation
9px5mlimnv
1ohxt6a169a	French Defense: Winawer Variation, Alekhine Gambit, Kan Variation
23tgxjmvg7e	French Defense: Winawer Variation, Delayed Exchange Variation
6oyhebevy8
1q25fnoeea3
74kx4idia5
1ub0dl6divs	French Defense: Winawer Variation, Exchange Variation, Canal Attack
12wkp3tv6ws	French Defense: Winawer Variation, Fingerslip Variation
23ncqx62ahi
hhibel57ew
o0jq6kcvj9	French Defense: Winawer Variation, Fingerslip Variation, Kunin Double Gambit
1lqnqgzs3zj
6h59mulcxd
1m8x1dziprs
wrefpa07or	French Defense: Winawer Variation, Fingerslip Variation, Main Line
1e7ir4ycagm
h2mrrgx0vg	French Defense: Winawer Variation, Fingerslip Variation, Schwarz's Line
2466y9n5f6k
15ntwlk2w1k
18v4dsp0gmy
1wrpfstr198
16l75f3rmop	French Defense: Winawer Variation, Kondratiyev Variation
tm3upyulf4
1qcwzimt4gi
2de2fglylo2
10xu1rvwmg5
1ke3o2betrs	French Defense: Winawer Variation, Winckelmann-Reimer Gambit
1pese0q0vzi	French Defense: Winawer Variation, Advance Variation
1ck160hfc3e	French Defense: Winawer Variation, Petrosian Variation
inh6s1egar	French Defense: Winawer Variation, Advance Variation
21znajyz5t4	French Defense: Winawer Variation, Advance Variation
xk07edqcl
hq6b8sy5my
2afv3tmsbt1	French Defense: Winawer Variation, Maróczy-Wallis Variation
1z8blnr84nl	French Defense: Winawer Variation, Advance Variation
1yrbqbqviyb	French Defense: Winawer Variation, Advance Variation, Moscow Variation
1qu3jslavtr	French Defense: Winawer Variation, Bogoljubow Variation
7ugygjtq0t
k3a9imsoqh	French Defense: Winawer Variation, Bogoljubow Variation, Icelandic Defense
1qm8ot13q6f	French Defense: Winawer Variation, Retreat Variation
2g8oy1kagtu
1t0guviia5o	French Defense: Winawer Variation, Retreat Variation, Armenian Line
1k5v7om8tlo
jitrg7s2rc	French Defense: Winawer Variation, Advance Variation
213amh47frg	French Defense: Winawer Variation, Advance Variation
2jcxf4ye3u	French Defense: Winawer Variation, Advance Variation, with Bd3
155v8tyk44j	French Defense: Winawer Variation, Advance Variation, with Bd3
17xv08m78zx	French Defense: Winawer Variation, Advance Variation, with h4
1v7zq16uxk1	French Defense: Winawer Variation, Advance Variation, with h4
1px13yfa5w2	French Defense: Winawer Variation, Classical Variation
seyciyhpw6
1quohn57grr	French Defense: Winawer Variation, Eingorn Variation
1gomtwmtgvo	French Defense: Winawer Variation, Poisoned Pawn Variation
150v00mmg6b
wenxwc1mob	French Defense: Winawer Variation, Poisoned Pawn Variation
q09enr3dcn
1ixf9d1446q
4uqu3omepn	French Defense: Winawer Variation, Poisoned Pawn Variation
e6w1p56ske	French Defense: Winawer Variation, Poisoned Pawn Variation Declined
1kik8rdm66s
cwwtkozsfn
1rdtxp4cx8p
khurdvkwn3
fzfjeiujy9	French Defense: Winawer Variation, Poisoned Pawn Variation, Main Line
26sxv0vj3j9	French Defense: Winawer Variation, Poisoned Pawn Variation, Paoli Variation
1ruwmvrc0uw	French Defense: Winawer Variation, Portisch-Hook Variation
26xcjyf68mo	French Defense: Winawer Variation, Warsaw Variation
pfnptumqq3
25gzmel73b8
1htrecuzxk1
1ai384bioau
1xxet8em8vr	French Defense: Winawer Variation, Advance Variation, Smyslov Variation
ay5821aolc	French Defense: Winawer Variation, Advance Variation, Smyslov Variation
8m9j5wnig3
1qbxbpckp2r	French Defense: Winawer Variation, Positional Variation
iymy9lrdn9
svfiietpfb	French Defense: Winawer Variation, Positional Variation
omamxk4d4e	French Defense: Winawer Variation, Positional Variation
icfn0nwhpa	French Defense: Winawer Variation, Positional Variation
24fslci9dfw	French Defense: Winawer Variation, Positional Variation
2kgi6qzq4d	French Defense: Winawer Variation, Positional Variation
2csujowuzo7	French Defense: Winawer Variation, Positional Variation
1dbfflrx0pz
kdw1wlpkgd
al4ni6yf9j	French Defense: Winawer Variation, Positional Variation
13c4m5k7sxl	French Defense: Winawer Variation, Positional Variation
xmm5wtzp27	French Defense: Winawer Variation, Positional Variation
wzm4mjd6zq
24po1ymdmjp	French Defense: Winawer Variation, Positional Variation
21mfyrz5d21
1k02ww4gy1l
1er0kj4511f	French Defense: Winawer Variation, Positional Variation
11psrzqbw30	King's Pawn Game: King's Head Opening
1nzhnlsf8ma
4brvg5mz1x	Barnes Opening: Walkerling
1l50x56omb5	King's Pawn Game
287qo8nhz8q	Bongcloud Attack
1k6nklx37jv	Center Game
2ggpka3tjz6	English Opening: The Whale
usu9h3u00w	King's Pawn Game: Alapin Opening
18wfquvohcc	King's Pawn Game: Bavarian Gambit
66qtcz9f73	King's Pawn Game: Beyer Gambit
tziqpxo9q1	King's Pawn Game: Leonardis Variation
1w6yhmzi3r2	King's Pawn Game: Clam Variation, King's Gambit Reversed
rvnsyt55uz
2w9i145yn3
abv5ggaylu	King's Pawn Game: Clam Variation, Radisch Gambit
i997tv0ejh	King's Pawn Game: King's Head Opening
10f5uy6o3um	King's Pawn Game: MacLeod Attack
ylmqjvr0tk	King's Pawn Game: MacLeod Attack, Lasa Gambit
cxbqujahqx
4nyswb8cil
1nxtpi0o5xg	King's Pawn Game: MacLeod Attack, Norwalde Gambit
20jmfyq6clq	King's Pawn Game: Mengarini's Opening
nck3aivjpp	King's Pawn Game: Napoleon Attack
bmxpkdhjqo
wg43knzf3x	King's Pawn Game: Philidor Gambit
29guh1wdmsi	King's Pawn Game: Tortoise Opening
1jg4ljxvlau	King's Pawn Game: Wayward Queen Attack
d1phjjn0xu	King's Pawn Game: Wayward Queen Attack, Kiddie Countergambit
43985f60u
1mfwchneduk
1n7cskn9rsg
1o1521l4xy9
oelq8cdu29
44nsqj8pcz
1nihiwhk2mm
174z7l8wr23
kzefiuyjtg	King's Pawn Game: Wayward Queen Attack, Mellon Gambit
270q4cw6p14
15ktjvyhnl
2ekxe0zyrtn
de8kfu0sn6
ut23nvsec1	King's Pawn Game: Weber Gambit
uc000ygoai	King's Pawn Opening
1moi40g7wsn
1mhmrq086zd
1x3ot728opc	King's Pawn Opening: Speers
2bal6rzmpyk
1bf5xj64qvz
n545i51x81
2d985ovbcjn
1ectash0ns7
1m57514j6ix
1olmysmbr2
2f076tf9c06
81w6q0t3od
1l2rqqg08u8	King's Pawn Opening: Van Hooydoon Gambit
wtegbenrlg	Portuguese Opening
pqyctvi87q
1ad1ngens7o	Portuguese Opening: Miguel Gambit
gx9zmjdqrq
15k3mpaq7yp	Portuguese Opening: Portuguese Gambit
13pn35yy2o	Center Game Accepted
1gpguycfzq	Center Game
13gm5kergfy	Center Game: Halasz-McDonnell Gambit
tq7i80flv7
d36ygxzb0q
1ncxk3t3iuy
mkx96736e6	Center Game: Halasz-McDonnell Gambit, Crocodile Variation
p7wwje005q	Center Game: Kieseritzky Variation
7ndu9d53qc	Center Game: Kieseritzky Variation
1l0188o9qn4	Center Game: Kieseritzky Variation
7qxra9uxl8
ya828yixge	Center Game: Lanc-Arnold Gambit
1tjj0a5kxab
py9xri5zn5	Center Game: Lanc-Arnold Gambit, Schippler Gambit
1s7d3nauihv	Center Game: Ross Gambit
13gvvk4afhk	Center Game: von der Lasa Gambit
21e9vbfy4ws	Danish Gambit
j8w7faamjy	Danish Gambit Accepted
26dphqstmei
ijqfy5v9rt
122fsbn2fg6
ggyoicib6q	Danish Gambit Accepted: Chigorin Defense
2bya412cduc	Danish Gambit Accepted: Classical Defense
r7lci3xqfa	Danish Gambit Accepted: Copenhagen Defense
7pb0mlrtva	Danish Gambit Accepted: Schlechter Defense
kniyr8ayed	Danish Gambit Accepted: Svenonius Defense
4u99196nww	Danish Gambit Declined: Sörensen Defense
xkd0vwh9gr	Center Game: Normal Variation
1vjdyt06cl2	Center Game: Paulsen Attack Variation
2cogqg9sowh	Center Game: Berger Variation
13wwy5965iu
qsknhejpci
246q3i7bwmv	Center Game: Charousek Variation
501sa4umiq	Center Game: Hall Variation
1lnlobazwjb
2b52od7wvq6
wt7fj6azix
2csa8dt1x9d
7zmahd72i4
1r6s8j22er2
131oaxkzlap
2echj6l3543
3f0ix7xng8	Center Game: Kupreichik Variation
1m6cyt7epb9	Center Game: l'Hermet Variation
xfj4vtvrdb	Bishop's Opening
57schszggj
6gzodkl5d6
2be6ijrbl9s	Bishop's Opening: Anderssen Gambit
1yvshyctb26	Bishop's Opening: Boi Variation
285zbaqmtgd	Bishop's Opening: Calabrese Countergambit
2epljhkxrvj	Bishop's Opening: Calabrese Countergambit, Jaenisch Variation
z6jrcl8lg0	Bishop's Opening: McDonnell Gambit
1r46kazsx9j
20bhkevr20i	Bishop's Opening: McDonnell Gambit, McDonnell Double Gambit
1kfxwowl533
1tma27ncv1t
1c698jojesu
1se89cap1ef
19htdpqxsk5
hgnv50faoe
chbt0mjy04
1y505usdigb
21tynnndc
w3ts5pr9hi	Bishop's Opening: Four Pawns Gambit
244oiv926n4	Bishop's Opening: Khan Gambit
nb141t81tw	Bishop's Opening: Philidor Variation
1nifjwh8y7u	Bishop's Opening: Lewis Countergambit
1n098zxgk0s
205i8qnw8pr	Bishop's Opening: Lewis Countergambit
a59on5qptb	Bishop's Opening: Lewis Countergambit, Walker Variation
1veumykjrrk	Bishop's Opening: Lewis Gambit
1wmhh17ccdr	Bishop's Opening: Philidor Counterattack
2vmw5ch84i
1g4881u9t3s
1lm2vlmz5im
o09glfay3o
1galdbme00m
2gn7hfxwaxy
1t7d7sbkt4l
qcm071tnrf
1rlauj8r95p
13z0jwiz2it
1fe79gb7hqx	Bishop's Opening: Lisitsyn Variation
zpzdt65n6v	Bishop's Opening: Lopez Variation
1lv4y9rm2v4
1diu0ly51c0
1v1ajolu4yk
10fas0tru2v	Bishop's Opening: Lopez Gambit
29zmixer6p9
1snpicp3nm0	Bishop's Opening: Lopez Variation, Lopez Gambit
1dppapsxmv5	Bishop's Opening: McDonnell Gambit, La Bourdonnais-Denker Gambit
1bxmbusvoaj
2dl4bussr2j
d85yls2ic1
25j37s0v0xx
iabsbimul3
voiotb3ks8
1g270tof1gm
1wkcgptz20d
7vlxk9snl7	Bishop's Opening: Pratt Variation
207hm8lj28v	Bishop's Opening: Stein Gambit
2a1ncwstnuf	Bishop's Opening: Thorold Gambit
4yedqjhgfh	Bishop's Opening: del Rio Variation
1gypp5wkh3p	Bishop's Opening: Berlin Defense
1abgy5c38ew	Bishop's Opening: Berlin Defense, Greco Gambit
70cuuv66gy
tric59vdkj
m4446kzfci
434e1d5e8q	Bishop's Opening: Kitchener Folly
1r1xy1jdckr
2d8bkmbohbv
2exijpki73l
6eeymvby19	Bishop's Opening: Krejcik Gambit
1nkr268zxf2
l6czu66am8
21m4icbfxv4	Bishop's Opening: Pachman Gambit
13pm6u3vyk0	Bishop's Opening: Paulsen Defense
2gda8jdz1nh	Bishop's Opening: Ponziani Gambit
psczgkf77x
pd7q18ndw7	Bishop's Opening: Urusov Gambit
1van73g6v4z
1xqzk55ugg3
98tuq5xcmt
8dj7fzs5f
ee8m6qbje8	Bishop's Opening: Urusov Gambit, Panov Variation
xb1g2cgkd9
vgvsvbj5et	Bishop's Opening: Vienna Hybrid
qbuj1vt7gd	Bishop's Opening: Warsaw Gambit
pva7y6k1g	Vienna Game
x1gv6wrgl5	Vienna Game: Max Lange Defense
xajl6z1u2c	Vienna Gambit, with Max Lange Defense
1plj3tmyn0m
1freqg23xnu	Vienna Gambit, with Max Lange Defense: Knight Variation
igkl3tspfr	Vienna Gambit, with Max Lange Defense: Cunningham Defense
r6quuadf74
1v8bso7ebw4
1h4ojb32z1g
y79f61r77z	Vienna Gambit, with Max Lange Defense: Hamppe-Allgaier Gambit
y2ojjni5ur	Vienna Gambit, with Max Lange Defense: Hamppe-Allgaier Gambit, Alapin Variation
1f5iurrhhs3	King's Gambit
j0op6mlp9r	King's Gambit Accepted
28reedjlgwm	King's Gambit Accepted: King's Knight's Gambit
1u56mvjsy8k	King's Gambit Accepted: MacLeod Defense
howut5t974
sgxd07g6mk
23z5529stag
1zov1j2p3xm	Vienna Gambit, with Max Lange Defense: Hamppe-Allgaier Gambit, Thorold Variation
26h5urcruzc
r4b4h6k4sq
9stp2jgw63	Vienna Game: Hamppe-Muzio Gambit
o4cvgv14gp	Vienna Gambit, with Max Lange Defense: Hamppe-Muzio Gambit
1s6ndsatvxo	Vienna Gambit, with Max Lange Defense: Pierce Gambit
1mofddpqbuu
1lie8qzwd8m
wr23m2mkut	Vienna Gambit, with Max Lange Defense: Quelle Gambit
228pfoujem	Vienna Gambit, with Max Lange Defense: Steinitz Gambit
164vy8wuy7b
1wqb1o9q5h4	Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Main Line
9ac979rwgn	Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Fraser-Minckwitz Defense
2bdpklrxiqk	Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Paulsen Defense
1f9oa7s9rlq	Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Sörensen Defense
i736lljwzj	Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Zukertort Defense
2gat9rm0qy9	Vienna Game: Anderssen Defense
1t5ok3llapj	Vienna Game: Fyfe Gambit
1kyez2tdnfs	Vienna Game: Giraffe Attack
1nb0hm9cl1f	Vienna Game: Hamppe-Meitner Variation
25jly7ndop9
127bscd41ir
29fu36376e6
b1rbhjllkq	Vienna Game: Hamppe-Muzio, Dubois Variation
28z5wmslfsy
pds21gci8t	Vienna Game: Omaha Gambit
5ayfgyh1cb	Vienna Game: Paulsen Variation
biid1vb975
11f9iwfh0bw
10l8ct5qix2
1wkj8qj908r
2bsijvt5kov	Vienna Game: Paulsen Variation
1mgea7q5e93
1eb0nmcez63
1xlsoe2z0x2
wom8cl25kq
285at4sa33x	Vienna Game: Paulsen Variation, Mariotti Gambit
2pccqy8cmq	Vienna Game: Philidor Countergambit
3xa82ka2zj
1ovcg04mjq
1is4z6gzepe
1jamhfss0kn
1ekcgw4qmeg
qzf1ffflgr
13uj56op55e
1ou50fbftxo	Vienna Game: Pierce Gambit, Rushmere Attack
1xrxrcibxgu
11t35toabi8
1md6ddwhv6k
1rg5vcowm9x
e7ziyaq051	Vienna Game: Stanley Variation, Meitner-Mieses Gambit
qdt2mu0r81
1q4xtuontxh
b7v7agm4x5	Vienna Game: Zhuravlev Countergambit
1fug9qq8sxe	Vienna Game: Stanley Variation
1yfizx9sqr4	Bishop's Opening: Horwitz Gambit
t5e2cx6eux	Vienna Game: Falkbeer Variation
25jxdfpii9
19pnf1jq25y	Bishop's Opening: Vienna Hybrid, Spielmann Attack
ttf73rvtfb	Vienna Game: Mengarini Variation
15u2rk5nhet	Vienna Game: Mieses Variation
1a9imptcli8
1iwta8bzdtw
m2ne0tkles	Vienna Game: Mieses Variation, Erben Gambit
2g82fd9rlcw
hu6melg8mf
24w4qb6b1o0	Vienna Game: Paulsen Variation, Pollock Gambit
1f0na2beqf
1uhxc5wvsti	Vienna Game: Stanley Variation, Eifel Gambit
l988lmpnb8	Vienna Game: Stanley Variation, Reversed Spanish
qmiac0tt0s	King's Knight Opening
10z282nezod	Petrov's Defense
10z508s0uey	Petrov's Defense: Italian Variation
bp26qmchw6
18wrbu5guoj	Bishop's Opening: Boden-Kieseritzky Gambit
2347w3ybfe2	Bishop's Opening: Boden-Kieseritzky Gambit, Lichtenhein Defense
24lrst611i8	Vienna Game: Frankenstein-Dracula Variation
162jor1l3kk
2338nszeqme
2b0qrvjrgbn
2fvzr1hmyt8
1b2qkpgltom	Vienna Game: Adams' Gambit
1bvw2kruxa1	Vienna Game: Stanley Variation, Monster Declined
uf2eg671em
7p7mm0o3hs
2b1i3hbc7l	Vienna Game: Stanley Variation, Alekhine Variation
1qrkkjxgwub
77a6u02jqh
1pd58g76oom
24gii7jkac2
21wdyi0ijvc
27tf85yoate
3gw3nbjq04
20qex9ogupg
1zujhzyhx4a
25o38vn3ln6	Vienna Game: Stanley Variation, Frankenstein-Dracula Variation
19v34y8lsoi	Vienna Game: Stanley Variation, Three Knights Variation
1q0dbt38ua4
153fl38vbp3	Bishop's Opening: Vienna Hybrid, Hromádka Variation
yej52qh7lh
6ouya09rw8
nkbvqkjx6v	Vienna Game: Stanley Variation, Bronstein Gambit
1wk11515rgs	Vienna Game: Vienna Gambit
2cqypq88o0s	Vienna Game: Vienna Gambit, Main Line
1i777mkabw4
2z4acq522u
c1evvqczc5	Vienna Game: Vienna Gambit, Paulsen Attack
26u5dcoazs4	Vienna Game: Vienna Gambit, Bardeleben Variation
1jyhfl3nxst	Vienna Game: Heyde Variation
4vtxjjuxuy
7917d87i62	Vienna Game: Vienna Gambit, Breyer Variation
1f3ckxw74j2
ad8sxm60z4	Vienna Game: Vienna Gambit, Kaufmann Variation
2dllknudugo	Vienna Game: Vienna Gambit, Modern Variation
1kvwhj1700j	Vienna Game: Vienna Gambit, Steinitz Variation
1hwwce3g30p
1txxqqy656g
rga2izpt1r
8f7r2qd1wf
2d18omwp6c4
1ybvdtnp7vh	Vienna Game: Vienna Gambit, Wurzburger Trap
24qeg2wacga	King's Gambit Declined: Classical Variation
1jv8ojz8rs6
kvwprbsyjd
13f83pfr9o6	King's Gambit Declined: Classical Variation
2f4z60nqye
m8gea7io8l
6757g591sm
1daq9g6172z	King's Gambit Declined: Classical Variation, Euwe Attack
26w2ybrff67	King's Gambit Declined: Classical Variation, Rotlewi Countergambit
1nd7yi23bo6	King's Gambit Declined: Classical Variation, Rubinstein Countergambit
1ockrw4bs4m	King's Gambit Declined: Classical Variation, Walthoffen Attack
1gwkz1iv1xn
fz7n3pfzhg	King's Gambit Declined: Classical, Hanham Variation
jqltbvdld4
1189w4o22wl
27xnxqbqq52
fy5wn92dlz
1cq3es79zm0	King's Gambit Declined: Classical, Réti Variation
joiqrainwg	King's Gambit Declined: Classical, Soldatenkov Variation
2f35st6jl3r
vziguiesa9
orjtejhb1f
18yf1uypcvc
uiq5knlt5
p61hqjjn4x
byi86zr3a4
25cq1bgqqu
w00dvidja6
k9gere1zz0	King's Gambit Declined: Classical, Svenonius Variation
1iqe0wi8thb	King's Gambit Declined: Queen's Knight Defense
1d0cevpipol
13fp6f2it4o	King's Gambit Declined: Zilbermints Double Gambit
783gf5ugkx
emu5thtt7s	King's Gambit Declined: Hobbs-Zilbermints Gambit
2ccjap4c135	King's Gambit Declined: Keene's Defense
dtxgqnd4hk	King's Gambit Declined: Keene's Defense
2camj16p9jv	King's Gambit Declined: Keene Defense
jj6ck6tvpx	King's Gambit Declined: Mafia Defense
1tdvrl9htkg	King's Gambit Declined: Miles Defense
kcud104qth	King's Gambit Declined: Norwalde Variation
1g9545443s1
i07ok72n5m
2vbsjbp4tr
14dca1cf1u5
1vt0ywcqnof	King's Gambit Declined: Norwalde Variation, Bücker Gambit
69c3p1a0cl	King's Gambit Declined: Norwalde Variation, Schubert Variation
5eb0nhkord	King's Gambit Declined: Panteldakis Countergambit
235obtcf6ay
1bl1n05nah6	King's Gambit Declined: Panteldakis Countergambit, Greco Variation
17lgrzer9ig
209j6lp5l4v
1llw71f1h1w
2evhy0x2l6q
pgqoyh6vw9
uk7p166hc9	King's Gambit Declined: Panteldakis Countergambit, Pawn Sacrifice Line
s138arpcpv	King's Gambit Declined: Panteldakis Countergambit, Schiller's Defense
17wj4lcdvkx	King's Gambit Declined: Panteldakis Countergambit, Shirazi Line
2eswi0bzl0r
2ffmy52l8sj
1e7bq50yejp
27082xu9eu1
1q10j67r4ku	King's Gambit Declined: Panteldakis Countergambit, Symmetrical Variation
2ealroqf8e5	King's Gambit Declined: Petrov's Defense
17dqh3mdysp	King's Gambit Declined: Senechaud Countergambit
2fiej98g5q6
1zi8qrfaeev
ieztuhlu6t	King's Gambit Declined: Soller-Zilbermints Gambit
2b4j74491yk	King's Gambit Declined: Zilbermints Double Countergambit
qmfwfnuo71	King's Gambit Declined: Falkbeer Countergambit
185gedm57ga	King's Gambit Declined: Falkbeer Countergambit Accepted
2brzalh9s0i	King's Gambit Declined: Falkbeer Countergambit, Staunton Line
10xmc8h6tgw	King's Gambit Declined: Falkbeer Countergambit, Anderssen Attack
k7p6lguu5f	King's Gambit Declined: Falkbeer Countergambit, Blackburne Attack
1l00y10b06p	King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit
28pc8397bva
laldjthwlr
187n22vcump
eis71o09px
jpn5gcmkbj
2pahd35vz3	King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit, Morphy Defense
qxcbdihfpl	King's Gambit Declined: Falkbeer Countergambit, Hinrichsen Gambit
1oxes1rkkmc	King's Gambit Declined: Falkbeer Countergambit, Miles Gambit
281fcy2yl10	King's Gambit Declined: Falkbeer Countergambit, Milner-Barry Variation
ge38tvw6te	King's Gambit Declined: Falkbeer Countergambit, Modern Transfer
1fqgjgefc6u	King's Gambit Declined: Falkbeer Countergambit, Nimzowitsch-Marshall Countergambit
6lwdivizb0
lb81k7dae2	King's Gambit Declined: Falkbeer Countergambit, Pickler Gambit
idawf4wzz3
16c2xnp10cf	King's Gambit Declined: Falkbeer Countergambit, Rubinstein Variation
13nygpdyvbb
28c1zvu9pn	Van Geet Opening: Grünfeld Defense, Steiner Gambit
cdjlo5f6bs
b8dg7hm86w	King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit Accepted
n525qqr8te
2d66dw8163j
1tjwmkvbl4m
w708fv4p1n
y0x1dpv2be
29mhfn86jhk
252eaztgga
n6goyi5fyc	King's Gambit Declined: Falkbeer Countergambit, Alapin Variation
1ulu4j5rhv1	King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit
11ppskwa9ob	King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit, Keres Variation
ee8neubzpb	King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit, Main Line
27q44m03087	King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit, Old Line
1okfb0tg2s1
1l9vordx8ua
177cstbl8fk
yfhemqyim9	King's Gambit Declined: Falkbeer Countergambit, Charousek Variation
qzn96x2ryb
236a8yzsysr	King's Gambit Declined: Falkbeer Countergambit, Tarrasch Variation
ct8dapgfyq	King's Gambit Accepted: Basman Gambit
4dxsp73ttg	King's Gambit Accepted: Bishop's Gambit
1av2ith9guy	King's Gambit Accepted: Bishop's Gambit, Anderssen Defense
797tl33rl2	King's Gambit Accepted: Bishop's Gambit, Bledow Variation
8n50k3hv3g
wlrux4pd1c	King's Gambit Accepted: Bishop's Gambit, Anderssen Variation
m4dx6v59n4	King's Gambit Accepted: Bishop's Gambit, Bledow Countergambit
16rpu5jtk4r
1oeefvbu66r
185vgb3p62d	King's Gambit Accepted: Bishop's Gambit, Boden Variation
p2fuj4jvho	King's Gambit Accepted: Bishop's Gambit, Cozio Defense
19dm6ufbn7e	King's Gambit Accepted: Bishop's Gambit, Bogoljubow Variation
184ofs492qj	King's Gambit Accepted: Bishop's Gambit, Bogoljubow Defense
1vwamvi7fy6
l13zav3a0
ayagaycras	King's Gambit Accepted: Bishop's Gambit, Boren-Svenonius Variation
27z694q4gb1	King's Gambit Accepted: Bishop's Gambit, Bryan Countergambit
1xpl2h6bs5j
mopq4icw8s
20omse24a7s	King's Gambit Accepted: Bishop's Gambit, Chigorin's Attack
1yo9vf2e9ru
1zvuifl3mlh
rz4ywcbaf0
1zta2mjc0rq
2594uqbqvoi	King's Gambit Accepted: Bishop's Gambit, Classical Defense
2fpllla7pgv	King's Gambit Accepted: Bishop's Gambit, Lopez Variation
14qu31po3nf	King's Gambit Accepted: Bishop's Gambit, Classical Defense, Cozio Attack
1pxwtk6my96	King's Gambit Accepted: Bishop's Gambit, Cozio Variation
1qjdpagb76t	King's Gambit Accepted: Bishop's Gambit, First Jaenisch Variation
y243nzbnje
1xcclv8vj8x
1ebpz8sf8nw	King's Gambit Accepted: Bishop's Gambit, McDonnell Attack
yqfki0bxkj
1mpc7k2b275	King's Gambit Accepted: Bishop's Gambit, Fraser Variation
1edrut0azk4	King's Gambit Accepted: Bishop's Gambit, Gianutio Gambit
q15bfzdxsh	King's Gambit Accepted: Bishop's Gambit, Greco Variation
2ecchjngns7
w8gzkix75i
n83qx09xsa	King's Gambit Accepted: Bishop's Gambit, Grimm Attack
ea3j7dc6ql	King's Gambit Accepted: Bishop's Gambit, Kieseritzky Gambit
1vlbyfq8puo	King's Gambit Accepted: Bishop's Gambit, Lopez Defense
d94nwn7ald	King's Gambit Accepted: Bishop's Gambit, Maurian Defense
1f12mrzssep	King's Gambit Accepted: Bishop's Gambit, McDonnell Attack
1nzqqqf4mgw
2e1823grcs4	King's Gambit Accepted: Bishop's Gambit, Paulsen Attack
1o98zgjmzig	King's Gambit Accepted: Bishop's Gambit, Steinitz Defense
21kxnp5pey4	King's Gambit Accepted: Breyer Gambit
1zui7bakk78	King's Gambit Accepted: Carrera Gambit
j9dvmuffw9	King's Gambit Accepted: Dodo Variation
rz0tk1jy89	King's Gambit Accepted: Eisenberg Variation
oxwd2jel5s	King's Gambit Accepted: Gaga Gambit
1u8btxggd6x
20kg2s7omer
1w9ayydlsi3
5fuy8lp5rm
20803aqzl8c
1cy2sz9evn2	King's Gambit Accepted: Lopez-Gianutio Countergambit, Hein Variation
9llqpjgenw	King's Gambit Accepted: Mason-Keres Gambit
3p88a255gl	King's Gambit Accepted: Orsini Gambit
1zywi41kc7x	King's Gambit Accepted: Paris Gambit
irjxde6vgr	King's Gambit Accepted: Schurig Gambit, with Bb5
73xwdj9num	King's Gambit Accepted: Schurig Gambit, with Bd3
15xlf2yj9o2	King's Gambit Accepted: Stamma Gambit
1ib2sxjlxia	King's Gambit Accepted: Tartakower Gambit
b0037t8yp5
11bzl6n5fmn
it08w4wxba	King's Gambit Accepted: Tartakower Gambit, Weiss Defense
16pmq80wb8b	King's Gambit Accepted: Tumbleweed
1ra0hqkl058	King's Gambit Accepted: Villemson Gambit
1hog2eap6ik	King's Gambit Accepted: Becker Defense
p8aqf5u91b	King's Gambit Accepted: Bonsch-Osmolovsky Variation
11i8m3odqrx	King's Gambit Accepted: Fischer Defense
1f16swy013o	King's Gambit Accepted: Fischer Defense, Schulder Gambit
1wkahip0b5e
ox1rcw3lfr
qcrcj4qj3i	King's Gambit Accepted: Fischer Defense, Spanish Variation
rudnfngw53	King's Gambit Accepted: Gianutio Countergambit
28lwjrhzwrp
1kmu5wupuhp
52kxieqq66
13ds57p3vh5
1yq752r5t2t
rau5z855jf	King's Gambit Accepted: Greco Gambit
1ribp7ajoa2	King's Gambit Accepted: King's Knight's Gambit
2bloi7pgx9	King's Gambit Accepted: Schallopp Defense
sgaxfjt6ct
1s8plfjyvmz
1p7q8s1ko43	King's Gambit Accepted: Schallopp Defense, Tashkent Attack
2lk5mwcayi	King's Gambit Accepted: Wagenbach Defense
17aw6pxvlie	King's Gambit Accepted: Cunningham Defense
1kjl49du5zl
mhbhymesrg
9026z709ln	King's Gambit Accepted: Cunningham Defense, Bertin Gambit
109vcmx2mjn
iavowqzem
1b7pi2ajyjr
1irh5cl4893	King's Gambit Accepted: Cunningham Defense, Bertin Gambit
22o8vyug0o1	King's Gambit Accepted: Cunningham Defense, McCormick Defense
1100ufrf6le	King's Gambit Accepted: Modern Defense
ugc4qvoqzy	King's Gambit Accepted: Modern Defense
rhmzpklnr8	King's Gambit Accepted: Abbazia Defense
5ld3vs49zl
49229rrbzt
1ayqfjg3chm
98kmv43bot
oo8qiaiuob
1vilds30jag	King's Gambit Accepted: Abbazia Defense, Main Line
1sq2g26993q	King's Gambit Accepted: King's Knight's Gambit
1plr78er78k
1tsqbg987fn	King's Gambit Accepted: Australian Gambit
6rvoi94fb0
219jzd8wjhp	King's Gambit Accepted: Blachly Gambit
29b92xhchw2	King's Gambit Accepted: Muzio Gambit, Wild Muzio Gambit
2exse2skorc
1cl6sbubwwq
2ae1om4vt2f	King's Gambit Accepted: Muzio Gambit, Sarratt Defense
a9pe171jl9
20icpppc8qk
lgfjuim32l	King's Gambit Accepted: Double Muzio Gambit
2bh80iw3dt2	King's Gambit Accepted: Double Muzio Gambit, Bello Gambit
1adq8mrao25
dtvhjmqxk0
bp6732g1e4
16e6ne0nwgv	King's Gambit Accepted: Double Muzio Gambit, Baldwin Gambit
1s7c3982wlp
btszmp9aua
iva4n90p8s
jtornk80wz
1lmnu94kljf
1qvpu8njuqx
1q8yzj0wb31	King's Gambit Accepted: Double Muzio Gambit, Paulsen Defense
1zxpva1ugfv
e65ud40mmu
bduib3jftl
vxv7br1uuw
26okvhe99kv
28k6pvhet37
1d4gnubqu48	King's Gambit Accepted: Lolli Gambit, Young Variation
1kgsgtkg491	King's Gambit Accepted: Double Muzio Gambit, Young Gambit
1wthfur0cjn	King's Gambit Accepted: Ghulam-Kassim Gambit
1wclzue1fxb
1sys1wzyo95	King's Gambit Accepted: Ghulam-Kassim Gambit
2a6c9sgx3pm	King's Gambit Accepted: Kotov Gambit
1kaayk79jn0	King's Gambit Accepted: Lolli Gambit
1eukramwgap
2j98on996t
e57efkx0xv
qwf1zht7ow
1m32rvesxyc	King's Gambit Accepted: McDonnell Gambit
1459gsqtrjx
2f9n7np5jkk
13io4wwic7x
1cols3r1swo
28iql86kpd8
159z4git1eb
3a57v7a7mu	King's Gambit Accepted: Middleton Countergambit
8101ikjx8o	King's Gambit Accepted: Muzio Gambit Accepted, From's Defense
1m2m8719euy	King's Gambit Accepted: Muzio Gambit, Brentano Defense
2a5up3twou9	King's Gambit Accepted: Muzio Gambit, Holloway Defense
9rbblv6a4f	King's Gambit Accepted: Muzio Gambit, Kling and Horwitz Counterattack
2cx1sxkygvm	King's Gambit Accepted: Quaade Gambit
x7j54i0zd	King's Gambit Accepted: Rosentreter Gambit
pd5p2dcpzs
2gngms16ze2	King's Gambit Accepted: Sörensen Gambit
2gji5qoqxrx
1g5zq7xny7d	King's Gambit Accepted: Rosentreter Gambit, Bird Gambit
wtr1stflub	King's Gambit Accepted: Rosentreter Gambit, Sörensen Gambit
1mu43b094io	King's Gambit Accepted: Rosentreter Gambit, Testa Variation
zaqf9vmf53	King's Gambit Accepted: Salvio Gambit
27sblg7g2vx
dqmp0m5wpf
1glo7xo1vxm	King's Gambit Accepted: Salvio Gambit, Silberschmidt Defense
10yoa12h2l0
2e7rqdy1z5	King's Gambit Accepted: Salvio Gambit, Anderssen Counterattack
uysehpdooz	King's Gambit Accepted: Salvio Gambit, Cochrane Gambit
nntcfhnv2t	King's Gambit Accepted: Salvio Gambit, Santa Maria Defense
1ysm8a1sz4p	King's Gambit Accepted: Salvio Gambit, Viennese Variation
289ug617xxv	King's Gambit Accepted: Silberschmidt Gambit
1met76xag63	King's Gambit Accepted: Traditional Variation
i6uojyd8rf	King's Gambit Accepted: Philidor Gambit
28hbbhljp07
13soist6x87
1didw3r8a9v
1k7vigiduvd
1o7mc7ou61p
28ef9tc2y9t
1u3ikxseabo
23wyeoun1ww
6tzxjmd2zt	King's Gambit Accepted: Greco Gambit
15i7adr510z	King's Gambit Accepted: Hanstein Gambit
1rlslkjbl6j
5d0dsz5g5i
jfw8q8genj	King's Gambit Accepted: Mayet Gambit
ymutx8p5a6
20r2f51a6ft	King's Gambit Accepted: Philidor Gambit, Schultz Variation
1iffu31bmft	King's Gambit Accepted: King's Knight's Gambit
19j66adse3d
1dny6o3osp8	King's Gambit Accepted: Allgaier Gambit
1xgxj6mu654
1oqk818j399	King's Gambit Accepted: Kieseritzky Gambit, Cotter Gambit
1n9s53ibqma
26287k84wy8	King's Gambit Accepted: Allgaier Gambit, Thorold Attack
6i2xcmax3w	King's Gambit Accepted: Allgaier Gambit, Urusov Attack
1hl8tx90r5o	King's Gambit Accepted: Allgaier, Blackburne Gambit
13mri516wos
1nr228qsrzc
20pqwg75vku
1zx5ztf5gpd
2cvq5xh4f9u
1pzfweupbuh	King's Gambit Accepted: Allgaier, Cook Variation
1dyapsdfe4l
23atxttiyns
wkg2awnq8z
gzi2bbqttk	King's Gambit Accepted: Allgaier, Horny Defense
2ekoqvapa4s	King's Gambit Accepted: Allgaier, Schlechter Defense
ssya010x7t
gq2f3mrp10
165bnfsy1m9
1f77uqjayqr	King's Gambit Accepted: Allgaier, Urusov Attack
1m841lyro4j	King's Gambit Accepted: Kieseritzky Gambit
5shyzmscb9	King's Gambit Accepted: Kieseritzky Gambit, Berlin Defense
19af3wd0t6e
1wceup2big9
5chvxsw2gv
8ciqvljfgu	King's Gambit Accepted: Kieseritzky Gambit, Anderssen Defense
rt1bt8kiw
27lqvxqrfn0
1q75bg53kaq
8g6yep6618	King's Gambit Accepted: Kieseritzky Gambit, Anderssen-Cordel Gambit
9jzlya9hi9	King's Gambit Accepted: Kieseritzky Gambit, Berlin Defense, Rubinstein Variation
1qzfu2116at
23oaxu4fh0y	King's Gambit Accepted: Kieseritzky Gambit, Berlin Defense, de Riviere Variation
14ehzfkqspx	King's Gambit Accepted: Kieseritzky Gambit, Brentano Defense
2cy1nvd7yjp
j7ax44aweu
23bkd7bc60l	King's Gambit Accepted: Kieseritzky Gambit, Brentano Defense
bx7rwl7ff7
vdwh2y6adz	King's Gambit Accepted: Kieseritzky Gambit, Brentano Defense, Caro Variation
16q9eyvbpz5	King's Gambit Accepted: Kieseritzky Gambit, Kolisch Defense
1f4znn6j9dr	King's Gambit Accepted: Kieseritzky Gambit, Long Whip
pmyzer6rma	King's Gambit Accepted: Kieseritzky Gambit, Neumann Defense
1f5e5wwayvt	King's Gambit Accepted: Kieseritzky Gambit, Paulsen Defense
kxzvx3vjr3	King's Gambit Accepted: Kieseritzky Gambit, Paulsen Defense Deferred
1zp87efnljv	King's Gambit Accepted: Kieseritzky, Rice Gambit
28i61rpdppy	King's Gambit Accepted: Kieseritzky Gambit, Rice Gambit
140mybtk54j	King's Gambit Accepted: Kieseritzky Gambit, Rosenthal Defense
hvihyvht97
8w7b1uy8xy
1ij7ncbtvm8
8r5s9htvvj
xcocut9cqj	King's Gambit Accepted: Kieseritzky, Long Whip Defense, Jaenisch Variation
151xtdj9yla	King's Gambit Accepted: Kieseritzky, Polerio Defense
fd8vq0ltiz
jz93mrixjk
1zctalks0h2	King's Gambit Accepted: Kieseritzky, Salvio Defense, Cozio Variation
1sx66muk1cy	Elephant Gambit
13ymuhzte3z
13h6ga9i1as	Elephant Gambit: Maróczy Gambit
1tue9ri6dak	Elephant Gambit: Paulsen Countergambit
1mdal8lnvhl
snf3uthfkk
1cb3s485a4h
9pjwp426zt	Elephant Gambit: Wasp Variation
1lhvnk7qikh	Gunderam Defense
20nms0b0g6	King's Pawn Game: Busch-Gass Gambit
15odo5d92gh
22tb7onvgkq	King's Pawn Game: Busch-Gass Gambit, Chiodini Gambit
1m9jh4z1gzv	King's Pawn Game: Damiano Defense
dtjryh9o3u
20eqhn5fzv1
19zg41u7olw
ngfvtduxyy
2auhdvbu2bo
1mnejvjfe8t
zfqlenu9ul	King's Pawn Game: Damiano Defense, Damiano Gambit
1keyu87if6s
t2mkrgjp5b
pybds2tda1	King's Pawn Game: Damiano Defense, Damiano Gambit, Chigorin Gambit
221v0ezt7io
k9nih2gtwx	King's Pawn Game: Gunderam Defense, Gunderam Gambit
22cxudg0532	King's Pawn Game: Gunderam Gambit
11km1i9mryi	King's Pawn Game: McConnell Defense
1jgbadrlpir
1hr3fhmq932
1ykcgoyo4rm	King's Pawn Game: La Bourdonnais Gambit
24acnj46ff4	Latvian Gambit
1odjjbmyhqb	Latvian Gambit Accepted
1yrudip4oji
fnqdt67cdh
srd298f5t5	Latvian Gambit Accepted: Main Line
9a3wlhwvdg
456v5c2e7z	Latvian Gambit Accepted: Bilguer Variation
7zofife4h7
vfz8uzle00	Latvian Gambit Accepted: Bronstein Attack
1znjw8heyzq
j8u3etucur
1peyqcoj90x	Latvian Gambit Accepted: Bronstein Gambit
1gfscpl8zu9	Latvian Gambit Accepted: Foltys-Leonhardt Variation
1o9tmg14jeg
68q15ueq1l	Latvian Gambit Accepted: Foltys Variation
149k3we9csh	Latvian Gambit Accepted: Leonhardt Variation
1t5l8jtrhed	Latvian Gambit Accepted: Nimzowitsch Attack
6x5xyh5sso	Latvian Gambit: Mayet Attack
12rin429370
1qgbumama1e
6oksxpswih
2dxsqis0ugb
1pay0bonx65
hgvzc4tyhr
qqnjdyryr9
21l8oo5b6xg
1eqr1mbtmtn	Latvian Gambit: Behting Variation
2eod6bxrgjn	Latvian Gambit: Corkscrew Countergambit
27ohn6wod8y
1puo7kf74gi
10j2b4e1q9z
dr2zp1jj1e
1fxz9ir92nx
2ctez87s08p	Latvian Gambit: Corkscrew Gambit
11mv6hfffy1	Latvian Gambit: Diepstraten Countergambit
gyf1cmfy7t	Latvian Gambit: Fraser Defense
179g1pxmy25	Latvian Gambit: Greco Variation
1hs9sdt8g9r	Latvian Gambit: Lobster Gambit
rybgjz6v24	Latvian Gambit: Mason Countergambit
2gies5lrvpp	Latvian Gambit: Mayet Attack, Morgado Defense
wggjbd3tkn
1nj0n595dov	Latvian Gambit: Mayet Attack, Poisoned Pawn Variation
1sprwyjsqkg	Latvian Gambit: Mayet Attack, Polerio-Svedenborg Variation
gfq9nj1lr3	Latvian Gambit: Mayet Attack, Strautins Gambit
1i55um6j6nl	Latvian Gambit: Mlotkowski Variation
1ebpts11c9f	Latvian Gambit: Senechaud Gambit
1wmw61glyga	Philidor Defense
nwe1gqf7sv	Philidor Defense
1d8abe8ducp	Philidor Defense
27seurjtzei	Philidor Defense
1hwm6poz7g1
29s81cozuf9
qommd4rqs5	Philidor Defense: Albin-Blackburne Gambit
8gjlojt9y2	Philidor Defense: Exchange Variation
ueeyoti63x	Philidor Defense: Exchange Variation
4pa37hrcur	Philidor Defense: Exchange Variation
1f4ka8ki2pn
2f95g1goj3p
2dxb41noh0c
ahkwfptryy
1kxatu25k84
1ucm2a9tu6
9489ao6i4f
k3bes1zjo
23uiv1ehra9
21nvhe4e8bb
1bmpnaf4582	Philidor Defense: Berger Variation
2e76lzelxyq	Philidor Defense: Bird Gambit
2cvefkznqqc
1td7czabc6w	Philidor Defense: Boden Variation
2boup4oxq70	Philidor Defense: Hanham Variation
2cetd4l7kl4
zlwbxxtkff
1hdjgmg6vwk	Philidor Defense: Hanham Variation, Delmar Variation
21yezv24ytf	Philidor Defense: Hanham Variation, Krause Variation
1nd88i9fer0	Philidor Defense: Hanham Variation, Schlechter Variation
zhr3r7i168	Philidor Defense: Hanham Variation, Sharp Variation
1yj3ir0fetv
1ckt5xjouxi	Philidor Defense: Hanham Variation, Steiner Variation
1tc4u7g06i2	Philidor Defense: Hanham, Kmoch Variation
b82j465a7w	Philidor Defense: Larsen Variation
1kct7lmxykv	Philidor Defense: Nimzowitsch Variation
byahzge61f
24tuniyvqv3	Philidor Defense: Lion Variation
1mye8l9wkkz
11pn57952cg
sgvojnyek2	Philidor Defense: Lion Variation, Bishop Sacrifice
295zzypza8j
1z5xca3yijf
1lx7r42p6dg
dj72k09yxy	Philidor Defense: Lion Variation, Delayed Bishop Sacrifice
12l4c0a6vdb
1ajh6n6o0j9
6j2lhisiv4	Philidor Defense: Nimzowitsch, Larobok Variation
1up8397mdgv
1eevrpuajin	Philidor Defense: Lion Variation, Forcing Line
254w2uonl7p
1aqoynu9p22	Philidor Defense: Lion Variation, Lion's Claw, with Bc4 and h6
cx0p7sod4f
1uam7k2cskh
1pnz0xlxt8k
8fcu9rknl9	Philidor Defense: Lion Variation, Lion's Claw, with Be2 and c6
2ej6t37u0ph
2bi1zgjl71u	Philidor Defense: Lion Variation, Shirov Gambit
525ay9zlm1
mf5988o5by
5ou9yr8ide
llh4wc98a0
1wqsrcwlt2v
1s7k3aljjg8	Philidor Defense: Lion Variation, Sozin Variation
sv1rfszfc5	Philidor Defense: Lopez Countergambit
1qnzcmi0d9t	Philidor Defense: Philidor Countergambit
1vga28etbb1
d85f0a8fb6
ae2k28jlyg
87w4vxs6l1
1nsp0vd031x	Philidor Defense: Lopez Countergambit, Jaenisch Variation
24e3n5ta2w4	Philidor Defense: Morphy Gambit
18go6b3vye6	Philidor Defense: Nimzowitsch Variation
130dcfj5oej	Philidor Defense: Nimzowitsch Variation, Klein Variation
2cjbyq8w4xe
3cps0t5tdb	Philidor Defense: Nimzowitsch Variation, Rellstab Variation
23j6en628vk	Philidor Defense: Nimzowitsch Variation, Sokolsky Variation
mr20yiomsu	Philidor Defense: Nimzowitsch, Locock Variation
1cgl8mp02ki
gcm99ou1ky	Philidor Defense: Paulsen Attack
l5ekuv2xvv
169tu36jzj2
1rewv1nbq4e
29xd2c8d2tl
7pyfq87gq7	Philidor Defense: Philidor Countergambit, del Rio Attack
zdfuf3ylzv
10znr060bi1	Philidor Defense: Philidor Countergambit, Berger Variation
qrdvgqehff	Philidor Defense: Philidor Countergambit, Zukertort Variation
abrutiw53i	Philidor Defense: Philidor Gambit
1cas9yv4f2h	Philidor Defense: Steinitz Variation
22s6qrghr95	Petrov's Defense
1to2c08usm2	Petrov's Defense
1menjngoa36	Petrov's Defense
ppc9hmk7fm	Petrov's Defense
io1zpa1sip	Petrov's Defense: Classical Attack
zw4rzqnv70
11pwxbis4yv
eo7ja2aclc
5beykuped
15lcxcv0f5m
15n8oprlmf3	Petrov's Defense: Classical Attack, Chigorin Variation
fybqwbnugh
1nwfnneikns
1j2sn4s7lln
wb4pjh73xh	Petrov's Defense: Classical Attack, Berger Variation
ks9mdm849x	Petrov's Defense: Classical Attack, Mason-Showalter Variation
2gbbr9iy0au
1dxqs8c13ty	Petrov's Defense: Classical Attack, Jaenisch Variation
3z8tspt0cx
lbufej39ld	Petrov's Defense: Classical Attack, Chigorin Variation, Browne Attack
oewns52rb0	Petrov's Defense: Classical Attack, Chigorin Variation, Main Line
15v7ks5dtuc	Petrov's Defense: Classical Attack, Closed Variation
7j6mtzud39	Petrov's Defense: Classical Attack, Krause Variation
16riqg1bzgs	Petrov's Defense: Classical Attack, Marshall Variation
ibjadhf7tx
24nsex1voz0
sxy46d07k
v7499fcihf	Petrov's Defense: Classical Attack, Tarrasch Variation
19fejl6ldl3
2cdmfcv2mpj
1qc6ht40wod
1nfngnf7jbk	Petrov's Defense: Classical Attack, Marshall Trap
puqej82wvc	Petrov's Defense: Classical Attack, Staunton Variation
z2ijhorijp
55yinmlsi6	Petrov's Defense: Classical Attack, Marshall Variation, Chinese Gambit
1jrap35g0xc	Petrov's Defense: Classical Attack, Maróczy Variation
1bgin6tikqy	Petrov's Defense: Classical Attack, Mason Variation
24dr5ossts2	Petrov's Defense: Cochrane Gambit
1v7uc1zwomp
fg9c24ni61	Petrov's Defense: Cochrane Gambit, Bishop Check Line
1czus2swozb	Petrov's Defense: Cochrane Gambit, Center Variation
1hx41qui20t	Petrov's Defense: Cozio Attack
2blxx0i1bwb	Petrov's Defense: Damiano Variation
194z7gxax44
12vf1ji8otv	Petrov's Defense: Damiano Variation, Kholmov Gambit
233wa3b5z6j	Petrov's Defense: French Attack
123ybg88a7v	Petrov's Defense: Karklins-Martinovsky Variation
lxz7g2h5or	Petrov's Defense: Kaufmann Attack
y3cic2w6z9	Petrov's Defense: Millennium Attack
olayaalkr3
1teh3vzcl85
sog6wduroa	Petrov's Defense: Moody Gambit
n2p71jea2i	Petrov's Defense: Nimzowitsch Attack
dzv059tqa2	Petrov's Defense: Paulsen Attack
hh52v30tnz	Petrov's Defense: Stafford Gambit
2bjq1y2mqoq
o4o3tet1je	Petrov's Defense: Stafford Gambit Accepted
23uzctyqc5t
1y0rygkgw1v	Petrov's Defense: Stafford Gambit Accepted
2efu0c8ndlg
jqrm772njj	Petrov's Defense: Stafford Gambit Accepted
2frpivp8981	Petrov's Defense: Three Knights Game
2gmhagqsa85
ejvxj5mtrq	Bishop's Opening: Urusov Gambit, Keidansky Gambit
14jjpjw45sv	Petrov's Defense: Modern Attack
29flk4qw1oi	Petrov's Defense: Modern Attack
16xia30vds4
1wgszdy8lc3
x6rjvm8bkd	Petrov's Defense: Modern Attack, Steinitz Variation
23if9df1u1r
126o3xdsetz
25ebssvtzl6	Petrov's Defense: Modern Attack, Bardeleben Variation
xx5u7l6nhx	Petrov's Defense: Modern Attack, Center Attack
2u3btf07zl
1ju4hl9g5j7	Petrov's Defense: Modern Attack, Center Variation
io8uttvxrr	Petrov's Defense: Modern Attack, Murrey Variation
24mjufop8mt	Petrov's Defense: Modern Attack, Symmetrical Variation
1zdxi4299mt	Petrov's Defense: Modern Attack, Tal Gambit
pzjtf88wbe
m2kml6cacv
13ovw37flrf
1pm7ycgrymf
1oauiufmqwb
142zqh9nsp4
12bztndqgs5	Petrov's Defense: Modern Attack, Trifunovic Variation
1hdm76qzirz	King's Knight Opening: Normal Variation
p4z37ox0rm	King's Pawn Game: Dresden Opening
23qd6vtfx22
1z885tviqb1	Dresden Opening: The Goblin
1x6waogy45o	Irish Gambit
1muhp972698	King's Knight Opening: Konstantinopolsky
fhm3wouyyj	King's Pawn Game: Pachman Wing Gambit
1w8fovmnkm0
26q73t6lvy4	King's Pawn Game: Schulze-Müller Gambit
1foug8sgylo	King's Pawn Game: Tayler Opening
16s404ww7oq
9c45e7k97n	King's Pawn Game: Tayler Opening
23fg5gkv7jg
zcxqknmslz	King's Pawn Game: Tayler Opening, Basman Gambit
14eqjedghoh
db6i262fj3
2day2zms3db	King's Pawn Game: Tayler Opening, Inverted Hanham
2195eps8s1
sh8tkjwkve
mm21of4gxn	Latvian Gambit: Clam Gambit
1r46qugsf5o	Ponziani Opening
1975t3d7u4z
19gi1oaemuy
jonptir0k	Ponziani Opening: Caro Gambit
1kcrk2rxrsp	Ponziani Opening: Jaenisch Counterattack
thrlydnunf	Ponziani Opening: Jaenisch Counterattack
20tb2vyawa7	Ponziani Opening: Jaenisch Counterattack
1zd8osicdfn	Ponziani Opening: Jaenisch Counterattack
2ceidsn6q84	Ponziani Opening: Leonhardt Variation
hw6zuox4b2	Ponziani Opening: Neumann Gambit
1w673tlyqij	Ponziani Opening: Ponziani Countergambit
100sn0yvbw5
1uc9lc6hrbb
1ghtvokbq8m	Ponziani Opening: Ponziani Countergambit, Schmidt Attack
2giwan7jfcq	Ponziani Opening: Romanishin Variation
i3opdnyyi3	Ponziani Opening: Réti Variation
1l3xm3qy8sw	Ponziani Opening: Spanish Variation
237efwq7a9t
1h5sdic179l
23oenojf48a
16yjmnm21ki	Ponziani Opening: Spanish Variation, Harrwitz Attack, Nikitin Gambit
1f1y8jlbtfr	Ponziani Opening: Steinitz Variation
m7tm58yb28
t2de2xewyt
14d1d2lgla3
1hkso9a25fm	Ponziani Opening: Vukovic Gambit
yhdfsfc4cf	Scotch Game
12m2n52tefq	Scotch Game
1x0fhsmozpo	Italian Game
i7ja9ae8k9	Italian Game: Hungarian Defense
1khjguwf5w7
4dvzeyhxus	Scotch Game: Benima Defense
2eff0r6no2n	Scotch Game: Scotch Gambit
22lnhl0tblz	Scotch Game: Scotch Gambit, London Defense
1yu6bwnba4n
1w91m5rzub
209l1nfjtjl
1nws7m8pwql
29u1vt7xpp4	Scotch Game: Cochrane Variation
20oxakle6ah	Scotch Game: Haxo Gambit
1ix6wqyjyt9	Scotch Game: Scotch Gambit, Sarratt Variation
918wlxumtm
1aiu80uytvd
26hp75b4cm0
7ho97d1su1
ck82ff734d
52qb9bkh2s
1yiafvu3qdo
rl5sy934nt
j3m4nloxyw	Scotch Game: Cochrane-Shumov Defense
2707tlqyxz9	Scotch Game: Göring Gambit
cx2v8nsn7t
h4oastd9i4	Scotch Game: Göring Gambit, Double Pawn Sacrifice
p85l37a08r
1b792xh1bnr
1aoftp4kyow	Scotch Game: Göring Gambit, Bardeleben Variation
v9ejs4xa38
ql4ngceziw	Scotch Game: Göring Gambit, Main Line
1wcif7kw4eh
k4taw1ly2
1oum4ae3tpr
hau0wk5up1
1idkfei30au
l1p2p96lhr
14uryfx9a6j
1dxv6co1cv7	Scotch Game: Hanneken Variation
1gh73jbsuzp	Scotch Game: Lolli Variation
pr90lnon59
m9ufhmwfo5
ikflkutbex	Scotch Game: Lolli Variation
21c3gj16pws	Scotch Game: Napoleon Gambit
581fzupit4	Scotch Game: Relfsson Gambit
1xb6xgclsvk	Scotch Game: Scotch Gambit, Dubois Réti Defense
8k3m8pgwdu	Scotch Game: Scotch Gambit, Advance Variation
15knggznv3v
qspdmjx7re
1bskimluip4
15vuz97vnri	Scotch Game: Scotch Gambit, Cochrane-Anderssen Variation
1wi7t71nuoc	Italian Game: Two Knights Defense
ilzn6c63zy	Italian Game: Two Knights Defense, Open Variation
asitvec1ib	Scotch Game: Scotch Gambit, Göring Gambit Declined
8vx9s3acsl	Scotch Game: Scotch Gambit, Kingside Variation
1k68pbc0snl
13y6a4pkq9b
j6s9rwdcr4
269q6yj437k
jywxj2vfp5
4mvwnixirl
pmb9de24ms
248dknmgt21
1noidevx6a3
14vwujvwtyq	Scotch Game: Sea-Cadet Mate
pdpq1ufe5w	Scotch Game: Vitzthum Attack
8pewzqns66	Scotch Game
mrxi3zjn36	Scotch Game: Steinitz Variation
1fuhd7jhth4	Scotch Game: Horwitz Attack
1bwe2qmke2o
1wf2vhx3dsg	Scotch Game
cbd2fme8ex	Scotch Game: Schmidt Variation
232qco6r26t	Scotch Game: Alekhine Gambit
1klaulqdexp	Scotch Game: Classical Variation
aip53j4rwe
sleu6iaul1
q9kwgw2ad9	Scotch Game: Blumenfeld Attack
d0br69zswn	Scotch Game: Braune Variation
1c72jyn03no
1r7rysueugm
25gbbe1nbqa	Scotch Game: Classical Variation, Blackburne Attack
188xbuknlg3
1fbbjzsr5w5	Scotch Game: Classical Variation, Intermezzo Variation
1ksf82f15y8	Scotch Game: Classical Variation, Millennium Variation
21at0gkfmp8	Scotch Game: Fraser Variation
2ffx794xwfh
1mwt07i0ggc
116jofhl3tf	Scotch Game: Ghulam-Kassim Variation
1mcbru9y6xr
1gxr8ch1mhe
1vzazpidg8
25g12gejzex
18ghcrmpph0
cvttmzvwz3
26zsh2qydil
2fht2brmqt4
xaamy4opvw
fqw07snrgk
2akccbjf1uh	Scotch Game: Gottschall Variation
2aa9b1zgmqx
14vawdy85aj
2inclj01s5
22o6cyb486s
gji8lcz3t0
1m21tghwb94	Scotch Game: Horwitz Attack, Blackburne Variation
5bdb8gnrgy	Scotch Game: Malaniuk Variation
vwa1fi3p9k	Scotch Game: Meitner Variation
12jjjvh3l3e
1w6iphtavz2
1dzi57i8rgr	Scotch Game: Mieses Variation
261ztnjfmd2	Scotch Game: Steinitz Variation
n3k8xcq2gi	Scotch Game: Modern Defense
1n1qkug8acg	Scotch Game: Paulsen Attack
1tlpnr4iocj	Scotch Game: Paulsen Variation
bsw6cviwty	Scotch Game: Paulsen, Gunsberg Defense
1oqo7810ia3	Scotch Game: Potter Variation
1i7novzopgi	Scotch Game: Romanishin Variation
1q5lfmyvho6
26ahjqim88j	Scotch Game: Rosenthal Variation
ngzmrbqkb8	Scotch Game: Tartakower Variation
xmjbg05tyr	Three Knights Opening
1p9506ccpug	Three Knights Opening
25oj1xrsn7d
q6b0rtxbew	Three Knights Opening: Schlechter Variation
2e9ssqwcvf	Three Knights Opening: Steinitz Defense
22gvdxyb0zm
1y300v0imsy
1iwfn2zcbsz	Three Knights Opening: Steinitz-Rosenthal Variation
ehdij1v07h	Three Knights Opening: Winawer Defense
1776nphpryj	Four Knights Game
bdd6q6p855	Four Knights Game: Glek System
17cuoh50nqc
17hix4tdwpr
bpjlid4upi
vk4b94s16r
ct828i8e5q
1u9h2z9tlse	Four Knights Game: Glek System
8vczosddoh	Four Knights Game: Gunsberg Variation
twp52etm4j
1vjvt9jsuc	Four Knights Game: Gunsberg Variation, Provincial Opening
kpke71dibf	Four Knights Game: Halloween Gambit
qaehnhvdi1
1bosbe19pcy
1u0n6avwos7
2aybpj6f2sy
258tmxpi4xl
1g2iqxjxyj5
1qpv0fc8y7p
1py67b8l4ab
f42y1zvv0g	Four Knights Game: Halloween Gambit, Oldtimer Variation
h5izfqzhfl
21leyw1inu7
2538b32hiz6
25h3q4xaeoe
m5ocj495eg
df6fremlk5
1z0dkowqowb
lrs293xf9
1uqarxzk5tb
w3tb355f6l
1dsyk1x19bb
1hxi1h3i66c
1mr62nr9ywf	Four Knights Game: Halloween Gambit, Plasma Variation
1ssxzyf59vm	Four Knights Game: Italian Variation
1jaxwqov8fr
29vo3z4c8tl	Four Knights Game: Italian Variation, Noa Gambit
2exrwr69a1	Four Knights Game: Naroditsky Variation
5k1wk5i94m	Four Knights Game: Scotch Variation
qdfcy9tp7h	Four Knights Game: Scotch Variation Accepted
ifh68iubhy
y1r99eer86
xah0mnzx5r
5e6528c2xk
1zts1eter67
24kn5vea7se
14zjl213nhq
1ho65gki15z
x0hta2jgpn	Four Knights Game: Scotch Variation Accepted, Main Line
13mjjg3prmr	Four Knights Game: Scotch Variation, Belgrade Gambit
1ev1icnfi2c
ztqv96bmbn
1pay2v9c2c1	Four Knights Game: Scotch Variation, Belgrade Gambit, Modern Defense
mo2d7npaeb
izj7c92j19	Four Knights Game: Scotch Variation, Krause Gambit
1tf8ru0w8z8	Four Knights Game: Scotch Variation, Krause Gambit, Leonhardt Defense
b4frgw4oii
dz9jgfumxw	Four Knights Game: Scotch Variation, Oxford Gambit
161jx142and	Four Knights Game: Scotch Variation, Schmid Defense
96rhpro79	Four Knights Game: Spanish Variation
igz5bxiu8m	Four Knights Game: Spanish Variation, Classical Variation
112vpckjf7t
29xk0bp453
ptt13lsg9r
168i4uu9vxc
23rfgmzzhil
1wzxvc4j4n9
gunfceqpgb
27eep3b6l09
z5gied0g6y
19eiyni11rn	Four Knights Game: Spanish Variation, Bardeleben Variation
x3jzuu3zb9
xw2wrwl2bp	Four Knights Game: Spanish Variation, Ranken Variation
1z9y3035er3	Four Knights Game: Spanish Variation, Rubinstein Variation
24t0vbqtzqr	Four Knights Game: Spanish Variation, Rubinstein Variation
3gs6iav9fj
62bo3a1qwb
pq1jcdihbd	Four Knights Game: Spanish Variation, Rubinstein Variation
lu7g3ubuon	Four Knights Game: Spanish Variation, Rubinstein Variation Accepted
2gdq3nlmvmm	Four Knights Game: Spanish Variation, Rubinstein Variation, Henneberger Variation
tinl4glk8i
16qv9o7ua5o
22c4w8be269
1joayz7bzks	Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Gambit
16m16d47a1o
1ddb71g04f4
1vk811h0aq7	Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Variation
2esrqmzk3ya
1vn219lyheu
20ded4a4mv0
8vitoiybt8
2dgqabie1ww
lcnr2og1h3
29vigjjcjek
24w4lwynonr
266hlullcse	Four Knights Game: Spanish Variation, Rubinstein Variation, Maróczy Variation
sqaqjxehwv
l5qfympl2g
wi602csk5d
26m6xkmuat
1qutqnvzd2u
df9qlhumyt
gj10pb3qek
ff26rd6bjj
1cx8zehk8hx
1eu1oahedjq
2bw03kmdqb1	Four Knights Game: Spanish Variation, Spielmann Variation
1srsu5fxuwf	Four Knights Game: Spanish Variation, Double Spanish
1m3qsrnzby9
2gcm56e3r1j
tngyo0hzrj	Four Knights Game: Spanish Variation, Double Spanish
r4q1sbt3g6	Four Knights Game: Spanish Variation
1qxie84s1db
1gp5qbf44ym
1xb66wjjc5q	Four Knights Game: Spanish Variation, Alatortsev Variation
nokpflduvk
gg911m2kb8
1krumi75022
1rbkcx3txqt	Four Knights Game: Spanish Variation, Gunsberg Counterattack
n3monrl6av
nx2ksw2d67
1tnxh34rup	Four Knights Game: Spanish Variation, Janowski Variation
ohe5jexg84	Four Knights Game: Spanish Variation, Nimzowitsch Variation
ia2ltoou0z	Four Knights Game: Spanish Variation, Svenonius Variation
7no64qrj72	Four Knights Game: Spanish Variation, Symmetrical Variation
1cutg9a76ii
1bhu0f68xvx
2clkxofvdd1
4eqdbjqavj	Four Knights Game: Spanish Variation, Symmetrical Variation, Metger Unpin
itsndygq14
4sl1ngnp9f
i27tok4ijd
21cqnno0ofb	Four Knights Game: Spanish Variation, Symmetrical Variation
1s32ke2766q	Four Knights Game: Spanish Variation, Symmetrical Variation
26e7docr229	Four Knights Game: Spanish Variation, Symmetrical Variation
2ehw9n4u1a9
1quj5r78o9
1qf3yksfmaj
i02wzocore
25r1enbvfn4
1vr8qz53czs	Four Knights Game: Spanish Variation, Symmetrical Variation, Blake Variation
1ey3x9rckoh	Four Knights Game: Spanish Variation, Symmetrical Variation, Tarrasch Variation
1gc3jbcuw56	Italian Game: Giuoco Piano
ae147k7v15
20kat2vqfqg	Four Knights Game: Italian Variation
2enhhnvsalk	Italian Game: Anti-Fried Liver Defense
19adsq9z1uc	Italian Game: Blackburne-Kostić Gambit
2bblb18uxwn
1vwa36fae2g
25hvpygr1mp	Italian Game: Classical Variation, Albin Gambit
bhv0kqcc49	Italian Game: Deutz Gambit
26r7cobdfts	Italian Game: Giuoco Pianissimo
1hv1gh47dwl
2aetpi5h0ou
1s2gx02iuyx
1ea5ioicmdp	Italian Game: Giuoco Pianissimo
15z363xvbkd	Italian Game: Giuoco Pianissimo
24ry5qf1kzl	Italian Game: Giuoco Pianissimo
18j1hqafowi	Italian Game: Giuoco Pianissimo, Normal
2dcmetfwxsr	Italian Game: Giuoco Pianissimo, Italian Four Knights Variation
2bhvnxd8zrn
1kek62sg1dl	Italian Game: Giuoco Pianissimo, Canal Variation
2b4d9o817uq	Italian Game: Giuoco Pianissimo, Lucchini Gambit
obu06gk4p6
12x8wq38lho	Italian Game: Giuoco Pianissimo, Dubois Variation
t4d8li52qz	Italian Game: Two Knights Defense, Modern Bishop's Opening
e9nns1mvbi
kb06wxnok7
i34f96z072
qyjxwvbm8p	Italian Game: Hungarian Defense, Tartakower Variation
6r4dtlx4r	Italian Game: Jerome Gambit
wswdeyrbij	Italian Game: Paris Defense
uwupmpg9mr	Italian Game: Rosentreter Gambit
20f5fpgxec0	Italian Game: Rousseau Gambit
17dr8ua2chn	Italian Game: Evans Gambit
2cwx8x9ot4a	Italian Game: Evans Gambit Accepted
kbq2hsxcj4
1awrv9yc0wt	Italian Game: Evans Gambit, McDonnell Defense
1srvfbxqyaj
23lco7kfhec
24qmz1jofjy
eytf0cs057
j3jrqwha50
1q6eysqjibi	Italian Game: Evans Gambit, McDonnell Defense, Main Line
1fh1ezqqzom	Italian Game: Evans Gambit, Morphy Attack
d0xaoy3j5q	Italian Game: Evans Gambit
si8go9rros	Italian Game: Evans Gambit Declined
qefbu4tpff	Italian Game: Evans Gambit Declined
20a5bcs1uhg	Italian Game: Evans Gambit Declined, Cordel Variation
fu2zn0s7f8
1o6mt0gyq84
2lxdejn7yk
y66u76yjtu	Italian Game: Evans Gambit Declined, Hirschbach Variation
6n1tmj0cn4
oar9kjxq3p
h4pl9n4ub5
1yx9q3zvfj9
1ffp6scfurg	Italian Game: Evans Gambit Declined, Hicken Variation
4bqfn0fo11	Italian Game: Evans Gambit Declined, Lange Variation
zcchh03kjw
1cmsuulte5
15ykzqnxh2n
1vzdbabtoc5
l09ndodouu
stiexdiwxg
7ihmzidntc
1vt71zimh81
1pocdm5sjat
ldvbzkiuua
16ntfogekks	Italian Game: Evans Gambit Declined, Pavlov Variation
2dzikvo5iex
179umhgcgf8	Italian Game: Evans Gambit Declined, Showalter Variation
1gpmgkw35re
1t4inn2eixr
113gc246soz	Italian Game: Evans Gambit Declined, Vasquez Variation
le6ntpbohj	Italian Game: Evans Gambit, Anderssen Variation
299ghre0dp
guupy907v5	Italian Game: Evans Gambit, Anderssen Variation, Cordel Line
1lkz71c41sf	Italian Game: Evans Gambit, Fontaine Countergambit
t7q0mq1lil	Italian Game: Evans Gambit, Fraser Attack
2b33xu7saxc
3bdc5715i2
1rstsyykdy5
9mis5ftjov
21iqf8u5pif
1x2pmn7lcyk	Italian Game: Evans Gambit, Fraser-Mortimer Attack
1ejkr9wh2ld
1zk9nuwhhsu	Italian Game: Evans Gambit, Göring Attack
1j2674n88tn
3sylay0rj7
mw15citckk	Italian Game: Evans Gambit, Harding Variation
12yrl0t3ewu	Italian Game: Evans Gambit, Hein Countergambit
217agdsxmpe	Italian Game: Evans Gambit, Mayet Defense
89t2rx99xp	Italian Game: Evans Gambit, Main Line
19b3loo9qeq
12lzefs6oiw	Italian Game: Evans Gambit, Pierce Defense
qvc9mys9ny
o8ijs1f95s
1dkbtsgaqtp
16rwz9i3a7d	Italian Game: Evans Gambit, Mortimer-Evans Gambit
14c0h9jlstk
17i61s1mvyr
460asy28s0	Italian Game: Evans Gambit, Ulvestad Variation
1zugmuqknaz	Italian Game: Evans Gambit, Paulsen Variation
gfvkq6tna8
bkwf93380b	Italian Game: Evans Gambit, Steinitz Variation
3la1wgzd6	Italian Game: Evans Gambit, Stone-Ware Variation
1wsbdqccios	Italian Game: Evans Gambit, Slow Variation
2ediea4vnsa	Italian Game: Evans Gambit
e4gutp16wd
uqo4i0dzk1	Italian Game: Evans Gambit, Alapin-Steinitz Variation
1qqw52qwlvl
y6ee7ogz6
1cwcmny9jfc	Italian Game: Evans Gambit, Anderssen Defense
279b7kxb5hp	Italian Game: Evans Gambit, Bronstein Defense
1lygrtv9tiw	Italian Game: Evans Gambit, Compromised Defense
24j8xrns5rf
phn4ajcwn7
19f0yj1qe93
104y46m8c1q
2gkp30sedl
boxsdac0yi
wzzp8gkb2c	Italian Game: Evans Gambit, Compromised Defense, Main Line
1chgpgs3fx6	Italian Game: Evans Gambit, Compromised Defense, Potter Variation
vp4fmqj0ur	Italian Game: Evans Gambit, Dufresne Defense
1f6b9r58eft	Italian Game: Evans Gambit, Johner Defense
277tpxv20zs	Italian Game: Evans Gambit, Laroche Variation
1zihbrm92t9	Italian Game: Evans Gambit, Lasker Defense
29364hpip07	Italian Game: Evans Gambit, Leonhardt Countergambit
131gshuclfk	Italian Game: Evans Gambit, Tartakower Attack
1g9vgxheqj
29ipcwlhg6b
21ar48kmnsh
2auebvv41lh
25wmwwzb7fr
217xxqdx2xn
20wncjc54pe
2fwvimf4o6j	Italian Game: Evans Gambit, Levenfish Variation
apy4igi9os	Italian Game: Evans Gambit, Mieses Defense
mnaqbzbtga
1zyk70ozd2k	Italian Game: Evans Gambit, Richardson Attack
22y1i3u1i87	Italian Game: Evans Gambit, Sanders-Alapin Variation
22hup5v4h56	Italian Game: Evans Gambit, Sokolsky Variation
8649e0z57b	Italian Game: Evans Gambit, Waller Attack
hzjyynqk5v	Italian Game: Classical Variation
2fxfq3ebus0	Italian Game: Classical Variation
i7pbk1jhx3	Italian Game: Bird's Attack
c3k3c53wx7	Italian Game: Classical Variation, Closed Variation
hb5g5shf0w
1eeqyq9abb5	Italian Game: Classical Variation, Center Holding Variation
151xfmgy2ot
14snhwk8utl
1k8anp1n9vj	Italian Game: Classical Variation, Eisinger Variation
uyi6vl6tp8
1a3nucaqbbe
qnzkww8c4g
myagpjlxw
1z6giavn2ko	Italian Game: Classical Variation, La Bourdonnais Variation
12ka0l95j5q	Italian Game: Classical Variation, Mestel Variation
1ifupce2ger
xchofnmt9n
1rxli65ywl4
1w8is7j0xpx
205egx5zfbp
1d98bwez6if
ae6cr44tes	Italian Game: Classical Variation, Tarrasch Variation
t7itu9ee7k	Italian Game: Classical Variation, Center Attack
29psnhohupu
1b3n1hlmmwp	Italian Game: Classical Variation, Greco Gambit, Modern Line
1l9k575hzzx
1uee7hvkfs3
8dco446jym
b9ddezg4x8
2d4tr2yyi23
x8e3wimer9	Italian Game: Classical Variation, Ghulam-Kassim Variation
90g7jyp9g6	Italian Game: Classical Variation, Giuoco Pianissimo
1luhslg5di6	Italian Game: Classical Variation, Giuoco Pianissimo
2b0d4hiyfe7
16v7wu8nmhp
1ptwfzs37da	Italian Game: Classical Variation, Giuoco Pianissimo
8hv3v0fhdr
psf86i9jda
1h5f0z1tb96	Italian Game: Classical Variation, Giuoco Pianissimo
2303bqmq5sl
gynymu7f1	Italian Game: Classical Variation, Giuoco Pianissimo
2f7b6iemetg	Italian Game: Classical Variation, Giuoco Pianissimo
kea22ly6sq	Italian Game: Classical Variation, Giuoco Pianissimo
1gpqzar6w5a	Italian Game: Classical Variation, Giuoco Pianissimo
kr9j8jvj6	Italian Game: Classical Variation, Giuoco Pianissimo
1209sias7kq	Italian Game: Classical Variation, Giuoco Pianissimo
79m0d8nnmk	Italian Game: Classical Variation, Giuoco Pianissimo
1i5015vzu4n	Italian Game: Classical Variation, Giuoco Pianissimo
179exw3qjg7	Italian Game: Classical Variation, Giuoco Pianissimo
yd5ea1g7k3	Italian Game: Classical Variation, Giuoco Pianissimo
i3i7kpurqm	Italian Game: Classical Variation, Giuoco Pianissimo, with h6
jvusurirt6	Italian Game: Classical Variation, Giuoco Pianissimo
1f85006g2y6	Italian Game: Classical Variation, Giuoco Pianissimo
ct66b4w0vs
f0lto95uht
7kkks2zyt0	Italian Game: Classical Variation, Giuoco Pianissimo
2dansqjtb8p	Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation
14z97a432z4
2bb2a9md2u
uoglc6n7ob
nafj5c9wl5
1qpt9s73gs9	Italian Game: Classical Variation, Giuoco Pianissimo, Main Line
d3l9vekv9f
2dp0r08wqnc	Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5
13utdmhoqyh
1cj4wf70502	Italian Game: Classical Variation, Giuoco Pianissimo, with a5
22galqoiso2	Italian Game: Classical Variation, Giuoco Pianissimo, with a6
19dey6bw3es	Italian Game: Classical Variation, Giuoco Pianissimo, with a6
1gsnpg7qwfn	Italian Game: Classical Variation, Greco Gambit, Modern Line
29opx83h2xd
1tt1eitcgt0
1pvf2058dyq
1b0g8krz8m9	Italian Game: Classical Variation, Greco Gambit, Anderssen Variation
186bsc41rmd	Italian Game: Classical Variation, Greco Gambit, Dubov Italian
1l26ljydu57	Italian Game: Classical Variation, Greco Gambit, Traditional Line
1vlcfzb59z2
biph1nzu5q	Italian Game: Giuoco Piano, Greco's Attack
3aiohjrmdj
1qrk472yby
j45ic2wni4	Italian Game: Classical Variation, Greco Gambit, Greco Variation
1kw025pvuau	Italian Game: Classical Variation, Greco Gambit, Main Line
240g8ikdace	Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack
1dqfrp7wu2v
lmkqzj7a2p
2cki4y5ustb
1fe3yc05j5c
pu9bzrzx7m
5k5q20or14	Italian Game: Classical Variation, Greco Gambit, Moeller-Bayonet Attack
15zvmp7wrpv	Italian Game: Classical Variation, with d5
j22z70ysjr
1sw8nxgoe7g
2gbgssxu3q0	Italian Game: Giuoco Piano, Aitken Variation
2g32qw5ndt8
1xouedxhm25	Italian Game: Giuoco Piano, Bernstein Variation
29f26icotyt	Italian Game: Giuoco Piano, Cracow Variation
bpzwso12jk
47c4hjve00
106abzxkuz1
nwuffsihe5
dlgri7h6mp	Italian Game: Two Knights Defense
20fdtcrc4ls
1bgtcl115m7
7qknf8d8l1
288g4lp3alo
1jql4hx5xdh	Italian Game: Giuoco Piano, Holzhausen Attack
2b73o15qxej
1cv7ph898wu
25z8we3k7yx
ybp9mb1dq7
umvhqesipq
1zms8th1hi2
25a5bx8d64g
2l3rotqv9f
1a6va27aspz
2222993wza4
1kw8ymzeyc4	Italian Game: Giuoco Piano, Krause Variation
73cr394mp6
dw8ovu6mi3
1hk4cu2rnu
1w6g86a6ye9	Italian Game: Giuoco Piano, Rosentreter Variation
13p9l1pxnbs
15isjh4ti2k
2eogrbprop5	Italian Game: Giuoco Piano, Steinitz Variation
1bbkvnq7xpu
1xzbje99upw
2dh3ruk5kf7
j20qlvdrp0
2ae7smu4zf9	Italian Game: Giuoco Piano, Therkatz-Herzog Variation
enm8pb3tkj
qphuvdjsdd	Italian Game: Two Knights Defense
22u8xqhx1rm	Italian Game: Two Knights Defense, Modern Bishop's Opening
nbjnwz3mgk
1a4shq0lx4k
1fzocpbqs6s	Italian Game: Two Knights Defense, Modern Bishop's Opening
11wkbxx6a8z	Italian Game: Scotch Gambit
oysxb55dji	Italian Game: Scotch Gambit, Double Gambit Accepted
zyckfykaf0
12my4x58ks8
1ys9as6yxd5
1i9m6peqhw6
1r1j31fyn99	Italian Game: Scotch Gambit, Anderssen Attack
qf3ow1du7l
2eu173syypd
1ad3rkb14iu
26iyliahysh
mxmr83p2zd
2cqx8asdqll	Italian Game: Scotch Gambit, Anderssen Attack, Main Line
tgjwsupet6	Italian Game: Scotch Gambit, Canal Variation
nme8jhjupy	Italian Game: Scotch Gambit, Janowski Defense
1dhmc6m5x18	Italian Game: Scotch Gambit, Max Lange Attack
75xq4vxh85
ozsfk8o4xi
xcct2r01tt	Italian Game: Scotch Gambit, Max Lange Attack
snvg6e5byo	Italian Game: Two Knights Defense, Max Lange Attack
1129iq23i19
cfwpfmoegx
1l6zv3fouxj
1k6aiv49ovp
2dqxvlflu2p
9xqoyhsw8q	Italian Game: Scotch Gambit, Max Lange Attack Accepted
rm2fysl9rl
wmjqsmx75e
1pz69kps55e
ogt9jnxzmf
237b6ddlxtf	Italian Game: Scotch Gambit, Max Lange Attack, Long Variation
1n2fyi6bqd9	Italian Game: Scotch Gambit, Max Lange Attack, Spielmann Defense
w69nui5bw8	Italian Game: Scotch Gambit, Nakhmanson Gambit
74rabeqrsm	Italian Game: Scotch Gambit, Walbrodt-Baird Gambit
1jiafl6hg8f	Italian Game: Scotch Gambit, de Riviere Defense
1kiiri57uav	Italian Game: Scotch Invitation Declined
fwzr5zn7jf
ix4q841iki
160lcgonqnt
2dksoro9mh2
1rr243pumwt
1ws3i3okwkx	Italian Game: Two Knights Defense, Keidansky Variation
1bgxjjpxpt1
1hajio8v14g
149mwkxj2da
149e3cog5q7
20w5isqipg6
ir3v7isrgm	Italian Game: Two Knights Defense, Max Lange Attack, Berger Variation
1qf1ubwo0r1	Italian Game: Two Knights Defense, Max Lange Attack, Krause Variation
drijhapp6u	Italian Game: Two Knights Defense, Max Lange Attack, Loman Defense
2dx7t00xjv0	Italian Game: Two Knights Defense, Max Lange Attack, Rubinstein Variation
h59xz1yqbn	Italian Game: Two Knights Defense, Perreux Variation
13ci1pr6wjb
1zscerl5dh2
1vsrvscfdiz
1g2842daq1q
qal77ixvpa
1r1o4g3o5ao
wdw5vktg5j	Italian Game: Two Knights Defense, Yurdansky Attack
1f9fqjeiluh	Italian Game: Two Knights Defense, Knight Attack
iz5vdjffk	Italian Game: Two Knights Defense, Knight Attack, Normal Variation
bgfh1mbqsp
1a9cezfh71a
6xbqx4vd7s	Italian Game: Two Knights Defense, Fried Liver Attack
x70jhvzlro
oi66h15cq3
1q48p4sjj8u
n1yea2mcm0
1l4oq5qhb4v
etcb6hvxbp
1byd21yr05d
228u8xqbo4d
s4egsklegl
1fui2rz6l4t
70qpf6apuj	Italian Game: Two Knights Defense, Fegatello Attack, Leonhardt Variation
1wk01rqnf2d	Italian Game: Two Knights Defense, Fritz Variation
1p5sk349ehs
1exopmkut7c
1jrymdupk1b
1ury6fy57ee
7o4yknv236	Italian Game: Two Knights Defense, Fritz, Gruber Variation
26hm3s0stvc	Italian Game: Two Knights Defense, Kloss Gambit
19bzdsf39ob	Italian Game: Two Knights Defense, Lolli Attack
uuyvhxlcy0	Italian Game: Two Knights Defense, Pincus Variation
o4e5zcnjad	Italian Game: Two Knights Defense, Ponziani-Steinitz Gambit
2d95yy5j4rv	Italian Game: Two Knights Defense, Traxler Counterattack
26lg9gewpk8	Italian Game: Two Knights Defense, Traxler Counterattack, Bishop Sacrifice Line
2b93iiricfa	Italian Game: Two Knights Defense, Traxler Counterattack, Knight Sacrifice Line
240zn5rq2cj
20su6thq56l
bs1gw51vo8
4s8rlvksgx	Italian Game: Two Knights Defense, Traxler Counterattack, King March Line
c8q2fpt7rm
61zakobsul	Italian Game: Two Knights Defense, Traxler Variation, Trencianske-Teplice Gambit
1pq0nz3m965	Italian Game: Two Knights Defense, Ulvestad Variation
2g4vne7kzly
1uy6e1yccgu
22z88chjs2q	Italian Game: Two Knights Defense, Ulvestad Variation, Kurkin Gambit
1f1sydrtfne	Italian Game: Two Knights Defense, Polerio Defense
1ilg8wqjfz9	Italian Game: Two Knights Defense, Polerio Defense, Bishop Check Line
1kojzaoinqp
1tw4zxv9i6e
1g6funqm9y0
1dqpfwtxapd	Italian Game: Two Knights Defense
orl7ze1rqu	Italian Game: Two Knights Defense, Polerio Defense, Bogoljubow Variation
haizz87x6b	Italian Game: Two Knights Defense, Blackburne Variation
y2uzb8ltb6	Italian Game: Two Knights Defense, Colman Variation
1kzhmcycyjr	Italian Game: Two Knights Defense, Polerio Defense, Kieseritzky Variation
1seiu9a8xpf
6sb5uu319o
x55r687mpd
14znj4g45hp
u7712mijuv
295zzh9suqz
20oswk1b2a4	Italian Game: Two Knights Defense, Maróczy Variation
e17kdtovc1
227k373l35v	Italian Game: Two Knights Defense, Paoli Variation
cz3x9wxjhd
13rio2o4bi	Italian Game: Two Knights Defense, Polerio Defense, Yankovich Variation
1xxs03w2gt5	Italian Game: Two Knights Defense, Polerio Defense, Suhle Defense
17qhw3jkmgv
1w1oaxc9amq
17zez8x0oco
ensiffjudl
vj0t9d4nks
25unavqq4so
97sgt4jqad	Italian Game: Two Knights Defense, Knorre Variation
vc9ihk80vq	Italian Game: Two Knights Defense, Polerio Defense, Göring Variation
14u8zcq5p5m	Italian Game: Two Knights Defense, Steinitz Variation
1z2mex98r9i	Ruy Lopez
2fjz6c72h3e	Ruy Lopez: Alapin Defense
n2dnmtb9dw
1yben0wpstb
1gxtr4acpnz
16e345d0b3r	Ruy Lopez: Alapin Defense, Alapin Gambit
29ydbfikjqp	Ruy Lopez: Brentano Gambit
eulbcjhja4	Ruy Lopez: Bulgarian Variation
m1ybj3t2ro	Ruy Lopez: Cozio Defense
1tioda2t9yk
29w1m939s0h	Ruy Lopez: Cozio Defense, Paulsen Variation
1ryt45t8qxx	Ruy Lopez: Fianchetto Defense
rlwd6gk9a4
12t1rboodnc
1ue9rkgnsre
9unsv8fvxc
248ztb112y2
1cm08kob6ke
2ffqdgshut2
296xuzvjgkn
a24ktzremh
14s2e2i4v1y	Ruy Lopez: Cozio Defense, Tartakower Gambit
246lzhnyuky
ea2xf6dnk6	Ruy Lopez: Fianchetto Defense, Kevitz Gambit
29d754ryst6	Ruy Lopez: Lucena Variation
xz0xr5ttb6	Ruy Lopez: Nürnberg Variation
29bh6axcr57	Ruy Lopez: Pollock Defense
22cc981yc5f	Ruy Lopez: Retreat Variation
app8sf2wi6	Ruy Lopez: Rotary-Albany Gambit
17de9crlo5b	Ruy Lopez: Spanish Countergambit
1e46qxgl8fr
22msh3afokd
1d22cql0xri	Ruy Lopez: Spanish Countergambit, Harding Countergambit, Fricke Gambit
1uq7e7myf6v	Ruy Lopez: Spanish Countergambit, Harding Gambit
1z9uw9t61k8	Ruy Lopez: Vinogradov Variation
27x6fdfihaj	Ruy Lopez: Bird Variation
33fgnrcro3
vu2wr12v82
r1flbu3tdc
i06ew43xa7	Ruy Lopez: Bird Variation, Paulsen Variation
1aryhff3or	Ruy Lopez: Steinitz Defense
qmxs8jphep	Ruy Lopez: Steinitz Defense
1oznp1hkpba
znonc11c69	Ruy Lopez: Steinitz Defense, Center Gambit
1c1tnbzqvq0
2dqqxqv5r77
2g44ao0wbxw
fauyzuh1hj	Ruy Lopez: Steinitz Defense, Nimzowitsch Attack
e3ll4lrda8	Ruy Lopez: Steinitz Defense, Semi-Duras Variation
1efpybtght4	Ruy Lopez: Schliemann Defense
xl5igwkamq	Ruy Lopez: Schliemann Defense, Dyckhoff Variation
1w9o18qayk5
1ui5eieej5z
2bjnzrsj4pk
5cuk6s14qj
1qy7oqs4cfa
27u1tpcy5nd
2atuvznfg4d	Ruy Lopez: Schliemann Defense, Classical Variation
cxc8tgftnt	Ruy Lopez: Schliemann Defense, Exchange Variation
1bmikw34m85	Ruy Lopez: Schliemann Defense, Jaenisch Gambit Accepted
pr245ctu4z	Ruy Lopez: Schliemann Defense, Kostić Defense
7cccvkn47g	Ruy Lopez: Schliemann Defense, Möhring Variation
1g1xjw7mx9e	Ruy Lopez: Schliemann Defense, Schönemann Attack
1ekbq93ngma	Ruy Lopez: Schliemann Defense, Tartakower Variation
1f1poxdhuh4	Ruy Lopez: Berlin Defense
1h9tkza1bnc	Ruy Lopez: Berlin Defense
1x81teo3fw2	Ruy Lopez: Berlin Defense, Beverwijk Variation
ldahaxpnjo	Ruy Lopez: Classical Variation, Zukertort Gambit
1sjym7rdivc
1hqyuaadf2d
ersc02mr3r	Ruy Lopez: Classical Defense, Benelux Variation
1v5tw0wjf6	Ruy Lopez: Classical Variation
tudbisj5p2	Ruy Lopez: Classical Variation, Central Variation
24jgbnd9wnu	Ruy Lopez: Classical Defense, Boden Variation
16za2y08goo
p62xez1cnw
btu0zt5lew	Ruy Lopez: Classical Defense, Zaitsev Variation
1pncgabxafx	Ruy Lopez: Classical Variation, Charousek Variation
xze9xys2lm	Ruy Lopez: Classical Variation, Cordel Gambit
1vzx4ca9u5p	Ruy Lopez: Classical Variation, Konikowski Gambit
1snjgum0fzq	Ruy Lopez: Classical Variation, Modern Main Line
ol17q3nsmd	Ruy Lopez: Classical Variation, Spanish Wing Gambit
8ynhrj2izm	Ruy Lopez: Berlin Defense, Anti-Berlin Variation
112l1nias0g
2ebb7igz8qg	Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Anderssen Variation
ppiakumuoc	Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Duras Variation
1738h8shzya
ulbx6mr1ca	Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation
kwreyzmogl	Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Mortimer Variation
1n8d9q2x8tb
21ijbidh9q	Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Mortimer Trap
fxyupwiqpj	Ruy Lopez: Berlin Defense, Fishing Pole Variation
eix04wezrp
1np6izpfa1t
1xgf6pd3buo	Ruy Lopez: Berlin Defense, Nyholm Attack
f5x2als94r	Ruy Lopez: Halloween Attack
1o4r6coej6c	Ruy Lopez: Berlin Defense, Improved Steinitz Defense
10l6vqjy9p7
1fyd1b6lbm
llp5ws6d63
p4qf4tpb4a	Ruy Lopez: Berlin Defense, Hedgehog Variation
9u4qjq5e6m	Ruy Lopez: Berlin Defense, Closed Bernstein Variation
1rjnl67ghuq	Ruy Lopez: Berlin Defense, Closed Showalter Variation
1xy9x3xq8uy	Ruy Lopez: Berlin Defense, Closed Wolf Variation
1okdxj6p86p
18eaty2c4ne	Ruy Lopez: Berlin Defense, Tarrasch Trap
1e1w82v6lp0	Ruy Lopez: Closed Berlin Defense, Chigorin Variation
5k3u3etsuw	Ruy Lopez: Berlin Defense, Rio Gambit Accepted
1qwsldksdy5
12tz85028o8	Ruy Lopez: Berlin Defense, l'Hermet Variation
26x6vw3slgc
1gw4u5bfpb3
ft04ybfp8q
t4ed10x79a
uhzemoc2zz
192r6jgjqwc	Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense
18gk3swoi6l
2d14je4iayl	Ruy Lopez: Berlin Defense, Berlin Wall
3z9kdq7bo7	Ruy Lopez: Berlin Defense, Rio de Janeiro Variation
1rr970o041f
1z36fsvj0l7
bb7fh55ls0
9bdavn8yew
2d41lsftm59
1gx2vhnh65o	Ruy Lopez: Berlin Defense, Cordel Variation
1h67r85p24w	Ruy Lopez: Berlin Defense, Minckwitz Variation
1xidb7rlrd3
1wzkhposc85	Ruy Lopez: Berlin Defense, Pillsbury Variation
ps2dbwhdpe
25v64q02z07
u0e3s5lsge
1idhh68qru0
137e9mbfulw
ly94wgwo70
48pw0rq907
1nzt1tsspr1
1s6vkepjxyq
10gxjz8dfbn	Ruy Lopez: Berlin Defense, Rio de Janeiro Variation
xyoobp4134	Ruy Lopez: Berlin Defense, Rosenthal Variation
5vp506w7dx	Ruy Lopez: Berlin Defense, Trifunovic Variation
1q8dr0ov9hp	Ruy Lopez: Berlin Defense, Winawer Attack
2972ldccwd0	Ruy Lopez: Berlin Defense, Zukertort Variation
29ydg4xly5x	Ruy Lopez: Berlin Defense, l'Hermet Variation, Westerinen Line
1cdvk9rhjvw	Ruy Lopez: Open Berlin Defense, Showalter Variation
250uw5j098u	Ruy Lopez: Open Berlin Defense, l'Hermet Variation
1z2fuf5k3lb	Ruy Lopez: Morphy Defense
1dyy4qog3	Ruy Lopez: Exchange Variation
ryd4z1k0zz
certb3fik0
1d757pn9pkj
1oxlbyyd14a
28wbznwwrew
16uki16ua9n
1tn4w1at8yl	Ruy Lopez: Exchange Variation, Alekhine Variation
17wq46i4euh	Ruy Lopez: Exchange Variation, Keres Variation
11c972ttzmh	Ruy Lopez: Exchange Variation, Lutikov Variation
1rdtbmikrha
dpqeapy5s8	Ruy Lopez: Exchange Variation, Romanovsky Variation
1jhgmvryn0h	Ruy Lopez: Exchange, Alekhine Variation
22km4rizbi	Ruy Lopez: Exchange Variation, Normal Variation
7syqe7wba2
2eux4s4fiqu
1cwcdv9bsu7	Ruy Lopez: Exchange Variation, Alapin Gambit
20cwjrze1x7	Ruy Lopez: Exchange Variation, Bronstein Variation
28vl8jq8vp7	Ruy Lopez: Exchange Variation, Gligoric Variation
3j12lbv5c1	Ruy Lopez: Exchange Variation, King's Bishop Variation
1pkm37wzs9x
1si66oibr5z	Ruy Lopez: Bird's Defense Deferred
1piev2t9wia	Ruy Lopez: Morphy Defense, Alapin's Defense Deferred
1dkrbh6pmq6	Ruy Lopez: Morphy Defense, Caro Variation
qacwc7447s	Ruy Lopez: Morphy Defense, Classical Defense Deferred
9l2dfxdyv3	Ruy Lopez: Morphy Defense, Cozio Defense
1o2opngcmwp	Ruy Lopez: Morphy Defense, Fianchetto Defense Deferred
yeji7z2k0l
1vj38kfzcld	Ruy Lopez: Morphy Defense, Graz Variation
1gor88s00g8	Ruy Lopez: Morphy Defense, Norwegian Variation
1u4lwmb1w9r	Ruy Lopez: Morphy Defense, Norwegian Variation, Nightingale Gambit
17wax5o6k1s	Ruy Lopez: Morphy Defense, Schliemann Defense Deferred
1isnhguudge	Ruy Lopez: Morphy Defense, Schliemann Defense Deferred, Jaenisch Gambit Deferred
1dkjcdi4k03	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
v1s51f85ix	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
1qg70c0v1qr	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
15q49e82mzt
ourjfn2ug9
1ph77yn2xbl
dupisj9xwk
gse6moyn6t
1zxachlkf4w
85e1qr1ycr	Ruy Lopez: Noah's Ark Trap
k5eibvrxev	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
2gbf44pqnm3
2gmx0i2omsc
17pa83dhlnx
23zz434dzg0
nkizoqh891
a7pmgnagdj
1l3uh9w0f0v
2b60apdsrof
wq6d3dc45g	Ruy Lopez: Closed, Kecskemet Variation
ex1d4kw5ui
1ygvlwcidvw
1y37gbfik91	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
1bti9krgnwd	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
19ebclc61jf	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
w5oqp1mgkr	Ruy Lopez: Morphy Defense, Modern Steinitz Defense, Siesta Variation
1tduup4kgim
24gfxsiwsui
28maw5v2up2	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
15hcb10lfpq	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
1xoag2qex1r
11pykieb4q1	Ruy Lopez: Morphy Defense, Modern Steinitz Defense
1azaoh99z05
rr5bw07qg8
1apsqa1oaqk
1u8ef7xo0la
25392akru8g	Ruy Lopez: Morphy Defense, Modern Steinitz Defense, Fianchetto Variation
26d2flsjd2m
2cvv3r7k5it	Ruy Lopez: Morphy Defense, Anderssen Variation
1pdpp2il8so	Ruy Lopez: Morphy Defense, Bayreuth Variation
2bfh8572qqu
qrxst7ezso	Ruy Lopez: Morphy Defense, Duras Variation
29f0vla47a0	Ruy Lopez: Morphy Defense, Jaffe Gambit
cdxwfgr3ka	Ruy Lopez: Morphy Defense, Mackenzie Variation
1gs8pri08dw	Ruy Lopez: Morphy Defense, Tarrasch Variation
1pht5xiqhve	Ruy Lopez: Morphy Defense, Wormald Attack
1t881ljat2n
21h19hcc001
kdtjekugz7
u6gkfve76z
87pu2asyq4
1iw6n51hiet
1crq04owj7o	Ruy Lopez: Wormald Attack, Grünfeld Variation
ytkhrpx7op	Ruy Lopez: Morphy Defense
2rdqbl2ds5	Ruy Lopez: Brix Variation
k3pblugodt	Ruy Lopez: Central Countergambit
178aw90kl2c
296rjm60gqb
ghrnwg80x8	Ruy Lopez: Morphy Defense
1ddcmcrqtqb	Ruy Lopez: Morphy Defense, Arkhangelsk Variation
c1d7sdqg2r	Ruy Lopez: Morphy Defense, Møller Variation
5b02briisa	Ruy Lopez: Morphy Defense, Neo-Arkhangelsk Variation
1zsfzw7wbcb
1g5iiay3o58	Ruy Lopez: Morphy Defense, Wing Attack
271krtwjjju
61arwoqt63
gk45fsrv4
1dgb0rm91u
1yw13uvtp6w
29gdds93an8
1oy9olxpa53
27urnep8ecf	Ruy Lopez: Rabinovich Variation
d2k8q02d6v	Ruy Lopez: Morphy Defense, Steinitz Deferred
1752sm0vxda
1r8uugqiblj
12txd9075hi
17zqtn5p5s0	Ruy Lopez: Morphy Defense, Steinitz Deferred
1a0ck4uqfhx
2e9mdfiwafm
2gcsidhfcr7
23e3xb8ezb6
1gtlwqhxb7d	Ruy Lopez: Steinitz Defense Deferred, Boleslavsky Variation
v5gjfowvd7	Ruy Lopez: Steinitz Defense Deferred, Lipnitsky Variation
jy13hyxq3	Ruy Lopez: Open
965rslbvqv	Ruy Lopez: Morphy Defense, Tartakower Variation
m7pbmlrcxp	Ruy Lopez: Open
s8e1okgg2n
16v3jm3fmeb	Ruy Lopez: Open
1jq4ihm664z
1jq36sscoki	Ruy Lopez: Open
uai480h93q
viz0uz83hy	Ruy Lopez: Open, Schlechter Defense
1ye634fl7zx
16ip7u9xk85
2d7jaus6i43	Ruy Lopez: Open, Berger Variation
fzbpbuaxdc	Ruy Lopez: Open, Main Line
3l8flo1clj	Ruy Lopez: Open, Bernstein Variation
1uwifxl713w
38ikgf27b7	Ruy Lopez: Open, Bernstein Variation, Luther Line
2aic4c6chmu	Ruy Lopez: Open, Friess Attack
2a1ciq3mat2	Ruy Lopez: Open, Harksen Gambit
1xvn0q77pvc
2ckd0zus6ip
1p4wrn0si00
8hxzwtebte	Ruy Lopez: Open, Karpov Gambit
2bc4stegtqd	Ruy Lopez: Open, Knorre Variation
g1r9z4xuvg	Ruy Lopez: Open, Richter Variation
ylk5mqrsc1	Ruy Lopez: Open, Riga Variation
23nrxlzo6v0
awn808tv2e	Ruy Lopez: Open, Skipworth Gambit
96g7eub2xb	Ruy Lopez: Open, Zukertort Variation
vv4kze1qd9	Ruy Lopez: Open, Howell Attack
iksncwblvb
1x79k95nrpf	Ruy Lopez: Open, Howell Attack
x0pk1yu8tl
zq5uo3bodp
1rjxue3wztt
1zire4yrxck
15kwfby3ssx
2uy3sgijlp	Ruy Lopez: Open, Howell Attack, Ekstrom Variation
euw19qpryt	Ruy Lopez: Open
16d4g7o5nc9	Ruy Lopez: Open, Berlin Variation
236es4321u3	Ruy Lopez: Open, Italian Variation
qdsjppudfh	Ruy Lopez: Open, St. Petersburg Variation
153a63lu7hw
16t7txke1iq
29ydw44j8x3	Ruy Lopez: Open, Dilworth Variation
nxuaefcyj7	Ruy Lopez: Open, Motzko Attack
1amgd63qj3b	Ruy Lopez: Open, Motzko Attack, Nenarokov Variation
1pgn624ygdw	Ruy Lopez: Open, Classical Defense
lth6w27wqc	Ruy Lopez: Open, Classical Defense, Main Line
1mmjlz3ox1e
1rjd6aj9yxb
g444in03nz	Ruy Lopez: Open, Breslau Variation
22ne8oigh44	Ruy Lopez: Open, Classical Defense
299kezzc4zt
19gaphlvhif
79e7m3w7tx
26ezydgzotr
1hl19rzqlrr
24f2uju5hyn
1zwa2xed1k7
1rf96ab6tvc
1pk55f32ia2
p6qj4hocdh	Ruy Lopez: Open, Malkin Variation
1gfa3reykal
1elhcihxh33
1l3bskutav1
84q7lhlnud	Ruy Lopez: Open, Tarrasch Trap
10qyp1jh4ni	Ruy Lopez: Closed
rxgjjm7ldh	Ruy Lopez: Closed, Center Attack
1k42zsfujg7
2by10ynjvy5
ujvz12lz5s
3ah9q988l2	Ruy Lopez: Closed, Basque Gambit
yasnnukyvh	Ruy Lopez: Closed, Center Attack, Basque Gambit
drr8vq4rhq	Ruy Lopez: Closed, Martinez Variation
7bzxgar9hy	Ruy Lopez: Closed, Morphy Attack
1uujjkp8xxg	Ruy Lopez: Closed, Delayed Exchange
1i6iuwksxci	Ruy Lopez: Closed, Worrall Attack
ae5mmk3kyt
6thq5wljsq
x25pm0854x	Ruy Lopez: Closed, Worrall Attack, Castling Line
zrdhlj1sos
1rxqfmbbyav
g8u0ey01n1
1ldazc004cr	Ruy Lopez: Closed, Worrall Attack, Castling Line
1js061280wf	Ruy Lopez: Closed, Worrall Attack, Delayed Castling Line
1ajrb01by2c
kd6ejer7g4	Ruy Lopez: Closed, Averbakh Variation
19803qdigpq
2dqsa7non3o	Ruy Lopez: Closed
10khhf0uo8p	Ruy Lopez: Closed
1aupubaaami
19kyye43oon
xe1ks15vt8
1lrxttzuxna
1b0jyqjm48x
1x5wbpae9it
oi7r6bk7bq
1cp3jhbsffi
18qmfee09gl
11xt8gmd8q9
184wwe57e5a
11w3f79fq06
ygt39scnr5
1ie3yre4bvs	Ruy Lopez: Closed, Alekhine Gambit
7xuujbq5t2	Ruy Lopez: Closed, Anti-Marshall
15u5tuckx4y	Ruy Lopez: Closed, Balla Variation
1ddgexmo69v
kf2lu1u9id
1k9gl5h51tn
1rx73gwa375
14xftg4lve8
27yt9phho4y	Ruy Lopez: Closed, Leonhardt Variation
2718y5wi5p6	Ruy Lopez: Closed, Rosen Attack
1drwf6hosu4	Ruy Lopez: Closed, Trajkovic Counterattack
cmnlkmz29r
18l56mf939n
1vzrxa7iknv
2gf8pngbbnl
2ctl3wefxui	Ruy Lopez: Noah's Ark Trap
thwk4yp9nm
1heg0l9x53t	Ruy Lopez: Marshall Attack
24736l86ujn
ebh0mj1kx
9d9l6fnjbs
yfx4fjl53n	Ruy Lopez: Marshall Attack
1g5rhvbacog
maeadl7hzf
1itv64nnlnv
1dyoaq40rc0	Ruy Lopez: Marshall Attack, Modern Variation
1qfaryr1hp5	Ruy Lopez: Marshall Attack, Main Line
4n6bhslv3t
1hgg3m2m12i
21mzryy0c1z
147ale1ppx0
4ipbnkqou0	Ruy Lopez: Marshall Attack, Modern Main Line
6c7bv69tu6
fc4jmrntve
b65bngqqma
19pvjk85l6f
199zuynqjvg
5c15e2ku2t
113q6du66j6
12eu6okigyz	Ruy Lopez: Marshall Attack, Main Line, Spassky Variation
7on2frji0e	Ruy Lopez: Marshall Attack, Original Marshall Attack
1gw65ck5wgm
10v8i5x7sw2
1famgbyed6l
1cr7gs8x2ts
1kpl5qneoe9	Ruy Lopez: Marshall Attack, Re3 Variation
1ja4ew7xkhp	Ruy Lopez: Marshall Attack, Steiner Variation
14goopr2j4y	Ruy Lopez: Closed
3r9b8v5tmr	Ruy Lopez: Closed, Lutikov Variation
y7o64dwydz
29r9h7uwyeg
236y0348zqm	Ruy Lopez: Closed, Pilnik Variation
14lb998a2kf	Ruy Lopez: Closed, Suetin Variation
18rkijax6c4	Ruy Lopez: Closed, Yates Variation
29ojk7xu2xa	Ruy Lopez: Closed, Bogoljubow Variation
irifajhtkt	Ruy Lopez: Closed, Yates Variation, Short Attack
ur77pqrh07	Ruy Lopez: Closed
26p5xtpz2yc	Ruy Lopez: Closed, Flohr System
gdrihgbzxf	Ruy Lopez: Closed, Karpov Variation
jih2hj5r3o	Ruy Lopez: Closed, Kholmov Variation
1tqg8e6xf74
2q9j7jmmcy
vpjum993dd
eq7efehxs8
pvdve9rzli
686scdy7u5	Ruy Lopez: Closed, Smyslov-Breyer-Zaitsev Hybrid
25icizi0kk7	Ruy Lopez: Closed, Zaitsev System
17m6i9nimb6	Ruy Lopez: Closed, Smyslov Defense
xbhcq31ir8	Ruy Lopez: Closed, Breyer Defense
1bn7euwlg3u	Ruy Lopez: Closed, Breyer Defense, Quiet Variation
rd3vi81eko	Ruy Lopez: Closed, Breyer
1e6ug4svmhm	Ruy Lopez: Closed, Breyer Defense, Zaitsev Hybrid
1xebs595xs9
2u0nscf4h2
1hzcsdbw12y
1v4bu4e6ica	Ruy Lopez: Closed, Breyer Defense
1pqxvgq373i	Ruy Lopez: Closed, Breyer Defense
nbdiz71767	Ruy Lopez: Closed, Chigorin Defense
164cicsqvcg	Ruy Lopez: Closed, Chigorin Defense
1kjhl8m7x97	Ruy Lopez: Closed, Chigorin Defense
1a8iumr3u0a
125qovxwbyw	Ruy Lopez: Closed, Borisenko Variation
15t29utokl	Ruy Lopez: Closed, Chigorin Defense, Gajewski Gambit
un1bkyz8yr	Ruy Lopez: Closed, Keres Defense
1okrh000i3b
ee5h4wpgpg
1i3ymkv4d5b	Ruy Lopez: Closed, Rossolimo Defense
21258h1u7l	Ruy Lopez: Closed, Chigorin Defense
1w7e84wnylz
gif7kundtx
9tmbgunkg0
2eb28zoxx15
5wxxjvyyei
1xynuduu45w	Ruy Lopez: Closed, Chigorin, Yugoslav System
22mrinq4gjc	Ruy Lopez: Closed, Chigorin Defense
jr3sepn0qt	Ruy Lopez: Closed, Chigorin Defense
243vtp6n5s1
4wvd7ouupq	Ruy Lopez: Closed, Chigorin Defense, Panov System
itdwlt7gav	Queen's Pawn Game
26qmm9t3r3q	Amazon Attack
1eughfefc98	Blackmar-Diemer Gambit
24tz92isjei
23woy67o8ub
1m388tqsa8t	Blackmar-Diemer Gambit
21zxjevauee
bz2hu79wvr	Blackmar-Diemer Gambit Accepted
mg73qehf9z
r2pucr9ra7	Blackmar-Diemer Gambit Accepted: Bogoljubow Defense
1b9t231r425
1o8z2pfxeva
1o60c1nlyg0
2ajp7fzs8ie
12nio5zz49j	Blackmar-Diemer Gambit Accepted: Bogoljubow Defense, Kloss Attack
1k5k246frhf	Blackmar-Diemer Gambit Accepted: Bogoljubow Defense, Mad Dog Attack
l4ahclc92x	Blackmar-Diemer Gambit Accepted: Bogoljubow Defense, Nimzowitsch Attack
n9h6yz8yoe	Blackmar-Diemer Gambit Accepted: Bogoljubow Defense, Studier Attack
kbwtm2bldw	Blackmar-Diemer Gambit Accepted: Euwe Defense
20jpdg64t14	Blackmar-Diemer Gambit Accepted: Euwe Defense, Duthilleul Gambit
25kq24zrpbk
2e5fqut3c4d
bn8pzvmlov
wgbabrxhtt
gl4malpa95
29kdur8333r
1xghsiowqb3	Blackmar-Diemer Gambit Accepted: Euwe Defense, Zilbermints Gambit
1zhz7sl200l	Blackmar-Diemer Gambit Accepted: Gunderam Defense
1s8t2py7u5l
1bsswfrrtlx
xugh57aykm
1j7l9s7370y	Blackmar-Diemer Gambit Accepted: Gunderam Defense, Stader Variation
vcfd82i3j1	Blackmar-Diemer Gambit Accepted: Holwell Defense
h932nut5ne	Blackmar-Diemer Gambit Accepted: Kaulich Defense
256u2lk9ect	Blackmar-Diemer Gambit Accepted: Pietrowsky Defense
galrnpgqp2	Blackmar-Diemer Gambit Accepted: Ritter Defense
29s0rhdhgt7	Blackmar-Diemer Gambit Accepted: Ryder Gambit
3sxgkpnr76	Blackmar-Diemer Gambit Accepted: Schlutter Defense
24hhhsgkzcj	Blackmar-Diemer Gambit Accepted: Teichmann Defense
1laufwdman0
xb9xga8jjz
195x3kc3gz5
2f2bfkv0o7u
2ctzse7doko	Blackmar-Diemer Gambit Accepted: Teichmann Defense, Ciesielski Variation
ryiruaqi8t	Blackmar-Diemer Gambit Accepted: Teichmann Defense, Classical Variation
1vv4wjahqgg	Blackmar-Diemer Gambit Accepted: Teichmann Defense, Seidel-Hall Attack
11wskyz8mjn	Blackmar-Diemer Gambit Accepted: Ziegler Defense
1i6jswpphd	Blackmar-Diemer Gambit Declined: Brombacher Countergambit
c3cj87fhlg	Blackmar-Diemer Gambit Declined: Elbert Countergambit
dkaxabov8d	Blackmar-Diemer Gambit Declined: Gedult Defense
1ewa8p2glkm	Blackmar-Diemer Gambit Declined: Lamb Defense
12g2ydv5vm6	Blackmar-Diemer Gambit Declined: Langeheinicke Defense
od9i9dw513	Blackmar-Diemer Gambit Declined: O'Kelly Defense
1sdx8xfwfvs	Blackmar-Diemer Gambit Declined: Vienna Defense
edl2w2g9bb	Blackmar-Diemer Gambit Declined: Weinsbach Defense
29h3gvu0vyw	Blackmar-Diemer Gambit Declined: Weinsbach Defense, Pfrang Gambit
19mi3vl9guf	Blackmar-Diemer Gambit: Blackmar Gambit
18zuvo2xuwn	Blackmar-Diemer Gambit: Diemer-Rosenberg Attack
11rv3t1v8l7	Blackmar-Diemer Gambit: Fritz Attack
18of2d0jipp	Blackmar-Diemer Gambit: Lemberger Countergambit
g5sy9au19y	Blackmar-Diemer Gambit: Lemberger Countergambit, Endgame Variation
1ek15yxe0ls	Blackmar-Diemer Gambit: Lemberger Countergambit, Lange Gambit
umduvxekni	Blackmar-Diemer Gambit: Lemberger Countergambit, Rasmussen Attack
1i5mrh71gnz	Blackmar-Diemer Gambit: Lemberger Countergambit, Sneiders Attack
1fx0uadubcu	Blackmar-Diemer Gambit: Lemberger Countergambit, Soller Attack
2ghfv6k1dip	Blackmar-Diemer Gambit: Netherlands Variation
kqptvmqewn	Blackmar-Diemer Gambit: Rasa-Studier Gambit
17ou5kb8ns3	Blackmar-Diemer Gambit: Reversed Albin Countergambit
o1cefuzi4p	Blackmar-Diemer Gambit: Zeller Defense
stq68l7bcl
8m1mzs2rse	Blackmar-Diemer Gambit: Zeller Defense, Soller Attack
uneqx2d4kc	Blackmar-Diemer Gambit: von Popiel Gambit
1x6eijbl8kx
23xotqflrn3
1hrn8iwn70x
1ply7pj9yj2
1u0v22to21k
1vbvrgqijjd
10cvu87brb6
233a03sxf5g	Blackmar-Diemer Gambit: von Popiel Gambit, Zilbermints Variation
28klkxrukkj	Queen's Pawn Game
dyhy2bope2	Queen's Pawn Game
7fa84xbrl3	Queen's Pawn Game: Accelerated London System
1v9tl58ggsc	Queen's Pawn Game: Accelerated London System, Steinitz Countergambit
1qa0d4kqck8	Queen's Pawn Game: Accelerated London System, Steinitz Countergambit Accepted
jzes36dg7w	Queen's Pawn Game: Accelerated London System, Steinitz Countergambit, Morris Countergambit
1m3c20zxqgk	Queen's Pawn Game: Accelerated London System, Steinitz Countergambit, Morris Countergambit Accepted
2bbfdyqmefm	Queen's Pawn Game: Chigorin Variation
1s9ad3mqye4	Queen's Pawn Game: Chigorin Variation
uq2k88wbpm	Queen's Pawn Game: Chigorin Variation, Alburt Defense
28lw9kj16d	Queen's Pawn Game: Chigorin Variation, Anti-Veresov
27gt01b111z
12u8bdfhas3	Queen's Pawn Game: Chigorin Variation, Fianchetto Defense
jjecwg41v0	Queen's Pawn Game: Chigorin Variation, Irish Gambit
2c17g8klygf	Queen's Pawn Game: Chigorin Variation, Shaviliuk Gambit
1l1rnebtthp	Queen's Pawn Game: Chigorin Variation, Shropshire Defense
23aur7rh586	Queen's Pawn Game: Hübsch Gambit
1d0d33wf7yj	Queen's Pawn Game: Levitsky Attack
22gtijfgyg7	Queen's Pawn Game: Levitsky Attack, Welling Variation
1mbi7skl508	Queen's Pawn Game: Mason Attack
20ggaz09whz	Queen's Pawn Game: Stonewall Attack
33qe7yxjny	Queen's Pawn Game: Zurich Gambit
1s8yvzq3bpk	Rapport-Jobava System
1dm4q5cewzc	Rapport-Jobava System
1bp1a7xgtoc	Rapport-Jobava System
21r5h4oitlw	Rapport-Jobava System, with e6
1g95b1gln8h	Richter-Veresov Attack
1frre50mgj7	Richter-Veresov Attack
2dhdl5j4ago	Richter-Veresov Attack: Boyce Defense
1fnuvwnxxx8
s31bl3p4mk
13ye0le9eow
9fhhwjl48
1nxez4p2rt1
34lhtb1jvs	Richter-Veresov Attack: Malich Gambit
1powg7x1pgu	Richter-Veresov Attack: Richter Variation
t8rj9xjuue
1vty5dsgfef	Richter-Veresov Attack: Two Knights System
2ezevjlp4xs	Richter-Veresov Attack: Two Knights System, Grünfeld Defense
20iy830lqaf	Richter-Veresov Attack: Veresov Variation
1b424378tf0	Queen's Pawn Game: Symmetrical Variation
swh3g4i06d	Queen's Pawn Game: London System
lxwx8tb4j1
1evdyhga4dk	Queen's Pawn Game: London System
1va3teq420y
14951poinag	London System: Poisoned Pawn Variation
dio0wjrfzg	Queen's Pawn Game: Zukertort Variation
tgp63rzzep
2evcmjjf38f
25v6z9l6lso
1c3rd8j7stb
1gwsdfwhszs	Queen's Gambit Declined: Baltic Defense, Pseudo-Slav
zhum3b3062	Queen's Pawn Game: Anti-Torre
1ztdhbx4vgy	Queen's Pawn Game: Krause Variation
i6valqphzc
2bfg45mq9m3
245u5ag1xqs	Queen's Pawn Game: Chandler Gambit
1rqw1whhxqt	Queen's Pawn Game: Chigorin Variation
1y2uj2cpxoi
d6s4svsyro
14b1oymcy3m
4d9h3pszzk
zf4dy3nf1w	Queen's Pawn Game: Levitsky Attack, Euwe Variation, Modern Line
27ykqsyzey2
fc37webhka	Queen's Pawn Game: London System
1uoxuecqhru
1xd6nstxzws	Queen's Pawn Game: London System
15p1l2qm1vj
w10bofwvbn
1fu58fkj330
2xbrlztpm1
6wugowdrmm
1kkkwkfl80n	Queen's Pawn Game: London System, Pterodactyl Variation
265xrdm285z
1hcsntjfvh6	Queen's Pawn Game: London System, with e6
29y8fbg7t1m	Queen's Pawn Game: London System, with e6
1d5muxe451l	Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan
21zbdjsxlef
120fnl5zujg
kus4h6cu1y	Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan
o73zi5yax5
24tbzd3rnas	Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan
1lr7vkewjb3
1p8bmi2nxtx	Queen's Pawn Game: Zilbermints Countergambit
1a8ro2bxpoc	Queen's Pawn Game: Torre Attack
lokwjl1zzk	Queen's Pawn Game: Torre Attack
1q9nfajck7m
281wsxkw10a	Queen's Pawn Game: Torre Attack
1h482mzt00z	Queen's Pawn Game: Torre Attack
hkwujq1ryv	Queen's Pawn Game: Torre Attack
2992ald2fcl	Queen's Pawn Game: Torre Attack
ptrveaim9k	Queen's Pawn Game: Torre Attack
2d720w3w7mp	Queen's Pawn Game: Torre Attack
cdce39slq0	Queen's Pawn Game: Torre Attack
s6ghxnxsmy
qpf30ik0n6	Queen's Pawn Game: Torre Attack
tzchpksbok
1iavspa10s9
2fpncz90mcu
1izwqt7frce
24suu57ccff	Queen's Pawn Game: Torre Attack
hm1ssnl1w4	Queen's Pawn Game: Torre Attack, Gossip Variation
23guj1qlliy	Queen's Pawn Game: Torre Attack, Grünfeld Variation
4jjqd0sfas	Queen's Pawn Game: Torre Attack, Grünfeld Variation
pjgkrlrmwb	Queen's Pawn Game: Colle System
sdxczo4t1i	Queen's Pawn Game: Colle System, Anti-Colle
53yblxo59c
19grefj9pyi
290yr0gucg1	Queen's Pawn Game: Colle System, Grünfeld Formation
1eyd3k12g6m	Queen's Pawn Game: Colle System
cnzn2xvhrt	Queen's Pawn Game: Colle System
2djf001l4kv	Queen's Pawn Game: Colle System
rw96h2q910
1orp8j209wm
pv7mxsd88h	Queen's Pawn Game: Colle System
aigufkx5zo	Queen's Pawn Game: Colle System
22b4y92rqq2	Queen's Pawn Game: Colle System
2a6spt1pj48
i0fx9f2s7b
1x7ak85mkvt
mdotixrav
n9lqplto52
1enfc0ixsth
283eokp42jc
260638qq4p2
1mtwn4udsp5
1ubzgbsymk4	Queen's Pawn Game: Colle System
1lludjjv61m
vtqqt5yzvm
d1e20erx4d
25zie7j1jq0	Queen's Pawn Game: Colle System, Traditional Colle
28ee0jmlaqy
2bew3gk4ebe
fusvxtjoab
1dk22058oig
twf4z56qb3	Queen's Pawn Game: Zukertort Variation
2dkvb6zj9k5	Rubinstein Opening
17wdb2w0xx4
26nf0jciu0t
24ahzjn6q8w
1x68zd3vdef
smjhejhizu	Rubinstein Opening: Bogoljubow Defense
1g48zvlufsr
1ld12o7i6f4
1gwijnako4n	Rubinstein Opening: Classical Defense
28d2wokdnh7
1lzykuav12c
iqqbtmw742
fhkcmwdx79
1zgqcogoao8
17x604rxzyv	Rubinstein Opening: Semi-Slav Defense
j4pdj8zm4c	Rubinstein Opening: Semi-Slav Defense
1uqyq5l5xhi	Rubinstein Opening: Semi-Slav Defense
1wz0gmcrpwk	Queen's Gambit
10wufueuqk7	Queen's Gambit Declined: Austrian Defense
2bbtm6gbkcb
1pda4mwh4kh	Queen's Gambit Declined: Austrian Attack, Salvio Countergambit
n05cf82322
1jtfy0rvv04	Queen's Gambit Declined: Austrian Defense, Gusev Countergambit
14dnfyvd1ba
42sn5kt7w1
aruuetpo0o
1naokv04tpa	Queen's Gambit Declined: Austrian Defense, Haberditz Variation
1265okop9ou	Queen's Gambit Declined: Baltic Defense
3mbyzz7okn
141clsmez4n
10ocfc71s47
guv4jforp2
240k8m2s9vj
77640zohl2	Queen's Gambit Declined: Baltic Defense, Argentinian Gambit
kj7e1ra9m7
2dprqm1e1y4
rklnxs9non	Queen's Gambit Declined: Baltic Defense, Pseudo-Chigorin
li4oz9okcl	Queen's Gambit Declined: Baltic Defense, Queen Attack
2ek514oxjk	Queen's Gambit Declined: Baltic Defense, Queen Attack Deferred
1w52de4fi62	Queen's Gambit Declined: Marshall Defense
2e2aj1w49ql
2aampx251m	Queen's Gambit Declined: Marshall Defense, Tan Gambit
7qebd3lq1	Queen's Gambit Declined: Zilbermints Gambit
1cgt3s52ge5	Queen's Gambit Declined: Chigorin Defense
10f68hkua5v	Queen's Gambit Declined: Chigorin Defense
1t6qwoga642	Queen's Gambit Declined: Chigorin Defense
1shuu91ga9w
2ab8gis2pia
ft1ov8qd03	Queen's Gambit Declined: Chigorin Defense
1qf06t2ews5	Queen's Gambit Declined: Chigorin Defense
ak3jj6vqga
1q6dwvrqw76	Queen's Gambit Declined: Chigorin Defense, Exchange Variation
1q2fa3wb669
jh1wqevsfd
1622wxtegwo
w5p3kl11bk
15fjrbl6ukq
owtqpn4lz5
v11ri6svsn
yyglfdxzdq
26shmrotj0	Queen's Gambit Declined: Chigorin Defense, Exchange Variation, Costa's Line
c7u08my3p3	Queen's Gambit Declined: Chigorin Defense, Janowski Variation
q3se3ao4ya
1sfisliqhgk	Queen's Gambit Declined: Chigorin Defense, Lazard Gambit
axq91pzprf	Queen's Gambit Declined: Chigorin Defense, Main Line
223pupr4m6o	Queen's Gambit Declined: Chigorin Defense, Main Line, Alekhine Variation
28oem4km91r	Queen's Gambit Declined: Chigorin Defense, Modern Gambit
1uf3xihmd3f	Queen's Gambit Declined: Chigorin Defense, Tartakower Gambit
1tsomu8tfar	Queen's Gambit Declined: Albin Countergambit
2wz6qre4qf
109e6nu2yot
um4rgh66i5	Queen's Gambit Declined: Albin Countergambit, Normal Line
23j5zsicxxe
1cva8fgjdwr	Queen's Gambit Declined: Albin Countergambit, Modern Line
2ayrl0gv4dq	Queen's Gambit Declined: Albin Countergambit, Balogh Variation
20zql457fjq	Queen's Gambit Declined: Albin Countergambit, Janowski Variation
1v5aydj381u
2f4b70x8t34
16flcrp4c1t
1xoylcwysn
nbjjwtbd3m
2fgr00edhp1
1nlyo2lzytg	Queen's Gambit Declined: Albin Countergambit, Krenosz Variation
1q6rydyvc8j
1seui76pkae
2987wtfcd2w
16tx64nvvdg	Queen's Gambit Declined: Albin Countergambit, Lasker Trap
1bnyvhuh73j	Queen's Gambit Declined: Albin Countergambit, Spassky Variation
1t9xm6d4g84	Queen's Gambit Declined: Albin Countergambit, Tartakower Defense
1hrjkdsmm44	Queen's Gambit Declined: Albin Countergambit, Fianchetto Variation
1yolhaisof5	Queen's Gambit Declined: Albin Countergambit, Fianchetto Variation, Be6 Line
1l3a9wyqiie	Queen's Gambit Declined: Albin Countergambit, Fianchetto Variation, Bf5 Line
17ls5rgugl1	Queen's Gambit Declined: Albin Countergambit, Fianchetto Variation, Bg4 Line
sq828qpq6w	Slav Defense
1evof91y80i	Slav Defense
z45ideq49w	Slav Defense
2avgliv5aco	Slav Defense: Diemer Gambit
gfjiybwepg	Slav Defense: Exchange Variation
p9t2lrdi2c
1dakywopjoc
wcodyppie4
jv2eydb6zy	Slav Defense: Exchange Variation, Boor Attack
16930ku8tik	Slav Defense: Slav Gambit, Alekhine Attack
39hpgiohie	Slav Defense: Winawer Countergambit
irxhc84tep	Slav Defense: Winawer Countergambit, Anti-Winawer Gambit
1i3d6uby2m8	Slav Defense: Modern Line
1xky7ckxsi5
ubsky3nufi	Slav Defense: Bonet Gambit
ziis30ftko	Slav Defense: Breyer Variation
lejd8dzryu
8ou0cke9gl
1x290ob5s8w
5a8ddj1dsp	Slav Defense: Modern Line
39g086i8ca
ytlvi8tmu3
lcyygt660r
212h6ukp533	Slav Defense: Modern Line
7d2x8xoe2v	Slav Defense: Quiet Variation
218tdsopm4q	Slav Defense: Quiet Variation, Pin Defense
16lhs7h00nn	Slav Defense: Quiet Variation, Schallopp Defense
1iwy4yjsvhq
1oiyk6slzq4
gb0ylzu4jb	Slav Defense: Exchange Variation, Schallopp Variation
1kw0b31t4oj
sy2e1bdq1x
4rnm2aooz5	Slav Defense: Quiet Variation, Amsterdam Variation
8u20m5vas1
9cqwp6fe9e
x7ja5kgccy
ugvmh3hr9h
cowk9chrzj	Slav Defense: Quiet Variation, Landau Variation
fmzidq6oc2
26qseycjkvj	Slav Defense: Quiet Variation, Schallopp Defense
plbh60fbnc
1g7wteav36o	Slav Defense: Exchange Variation
c82mt52pxx
62stn7eebv
1ewgimx1esd
kbetyy7oi6	Slav Defense: Exchange Variation, Symmetrical Line
k6g7pwj2dc
yquvlso4on
1r33yzh4wsu
vxmpb7wngy	Slav Defense: Exchange Variation, Trifunovic Variation
zplwfcnk9f	Slav Defense: Three Knights Variation
1tnimf6c6tk	Slav Defense: Two Knights Attack
adikfj0t4q	Slav Defense: Alekhine Variation
lhkzv1sxu9	Slav Defense: Chebanenko Variation
588nmeu0ce
1r6chrpsezd	Slav Defense: Chebanenko Variation
11hz8y4zwt0	Slav Defense: Chebanenko Variation, Advance System
55anazcvtt	Slav Defense: Geller Gambit
29bh49xmq3s
dh9x1ajkjf	Slav Defense: Geller Gambit
hzkp1arcej	Slav Defense: Schlechter Variation
xffd9rhkbl	Slav Defense: Süchting Variation
w2kxwnpdov	Slav Defense: Alapin Variation
9v36wwuj55	Slav Defense: Smyslov Variation
tl72gshor7	Slav Defense: Soultanbeieff Variation
sd9il6r4x3	Slav Defense: Steiner Variation
2djwizdx7cs	Slav Defense: Czech Variation
1b1k14fzukr	Slav Defense: Czech Variation, Bled Attack
1pudixjrtk1	Slav Defense: Czech Variation, Krause Attack
1zvazlgojyf
1dmqhq9lhz7
1pqjq7nu8nh
224abhtodm1
15ch9arsi11	Slav Defense: Czech Variation, Carlsbad Variation
1d0qsmwo675
d90ibudcdd
1c353dhdcmr
77u29pxce1
1ywmofjfhcj
10twficdrdx	Slav Defense: Czech Variation, Carlsbad Variation, Morozevich Variation
1982wk12isu
o2w20tzhvy	Slav Defense: Czech Variation, Krause Attack, Fazekas Gambit
22qhupfwiq6	Slav Defense: Czech Variation, Wiesbaden Variation
1ox2kt6votu
1llxp9msysr
b9ye004o2x	Slav Defense: Czech Variation, Wiesbaden Variation, Sharp Line
2cs7ldhg33n	Slav Defense: Czech Variation, Classical System
1fkfwnh2wca	Slav Defense: Czech Variation, Lasker Variation
1mqen946wfm
haj3mepecr
3vkiexpcbc
rcdpn3z4td	Slav Defense: Czech Variation, Dutch Variation
19atg8fd3ng
202n99bhjyz	Slav Defense: Czech Variation, Classical System, Main Line
1827f2fpzqd
2e1uofpqj3y	Slav Defense: Czech Variation, Dutch Variation, Sämisch Variation
1go64ktr5ym	Queen's Gambit Accepted
2aiawgguwhs	Queen's Gambit Accepted: Accelerated Mannheim Variation
1wmo7mwjboi	Queen's Gambit Accepted: Saduleto Variation
18x5obz4osz	Queen's Gambit Accepted: Central Variation, Alekhine System
ofe2n4g8ny	Queen's Gambit Accepted: Central Variation, Greco Variation
1uqgbd6qiuh	Queen's Gambit Accepted: Central Variation, McDonnell Defense
g4818ntafb	Queen's Gambit Accepted: Central Variation, McDonnell Defense, Somov Gambit
1g21ap2hnsg	Queen's Gambit Accepted: Central Variation, Modern Defense
22ojnn4c3jg	Queen's Gambit Accepted: Central Variation, Rubinstein Defense
1vz5zsxn89l
7f1v045k02	Queen's Gambit Accepted: Central Variation, Rubinstein Defense, Yefimov Gambit
aatotofdf6
syrua5g9ts
2m9h8czjt9	Queen's Gambit Accepted: Linares Variation
kpi74ug5yq	Queen's Gambit Accepted: Old Variation
amqz1uy30f
5fvcx9wley
1xbru5ce906
1qna6byryo8
1oap4o5lhyb
2b49z1qqzdw	Queen's Gambit Accepted: Old Variation, Billinger Gambit
1f5v1h9ir3l	Queen's Gambit Accepted: Old Variation, Christensen Gambit
antq2cvz17	Queen's Gambit Accepted: Old Variation, Korchnoi Gambit
omwkgzu9oh	Queen's Gambit Accepted: Old Variation, Novikov Gambit
g3xl9xm4kf	Queen's Gambit Accepted: Schwartz Defense
1g5jjkte8yh	Queen's Gambit Accepted: Normal Variation
18ni6wi4m8g	Queen's Gambit Accepted: Alekhine Defense
2aphd3kg76x	Queen's Gambit Accepted: Alekhine Defense, Borisenko-Furman Variation
16514xskk6z	Queen's Gambit Accepted: Godes Variation
1i7yay3xkp6	Queen's Gambit Accepted: Gunsberg Defense
1wqnmlex8z6	Queen's Gambit Accepted: Rosenthal Variation
2rai9lc36d	Queen's Gambit Accepted: Slav Gambit
feaozghfza
2ga2pr4h8yp
1p2vyz6r77i
yjcczgja4i
2ehfvzo4e0a	Queen's Gambit Accepted: Alekhine Defense, Alatortsev Variation
1nbtli3bq93	Queen's Gambit Accepted: Alekhine Defense, Haberditz Variation
8ai403ylmg	Queen's Gambit Accepted
26qzjy8khtj	Queen's Gambit Accepted: Mannheim Variation
61brvyjdz8
1t5jfk4bf47	Queen's Gambit Accepted: Mannheim Variation
ss56aga3rc
395o6exjg4	Queen's Gambit Accepted: Mannheim Variation
vokj848mw5	Queen's Gambit Declined
25m9ofuqzzf
2586tgx8dq7
2d7rzc47pe8	Queen's Gambit Declined: Three Knights Variation
1tv765vza2v	Queen's Gambit Declined: Three Knights, Vienna Variation
12yy90slxr6	Queen's Gambit Accepted
ld5gadub17	Queen's Gambit Accepted
nf87a037oc	Queen's Gambit Accepted: Showalter Variation
1kt4hdhr8i4
17wbfee5kfw	Queen's Gambit Accepted: Bogoljubow Defense
22fbhp9annr
73tos8c5eu
820p0v490a
j74jhwt2ey
291t2k9sy72
1o0uz3a4lme	Queen's Gambit Accepted: Gunsberg Defense, Prianishenmo Gambit
v6l4np23yr	Queen's Gambit Accepted: Normal Variation
mf5jfoapaw	Queen's Gambit Accepted: Janowski-Larsen Variation
1j7nl10zx6a	Queen's Gambit Accepted: Smyslov Variation
22m5wqdfhwr	Queen's Gambit Accepted: Winawer Defense
yzn8joueo3	Queen's Gambit Accepted: Normal Variation, Traditional System
1lsb0sg6jwp
2wvcpm4bo7	Queen's Gambit Accepted: Classical Defense
139p4vy2f3t	Queen's Gambit Accepted: Classical Defense, Normal Line
swid6ksghz	Queen's Gambit Accepted: Classical Defense, Steinitz Variation, Development Variation
348phbfc9i	Queen's Gambit Accepted: Classical Defense, Steinitz Variation, Exchange Variation
qvegtgr2gr
179sigfes0g
20baz624mj3
qoufiq666b
b8nwbqs08b
96pnhh97s3
vs01lg1klk
1czyhsakh7q
1f7lk3o6kk3	Queen's Gambit Accepted: Classical, Furman Variation
21zf8f70szh
7lylcq29na
19g6s6t4f7z	Queen's Gambit Accepted: Normal Variation, .. a6 Sideline
9wovmjub7p
5j5jkmyzbo
yo69o7vvf2	Queen's Gambit Accepted: Normal Variation, .. a6 Sideline
1slqy1voyrs
5f513c3290
bsssjb3h2r	Queen's Gambit Accepted: Normal Variation, Traditional System
28jnfuife1e	Queen's Gambit Accepted: Normal Variation, Traditional System
1hanmutp98d	Queen's Gambit Accepted: Normal Variation, Traditional System
1kbbfwxd7ar	Queen's Gambit Accepted: Classical Defense, Main Line
2f1t90r4pgl	Queen's Gambit Accepted: Classical Defense, Main Line
2ceug572cno	Queen's Gambit Accepted: Classical Defense, Main Line
14uplw9rulz	Queen's Gambit Accepted: Classical Defense, Rubinstein Variation
dlu6cneus9
1z9gyg97ehk
we161gyger
2bhwg0tyzi8	Queen's Gambit Accepted: Classical Defense, Rubinstein Variation
dky2zybzl9
2750311bbns
ssjh9cjr8g
h8k06ebkqy	Queen's Gambit Accepted: Classical Defense, Russian Gambit
1gwmzoctaeg
1flqdj40xhb	Queen's Gambit Accepted: Furman Variation
2g7v7m8ejsz	Queen's Gambit Accepted: Classical Defense, Alekhine System
gxt8cngzvo	Queen's Gambit Accepted: Classical Defense, Alekhine System
1bum2x857mb
z5zofky3sp
16bacrald2t
178vp0rnxuf
q7v8v5udu7
1gzqbzsz6o3
9tybcuq7fj
279m0vj20gz
1m65wqxscgl
wkp495jgna
1orfpi4a3h8
dyh6l12hnz	Queen's Gambit Accepted: Classical, Flohr Variation
egi0mnhq5e	Queen's Gambit Accepted: Classical Defense, Alekhine System, Main Line
hkcwncdvoo	Queen's Gambit Accepted: Classical Defense, Alekhine System, Main Line
1xpg5gu2k31
13p2pgy3y7y
1v94aqm4p74
1250v67pgfm	Queen's Gambit Accepted: Classical Defense, Alekhine System, Smyslov Variation
3abodb8pyo
1enc93t7y5i
fnkbh5mmow
kyinkym1ma
14q7tnp3i3w	Queen's Gambit Declined
31an53rnhd	Queen's Gambit Declined: Traditional Variation
4vxoihw6gl	Queen's Gambit Declined: Capablanca Variation
goanhz2nha
1950x29554c
p69o3nxnin
51q1rvegrb	Queen's Gambit Declined: Capablanca Variation
1j36196cxnj
1wvx819e51	Semi-Slav Defense: Quiet Variation
daegedn3u	Semi-Slav Defense: Quiet Variation
etar15kop9
15ptyf27uz1	Queen's Gambit Declined: Semmering Variation
ri4idh8wfy
cif616i6s3	Queen's Gambit Declined: Spielmann Variation
1yid9fv7pjw
23ls4xus8vj
eqmn8ora4p	Queen's Gambit Declined: Stonewall Variation
ndcnfdcqfk	Queen's Gambit Declined: Tarrasch Defense, Pseudo-Tarrasch
xlo7a2pbdy
1bq8bmg2lxs
1xfboz28ra1	Queen's Gambit Declined: Tarrasch Defense, Pseudo-Tarrasch Bishop Attack
kxfzis6axu
173j35fj53
1ha70fl821u
2e64nuff9ps	Queen's Gambit Declined: Traditional Variation
23myh19z61d	Queen's Gambit Declined: Vienna Variation
2bzxd92kw6i	Queen's Gambit Declined: Alapin Variation
2d68dpi8zk8	Queen's Gambit Declined: Queen's Knight Variation
j55lqw49v7	Queen's Gambit Declined: Charousek Variation
104r2p1ems2
1swxw5yd9ak
1otyaefmuo1	Queen's Gambit Declined: Charousek Variation, Miladinovic Gambit
1q3vzp5rpdg	Queen's Gambit Declined: Janowski Variation
wc5lds1t9f	Semi-Slav Defense: Accelerated Move Order
b7dw8ts5iz
ipwu32wq60	Semi-Slav Defense: Noteboom Variation
44g9rbye93
igj2ftmelq
o2jl5v6xpf
njvnd92c9h
1ynwhq4b3tc
isjz8fwewi	Queen's Gambit Declined: Semi-Slav, Abrahams Variation
15hpsfcrnnu	Queen's Gambit Declined: Semi-Slav, Junge Variation
16ry6d8slzz
2bkauwqfj6x
18umg7lu2fj
12epw9x0n30	Queen's Gambit Declined: Semi-Slav, Koomen Variation
1v5l1tvdx8g
1ft7ft2zkkg	Semi-Slav Defense: Anti-Noteboom, Stonewall Variation
11g1oskgu14	Semi-Slav Defense: Anti-Noteboom, Stonewall Variation, Portisch Gambit
72vu8bzvk6	Semi-Slav Defense: Marshall Gambit
ox6vx1da13
1wdmlcg4uq1	Semi-Slav Defense: Gunderam Gambit
vnty10869
14cew8ibjhv
1od3vl67wl2	Semi-Slav Defense: Marshall Gambit, Forgotten Variation
12kwgve40jh	Semi-Slav Defense: Marshall Gambit, Main Line
299995kh1ou
27ddv10havg
1on7i1xikog
11aoqcn28yb
hxvm8hapz5
1rog1555bhv
19c08f0vnk	Semi-Slav Defense: Marshall Gambit, Tolush Variation
1xkwqmr28nl
1uy7cy1kzl3
1yj00qxx0bt
1q4f0zakzhv
19ss7n8hv5r	Semi-Slav Defense: Noteboom Variation, Abrahams Variation
5fpkim81qj	Semi-Slav Defense: Noteboom Variation, Anti-Noteboom Gambit
256hjg3li2k	Semi-Slav Defense: Noteboom Variation, Anti-Noteboom Variation
onhf5lnh5r	Semi-Slav Defense: Noteboom Variation, Anti-Noteboom Variation, Belyavsky Line
qlxvr37k46	Tarrasch Defense
17blqfd5epp
27hyrd0cil9	Queen's Gambit Declined: Tarrasch Defense
17cm8623je4	Tarrasch Defense: Two Knights Variation
4rv2ean4dr
mabxh0na2b
21txwapap8q	Queen's Gambit Declined: Tarrasch Defense
14167w4c0r3
1b8v27e0dai	Queen's Gambit Declined: Tarrasch Defense
18a63hnevpv
1zzjff6a9i6
1cw2946j8ci
a5qwc87t1o
1buvnsw42qp
5h0heo0iii
1q6hpbdkhih	Queen's Gambit Declined: Tarrasch Defense
25b57zx94nb
74mg2x24on
12mqd5ajsc7
v8zbdn7zc2	Tarrasch Defense: Grünfeld Gambit
710c4peb4	Tarrasch Defense: Marshall Gambit
1u4nv0cnayc	Tarrasch Defense: Schara Gambit
p19k6t3o08
24s5zcyrzoe
8z3jj53lkl
21wgz830ysg	Tarrasch Defense: Symmetrical Variation
n82xxlw95j
1qo5jrruz1
g1bs7t7tan
cehk8isa0x
16rzray43yy
1e0njsjsg94	Tarrasch Defense: Symmetrical Variation
2fvhmjldwgl
1ez9vyej8zw
n72lyawvy2
1p5nyqqewsu	Tarrasch Defense: Tarrasch Gambit
xit3oh6drb
1nat3u0g3q
q3be6lfdu5
ajpjylox87
1ayh00jgrg7
j9oqqekt24	Tarrasch Defense: von Hennig Gambit
mtritm932c	Tarrasch Defense: Rubinstein System
3wrsw3mz4i	Tarrasch Defense: Prague Variation
23iddq6furb
f30h0ppxey
x8kdcjstub
1yngve89xm5	Tarrasch Defense: Dubov Tarrasch
8bt58zx98y	Tarrasch Defense: Swedish Variation
147nfyzz21m	Tarrasch Defense: Swedish Variation, Central Break
1ba0kwva2r3	Tarrasch Defense: Wagner Variation
d554z3lbkf
zooinp93id
o6pgb4hzyb
1qgsp469kul
2fmxfawt9yw
lse51q1g2h
m4k6wxpi0l
1b42mectpdi	Tarrasch Defense: Classical Variation
1cri63r34xy	Tarrasch Defense: Classical Variation, Carlsbad Variation
29y4hluuvob	Tarrasch Defense: Classical Variation, Endgame Variation
xfplqvl1b0
s81d8zqd02	Queen's Gambit Declined: Tarrasch Defense, Stoltz Variation
q7ye8uw1pr	Tarrasch Defense: Prague Variation, Main Line
bg253nh75s	Tarrasch Defense: Classical Variation, Advance Variation
2aja4ih6pe5
17nexbcfa8j
f6e1qq4n6z	Queen's Gambit Declined: Semi-Tarrasch Defense
19tit9oy4jh	Queen's Gambit Declined: Semi-Tarrasch Defense
2r0krni2x5
17mumigvt18
1pppb54nvy6	Tarrasch Defense: Classical Variation, Bogoljubow Variation
1x5qlfumdnv
11h43ro1tki
19lin36fepd
26iy3nfas0f
1d55j8cd75n	Tarrasch Defense: Classical Variation, Main Line
13gzb3ulstu
18yrnj9uebd	Tarrasch Defense: Classical Variation, Chandler Variation
26bvwhwtyx2
1pyra59tuob	Tarrasch Defense: Classical Variation, Classical Tarrasch Gambit
wbmbuxe071	Tarrasch Defense: Classical Variation, Petursson Variation
n4uu0ctedh
1bgbncpv45t	Tarrasch Defense: Classical Variation, Réti Variation
21h00nmeepp	Tarrasch Defense: Classical Variation, Spassky Variation
5j2fyn6mso	Queen's Gambit Declined: Normal Defense
k3svdghq0l	Queen's Gambit Declined: Exchange Variation
cv2rfrfhwh
163vb5s9191
168r2kgjth9
1xyhe5ilftc
1l08k2ap20k	Queen's Gambit Declined: Exchange Variation
2fd95lmn1j1
4wz97tr3h1
klg122o6ie
q0cnb21njc
1io62jhohrh
b3ujfwl8u5
ecsju4rjm9
110lablw8uy	Queen's Gambit Declined: Exchange Variation
222y8w04frp
tu5cfasfh7
nro3w92auz
a6h5kg73ar
9g9oh6ah0s	Queen's Gambit Declined: Exchange Variation
j3eai0ns3q
209cff6zot3	Queen's Gambit Declined: Exchange Variation, Positional Variation
23pve3ebvw
vvm93vte15
2foldtrvbl1
1bshuwrobwm
ljkodjghkj	Queen's Gambit Declined: Exchange Variation, Carlsen Variation
p88y2wyk47
2f69yvzptld
rjdu02qxal
77ow6mpnsg
1xrmzmxli3v
elj5frdz7i
11m0cndplyd
3pivnz1kvo	Queen's Gambit Declined: Exchange Variation, Chameleon Variation
jubhx4jusg	Queen's Gambit Declined: Exchange Variation, Positional Variation
1s1wy46tvjs
ga0h87rz5a	Queen's Gambit Declined: Exchange Variation, Positional Variation
et2yfpc368	Queen's Gambit Declined: Barmen Variation
27ur2364k7r
26eogl6qdq6
1gslegx1bbl
29wgl3l0kyu
2cofk1hzv3h
20yxwa95h4o	Queen's Gambit Declined: Exchange Variation, Positional Variation
1ae6kt6r2zp	Queen's Gambit Declined: Exchange Variation, Sämisch Variation
eaptu2fivk	Queen's Gambit Declined: Harrwitz Attack
25uk5u59l4w	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
2d69fzla3ji
22jfmnqmm5e
12f8dmmhy0k
dmunb82wlz	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
calbl1n15l
jbe6sowno7	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
cxtgjigbry
skwc79pso9	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
brdyxcbl6o	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
1ief5akscnf
nmfbgn457b
2eupgyx9gro	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
ku2z1mw0sy
ovd5yc2f9s	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
2cun7m5b7a8
22rr639hz73
1w339lbu9ix
2a2tyigumim
2c7gw0uozjh
1l3k9s42lbm
1qfm1sxa59i	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
1au1jl1ixmi	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
yphn408hx9
h2vwoe78sj
1igu7rdnfs6
x1wakrwbm9	Queen's Gambit Declined: Exchange Variation, Reshevsky Variation
1pu5aulzby6
1mmrncdmv7w	Queen's Gambit Declined: Harrwitz Attack
2gm3k5jvqd6
4kosflk4cv
1eryuijiibo
bofmqllfit
1rms91jjyed	Queen's Gambit Declined: Harrwitz Attack, Main Line
2fizbq67jzq
10dca396bjc
w6accldkq5
bgl87kareb
1fs08d2ca5r	Queen's Gambit Declined: Harrwitz Attack
ejg5w4pp9r
blu60fbqwi
8bomzffpop	Queen's Gambit Declined: Harrwitz Attack
145cznka7im
40q7vm83cc	Queen's Gambit Declined: Harrwitz Attack, Fianchetto Defense
dhrsc9gn36	Queen's Gambit Declined: Harrwitz Attack, Orthodox Defense
na5i9hyb2b	Queen's Gambit Declined: Harrwitz Attack, Two Knights Defense
knjvvfww0m	Queen's Gambit Declined: Harrwitz Attack, Two Knights Defense, Blockade Line
1p9igxi7a96
1f95xww6m6p
uzrwgfo6vc
21x2aasvxx	Queen's Gambit Declined: Knight Defense, Alekhine Gambit
20jgpn1rx96	Queen's Gambit Declined
1eeexxcfmks
1qkniog5jge	Queen's Gambit Declined: Miles Variation
lh8spn9zio
xkpeq8byy7	Queen's Gambit Declined: Three Knights Variation
1ek3sw0wfej	Queen's Gambit Declined: Vienna Variation, Quiet Variation
4woj3rph01	Queen's Gambit Declined: Ragozin Defense
2gb735gey9b	Queen's Gambit Declined: Ragozin Defense, Alekhine Variation
1xtx25c4y7x
wt2pijwjtx
1uwb48mb3qx
f1pnp0u5o4	Queen's Gambit Declined: Westphalian Variation
qq6dg7zb5p	Queen's Gambit Declined: Ragozin Defense, Vienna Variation
abhjavaujh
1wyusc0kdr9
1av8d4ck2yl
2dsccu5ozmd	Queen's Gambit Declined: Semi-Tarrasch Defense
1p6oc8fnz8i	Queen's Gambit Declined: Semi-Tarrasch Defense, with e3
27exv2c23w5
223waqy1qbm
1jbgjj56vx0	Queen's Gambit Declined: Semi-Tarrasch Defense, Symmetrical Variation
1v5g1nmwm3o
1pxqrlz76qp
1wbersclswj
wgi1ydegzn
asl89e94d5	Queen's Gambit Declined: Semi-Tarrasch Defense, Levenfish Variation
1k0z1kwpw5c	Queen's Gambit Declined: Semi-Tarrasch Defense, Pillsbury Variation
wk32agqyhl
25cegmjq1ab
27edywqcgzj
ybq9012bbc	Queen's Gambit Declined: Semi-Tarrasch Defense
2aperw0efne
29svcjwcozt	Queen's Gambit Declined: Semi-Tarrasch Defense
2cgcr4ianyp
6qqy79v42x	Queen's Gambit Declined: Semi-Tarrasch Defense
1q4en27y8hz
1nu7v6fp1i7
1acf6ttqq1w
1bd8c1tmffi
1894rqgr09b
26a4a3sfp5p	Queen's Gambit Declined: Semi-Tarrasch Defense, Endgame Variation
5y80a17daw	Queen's Gambit Declined: Semi-Tarrasch Defense, Exchange Variation
1kr1pbajpyg
2b727dbq3pq	Queen's Gambit Declined: Semi-Tarrasch Defense, Exchange Variation
236ub67lo0y
1u3pc321fzv
zzj7ytigk8
1j2ewfzeyp8
st2ybn6kij
1yv8fc1967t
279y67q8r71
1qr7384ktza	Queen's Gambit Declined: Semi-Tarrasch Defense, Kmoch Variation
13wcbkjrzcx	Queen's Gambit Declined: Semi-Tarrasch Defense, Pillsbury Variation
wc0kh5ryaq
1ywhtwz7cv9
110xi3het7s
18w9vyw9qeg
bh4ag407wp
1d5k931i4gb	Queen's Gambit Declined: Semi-Tarrasch Defense, San Sebastian Variation
28qgz2e8om4
rjgxqh06ii	Queen's Gambit Declined: Semi-Tarrasch Defense, Main Line
k1wxgx22ag	Semi-Slav Defense
1gcdkd5ynus
2atldzspam2
sezd9ptnrw	Semi-Slav Defense: Anti-Moscow Gambit
241wqukg3zl
22sis1byeym	Semi-Slav Defense: Moscow Variation
1noh6ke52lt	Semi-Slav Defense: Hastings Variation
aa273mj890	Semi-Slav Defense Accepted
14ce8sgfxzk	Semi-Slav Defense: Botvinnik Variation
umdr6y2j18
wusmu8z0bk
1it8hkw40gh
yv165vg0v
29jc8ttk6ns
29314aspci5	Semi-Slav Defense: Botvinnik Variation
fgrn0s3sxt	Semi-Slav Defense: Botvinnik Variation, Alatortsev System
2c2uwe25hph
2gkgaut8anm
hxn4cx916t	Semi-Slav Defense: Botvinnik Variation, Ekstrom Variation
24c2ijy4ui8
zali3d26gc
lwnr5ci8ps
1bffr85zw06	Semi-Slav Defense: Botvinnik Variation, Lilienthal Variation
1o7ruzpki41	Semi-Slav Defense: Botvinnik Variation, Szabo Variation
2futf94xy44
2a28xv0h6vw
1iook8uox58
nfrgtgbn06	Semi-Slav Defense: Main Line
2g6ixfr5neb	Semi-Slav Defense: Accelerated Meran Variation
xhduz4twjy	Semi-Slav Defense: Normal Variation
280272rinu5
1xump7jlggm
2a22gz1zht
12zilqm04lv
1istzjb1wpx
i8xde1rqw7	Semi-Slav Defense: Normal Variation
pi2dcmto0u
h285aa0upn
1pwn6preqw9
25hp3ltmqcc	Semi-Slav Defense: Normal Variation
mmlmnifa3o	Semi-Slav Defense: Rubinstein System
fwztr2m98i	Semi-Slav Defense: Stoltz Variation
28o8rtz5ca0
x3aoqflk1k	Semi-Slav Defense: Stoltz Variation
23zdg1uclnw	Semi-Slav Defense: Stoltz Variation
1zbuewqk6pv
1puwl5n8e7	Semi-Slav Defense: Stoltz Variation
25oi8xu1rtu
27vrfxfhguk	Semi-Slav Defense: Stoltz Variation
nzzc3uakbg	Semi-Slav Defense: Stoltz Variation, Center Variation
1lnwe78251t
nc6ov4k2bo
zbtygwsurw
28ekjaszbmj
znb0ihlch9
ox874uo9i	Semi-Slav Defense: Stoltz Variation, Center Variation, Mikhalchishin Line
1cfag9kshjb	Semi-Slav Defense: Stoltz Variation, Shabalov Attack
hbm10u8f7o
1z07kg7eslp
ykrtu305x5	Semi-Slav Defense: Stonewall Defense
1cdjeri886i	Semi-Slav Defense: Main Line
5j1f098df4	Semi-Slav Defense: Bogoljubow Variation
19erdy7p3wc	Semi-Slav Defense: Chigorin Defense
jyg5otdisl	Semi-Slav Defense: Chigorin Defense
kmi0lt0897	Semi-Slav Defense: Chigorin Defense
qj4t6gzk2n	Semi-Slav Defense: Chigorin Defense
1s7hrfbikq
1k2yjpa4oyc	Semi-Slav Defense: Chigorin Defense
1fc76c3paz5
1kwtuu1yb7w	Semi-Slav Defense: Chigorin Defense
1acl3quzssc
1z7qiacg98y
142rrpgf6u3
12klxgi49vt
nqgz9p98dn
l0qb9g4abc
27blh6046p7
163xq51rrds
uhv3mw8yoj
1h0ws8quyk9
17bd5y8xjs7	Semi-Slav Defense: Chigorin Defense
2akz06nzq0t
25t78f0652e	Semi-Slav Defense: Semi-Meran Variation
t7i6kf71nz	Semi-Slav Defense: Meran Variation
2ei6dtf43xt
287gwkqrrbq
fvh0uq9nft
26xw7xaffaj
8cxrqis2od	Semi-Slav Defense: Chigorin Defense
1exmhr2a7kw
1cn9dfie3l
lj4thr4x5a
4nvl5rfdnd	Semi-Slav Defense: Main Line
1qh04kfpx2y	Semi-Slav Defense: Romih Variation
hbrmmlpbpz	Semi-Slav Defense: Meran Variation, Lundin Variation
trcgdptrd4	Semi-Slav Defense: Meran Variation, Wade Variation
1u8e1miykma
1i5ia47kpm9
1gqogarlihq
1d3waqpl7a8
1k8zgeubevi
j9x53p0s2k	Semi-Slav Defense: Meran Variation, Wade Variation, Larsen Variation
2gcoddq5v0v
2941vmoi6ro
1q02bylcwvz	Semi-Slav Defense: Meran Variation, Wade Variation, Kaidanov Gambit
1mpxokndark	Semi-Slav Defense: Meran Variation
1zvzx47oe3q
r3x7b8xcch	Semi-Slav Defense: Meran Variation
1ypjo5z711j
14o2uqj3wmq
bn31u48ztk
1qxelr2kf40
1vxfvklruwk
25qxzl3ox92
1jqp2ycgmbr
lblx4n95xn
2bafg0o3lzl	Semi-Slav Defense: Meran Variation
29ezekhzf0r	Semi-Slav Defense: Meran Variation
14ai70xj55w	Semi-Slav Defense: Meran Variation
8p42rdpk48	Semi-Slav Defense: Meran Variation, Old Variation
116pbmd4jag	Semi-Slav Defense: Meran Variation, Pirc Variation
sbnh25i5ou	Semi-Slav Defense: Meran Variation, Reynolds' Variation
2y0fqm8h3b
sp4z0xzwjb	Semi-Slav Defense: Meran Variation, Blumenfeld Variation
siyzj03z9c	Semi-Slav Defense: Meran Variation, Rabinovich Variation
5utu91sha	Semi-Slav Defense: Meran Variation, Sozin Variation
cols4td9cm
1otbnnak8bx
wxxbbi9qwk	Semi-Slav Defense: Meran Variation, Sozin Variation
18m5fvmjfh8
2bku1sh0ond
1gdgtby1mt1
urmtka2fzy	Semi-Slav Defense: Meran Variation, Rellstab Attack
1rbg61hg7ig	Semi-Slav Defense: Meran Variation, Stahlberg Variation
1s4wa1eih3x	Queen's Gambit Declined: Modern Variation
1yjzra10fzd	Queen's Gambit Declined: Been-Koomen Variation
2a6epsi8i06	Queen's Gambit Declined: Pseudo-Tarrasch Variation
1i2mxuvvemh	Queen's Gambit Declined: Pseudo-Tarrasch Variation, Canal Variation
20kj3gbqsjs
pmbfie091y	Queen's Gambit Declined: Pseudo-Tarrasch Variation, Primitive Pillsbury Variation
2eg52t7d4rg
2dd5ir5qksa
1stliipvpu2
ewp9m30exx
8ro98bd4v1	Queen's Gambit Declined: Semi-Tarrasch Defense, Krause Variation
equp21a4tj	Queen's Gambit Declined: Modern Variation, Knight Defense
8fpnroveuo
zne1m4jxsc	Queen's Gambit Declined: Alekhine Variation
20ervx4hfin	Queen's Gambit Declined: Modern Variation, Knight Defense
19wivjga2qg	Queen's Gambit Declined: Modern Variation, Knight Defense
1bi0cfi0vgj	Queen's Gambit Declined: Capablanca Variation, Anti-Cambridge Springs Variation
92oh4rxfqa	Queen's Gambit Declined: Manhattan Variation
jbpygywppp
1cp8zx0zza
25lf0i4ozwt	Queen's Gambit Declined: Rochlin Variation
1vg4f6qrss2	Queen's Gambit Declined
1gs55cdp414	Queen's Gambit Declined: Cambridge Springs Defense
hmlq1nzvkd	Queen's Gambit Declined: Cambridge Springs Defense
om63xcr74m
5ewkrqmakn
29smzzbsk01	Queen's Gambit Declined: Cambridge Springs Defense, Bogoljubow Variation
3pyholmzmx
xb5qfj23ki	Queen's Gambit Declined: Cambridge Springs Defense, Argentine Variation
gsyk3yz4ji	Queen's Gambit Declined: Cambridge Springs Defense, Capablanca Variation
29cql3io0v1	Queen's Gambit Declined: Cambridge Springs Defense, Rubinstein Variation
276fbr3lcza	Queen's Gambit Declined: Cambridge Springs Defense, Yugoslav Variation
sg1o3y2pu8	Queen's Gambit Declined
pegfu1dkjb
1twscny3gp
1o4iq8silx3
1htxvl6xgxh	Queen's Gambit Declined
1ui6vs1ipdu	Queen's Gambit Declined
1r3ej10n8he	Queen's Gambit Declined
1odu5w5zi8n
1ktyh8yx7k8
11kis3ckluu
2fbz7flytmk	Queen's Gambit Declined
1o4xo5ic1xe
1zkjuqr62e4	Queen's Gambit Declined: Lasker Defense
20cjj7xjj03	Queen's Gambit Declined: Modern Variation, Heral Variation
14ryu5l9ffx
hb7oxud3bq
g3ehevt57z
1ir568jhjhh
954185we30	Queen's Gambit Declined: Uhlmann Variation
1qywayan8h0
1ujwqnf5431	Queen's Gambit Declined: Neo-Orthodox Variation
fmpyynm4er	Queen's Gambit Declined: Modern Variation, Normal Line
1ugyljpgw8r	Queen's Gambit Declined: Neo-Orthodox Variation
15cfmcrsk9s	Queen's Gambit Declined: Anti-Tartakower Variation
2er8hycuw9w
16z30u94dwo
1mzzhk0a0p5
2738pa5gswe
2fa3m14yttn
48g7qhd3ab
2b6nq6z8p9v
1ju5fw0f1nh
6bp02avgt3
1wt0kpsgip4
1ucqxcnmpuy	Queen's Gambit Declined: Anti-Tartakower Variation, Petrosian Variation
cr9t75lszu	Queen's Gambit Declined: Neo-Orthodox Variation, Main Line
15zt6oj75st	Queen's Indian Defense
1u3byye98a3	Queen's Indian Defense: Kasparov Variation
24u3ip9s69c
jv7m89kui7
15fm0cavgci
20jpsts9pnh
pet1vae1yt
mfevwc18x7
1k8gmpm3g46
1lxottrz2s0
hsm4bvqeze
23xg846s371	Queen's Gambit Declined: Pillsbury Attack
d53vtyi9la
2atz31clril
1jqdj3wa7tv	Queen's Gambit Declined
1nmwu3olqjw	Queen's Gambit Declined: Lasker Defense
gsee02r3z	Queen's Gambit Declined: Lasker Defense
1cxtfn8q1t4
1xzv4171kee
5mu9p4oaew	Queen's Gambit Declined: Lasker Defense, Teichmann Variation
1yv3ahc4fwn
15i9unru51h
17hyw9zmxra
28de9665gor
jn3ixkzpod
1oluumneu61
oe19rpjkz9
8kzyux9b72
1e1bdpw7ew	Queen's Gambit Declined: Lasker Defense, Russian Variation
22nk5yo8gw4
2a7t7l8hoqt
18ufgpzmwko
20f26juc4uv
21576v04i20
147d78wggfi	Queen's Gambit Declined: Lasker Defense, Main Line
2bwh05j3trz
gjsx986clw
ppgay2quxt	Queen's Gambit Declined: Lasker Defense, Bernstein Variation
to8j9128vh
je5qiu0x5r
ihygy4z1be	Queen's Gambit Declined: Lasker Defense, Bernstein Variation, Mar del Plata Gambit
140fpvzq1wr	Queen's Gambit Declined: Tartakower Defense
5xfpe2m8e9
2d4e8vqyssz	Queen's Gambit Declined: Tartakower Defense, Exchange Variation
1w2nkjek228	Queen's Gambit Declined: Tartakower Defense, Makogonov Exchange Variation
fditbf7c2q
1sk84s7fdvs
qc89igezz1
1blwy2c4rnk
lcmig8px4n
2acc6tt6md0	Queen's Gambit Declined: Tartakower Defense
bipfggw8id	Queen's Gambit Declined: Orthodox Defense
fl6626h99h	Queen's Gambit Declined: Orthodox Defense, Botvinnik Variation
1wkgvbyyr82	Queen's Gambit Declined: Orthodox Defense, Botvinnik Variation
25oybffm4f7	Queen's Gambit Declined: Orthodox Defense, Rauzer Variation
tkfank0x75	Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation
169p1978y4n	Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation
4qepf6wmh0	Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation
j0al86d4h9	Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation
286xv8f04l0
241q51tcpxx
mzmfzchy93
1o1vv166qfu
1je66su983h	Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation
10m605po4xm
22bh64megyf	Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation
2c4df8vow0r	Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation, Flohr Line
1wtl1x5ro73	Queen's Gambit Declined: Orthodox Defense, Main Line
1c6g9l06wmq
2ptqq6hjvr
3ws6mn414j
bh0nq0l8xu	Queen's Gambit Declined: Orthodox Defense, Capablanca Variation
66vqbjobw	Queen's Gambit Declined: Orthodox Defense, Henneberger Variation
1n4rw85fbj0	Queen's Gambit Declined: Orthodox Defense, Henneberger Variation
zlipvugl7w	Queen's Gambit Declined: Orthodox Defense, Henneberger Variation
x38daszu2f	Queen's Gambit Declined: Orthodox Defense, Henneberger Variation
q9skyysmpn	Queen's Gambit Declined: Orthodox Defense, Main Line
xrj1nghtgk
jjgurv96qv
26i0nhowb5j
196ltw8m8f1
a4hhtfjtz5	Queen's Gambit Declined: Orthodox Defense, Main Line
hhffdbhdbe	Queen's Gambit Declined: Orthodox Defense, Pillsbury Variation
2crmn22ziiw	Queen's Gambit Declined: Orthodox Defense, Swiss, Carlsbad Variation
wudsnn8z31
kwz1l04wta
bc7a31jw5q	Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack
nu91npvljn	Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack
yyufjbjxy1	Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack
27t9voiiyul	Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack
1t69eygcgdc	Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack
29krp57xyk2
vfeanziu0r	Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack
1mny3l3db8w	Queen's Gambit Declined: Orthodox Defense, Bd3 Line
1yreh51y6i4
zax080g4uw	Queen's Gambit Declined: Orthodox Defense, Bd3 Line
15ikopxubs1
1pdimja0e69
1et4a3dbyqa
k91dez90er
18u6uvewsg3
1riie32x0j6	Queen's Gambit Declined: Orthodox Defense, Fianchetto Variation
15het135lx2	Queen's Gambit Declined: Orthodox Defense, Capablanca System
rgbn0fpxw2
1zadti5l72b	Queen's Gambit Declined: Orthodox Defense, Bd3 Line
2vku3m8ts2	Queen's Gambit Declined: Orthodox Defense, Alekhine Variation
2gwgcmrjuy	Queen's Gambit Declined: Orthodox Defense, Janowski Variation
6jvdznegfr	Queen's Gambit Declined: Orthodox Defense, Main Line
1jzw2ftt6wa
3ud6hywxt2
srjlzohxgr	Queen's Gambit Declined: Orthodox Defense, Classical Variation
26km7izlud1	Queen's Gambit Declined: Orthodox Defense, Classical Variation
1h0ztrevkez	Queen's Gambit Declined: Orthodox Defense, Classical Variation
t1owz6tmpa
d17qoys42s
1r77x414t3q
q0mx60prdi	Queen's Gambit Declined: Orthodox Defense, Classical Variation
145ye7c6i8r	Neo-Grünfeld Defense: Goglidze Attack
1togddwk6g1	King's Indian Defense: Normal Variation, King's Knight Variation
1artpqvd7m	Neo-Grünfeld Defense: with Nf3
1nnjy1tahqh	King's Indian Defense: Fianchetto Variation, Immediate Fianchetto
b20pwye4uq	Neo-Grünfeld Defense: with g3
hr5jsimln
7ur9pjhwzt
1g1kbfj4gaw	Grünfeld Defense: Counterthrust Variation
1hsd1bkry44
1bl3tq2wvt0	Neo-Grünfeld Defense: Exchange Variation
1ndq4r1wis
13cimtmbs8g
2fuvps2pct2
h1rv5z36gv	Neo-Grünfeld Defense: Exchange Variation
k9sxwvq2ce
aqjye8gv26
hlmvlms0jm
lxwbixgz80	Neo-Grünfeld Defense: with g3
1t2vv1n1wpz	Neo-Grünfeld Defense: with g3
1jw2o3ohuva
2fk04upa6pj	King's Indian Defense: Fianchetto Variation
exwkqbt4z6
fq5gnabqy
1yrcxkk838e
1yr9xd9qg6i
2bq36mghr08
17ojcqkgdz8	Neo-Grünfeld Defense: Delayed Exchange Variation
yrlqj0awyz
22wfpt2f5b5
1b5dojwcuoc
11ndkpha9id
1zpj8biolmm
cj466e84ek
1lvmuhk541k
k6epyr4ot3
22yfmgmyc4x	Neo-Grünfeld Defense: Delayed Exchange Variation
1esk3ukudlt
yth9bqcsh2	Neo-Grünfeld Defense: Delayed Exchange Variation
24lj4t9rafi	Neo-Grünfeld Defense: Delayed Exchange Variation
1wdxaba9cei
23rq8undzx7
ckpuxrzhr7
1cgr15l2j7b
2a9ye41z8jk
1phjse677z7	Neo-Grünfeld Defense: Classical Variation
hzo7e1hjrh	Neo-Grünfeld Defense: Classical Variation, Modern Defense
1whrdewq658	Neo-Grünfeld Defense: Classical Variation, Polgar Variation
c2zrdaunl2
nmy5uq8dqq
wv8vqb15ke	Neo-Grünfeld Defense: Classical Variation, Original Defense
1it1g7bfz6n
2cha0s241hm	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
p5kz13medv
5yxhci6ljg	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
rpcz1b3t1a	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
1auf0rly6ai	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
1wymneal3gf
ogfb8jybs7
ro1jglzcw0	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
mwi9jyukx8	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
254rj0e2vln	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
1khxrmdhyg3	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
2col5ao9owt	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
1zoptcqi0iq	Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation
1132c98taaz	Grünfeld Defense
jij6v00mho	Grünfeld Defense: Gibbon Gambit
13oxl4ds6ff	Grünfeld Defense: Stockholm Variation
17v9mg3qr1d
1q2y5hqxv38
1xnp2azax7z
hevbd8wfoq
1j3lj7i7ak	Grünfeld Defense: Lundin Variation
wndj5gxshh	Grünfeld Defense: Lutikov Variation
70o4weanpe
12bfjzcqv1x
odcrx39ige
pm30okwc9r	Grünfeld Defense: Lutikov Variation, Murrey Attack
1z5e99pc7j6	Grünfeld Defense: Zaitsev Gambit
1cahiw89nvd	Grünfeld Defense: Russian Variation, Accelerated Variation
61amneecdd	Grünfeld Defense: Brinckmann Attack
5775q6ea9l
12b26s2z6zw
15n44x1km5a	Grünfeld Defense: Brinckmann Attack, Grünfeld Gambit
101aujhgspj	Grünfeld Defense: Brinckmann Attack, Grünfeld Gambit, Capablanca Variation
2e6p1oq9k1w
133rcevldye
1c6uy2b9nlw	Grünfeld Defense: Brinckmann Attack, Grünfeld Gambit, Botvinnik Variation
putyrrdg81
w3fbcgylqt
jvy93ooqu1	Grünfeld Defense: Brinckmann Attack, Reshevsky Gambit
1xwcxx6eapx
m612fs8oe
hl9zkjhuid
7q57zk9i0n
1ueser316gs	Grünfeld Defense: Brinckmann Attack, Grünfeld Gambit Accepted
1glbdyp0f30
1clf81cokb1	Grünfeld Defense: Exchange Variation
1awrvfdcqz7
1tvmyte5rz3
n75n5n3cf2
1afi1vc2y71
swrnizdotx	Grünfeld Defense: Exchange Variation, Modern Exchange Variation
19oi4p9u26d	Grünfeld Defense: Exchange Variation, Modern Exchange Variation
oo5fittkpf	Grünfeld Defense: Three Knights Variation
zlf9un1ktc
bldjijc8l
qkwy6gzihn
ayw4ee5t2y
1ihyybekpsg	Grünfeld Defense: Exchange Variation, Modern Exchange Variation
wpgcpu09fo	Grünfeld Defense: Exchange Variation, Modern Exchange Variation, Kramnik's Line
120wupgflot
qs4bjrximt
1h0mfij56n7
jje42d133b
1w4c9ph8r4u	Grünfeld Defense: Exchange Variation, Modern Exchange Variation, Pawn Grab Line
628qnudt1n	Grünfeld Defense: Exchange Variation, Nadanian Attack
2drvoasxx2p	Grünfeld Defense: Exchange Variation, Classical Variation
980344crs3
vjfgx4q10z
27hfifhjkn4	Grünfeld Defense: Exchange Variation, Larsen Variation
1pid6260ppo
whzzse88hl	Grünfeld Defense: Exchange Variation, Larsen Variation
282f69e8pmc	Grünfeld Defense: Exchange Variation, Simagin's Improved Variation
9oy9tvdbmn	Grünfeld Defense: Exchange Variation, Simagin's Lesser Variation
qx77a43nvf
subtb3m90f
2csxasupqws
1g2gzu0ewog
q2drrpv41i
27wybuo5jal
165igj3kmkm
1abvu9mtmmp
kj50gx0lb7
yhshsdakmk	Grünfeld Defense: Exchange Variation, Seville Variation
1uayy7cewiw	Grünfeld Defense: Exchange Variation, Spassky Variation
1nlp9pcqmp
1ci20ubm6jj	Grünfeld Defense: Exchange Variation, Spassky Variation
26irjihe155
1caf12o08j2
sfezqtqv3x
z9ssv1n55j
isqf5j9eif
2ekgzfwi4hj	Grünfeld Defense: Exchange Variation, Spassky Variation
g25kqv0gfg	Grünfeld Defense: Exchange Variation, Sokolsky Variation
1t0zk1f4onp	Grünfeld Defense: Three Knights Variation
m61njfejr7	Grünfeld Defense: Flohr Variation
1kt46q1pu4a	Grünfeld Defense: Three Knights Variation, Petrosian System
9mw87znmit	Grünfeld Defense: Three Knights Variation, Hungarian Attack
b9rryknuhm
16h5910abvw	Grünfeld Defense: Three Knights Variation, Hungarian Variation
1dyconhf430
510hcjf3g6
16d13i4ibrf
1nycgxc1nww
1ipnydv349k
2geemu7cco2
31suxfruzo	Grünfeld Defense: Flohr Defense
drad54vdle	Grünfeld Defense: Three Knights Variation, Burille Variation
gq10s3qccj
wjnh25s1ax	Grünfeld Defense: Makogonov Variation
s1d6kos8qr	Grünfeld Defense: Opocensky Variation
1vndckl2uxh	Grünfeld Defense: Smyslov Defense
17em3z7wlyg	Grünfeld Defense: Three Knights Variation, Paris Variation
16a60e3zz08	Grünfeld Defense: Three Knights Variation, Vienna Variation
8dswlj8dtn	Grünfeld Defense: Botvinnik Variation
27n7bd90823
n018jylzqa
14xnqvh9qn9
y1v86u7qtc
scgg01sbea
rd27vvqidx
14fceymmfpk
2bkos8bdqcb
1bzqnu7dkje	Grünfeld Defense: Pachman Variation
11a68p7l8be	Grünfeld Defense: Russian Variation
z2iv2t9rgn
8nlhgnpius
1yhqaht7f0
lqs6ny2w6a	Grünfeld Defense: Russian Variation
4p3k4gsu2r	Grünfeld Defense: Russian Variation, Byrne Variation
1bccun4r2n2	Grünfeld Defense: Russian Variation, Hungarian Variation
1hybzzh2pv9	Grünfeld Defense: Russian Variation, Levenfish Variation
10lja9vd5wn	Grünfeld Defense: Russian Variation, Prins Variation
11clpnro9xs	Grünfeld Defense: Russian Variation, Szabo Variation
181e3latrez	Grünfeld Defense: Russian Variation, Smyslov Variation
rab2lzz136
rchirpmezh
t2bjstoqpg
1d0422xh7p3
1qpjykpmo9y
542fk9mpqm
1jdh3ejrgd7	Grünfeld Defense: Russian Variation, Keres Variation
yez74mn19t	Grünfeld Defense: Russian Variation, Smyslov Variation
r0mdw9w4fl	Grünfeld Defense: Russian Variation, Yugoslav Variation
azs97g0ji0	Catalan Opening
5ig37c6eqt	Catalan Opening: Hungarian Gambit
xxt20gbijc	Indian Defense
f3rxrnb966	Indian Defense: Devin Gambit
fc0chnyo1e	Indian Defense: Seirawan Attack
1vm45p3lipv	Catalan Opening: Open Defense
1u54m08qkdc
h1ycphxabt
hq48k4e9k5	Catalan Opening: Tarrasch Defense
1etydj4movw	Catalan Opening: Open Defense
zlbiamx6tv
1myqq014e7q
sehg6lnekd	Catalan Opening: Open Defense
smuw3lcg10
1kttzwrop2g	Catalan Opening: Open Defense, Alekhine Variation
1i9gai4fx63	Catalan Opening: Open Defense
1hkzbiiuzo0
oih2cs8bc8
lepzpsh2ny
buiu4zc2rs	Catalan Opening: Open Defense
bokee3rb68
8qgfqufcz3
2ayyx061mrl	Catalan Opening: Open Defense, Modern Sharp Variation
3wg1itecxj	Catalan Opening: Open Defense, Classical Line
pekg2e6zgm
7l0x3c7ukf	Catalan Opening: Closed
12urb35zndw
1qhzvrx2lzc
1hjw04brrtg	Catalan Opening: Open Defense, Classical Line
kqubylktnu
8pvwwwkbgl	Catalan Opening: Closed
1ygaq5ez404
1v3uc5z1g7z
gc7sv8ykou
21y9wap3r3w	Bogo-Indian Defense: Retreat Variation
q3q3loqh8s	Bogo-Indian Defense: Retreat Variation
1cimtdp3vcm	Bogo-Indian Defense: Retreat Variation
1mznjgh8hjj
am3u3b1z3w
1ls79oiej1k	Catalan Opening: Closed
2e9wsg1re80
1idl4wsbdyh
7z3q5e0ru9
197l57ubi8f
nq385curce
1six54fifqk	Catalan Opening: Closed
1mqass5clmz	Catalan Opening: Closed
is2fp4u6jr
f03im0mwuu
226bruhew2o	Catalan Opening: Closed, Botvinnik Variation
268hdz4f1js	Catalan Opening: Closed
33eku84ip4
1vt6lnvd7es	Catalan Opening: Closed
19ia65bfb90	Catalan Opening: Closed
1vvbwkylfal
11c1dpzf3aj
15750c3okd2	Catalan Opening: Closed
21f6obwoppr
17uduws7nct
26jkin8k968	Bogo-Indian Defense: Retreat Variation
16j4twayj66
18aeazwwko5	Catalan Opening: Closed
5j6t6jbms4
17zvtry1213
z7gve7u0ty
dh8x0kviq2
1zhx6kpwc5d
2fyhr174b29	Catalan Opening: Closed, Spassky Gambit
1wqa5400iq5
24m7yrfv7oa	Catalan Opening: Closed, Zagoryansky Variation
nqnhub6yjc
pt6k5zl10i
17i5kegbngy
s4o2fmmri6
181tuwlxwog
lvqodfrdo8
14oyruhynlp
5z8wt9qi2h
1eoz0z74q7t	Catalan Opening: Closed, Main Line
1eoq9l27w9x	Catalan Opening: Closed Variation, Rabinovich Variation
1zjxe7aqier	Catalan Opening: Closed Variation, Traditional Variation
2gdgolxhok9	Catalan Opening: Closed, Main Line
107jqrspjv7
uhujmd33jw
m8998ezm77
1gi2mu4x8ez	Catalan Opening: Closed, Main Line
zk1vh07ppr
1yvpxm3kor2
25suysq102d
1kwzuekx0f3	Catalan Opening: Closed, Sokolsky Variation
1h9on1z5yd7	Blumenfeld Countergambit
20l7jomb9ej
19eghtagtlp
1ntm6wfwlo2
1yd0kvkxr5r	Blumenfeld Countergambit Accepted
2g6c10wovr	Blumenfeld Countergambit: Duz-Khotimirsky Variation
h8nao1jknu
25u424a3lst
nmplz9htpn	Blumenfeld Countergambit: Spielmann Variation
t6wa6ydy3x	Indian Defense: Dzindzi-Indian Defense
2b81opyp0tr	Indian Defense: Döry Indian
26h9xy795y6	Bogo-Indian Defense
2a7ctu6c0u9
g3dyqqmy1	Bogo-Indian Defense: Exchange Variation
100pdindyqb	Bogo-Indian Defense: Grünfeld Variation
j4ziz57fyi	Bogo-Indian Defense: Haiti Variation
rbjh1sqxhu	Queen's Indian Defense: Fianchetto Variation
2en3dcb0yyg	Queen's Indian Defense: Fianchetto Variation, Traditional Line
h0v1wzjyvx
25o5w110a2x	Queen's Indian Defense: Capablanca Variation
lykjyy794i
1ar19s1mis8
iluzt2c3nw
1o1vpqv1r99
2ep0atuk5yg
1r4tf6lmg3i
13lo1sp9ljo
1oty6juq51m
23fq2cok48t	Bogo-Indian Defense: Monticelli Trap
ucpz0eqffi	Bogo-Indian Defense: New England Variation
1yikwfq4vjq	Bogo-Indian Defense: Nimzowitsch Variation
1819o8t40tt	Bogo-Indian Defense: Retreat Variation
1i0o0sef4n2
20nymsaozq3
10xvsnwmkji
2givfqelsfm
17i7plef8mt
d66v9qr0vm
49l967l7ts
3vcbjw4a16	Bogo-Indian Defense: Retreat Variation
213x634kaxz
28tlg3nz26t
1yrcphpx5id
zlkpmjp69e
ma8x2ng0o8	Bogo-Indian Defense: Retreat Variation
1fvk0qvfxu4	Bogo-Indian Defense: Retreat Variation
xrjhg48oj	Bogo-Indian Defense: Retreat Variation
1z52zzkz27i	Bogo-Indian Defense: Retreat Variation
24h1bj88q2c	Bogo-Indian Defense: Retreat Variation
1dn0imn70zz	Bogo-Indian Defense: Retreat Variation
ug8073h2rt	Bogo-Indian Defense: Vitolins Variation
9a8dtyv3h3	Bogo-Indian Defense: Wade-Smyslov Variation
2033xrfozrt
253zwt9c1tg
ibv6mz6m6a
rk3bja8t47
1gmzb65l1ld
23z3xha1920
9lbf3tgp52	Queen's Indian Defense: Kasparov Variation, Botvinnik Attack
2b5qx4rp4mp	Queen's Indian Defense: Petrosian Variation
scwvi35g2k
1fgnvcacka2	Queen's Indian Defense: Kasparov-Petrosian Variation
2ggtvh67gta	Queen's Indian Defense: Kasparov-Petrosian Variation, Andersson Variation
sovy6nenjc	Queen's Indian Defense: Kasparov-Petrosian Variation, Main Line
1x9aieojsbt
u9gas2mwf3	Queen's Indian Defense: Kasparov-Petrosian Variation, Classical Variation
1dgx687lx4e	Queen's Indian Defense: Kasparov-Petrosian Variation, Hedgehog Variation
ylf5a81sjj	Queen's Indian Defense: Kasparov-Petrosian Variation, Modern Variation
19mihjyvwhp	Queen's Indian Defense: Kasparov-Petrosian Variation, Kasparov Attack
1iwv8nqb6l5	Queen's Indian Defense: Kasparov-Petrosian Variation, Marco Defense
h9cffllubv	Queen's Indian Defense: Kasparov-Petrosian Variation, Petrosian Attack
oz7ru6tpjf	Queen's Indian Defense: Kasparov-Petrosian Variation, Polovodin Gambit
2e24nzjhrlk	Queen's Indian Defense: Kasparov-Petrosian Variation, Rashkovsky Attack
2clu30mbvwq	Queen's Indian Defense: Kasparov-Petrosian Variation, Romanishin Attack
1bgbfoslrk6	Queen's Indian Defense: Miles Variation
ggkwqqdvje
pwz9gajy41
tezdhqk640	Queen's Indian Defense: Petrosian Variation, Farago Defense
6vsi5jhlcv
188a8vqdwxt
isf3f93zd9
1jk4oadc2tn
2wq6ec1r3b	Queen's Indian Defense: Kasparov Variation
40kwhj2gw0	Queen's Indian Defense, with e3
265w5gik759	Queen's Indian Defense, with e3
m34qdams4v	Queen's Indian Defense, with e3
1lpszcs6j6r
i942xejuhb
1vx57agim6n
kxhmh5lss1	Queen's Indian Defense, with e3
pmhc000p9e
15r5v6o3p0h
vzgnzas96c
1qj6clvwaax
1bj2u4knouq	Queen's Indian Defense, with e3
qok93zam8t	Queen's Indian Defense, with e3
1fp70bz1o1c	Queen's Indian Defense, with e3
qg5p5btzbg
1ulrtv7n99q
vc6i08aeby	Queen's Indian Defense, with e3
jj2aj1sq5c
r7pm44t7xp
ujn09kocel	Queen's Indian Defense, with e3
1qg2hugsrx4
nm53zywhq1
2fxlt1gkodf
nj0h9n3quw	Queen's Indian Defense, with e3
24aqdct1vry
waqmuk5dvj
u52ad2kf6a
10whvsetz9i	Queen's Indian Defense, with e3
eb72ppd54h
lqkgxo1y15
205re4wnzmy
1i1m1h9cmsv
mt3khnmv2q
do7t723ibo	Queen's Indian Defense, with e3
27n1oada8sb
9zgjbxxc0l
xqf9jtb5lv
1jqb7zsnp35
e60vl89amm
1z4twwimjsv
1f5p11v4bor
15wcgharfpk	Queen's Indian Defense, with e3
2fon3iqw2kh
24jb2lxlxsq
pfui5rlj7b
osnt307l0u
21vvkvpcynt
16133zo5vt4
hx5gceh6za
pc9oh610j2
1nidxyw48dn	Queen's Indian Defense, with e3
1lw8rl0s5vk
63elfc7z3	Queen's Indian Defense, with e3, Bb4+ Line
9ymypjd7eu	Queen's Indian Defense: Spassky System
155lhnhwpx2	Queen's Indian Defense: Spassky System
20lhf6vwipo	Queen's Indian Defense: Spassky System
1s16uvl8yqj	Queen's Indian Defense: Spassky System3
1li00vdb9qx
hr9dfi2eil
1swv3ibe8m4
9e2lnep4j5
12a11wcfxib	Queen's Indian Defense: Averbakh Variation
ftzf0b43db	Queen's Indian Defense: Spassky System
r5u7of1hgq
fsq5dl9kay
1b7ps2kqhvl
19bmwku2vc7
1prw1wh8c6v
q83tvep6zu
1ll2fa7lkz0
130c5kuq3o1	Queen's Indian Defense: Spassky System3
2wljh2tsds	Queen's Indian Defense: Fianchetto Variation, Sämisch Variation
1io7uj3tu7y
1an1l6tupxo
240xwqvxl3o	Queen's Indian Defense: Buerger Variation
mqe9gtg6p5	Queen's Indian Defense: Fianchetto Variation, Nimzowitsch Variation
ek9b2qg5ql	Queen's Indian Defense: Fianchetto Variation, Nimzowitsch Variation, Quiet Line
49xd37yr2p	Queen's Indian Defense: Fianchetto Variation, Check Variation
1h4dc1y2abi
2531yhfa37u	Queen's Indian Defense: Fianchetto Variation, Check Variation, Intermezzo Line
1uifbc62uw6	Queen's Indian Defense: Fianchetto Variation, Check Variation, Modern Line
1w67l25fqr9	Queen's Indian Defense: Fianchetto Variation, Nimzowitsch Variation, Nimzowitsch Attack
1nttm4wos9h	Queen's Indian Defense: Fianchetto Variation, Nimzowitsch Variation, Timman's Line
1f9yh4vql8o	Queen's Indian Defense: Fianchetto Variation, Rubinstein Variation
181ij8ldocy
ls7tbp9exi
2wppnwb9na	Queen's Indian Defense: Capablanca Variation
1od8t07u5ke	Queen's Indian Defense: Capablanca Variation
1larj6gt2sg	Queen's Indian Defense: Capablanca Variation
buufu3s6qu	Queen's Indian Defense: Riumin Variation
yrqmr71ri4
eyxncum3f4
1m6daw57o83	Queen's Indian Defense: Riumin Variation
2fqd3nhsptq	Queen's Indian Defense: Riumin Variation
1exucjvj3gk
mnngvcfzba
1vjm601ny9m
13gpheipqz8	Queen's Indian Defense: Yates Variation
44f6y49lw7	Queen's Indian Defense: Traditional Variation
1vchkdm3zpb	Queen's Indian Defense: Anti-Queen's Indian System
2esdg12xay3	Queen's Indian Defense: Classical Variation
wtged2no93
1kkdtwfwy5j
1ta7v8vssj8
1upj7x9qlkn	Queen's Indian Defense: Classical Variation, Polugaevsky Gambit
ianaltcz89	Queen's Indian Defense: Classical Variation, Taimanov Gambit
hc1ty17ngd	Queen's Indian Defense: Euwe Variation
1k0a8imxej7	Queen's Indian Defense: Fianchetto Variation, Kramnik Variation
1gw94qvjgx2
2c5uqsfavoe	Queen's Indian Defense: Opocensky Variation
1k5cgyoig7f	Queen's Indian Defense: Classical Variation, Traditional Variation
2e2qq8weweu	Queen's Indian Defense: Classical Variation, Tiviakov Defense
1xed3utjvuu	Queen's Indian Defense: Classical Variation, Traditional Variation, Nimzowitsch Line
kwa7kxjzu1
1al8r7w8p8h
27y8jvffds
al7k48se9a	Queen's Indian Defense: Classical Variation, Traditional Variation, Main Line
pv02dayadb	Nimzo-Indian Defense
1n6b26txgq7	Nimzo-Indian Defense: Dilworth Gambit
g1ney0bmpv	Nimzo-Indian Defense: Kmoch Variation
29qar0tr2pm	Nimzo-Indian Defense: Mikenas Attack
1630vfewfcf	Nimzo-Indian Defense: Romanishin Variation
d97se1eaal	Nimzo-Indian Defense: Three Knights Variation
amwc6fnuym
17rc9dlmnli
2g3fc95alse
z8kr70hntz	Nimzo-Indian Defense: Romanishin Variation
1x78g8xgrei
1m5ldyex2z6
2fttuxsuxm2
ktmmemrq9u
mojw2zi3bp
2egrkva1gqp
1okx0c0okmf	Nimzo-Indian Defense: Romanishin Variation, English Hybrid
kjzuuu5kpk	Nimzo-Indian Defense: Three Knights Variation, Korchnoi Variation
1y5w27o9804	Nimzo-Indian Defense: Three Knights Variation, Euwe Variation
bdwwipl6io	Nimzo-Indian Defense: Three Knights Variation, Shocron Gambit
wihb24go78	Nimzo-Indian Defense: Spielmann Variation
1a99rtljzh5
xilcvcmjkf
21turvo8vnc	Nimzo-Indian Defense: Spielmann Variation, Romanovsky Gambit
2ezvwvdjl7j
6q3hfrrdue
23wz248pgqn
qtkvs22a32	Nimzo-Indian Defense: Spielmann Variation, Carlsbad Variation
ym02gmbvrf	Nimzo-Indian Defense: Spielmann Variation, Stahlberg Variation
tqx5g31qwf
109rjy6u4ti
mzefvgyjry	Nimzo-Indian Defense: Spielmann Variation, Stahlberg Variation
yazyg6zg60	Nimzo-Indian Defense: Sämisch Variation
21pm7gl9xuh
kqd9ha3yhv
17m034j5601
1xzn7x0zxit
nruco39lx3
1lld5swa58a
1apdr7nd4ev
17znqz5odfx
26fvcn0m7tz	Nimzo-Indian Defense: Sämisch Variation, Botvinnik Variation
26gg6e1zeb2	Nimzo-Indian Defense: Sämisch Variation
16gpyjvcho9
16lblm2gzep	Nimzo-Indian Defense: Sämisch Variation, Keres Variation
19288bq22sk	Nimzo-Indian Defense: Sämisch Variation, Romanovsky Variation
o2vvfxip35
26ryjgtnq11
1jxvqs4yo5l
2cpcq0fa0y5	Nimzo-Indian Defense: Sämisch Variation
16w79nom4aq	Nimzo-Indian Defense: Sämisch Variation, O'Kelly Variation
1zygztf15fk	Nimzo-Indian Defense: Sämisch Variation
j45v6o5wvj	Nimzo-Indian Defense: Rubinstein System
wulqxtf0oc	Nimzo-Indian Defense: Normal Variation
lk6y9487p7
14cm1hoovix
1zmxxnvkvqa	Nimzo-Indian Defense: Sämisch Variation
1ast01fcmg0	Nimzo-Indian Defense: Rubinstein System
6k3wihx25v
10sc47cggjq
1s11ao4deqo
1jc0zjekf0v
21yx20pmjjg
13ucypo1tld	Nimzo-Indian Defense: Sämisch Variation
875s39c2by
ap7gclcd59
102m4cdaegb
kjl21aurde	Nimzo-Indian Defense: Sämisch Variation, Capablanca Variation
nchw5orqc7	Nimzo-Indian Defense: Leningrad Variation
2errgqiib36
15cizw41c8p
1naw2kdx22u
i5ygxxolj5
1p6s6663877	Nimzo-Indian Defense: Leningrad Variation, Averbakh Gambit
e7ec8nvfwz	Nimzo-Indian Defense: Leningrad Variation, Benoni Defense
1k5onistum7	Nimzo-Indian Defense: Classical Variation
1ztj69kewyl
157ofupfy09
cip80h3mmc
salos260xe
54gqw0896f	Nimzo-Indian Defense: Classical Variation, Keres Defense
1x7205xs396	Nimzo-Indian Defense: Classical Variation, Vitolins-Adorjan Gambit
aev395glim	Nimzo-Indian Defense: Classical Variation, Zurich Variation
2dqzx2vmr9t	Nimzo-Indian Defense: Classical Variation, Zurich Variation
177mh8be7u0	Nimzo-Indian Defense: Classical Variation, Milner-Barry Variation
11eug6k5bnm
m6ftjda60y	Nimzo-Indian Defense: Classical Variation, Zurich Variation
268qf6fsict	Nimzo-Indian Defense: Classical Variation, Zurich Variation
c3upyzl7yk	Nimzo-Indian Defense: Classical Variation, Noa Variation
29wsdoa2ot1
yyp1ifcdjk
wwozmsf381
45pdg21kvh
14ndugkll9h
1ajbxfy07u1	Nimzo-Indian Defense: Classical Variation, Belyavsky Gambit
26xdtaitwfx	Nimzo-Indian Defense: Classical Variation, Noa Variation
11mhvezzmgj	Nimzo-Indian Defense: Classical Variation, Noa Variation
3uyz6alj9z
131qgz0w5bs
1jngx6367d8	Nimzo-Indian Defense: Classical Variation, Noa Variation, Botvinnik Variation
1luu55ysx0j	Nimzo-Indian Defense: Classical Variation, Noa Variation, Main Line
1g8olpsyhbw	Nimzo-Indian Defense: Classical Variation, Romanishin Gambit
1iliey7wz0t	Nimzo-Indian Defense: Classical Variation, Noa Variation
3h7joyzavs	Nimzo-Indian Defense: Classical Variation, Modern Variation
1skgzoyh4lf
6wrzp096r0
sffn7ggf22	Nimzo-Indian Defense: Classical Variation, Noa Variation, San Remo Variation
1pqbfbdxiuw	Nimzo-Indian Defense: Classical Variation, Berlin Variation
2fjdp8f6sg2
a4f839wif9
s0fsoy7axz
98gd6ihl8n	Nimzo-Indian Defense: Classical Variation, Berlin Variation
1mkhht0mfhk
19jn217z6s6	Nimzo-Indian Defense: Classical Variation, Berlin Variation, Steiner Variation
5cquu6vrap	Nimzo-Indian Defense: Classical Variation, Berlin Variation, Pirc Variation
18s0v3irp07
2024r719n5h
a3gn423hqp
26fwzi0g7p5	Nimzo-Indian Defense: Classical Variation, Berlin Variation, Macieja System
2t8v7625zt	Nimzo-Indian Defense: Rubinstein System, Taimanov Variation
2cu66d4u6iz
regc0r3gkp
103absbtgyx
yvhzlkmpxb	Nimzo-Indian Defense: Rubinstein System, Hübner Variation
28s8x957p53
11hlircjpt8	Nimzo-Indian Defense: Rubinstein System, Hübner Variation
l1jzuhjb5m	Nimzo-Indian Defense: Rubinstein System, Rubinstein Variation
nayq6h27ld
2bq0uqaaz8s
2d2e1b04k93
kqdna89qsx	Nimzo-Indian Defense: Rubinstein System, Rubinstein Variation, Main Line
15qel3fgjsc	Nimzo-Indian Defense: Rubinstein System, Rubinstein Variation, Sherbakov Attack
1rc2q0zas6c	Nimzo-Indian Defense: St. Petersburg Variation
252el0bsma
13q3s1wexmn
pphaortqy2	Nimzo-Indian Defense: St. Petersburg Variation
r74jq7msyh	Nimzo-Indian Defense: St. Petersburg Variation
1dg2rqxgiwi	Nimzo-Indian Defense: St. Petersburg Variation
1cg44atnnrw	Nimzo-Indian Defense: St. Petersburg Variation
1efngtbfp1w
4l1zbovw4t
cnfssxj9yn
qc0wk2uwbt	Nimzo-Indian Defense: St. Petersburg Variation
v0nv2ji56d
1blfop4k202
130r5za77l9
xvzxyzyu67
1wbx1aslbl
bqx1hxpoh3
1oyi0ah9t6o	Nimzo-Indian Defense: St. Petersburg Variation
2bvjyh8rhdl	Nimzo-Indian Defense: Normal Variation
1g0umclbsef
k9bwdc1n8r
63z8cjnbr0
1ywywmgfxxl
tv4yao2wx9	Nimzo-Indian Defense: St. Petersburg Variation
a2q2ak1zc2
5q4o53571l
1sb5x4jekj4
13no47m34gt
2dyo7oapba7
1qexc839mw2
to0lf55jdi
23way0ebz6g	Nimzo-Indian Defense: St. Petersburg Variation
1wgvsmdnk84
1wxy61m2i1p
2cdqgejce7l	Nimzo-Indian Defense: St. Petersburg Variation
8i529pvcr3
1ssm7rgp1k5
owpa1kdpnr
1s49upcpxh7
2dv0698vwuq
1uvbebggto1	Nimzo-Indian Defense: St. Petersburg Variation
co6ke9fm8v	Nimzo-Indian Defense: St. Petersburg Variation, with Ne4
1872ua1hvlg	Nimzo-Indian Defense: St. Petersburg Variation
1k1s4amwugr	Nimzo-Indian Defense: St. Petersburg Variation, American Variation
oq4ysfkzxj
tmrksku3zg
ldh8y2hreu	Nimzo-Indian Defense: St. Petersburg Variation, Romanishin-Psakhis Variation
20bhb2l93qr	Nimzo-Indian Defense: St. Petersburg Variation, Fischer Variation
on0h1ja8ha	Nimzo-Indian Defense: Reshevsky Variation
1lmhpwr6ps7
1vhqb6rw5od
wg8d8zpyvr	Nimzo-Indian Defense: Simagin Variation
n2dun05vho	Nimzo-Indian Defense: Normal Variation, Classical Defense
qnzmkzmfqf
1e2eu9pdl2r
a4zroa1kva	Nimzo-Indian Defense: Ragozin Defense
15k1bv60hm3
13c6df9nrjd
na0xwlhnbw	Nimzo-Indian Defense: Normal Variation, Botvinnik System
e24b9rfotc	Nimzo-Indian Defense
jtopgfbg31	Nimzo-Indian Defense: Normal Variation, Ragozin Variation
1o0x1garcdu
1kzbftwd0ki	Nimzo-Indian Defense: Normal Variation, Ragozin Variation
3c1a65kfw6	Nimzo-Indian Defense: Normal Variation, Ragozin Variation
8sbwqxlx1y	Nimzo-Indian Defense: Normal Variation, Sämisch Deferred
25sbt0fjook	Nimzo-Indian Defense: Ragozin Variation
1xr2jes1cl7	Nimzo-Indian Defense: Normal Variation, Schlechter Defense
npud5da8di	Nimzo-Indian Defense: Normal Variation, Schlechter Defense
bibvj6hhps	Nimzo-Indian Defense: Normal Variation, Gligoric System
hs59uj0rzc
2e1b5lxy7ot	Nimzo-Indian Defense: Normal Variation, Gligoric System
2aptcxk9bi9	Nimzo-Indian Defense: Normal Variation, Gligoric System, Keres Variation
1wvghkyq9nc
24ah8absgha	Nimzo-Indian Defense: Normal Variation, Gligoric System, Exchange Variation
j3fictg9s9
1r5oq9iui5u	Nimzo-Indian Defense: Normal Variation, Gligoric System, Exchange Variation
13xt2jvn5eb	Nimzo-Indian Defense: Normal Variation, Gligoric System, Smyslov Variation
2933tghx9rh	Nimzo-Indian Defense: Normal Variation, Gligoric System, Bronstein Variation
1vkhv85n3m4	Nimzo-Indian Defense: Normal Variation, Gligoric System, Bernstein Defense
2diklqvjs0i
21zoh4xm0h0
1yv9428280t
1urvq32rjtl	Nimzo-Indian Defense: Normal Variation, Gligoric System, Bernstein Defense
140yg9e4ykh
qyjl0cc1fb	Nimzo-Indian Defense: Normal Variation, Bernstein Defense, Exchange Line
1rerstmikoj
2g8v71ucvmr	Nimzo-Indian Defense: Normal Variation, Bernstein Defense
1hrp2qwzxhp
kxigvl4x9e
3tlqzpv5va
2dkw6z8ejil
237bi6rynz6
22cee9gphlq
9d2qzkj9lr	Nimzo-Indian Defense: Normal Variation, Bernstein Defense
2cfmaxy1tf4	Indian Defense: Anti-Grünfeld, Advance Variation
18p31ukorqg	Indian Defense: Anti-Grünfeld, Adorjan Gambit
1zz7bxrzij4	Indian Defense: Anti-Grünfeld, Alekhine Variation, Leko Gambit
6w5epea1x9	Indian Defense: Anti-Grünfeld, Basman-Williams Attack
1l96thw5ma4	King's Indian Defense: Santasiere Variation
1xhv1bpnyw8
2aof78dbojs
1qa04vap9z8	King's Indian Defense: Semi-Classical Variation
1189zvjdtuh	King's Indian Defense: Semi-Classical Variation, Benoni Variation
q9rfa0l9c	King's Indian Defense: Semi-Classical Variation, Hollywood Variation
13lipqochos	Queen's Pawn, Mengarini Attack
1xg2nz4zrh7
274v8h0r4we	King's Indian Defense: Fianchetto Variation, Delayed Fianchetto
1adr1pivudo
ohsar3d9c7
2cl8fj5ctls
24fhq5wabqt
4ztp1wg5x7	King's Indian Defense: Fianchetto Variation, Benjamin Defense
1wl55g5ermk
a0ew1l37cj
bz4698ryid
12bs2zbqlhk
24eyg9oi4av	King's Indian Defense: Semi-Classical Variation, Exchange Variation
12zgu1zjks0	King's Indian Defense: Semi-Classical Variation, Queenside Storm Line
it5db7lnup	King's Indian Defense: Smyslov Variation
24rbsigpn5p
15ueeoum4f5
15t2khl09nz
1ru8ce06agj	King's Indian Defense: Fianchetto Variation, Carlsbad Variation
21x7vw3pggx
1xgl4uc8omc
bxzzpigvui
yamn12pq8h	King's Indian Defense: Fianchetto Variation, Kavalek Defense
yag3f1krjj	King's Indian Defense: Fianchetto Variation, Larsen Defense
76jfv9l978
1nns2ocejfs	King's Indian Defense: Fianchetto Variation, Lesser Simagin (Spassky)
ebs7bugnu	King's Indian Defense: Fianchetto Variation, Simagin Variation
hxm0ec9x60
1cz33bzjdf3	King's Indian Defense: Fianchetto Variation, Uhlmann-Szabo System
7el628073w	King's Indian Defense: Fianchetto Variation, Panno Variation
7m10rxg2hk
29c4lihv01
27blbnbthfh
cxnw6ze63o
1fe4g5ly977
1j870waopz4	King's Indian Defense: Fianchetto Variation, Panno Variation, Blockade Line
1j02o6wzu0x
nhpx34ouss
ndn597ht5u
gkow69zsed
aj9wju0fx5
gnzrqyjeh8
11v744fijm1	King's Indian Defense: Fianchetto Variation, Panno Variation, Donner Line
1tagyosx1rv
16j8vzrukq7
m0t4sjf88s
1pzkjgktkyb
1rn24li2uex	King's Indian Defense: Fianchetto Variation, Panno Variation, Korchnoi Line
wh37pvq281
18gstyp2k9d
2gg9nf1rrmm
1e4g243shq
12f0yjueow1	King's Indian Defense: Fianchetto Variation, Classical Fianchetto
1waonevd6rg	King's Indian Defense: Fianchetto Variation, Double Fianchetto Attack
1qalstyq1z2	King's Indian Defense: Fianchetto Variation, Hungarian Variation
1tbfppt8u33
1jjmvnzz778
wzb8ico0ib	King's Indian Defense: Fianchetto Variation, Pterodactyl Variation
c2kbiusev9	King's Indian Defense: Fianchetto Variation, Yugoslav System
28j3zky6174	King's Indian Defense: Fianchetto Variation, Yugoslav Variation, Rare Line
17n5yr9umbi	King's Indian Defense: Fianchetto Variation, Yugoslav Variation
15ujaky7xcs
1los7ld7icp
2a1evpssvzc	King's Indian Defense: Fianchetto Variation, Yugoslav Variation, Exchange Line
16vroiblrim	King's Indian Defense: Fianchetto Variation, Yugoslav Variation, Advance Line
1p2s81exz5n	King's Indian Defense: Fianchetto Variation, Debrecen Defense
1mr2cam5nj2	King's Indian Defense: Fianchetto Variation, Classical Variation
y8iy6p9pel
1jktnbc3icx
tu0e3kja10
23gfuvlz2xw
2f0csjj2xv8
ch82ag1n3g
1x6ev5qaneb	King's Indian Defense: Fianchetto Variation, Long Variation
1myws8yv701
1jn18vr76yr	King's Indian Defense: Fianchetto Variation, Classical Main Line
23izfooxi5k	King's Indian Defense: Accelerated Averbakh Variation
egfufniavp	King's Indian Defense: Kramer Variation
aog0sbruaf	King's Indian Defense: Makogonov Variation
qx1m4s2j4n
23rzac8hbcs	King's Indian Defense: Karpov System
138w7rtlvnf	King's Indian Defense: Normal Variation, Deferred Fianchetto
20yyav6f3ce
1m493168j0k
a49xigny6q
1qd2h2sbh29	King's Indian Defense: Pomar System
v8os50l2h9	King's Indian Defense: Normal Variation, Standard Development
75jfr5idwl
jto0psokrw	King's Indian Defense: Averbakh Variation
qxbodz37qt	King's Indian Defense: Averbakh Variation, Flexible Defense
bjom2wkovv	King's Indian Defense: Averbakh Variation, Geller Defense
2ap1teeu8j	King's Indian Defense: Averbakh Variation, Modern Defense
21036j4t08a
21awegkb26h	King's Indian Defense: Averbakh Variation, Modern Defense, Burgess Line
truj45liga	King's Indian Defense: Averbakh Variation, Nc6 Defense
pzeqeoa6t3	King's Indian Defense: Averbakh Variation, Spanish Defense
1vg74l31icr	King's Indian Defense: Semi-Averbakh System
p6zw898ct2	King's Indian Defense: Averbakh Variation, Benoni Defense
1p1u3lio91e	King's Indian Defense: Averbakh Variation, Benoni Defense, Advance Variation
2atmr1bhlne	King's Indian Defense: Averbakh Variation, Benoni Defense, Exchange Variation
10htozh0wfj	King's Indian Defense: Averbakh Variation, Main Line
1gooltfuxfh	King's Indian Defense: Four Pawns Attack
3nxahthxkh
zrxv0ihkag
2d0pwuagx5u
jb7rylha3c	King's Indian Defense: Four Pawns Attack, Dynamic Attack
2gd7sofddn1	King's Indian Defense: Four Pawns Attack, Modern Defense
1ov5e4z73r4	King's Indian Defense: Four Pawns Attack
2275x56lyt2
n6x95r5zfl	King's Indian Defense: Four Pawns Attack, Normal Attack
uydstluh0l
1d5qquo9xm7	King's Indian Defense: Four Pawns Attack, Florentine Gambit
157fh6izvnv
2bex6h8dxhm
1x6boxiesf
1qt6mszthug
1xwv85n1vdf
1qlworurvjl
19hspzsl6fp
c34y0s5exv	King's Indian Defense: Six Pawns Attack
18xpfrcsylw	King's Indian Defense: Four Pawns Attack, Fluid Attack
251twndoqme
tbj6zfftd
1vz5x99kyha
irdlhxlv8q	King's Indian Defense: Four Pawns Attack, Exchange Variation
1tmwsd1e6gg
gaq4wq37lj	King's Indian Defense: Steiner Attack
31fjabbasq	King's Indian Defense: Steiner Attack
3u2p3y8vny
drqfapod3	King's Indian Defense: Steiner Attack
1t1tqvcanck
2g708vuomjh
1cdeerytpwp
m3triyol5y	King's Indian Defense: Sämisch Variation, Byrne Defense
6is2w9xnn4	King's Indian Defense: Sämisch Variation, Sämisch Gambit
2ykftt4jog
p7lxcu04e0
1mijhdraqi4
1b3ksudll43
m0a2zu9atx	King's Indian Defense: Sämisch Variation, Sämisch Gambit Accepted
a7q1nbgk6h	King's Indian Defense: Sämisch Variation, Double Fianchetto
dh2wpvjl4p	King's Indian Defense: Sämisch Variation, Yates Defense
16silkfchwm
qck5w34ouu	King's Indian Defense: Sämisch Variation, Panno Formation
18o7lgkf5aq	King's Indian Defense: Sämisch Variation, Ruban Variation
2q09g34vf2
e5i9up6tex	King's Indian Defense: Sämisch Variation, Panno Main Line
oztjou3mle	King's Indian Defense: Sämisch Variation, Orthodox Variation
7o38x4k8as
29laqb4fcss	King's Indian Defense: Sämisch Variation
1def3si3m5k	King's Indian Defense: Sämisch Variation, Closed Variation
2dfrfwmnr3y
2denmvtd20r
210t9y247d2
1mdmjkrdmho
2e59vjw8dzu
27w8vqc5rdf
1pc19oburwl
a63sf0aaof
e1d5gn1s0r
2319sfpst91	King's Indian Defense: Sämisch Variation, Bronstein Defense
1o31tb6fkbt	King's Indian Defense: Sämisch Variation, Orthodox Variation, Bronstein Variation
jo4vnydjnb	King's Indian Defense: Sämisch Variation, Closed Variation
qyr0zkicgm
1pazpnmkl7m	King's Indian Defense: Sämisch Variation, Closed Variation, Main Line
812lfkrolh	King's Indian Defense: Normal Variation, Rare Defenses
2663jxte0rr
11ifumpyl5z	King's Indian Defense: Larsen Variation
1vatumz31f1	King's Indian Defense: Zinnowitz Variation
1l21svr3a5x	King's Indian Defense: Orthodox Variation
1zvixv2k2j1	King's Indian Defense: Kazakh Variation
18dk462phco	King's Indian Defense: Orthodox Variation
pyujlhs98k	King's Indian Defense: Exchange Variation
2epxdv5xkol	King's Indian Defense: Orthodox Variation, Gligoric-Taimanov System
1nwh0c450fx	King's Indian Defense: Petrosian Variation
1jpgh0ibntd	King's Indian Defense: Petrosian Variation, Stein Defense
ugmnjlro8m	King's Indian Defense: Petrosian Variation, Normal Defense
2891yb4l123
1vbwu3i7gn9
1vcm7lm63zr
28kil9w1jx1
1b4ztuxolkm
1f3xe95ox0q
ljz4f2ep6b	King's Indian Defense: Petrosian Variation, Keres Defense
2wi5sabf0v	King's Indian Defense: Orthodox Variation
102evdqmp42	King's Indian Defense: Orthodox Variation, Donner Defense
2gd5dxb2vuf	King's Indian Defense: Orthodox Variation, Glek Defense
vzoau3rdvy
5yj3yen2dc
25lg9rbx83l
2als8zisnqh
1g9iadh7ig8	King's Indian Defense: Orthodox Variation, Positional Defense
18t9cdoruz2
1oaceu9dpaw
1y8e1fw6xls	King's Indian Defense: Orthodox Variation, Positional Defense, Closed Line
1gj46fites4	King's Indian Defense: Orthodox Variation, Ukrainian Defense
m65bl2oi1u	King's Indian Defense: Orthodox Variation
9qoicr11qq
l07kdi5bui
4nlnlcsosi	King's Indian Defense: Orthodox Variation, Positional Defense, Main Line
19hm2211a9o	King's Indian Defense: Orthodox Variation, Aronin-Taimanov Defense
1x601eb8cg4
23vplel3dxr
230wxmxeo9o	King's Indian Defense: Orthodox Variation, Bayonet Attack
27dl2drosjq
26qn5d1hdr2	King's Indian Defense: Orthodox Variation, Bayonet Attack, Sokolov's Line
2e5bbd4toxq	King's Indian Defense: Orthodox Variation, Bayonet Attack, Yepishin's Line
1ywoab6j6rp	King's Indian Defense: Orthodox Variation, Korchnoi Attack
1u4c6gzbyjm	King's Indian Defense: Orthodox Variation, Modern System
8cobwhkohk	King's Indian Defense: Orthodox Variation, Classical System
bsiquehuk6
23tv52vekug	King's Indian Defense: Orthodox Variation, Classical System, Neo-Classical Line
bis3lstpdx
1vun03avyxb
2fk5xdcbm53
1mg94bw7aw0
253ah6e7pev
1da1ojegy84
akg5lf6qhf
1qw1zkzengh	King's Indian Defense: Orthodox Variation, Classical System, Kozul Gambit
gmp06bi54o
4cwupep14e	King's Indian Defense: Orthodox Variation, Classical System, Traditional Line
10cxcx1r7os	King's Indian Defense: Orthodox Variation, Classical System, Benko Attack
`;
