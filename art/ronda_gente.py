import os,sys
sys.path.insert(0,os.path.join(os.getcwd(),'art'))
import studio as st
from studio import *
random.seed(9828)
ink='302034';blue='15314e';gold='ffb018';cream='fff8dd'
def curve(h,pts,r):
    d=bpy.data.curves.new('Curva','CURVE')
    d.dimensions='3D';d.resolution_u=16;d.bevel_depth=r;d.bevel_resolution=4;d.use_fill_caps=True
    s=d.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for point,co in zip(s.bezier_points,pts):
        point.co=co;point.handle_left_type='AUTO';point.handle_right_type='AUTO'
    d.materials.append(material(h));place(d,0,0,0,0)
    for p in [pts[0],pts[-1]]: ball(h,*p,r)
def circle(h,x,y,z,rad,r):
    curve(h,[(x+rad*cos(i*pi/5),y+rad*sin(i*pi/5),z) for i in range(11)],r)
def make(i,smiling):
    at(i+smiling*8,scale=.954)
    skin,nose,hair,shirt=[
        ('ffbb87','fc8969','73331e','ec454a'),('d68756','c16044','341e1a','48b2e5'),
        ('e6a16f','cf7049','4d2a16','8fc93e'),('ffcb9f','ff9177','c04b1e','8045bb'),
        ('fcb889','eb8566','e0d7c9','288692'),('a66142','884330','231b2a','ffba22'),
        ('f3aa6a','dd7347','431e17','365989'),('f7b387','e87760','fff2e6','d75089')][i]
    # Shoulders and ribbed collars
    ball(shirt,0,-1.975,.01,1.632,.609,.784)
    ball(cream if i in [1,3,6,7] else shirt,0,-1.679,.52,.793,.469,.342)
    ball(skin,0,-1.477,.644,.522,.412,.347)
    if i==1:
        for k in [-1,1]:
            box('fffdfa',k*.555,-2.127,.716,.349,.809,.114,.059,k*.114)
            box('ecbc28',k*.14,-2.173,.797,.12,.121,.082,.04,.74)
    if i==7:
        for k in range(-4,5):ball(cream,k*.199,-2.045+.022*k*k,.887,.12)
    if i==0:
        for k in [-1,1]:ball('fff6cd',k*.994,-2.043,.63,.155)
    if i==4:box('fee982',0,-2.146,.882,.25,.25,.17,.079,.75)
    if i in [0,3,5,7]:
        for k in [-1,1]:
            ball(hair,1.194*k,-.02,-.023,.739,1.57,.85,k*.24)
            if i in [0,3]:ball(hair,k*1.376,-1.13,-.003,.591,.901,.567,k*.123)
    ball(hair,0,.31,.07,1.778,1.867,1.201)
    for d in [-1,1]:
        ball(skin,d*1.545,-.227,.61,.348,.402,.252)
        ball(nose,d*1.679,-.213,.824,.137,.182,.067)
        if i in [0,3,5,7]:ball(gold if i!=7 else cream,d*1.658,-.541,.938,.125)
    ball(skin,0,-.074,.668,1.572,1.59,1.393)
    for d in [-1,1]:
        x=d*.634
        if not smiling:
            ball('291d24',x,-.128,1.951,.162,.227,.101)
            ball('fffdee',x-.056,-.054,2.05,.053,.06,.024)
        else:curve(ink,[(x-.203,-.134,1.98),(x,-.013,2.018),(x+.203,-.13,1.98)],.068)
        curve(hair if i not in [4,7] else '835445',[(x-.203,.331-d*.048,1.952),(x,.415,1.927),(x+.203,.33+d*.04,1.838 if d==1 else 1.995)],.074)
        ball(nose,.999*d,-.443,1.703,.242,.111,.078,d*-.082)
    ball(nose,0,-.371,2.066,.168,.141,.129)
    if smiling:
        ball('6f2929',0,-.829,1.902,.424,.28,.092)
        ball('fff7eb',0,-.734,1.991,.389,.104,.032)
        ball('ff705d',0,-.979,1.97,.216,.083,.036)
    else:curve('542629',[(-.278,-.717,1.95),(0,-.853,1.914),(.278,-.717,1.95)],.051)
    if i in [4,7]:
        for k in [-1,1]:
            x=k*.642
            circle('793934' if i==7 else blue,x,-.163,2.085,.495,.069)
            bar(blue,(k*1.133,-.13,2.041),(k*1.648,-.154,.942),.064)
        curve('3e3846',[(-.116,-.067,2.11),(0,.011,2.133),(.116,-.067,2.11)],.064)
    if i in [0,3]:
        side=1 if i==0 else -1
        ball(hair,-.477*side,1.191,1.49,1.34,.621,.64,side*.394)
        ball(hair,1.081*side,1.039,1.35,.821,.578,.581,-side*.83)
        for d in [-1,1]:ball(hair,d*1.495,.443,1.015,.302,.757,.453,d*.135)
        if i==3:
            for d in [-1,1]:ball('ec4048',d*1.395,1.386,1.494,.305,.42,.284,d*.43)
            curve('ef4c4b',[(-1.543,1.128,1.684),(-.935,1.84,1.779),(0,2.061,1.476),(.874,1.829,1.439),(1.556,1.026,1.509)],.132)
            for d in [-1,1]:ball('ff604b',1.094+d*.334,1.858,1.942,.406,.271,.262,d*.435)
            ball('ffbf23',1.094,1.84,2.131,.206)
            for d in [-1,1]:
                for j in range(3):ball('c8643c',d*(.788+.15*j),-.388-.11*(j%2),1.864,.049)
        else:
            ball(hair,-.426,1.799,.092,.872,.628,.839)
            bar('10ccb6',(-1.609,.53,1.639),(-1.038,.91,2.03),.089)
            bar('ffd046',(-1.56,.278,1.633),(-1.158,.591,2.027),.065)
    if i==1 or i==5:
        if i==5:
            for k in [-1,1]:
                ball(hair,k*1.345,1.531,.856,.856,.799,.849)
                ball('ffbc1e',k*1.285,1.242,1.45,.679,.173,.373,-k*.526)
        for j in range(13):
            a=j*pi/12
            ball(hair,1.469*cos(a),.228+1.535*sin(a),.841,.391,.442,.39)
        for j in range(7):
            x=-1.291+j*.434
            ball(hair,x,.891+random.random()*.197+(i==5)*.273,1.571,.447,.396,.442)
        if i==5:ball(hair,-.461,1.118,1.704,.756,.412,.41,.45)
    if i==2:
        ball('116e6e',0,1.398,.865,1.858,1.021,1.026)
        ball('efb611',0,2.349,.951,.211,.139,.292)
        ball('0b5d65',.409,.865,1.826,1.686,.392,.342,-.083)
        box('f7eacd',.196,1.582,1.879,1.037,.653,.166,.098,-.03)
        can('f7ad14',.195,1.574,1.997,.209,.136)
        for d in [-1,1]:ball(hair,d*.313,-.637,2.065,.406,.159,.117,-d*.26)
    if i==4 or i==7:
        for k in range(9):
            a=k*pi/8
            ball(hair,1.54*cos(a),.29+1.654*sin(a),.791,.369,.395,.41)
        if i==4:
            ball(skin,0,.993,.843,1.366,.945,.942)
            for d in [-1,1]:ball(hair,d*.29,-.695,2.064,.353,.141,.156,-d*.182)
        else:
            ball(hair,-.551,1.767,.902,.916,.736,.816)
            for j in range(5):
                x=(j-2)*.679
                ball(hair,x,1.23-abs(x)*.197,1.446,.58,.538,.477)
    if i==6:
        ball('f7771a',0,1.501,1.168,1.755,.816,1.081)
        ball('ffc22d',0,2.245,1.263,.378,.321,.421)
        box('ffac19',0,1.036,1.569,3.61,.753,1.201,.371)
        for j in range(-8,9):
            box('ff9119',j*.183,1.031,2.163,.037,.584,.028,.014)
        box(blue,.547,1.041,2.204,.623,.486,.16,.063)
        box('fff0d1',.547,1.049,2.291,.265,.249,.042,.015,.78)
        for d in [-1,1]:
            for j in range(5):
                a=.264+j*.211
                ball('844933',d*1.273*cos(a),-.488-1.055*sin(a),1.641,.062,.074,.041)
for i in range(8):
    for k in range(2):make(i,k)
render('amigos',4,4,D,318,28)
