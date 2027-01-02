import os,sys
sys.path.insert(0,os.path.join(os.getcwd(),'art'))
import studio as st
from studio import *
random.seed(77)
r=random.random
def tilt(x=0,y=0,z=0):st.root=st.root@Euler((x,y,z)).to_matrix().to_4x4()
def off(x,y,z=0):st.root=st.root@Matrix.Translation((x,y,z))
def ring(h,x,y,z,radius,tube):
    vs=[];fs=[];a,b=64,14
    for i in range(a):
        u=i*pi*2/a
        for j in range(b):
            v=j*pi*2/b
            vs.append(((radius+tube*cos(v))*cos(u),(radius+tube*cos(v))*sin(u),tube*sin(v)))
            k=i*b+j;n=((i+1)%a)*b+j;m=(j+1)%b
            fs.append((k,n,((i+1)%a)*b+m,i*b+m))
    mesh=bpy.data.meshes.new('Ring');mesh.from_pydata(vs,[],fs);mesh.materials.append(material(h))
    for face in mesh.polygons:face.use_smooth=True
    place(mesh,x,y,z,0)
def skin(h,profile):
    vs=[];fs=[];n=64
    for j,(rad,z) in enumerate(profile):
        for k in range(n):
            a=k*pi*2/n
            vs.append((rad*cos(a),rad*sin(a),z))
            u=j*n+k;v=j*n+(k+1)%n
            if j:fs.append((u-n,v-n,v,u))
    m=bpy.data.meshes.new('Torno');m.from_pydata(vs,[],fs);m.materials.append(material(h))
    for f in m.polygons:f.use_smooth=True
    place(m,0,0,0,0)
ink='172735';metal='d6e6ee!';dark='4f6774!';cream='fff2c9';gold='ffb52a!';jade='009379'
def mate(i,angle,wet=False):
    at(i,scale=1.31 if angle else 1.27)
    off(-.23 if angle else -.175,-.63 if angle else -.25)
    tilt(-angle)
    can('622b19',0,0,-.91,.77,.23,r=.096)
    ring('e39c36!',0,0,-.845,.755,.053)
    skin('8b391d',[(.63,-.91),(.87,-.77),(1.06,-.56),(1.144,-.34),(1.16,-.05),(1.09,.23),(.97,.49),(.95,.66),(1.04,.735)])
    for h,rad,z,t in [('d88536',1.105,-.45,.027),('e0ad68',1.16,-.13,.026),('efb460',1.135,.06,.027),('d88536',1.009,.415,.024)]:
        ring(h,0,0,z,rad,t)
    for j in range(25):
        phi=j*2*pi/25
        a=1.15
        ball('ffd489',a*cos(phi),a*sin(phi),-.034,.038,.036,.061)
    can(dark,0,0,.739,1.058,.212,r=.047)
    ring(metal,0,0,.813,1.002,.099)
    ring('fffbee!',0,0,.882,.992,.027)
    can('494e1c',0,0,.812,.961,.107)
    for j in range(783):
        a=r()*pi*2;d=math.sqrt(r())*.922
        x,y=d*cos(a),d*sin(a);z=.882+(.94-d)*.076-.056*x+r()*.048
        if x>.16 and wet:z-=.053
        h=random.choice(['506723','7d922b','b6bd4a','ddb86a','6c8422','9db035','437428','5a7423'])
        if wet and x>.09:h=random.choice(['4d5d16','6f7414','928332'])
        ball(h,x,y,z,.045+r()*.046,.016+r()*.023,.023,r()*pi)
    if wet:
        for j in range(42):
            a=r()*2*pi;rad=math.sqrt(r())*.382
            ball('e6d99c',.478+rad*cos(a),.02+rad*sin(a),.991,.028+r()*.055)
    # stainless-steel straw, bent at the mouth
    v=Vector((.918,.30,1.30))
    p=Vector((.34,.01,.886));q=p+v
    bar(dark,p,q,.096);bar(metal,p+Vector((-.02,0,.022)),q,.084)
    for a in [.34,.4,.8]:bar(gold,p+v*a,p+v*(a+.03),.11)
    bar(metal,q,q+Vector((.201,.213,.25)),.087)
    bar('f6e1a7!',q+Vector((.2,.205,.246)),q+Vector((.34,.33,.385)),.099)
def plate(inner='fff8eb',edge='18a4aa'):
    can('b3ab9e',0,0,.16,2.04,.225,r=.109)
    can(inner,0,0,.276,2.173,.253,r=.123)
    ring(inner,0,0,.419,1.99,.188)
    ring(edge,0,0,.56,2.036,.062)
    ring(edge,0,0,.431,1.682,.032)
def leaf(h,x,y,z,size,rot):
    a=st.root;off(x,y,z);tilt(-.09,.067,rot)
    ball(h,0,.61*size,0,.431*size,.761*size,.125*size)
    bar('b4d547',(0,-.1*size,.115*size),(0,1.184*size,.109*size),.021*size)
    for k in range(3):
        for s in [-1,1]:bar('98c842',(0,(.148+.26*k)*size,.12*size),(s*(.26-.002*k)*size,(.41+.24*k)*size,.101*size),.012*size)
    st.root=a
def thermo(i,col):
    at(i,scale=1.01);off(.09,-.18)
    for d in [-1,1]:box(ink,-1.058,d*1.05,.4,.86,.288,.35,.125)
    box(ink,-1.411,0,.42,.336,2.31,.439,.16)
    box('314549',-1.415,0,.59,.29,1.99,.206,.09)
    def tube(c,y,rr,h,rnd=.044):can(c,0,y,.66,rr,h,r=rnd,rot=(-pi/2,0,0))
    tube(col,-.18,.929,3.579,.191)
    tube(metal,-1.95,.936,.308,.083)
    tube(dark,-2.1,.881,.109)
    for k in [-1.69,-1.54,1.021,1.188]:tube(col,k,.946,.079)
    tube(metal,1.51,.946,.368,.07)
    tube(dark,1.79,.663,.212)
    tube(ink,1.964,.553,.353,.074)
    tube('ec3126',2.214,.381,.286)
    box('f94326',-.297,2.32,.706,.673,.338,.405,.115)
    tube('fbd056',.88,.933,.093)
    # Enamel flag decal
    box(ink,0,-.281,1.595,1.022,.896,.059,.038,-.112)
    box('7bd7ff',0,-.274,1.63,.922,.794,.046,.031,-.112)
    box('fffde7',0,-.274,1.659,.929,.272,.035,.011,-.112)
    can('ffa817',0,-.274,1.69,.126,.048)
mate(0,.909)
at(1);plate('159ca4','f9dc72')
for i in range(9):
    a=i*pi*.333
    t=1.052 if i<6 else .59
    box('fffce7',cos(a)*t,sin(a)*t,.884 if i<6 else 1.695,.89,.896,.908,.11,a+.35)
at(2)
for i in range(6):leaf(['149539','3ba431','067f3b'][i%3],0,0,.08+i*.075,1.537,i*pi/3)
for i in range(3):leaf(['83d324','54bd22','36a63c'][i],0,0,.872+i*.139,1.157,(2*i+.366)*pi/3)
at(3,scale=.94);off(-.536,.47);leaf('5dad1e',.376,.29,.13,1.54,-.593)
ball('ffcf0e',0,0,.5,1.916,1.37,1.36,-.614)
off(1.097,-1.05,1.526);tilt(-.16,-.24)
can('ffcb01',0,0,0,1.489,.695,r=.156)
can('fff3bd',0,0,.34,1.39,.114)
for j in range(9):
    a=j*pi*2/9
    pts=[(.146*cos(a),.146*sin(a))]+[(1.214*cos(a+(k-3)*.104),1.214*sin(a+(k-3)*.104)) for k in range(7)]
    poly('ffe041' if j%2 else 'ffe85c',pts,.41,.051)
thermo(4,'007568!')
at(5);plate('fffbea','258bb7')
for j in range(3):
    a=st.root;tilt(0,0,2*pi*j/3);off(0,1.04,.679)
    for i in sorted(range(-4,5),key=lambda i:-abs(i)):
        b=1-abs(i)*.169
        ball('b75e18',i*.245,-i*i*.044,.045,.34*b,.731*b,.419*b,i*.29)
        ball('ef932f',i*.245,-i*i*.044,.112,.319*b,.719*b,.404*b,i*.29)
        ball('ffbf58',i*.245-.06,-i*i*.044+.07,.11+.369*b,.111*b,.26*b,.059,i*.29)
    st.root=a
at(6);plate('f6f7df','dc372b')
for j in range(7):
    x,y=(0,0) if j==6 else (1.257*cos(j*pi/3),1.257*sin(j*pi/3));z=.63 if j!=6 else 1.233
    for k,h in enumerate(['e7b166','8a3a1a','ffca74']):
        can(h,x,y,z+k*.155,.621 if k!=1 else .602,.176,r=.052)
    if j%2:
        for k in range(22):
            u=r()*pi*2;rr=r()*.48
            ball('fff4cf',x+cos(u)*rr,y+sin(u)*rr,z+.411,.055,.042,.025)
    else:
        can('632917',x,y,z+.4,.616,.157,r=.076)
        for k in range(-2,3):
            w=math.sqrt(.32-(k*.199)**2);bar('974326',(x-w,y+k*.194,z+.48),(x+w,y+k*.194,z+.48),.028)
at(7)
box('007447',0,0,.617,3.1,4.048,1.141,.254)
box('2aad4b',0,.144,.972,2.978,3.627,.595,.16)
for d in [-1,1]:
    box('087a37',0,d*2.088,.73,3.11,.36,.216,.091)
    for j in [-1,1]:box('0f8c36',0,d*2.088+j*.06,.84,3.04,.067,.052,.024)
box('167839',0,0,1.233,3.023,1.406,.177,.068,-.069)
box('ffcb1e',0,.03,1.273,3.01,1.195,.147,.063,-.069)
letters('YERBA','086236',0,.066,1.377,.84)
box('e73329',0,-1.36,1.273,2.884,.36,.108,.026)
leaf('198143',0,.743,1.286,.706,-.69);leaf('98d92a',0,.743,1.336,.69,.651)
for idx in [8,9]:
    at(idx);can('b76134',0,0,.396,1.52,.59);can('573323',0,0,.72,1.441,.266);ring('ee8451',0,0,.797,1.476,.189)
    for k in range(17):
        a=k*2.413
        leaf(['258433','5bb43b','3e9b31','92c233'][k%4],0,0,.93+k*.088,1.623-k*.041,a)
    if idx==9:
        for j in range(7):
            a=j*2.399;rr=math.sqrt(j)*.593;x=rr*cos(a);y=rr*sin(a)
            for k in range(6):ball(['fff9ee','ff9824','f74053'][j%3],x+.26*cos(k*pi/3),y+.26*sin(k*pi/3),2.82,.262,.193,.156,k*pi/3)
            ball(gold,x,y,2.95,.19)
at(10);plate('de5343','ffca30')
for i in range(17):
    a=2.4*i;d=1.53*math.sqrt(i/16)
    box('f8c367',d*sin(a),d*cos(a),.58+(1.55-d)*.41,.582,.691,.397,.111,a)
    for u in range(3):ball('bf7332',d*sin(a)+(u-1)*.07,d*cos(a),.781+(1.55-d)*.41,.031)
at(11)
for j in range(3):
    box(['fff6dc','70c9f4','fff6dc'][j],0,0,.186*j+.17,3.832,3.832,.237,.079,j*.056)
for j in range(3):box('5eb9ed',0,-1.35+j*.32,.691,3.752,.118,.048,.019,.109)
mate(12,.04);mate(13,.04,True)
at(14)
poly('de8116',[(-1.48,-1.215),(-2.06,1.32),(-.917,.493),(0,1.915),(.917,.493),(2.06,1.32),(1.48,-1.215)],0,.41)
poly('ffC003',[(-1.434,-1.102),(-2.014,1.39),(-.91,.587),(0,1.92),(.91,.587),(2.014,1.39),(1.434,-1.102)],.424,.27)
for i in range(3):
    x=(i-1)*1.985;ball('ffdb39',x,1.421 if x else 1.91,.757,.27)
box(gold,0,-1.264,.716,3.366,.58,.495,.201)
box('ffe067',0,-1.17,.976,3.089,.092,.123,.051)
for x in [-.97,0,.97]:box('07a18a' if x else 'db3026',x,.036,.766,.424 if x else .646,.424 if x else .646,.292,.139,pi/4)
thermo(15,'c53426!')
render('objetos',4,4,D,444,27)
