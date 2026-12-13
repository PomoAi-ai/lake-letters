# Directed in the drawing's side elevation. Each knot contains the horizontal
# and vertical control point, half-width and lateral position in space (mm).
# Use a transported elliptical section. The near locks cross back through the
# interior and the ends remain free to lift away from one another.
def projected_stroke(pivot):
    # Depth is a property of each drawn lock. A small shared drift follows
    # the wind, leaving both halves of the part free to trail straight back.
    number=0
    def flow(name,tone,turn,knots,depth=.44,fine=False,shine=.385,mantle=None):
        nonlocal number
        number+=1
        strand=number*2.399963
        # Back-project each art-directed knot to its own depth. The hair is
        # modelled in 3D with an elliptical cross-section, including its reverse.
        eye=V((.931,-4.769,1.006))
        aim=V((.007,0,.865))
        forward=(aim-eye).normalized()
        right=forward.cross(Z).normalized()
        vertical=right.cross(forward)
        focal=(eye-aim).length*992/1.79
        points=[]
        for i,(x,z,w,d) in enumerate(knots):
            root=smooth(588,702,x)
            offset=x+19*root
            ray=forward+(right*(offset-793)+vertical*(496-z-10*root))/focal
            distance=(-d*.001-eye.y)/ray.y
            q=eye+ray*distance-HEAD
            q=M.Rotation(.026,3,'Z')@q
            reach=-q.x
            air=smooth(.043,.318,reach)
            t=i/(len(knots)-1)
            gust=.034*sin(strand+4.9*t)+.026*cos(.623*strand+8.7*t)
            q.y=q.y*(.78+.337*air)+air*(.046*reach+gust)
            q.x-=.099*air
            # At cycling speed the wind supports the wide sections near the
            # nape. Gravity and free twist take over at independent distances.
            middle=air*(1.-smooth(.698,1.363+.13*cos(strand),reach))
            crest=smooth(301,112,z)
            q.z=q.z*(1.-.353*middle)+.062*middle+.022*air*crest
            q.z+=air*(.038*cos(strand*.721)+.023*sin(strand+6.2*t))
            q.z+=air*.018*sin(reach*10.+strand*.62)
            q.z-=smooth(.33,1.406,reach)*(.067+.117*max(0.,.137+q.z))
            q.z+=.059*air*smooth(.713,1.21,reach)*crest
            lift=smooth(.075,.581,reach)*(1.-smooth(.813,1.404,reach))
            q.z+=lift*(.057+.015*sin(6.1*reach+strand))
            q.y+=.031*lift*sin(6.34*reach-1.26*strand)
            # Flatten the highest gust without clipping its tips. A second
            # ripple gives the far, broad ribbon a bowed edge from overhead.
            q.z-=(.594-.129*smooth(.547,1.1,reach))*smooth(.083,.39,reach)*max(0.,q.z-.069)
            q.y+=air*.025*sin(13.4*reach+strand*.329)*smooth(.051,.147,q.z)
            envelope=smooth(.063,.412,reach)*(1.-.865*smooth(.948,1.31,reach))
            half=w*distance/focal*(1.-.166*envelope)
            points.append((*q,max(.00019,half*(.655 if not fine else .622))))
        if points[0][0]<-.132:
            start=V(points[0][:3])
            r=min(.033,points[0][3])
            origin=V((-.061,.013,-.023))
            n=max(2,int((origin-start).length/.115))
            for j in reversed(range(1,n)):
                t=j/n
                q=origin.lerp(start,t)
                q.z+=.066*sin(pi*2*t+.55*strand)*sin(pi*t)+.039*sin(pi*t)
                q.y+=.061*sin(strand+4.8*t)*sin(pi*t)
                points.insert(0,(*q,r*(.68+.42*t)))
            points.insert(0,(-.061,.013,-.023,max(.00046,r*.55)))
        curl(name,points,pivot,V((.659,-1.,.333*sin(strand))).normalized(),tone,depth*.608,turn,shine+.118*sin(len(knots)*1.7+turn*8.3),fine,14,mantle)

    return flow


def long_curls():
    pivot=anchor('Long curls · lake wind',HEAD)
    flow=projected_stroke(pivot)
    flow('Nape · copper shadow',3,.44,[
         (697,118,36,2),(654,161,62,-13),(613,228,53,-25),(532,263,45,-61),
         (435,235,34,-72),(351,252,32,-47),(319,327,27,-22),
         (350,380,20,23),(404,375,11,30),(412,344,5,39),(392,342,.14,25)],.81)
    flow('Spiral · far crest',1,-.65,[
         (695,85,22,-23),(617,125,43,-73),(529,154,35,-119),(433,134,28,-116),
         (365,118,18,-105),(337,144,18,-124),(337,201,8,-115),(322,215,.13,-88)])
    flow('Far sky ribbon',2,-.94,[
         (686,108,21,-32),(624,121,41,-91),(533,168,38,-128),(451,190,36,-147),
         (383,148,19,-130),(324,85,12,-109),(271,87,8,-80),(258,115,5,-68),(279,142,.14,-42)],.48)
    flow('Double arch · middle',0,.68,[
         (702,120,33,-44),(637,179,56,-107),(542,197,47,-125),(449,186,42,-160),
         (355,211,39,-128),(280,169,24,-82),(206,102,12,-71),(151,104,9,-101),
         (132,156,6,-138),(162,176,3,-135),(177,163,.16,-121)],.69)
    flow('Apricot · high return',2,-.73,[
         (665,145,28,-67),(585,201,55,-164),(454,222,51,-166),(353,208,34,-155),
         (269,157,38,-133),(194,163,30,-112),(134,139,18,-63),(75,144,16,-43),
         (42,195,9,-42),(63,218,5,-27),(82,204,.16,-14)],.53)
    flow('Trailing wave · reverse',0,1.08,[
         (693,114,26,-6),(639,167,31,-14),(544,216,52,-25),(423,244,41,-7),
         (330,209,44,-45),(222,174,42,-74),(168,204,34,-89),
         (145,268,26,-68),(179,304,23,-74),(252,324,19,-51),
         (285,281,11,-29),(261,254,5,-13),(237,269,.14,5)],.55)
    flow('Trailing wave · edge light',2,-1.16,[
         (486,176,8,-34),(397,242,23,-57),(331,257,30,-50),(230,237,21,-76),
         (135,269,23,-67),(63,240,16,-41),(22,231,10,-19),
         (2,252,8,-5),(17,271,5,3),(32,266,2,21),(29,250,.2,23)])
    flow('Hidden spiral · lower',1,-.87,[
         (689,151,28,-31),(651,222,42,-101),(597,287,40,-128),(498,298,35,-120),
         (428,264,43,-147),(338,250,34,-134),(253,294,30,-142),
         (231,366,22,-131),(281,393,14,-110),(320,366,5,-92),(312,336,.16,-64)],.59)
    flow('Lower loops · curl out',0,.99,[
         (695,156,33,-55),(637,195,60,-95),(604,280,41,-148),(551,336,28,-180),
         (465,341,25,-173),(390,307,28,-141),(312,308,36,-70),(272,353,20,-48),
         (287,397,16,-31),(332,407,9,-5),(354,386,5,10),(338,372,.15,24)],.45)
    flow('Falling light',2,-.74,[
         (647,197,33,-23),(573,261,49,-45),(501,287,32,-65),(467,346,21,-52),
         (413,377,14,-34),(379,401,21,-31),(388,434,7,-26),(405,434,.13,12)],.57)
    flow('Peach · undercurl',2,.94,[
         (558,231,21,-68),(457,258,32,-129),(357,296,34,-177),(300,351,31,-190),
         (220,367,26,-151),(171,385,18,-105),(159,431,8,-52),(173,442,.16,-31)],.51)
    # Long rising whorl behind the temple with pockets of sky between tips.
    flow('Copper cape · near side',0,.79,[
         (688,118,27,36),(633,168,54,83),(539,210,45,104),(434,201,43,105),
         (341,250,36,91),(267,274,36,73),(188,256,29,100),(147,203,18,93),
         (159,160,8,49),(194,150,5,21),(216,173,.15,-4)],.515)
    flow('Copper cape · turn',1,-.875,[
         (663,145,31,51),(613,220,48,88),(529,252,48,112),
         (430,254,42,136),(334,224,41,73),(271,159,32,54),(227,147,20,41),
         (190,181,14,6),(206,209,.22,-23)],.56)
    flow('Long rising scroll',0,1.16,[
         (683,129,22,43),(615,179,33,88),(557,210,29,133),(505,187,24,154),
         (456,137,24,138),(401,136,18,110),(360,174,15,82),(380,218,9,71),
         (409,233,5,37),(431,223,.16,13)],.45)
    flow('Copper cape · flare',0,-.72,[
         (656,154,12,65),(583,212,34,111),(487,234,33,145),(394,230,33,167),
         (320,185,30,192),(264,143,30,183),(189,160,26,137),(166,220,17,110),
         (178,257,7,90),(208,265,.15,85)],.468)
    flow('Outer lock · summer',0,.66,[
         (638,176,29,74),(552,244,36,117),(416,275,39,135),(339,245,35,113),
         (280,239,41,90),(224,284,35,58),(164,294,32,45),(104,262,25,20),
         (65,263,13,0),(31,294,10,-13),(30,324,7,-26),(56,344,4,-37),(71,333,.16,-48)],.59)
    flow('Copper cape · bottom',1,-.79,[
         (667,161,19,47),(618,224,37,78),(548,257,36,105),(468,288,37,108),
         (378,272,32,140),(284,305,36,155),(234,343,23,117),(193,343,14,69),
         (151,301,9,14),(144,269,.18,-19)])
    flow('Copper cape · facing',0,.96,[
         (682,138,21,62),(624,196,32,134),(544,227,32,176),(467,219,25,223),
         (383,238,30,235),(331,289,25,226),(334,341,21,195),(371,365,13,147),
         (424,353,7,124),(447,317,.22,97)],.43)
    flow('Lantern loop',2,-.78,[
         (626,192,12,44),(574,276,26,114),(525,308,27,153),(466,308,21,186),
         (424,271,20,194),(428,213,15,195),(454,182,11,179),(498,181,7,142),
         (513,211,3,125),(501,222,.18,100)],.42)
    flow('Under light · long turn',2,.94,[
         (645,172,14,42),(597,239,18,104),(529,272,24,141),(468,278,19,167),
         (389,264,24,214),(304,300,21,189),(254,357,17,182),
         (272,394,13,137),(310,411,8,93),(342,385,.16,37)],.426)
    flow('Shoreline curl',0,-1.14,[
         (606,247,11,61),(555,287,36,112),(463,317,27,137),(387,307,34,159),
         (337,317,27,178),(298,352,24,141),(242,355,16,113),(191,333,13,84),
         (151,333,4,62),(138,355,.15,45)],.54)
    flow('Front return · cinnamon',1,-.55,[
         (654,162,18,81),(609,250,20,125),(555,301,27,165),(502,320,20,192),
         (438,311,14,174),(403,294,16,211),(371,303,9,212),
         (366,334,5,185),(380,345,.16,171)],.46)
    flow('Cheek · lake breeze',0,-.48,[
         (681,148,7,82),(662,177,16,124),(622,197,17,159),(576,198,19,179),
         (536,216,11,161),(508,231,5,141),(487,226,.14,121)],.422)
    flow('Loose curl · at the nape',1,.86,[
         (696,145,17,7),(675,182,18,73),(635,208,14,130),(614,242,17,157),
         (582,266,18,184),(522,275,8,219),(481,261,.22,169)],.421)
    flow('Nape · rebound',2,-.8,[
         (655,170,6,81),(647,190,11,125),(619,218,9,166),(586,233,8,179),
         (562,231,5,188),(539,217,3,159),(536,206,.21,131)],.4,mantle=curl_surface(pivot))
    flow('Corkscrew · below the wave',2,.66,[
         (459,288,7,122),(420,286,13,141),(392,311,16,189),(363,354,13,187),
         (321,372,14,124),(274,355,8,105),(244,365,5,94),(236,385,.11,8)],.38)
    # Broad strokes, full at the elbow of the wave, end in a tapered hook.
    flow('Summer squall · open crest',2,-.691,[
         (674,134,18,30),(602,197,27,68),(527,199,33,108),(446,179,29,107),
         (378,128,20,122),(351,113,14,148),(312,120,12,157),(298,148,8,141),
         (314,172,5,136),(331,161,.21,113)],.54,False,.429)
    flow('Summer squall · underturn',1,.974,[
         (649,134,19,0),(551,195,38,27),(456,231,46,96),(342,197,43,181),
         (270,167,38,165),(202,192,33,133),(185,241,23,103),(207,281,16,66),
         (246,279,9,43),(253,256,4,33),(242,248,.26,51)],.528,False,.53)
    flow('Summer squall · crest light',2,-.729,[
         (593,185,11,65),(472,221,23,147),(379,195,26,153),(275,137,21,149),
         (223,141,12,122),(205,161,6,110),(217,185,.17,88)],.51,False,.468)
    flow('Summer squall · on the wind',0,.81,[
         (592,238,22,81),(489,244,42,94),(355,276,31,117),(235,235,23,105),
         (148,218,32,51),(82,243,28,35),(57,295,18,47),(77,341,13,53),
         (107,348,8,41),(125,323,3,17),(116,313,.17,44)],.58,False,.521)
    flow('Summer squall · straw',2,.412,[
         (529,215,14,-97),(378,201,24,61),(249,197,34,81),(166,159,21,64),
         (107,142,14,45),(67,165,9,17),(56,208,8,1),(75,219,5,-17),
         (92,202,.28,-41)],.357,False,.487)
    # Secondary arcs with a defined entrance, crest and exit. Keep each
    # calligraphic taper distinct even when the main mass rolls in a gust.
    # A third coordinate opens the loop in depth where the return
    # would otherwise lie edge-on above the passenger's head.
    strokes=[
        [(579,177),(532,166),(492,103),(466,88),(441,97),(444,136),(483,149)],
        [(607,202),(561,191),(534,136),(510,120),(487,125),(473,146)],
        [(610,231),(569,258),(490,265),(438,313),(438,365),(471,378),(503,353),(498,321)],
        [(577,262),(533,337,19),(480,359,-31),(426,331,-23),(382,334),(337,381,-19),(352,409,18),(380,403,26)],
        [(396,194),(341,145),(296,98),(267,105),(260,148),(224,166)],
        [(500,234),(458,218),(398,175),(376,151),(380,129),(412,131)],
        [(397,188),(341,155),(310,94),(265,82),(243,109),(269,147)],
        [(292,306),(224,320),(149,267),(109,202),(91,150),(128,133),(173,161)],
        [(263,154),(218,141),(183,112),(142,113),(123,146),(135,173)],
        [(137,222,22),(84,198,7),(53,206,-38),(26,237,-36),(38,272,-12),(63,270,17)],
        [(120,286),(97,313),(67,313),(47,325),(53,349),(81,352)],
        [(218,344),(198,364),(192,409),(210,428),(243,424)],
        [(486,240),(409,231,11),(344,264,27),(304,328,28),(325,348,-31),(361,318,-36)],
        [(519,235),(480,234),(418,256),(379,253),(343,240)],
        [(652,141),(612,177),(564,192),(519,188),(494,166)],
        [(627,216),(574,278,8),(546,334,11),(513,357,-15),(486,356,-36)],
        [(609,269),(569,293),(514,286),(452,290),(406,319),(399,344),(415,351)]]
    mantle=curl_surface(pivot)
    for i,shape in enumerate(strokes):
        for j in (0,1):
            points=[]
            for k,point in enumerate(shape):
                x,z=point[:2]
                f=k/(len(shape)-1)
                a=sin(f*pi)**.76
                w=(1.6 if j else (7.15 if i%3 else 4.6))
                lateral=(145+54*sin(i*5.7+f*3.4)+58*sin(f*pi)-j*21.)
                if len(point)==3:lateral+=point[2]
                points.append((x-6*j*f,z+9*j*sin(f*pi*1.31),.14+w*a,lateral))
            flow('Gossamer loop · %02d'%i,2 if j else i%2,.46+.38*sin(i),points,.49,True,.51,mantle)


    temple_waves(pivot)
    return pivot


def temple_waves(pivot):
    # Secondary sections behind both temples. Their S turns read from
    # the handlebars as well as from the shore. Coordinates are real mm.
    fore=anchor('Ear · swept waves',HEAD,(0,0,YAW))
    def loose(name,controls,tone,twist,crest,thin=False):
        at_head=controls[-1][1]<0
        knots=[]
        for a,b,h,r in controls:
            side=.728*b if at_head else b*(.722-.328*smooth(98,368,-a))
            knots.append(((.788 if at_head else 1.)*a*.001,side*.001,h*.001,r*.001))
        curl(name,knots,fore if at_head else pivot,
             V((1.,-.219,.31)).normalized(),tone,.362,twist,crest,thin,13)
    loose('South wind',[
        (-37,32,33,28),(-117,125,29,45),(-151,173,-4,42),(-217,232,-21,38),
        (-281,296,9,32),(-298,354,-6,24),(-267,387,-42,19),(-211,358,-76,12),
        (-183,326,-62,6),(-176,322,-36,.31)],0,.662,.49)
    loose('Loosened coil',[
        (-59,39,51,24),(-138,129,61,33),(-183,188,29,36),(-197,242,20,28),
        (-236,301,58,25),(-247,342,63,19),(-218,369,36,12),(-208,363,14,.17)],2,-.86,.32)
    loose('Vermilion · cool return',[
        (-68,55,3,21),(-114,134,-7,39),(-141,207,-63,33),(-135,262,-89,25),
        (-165,323,-79,21),(-254,353,-111,19),(-263,313,-149,15),(-224,282,-141,8),
        (-178,281,-105,4.1),(-162,302,-102,.23)],0,-.48,.467)
    loose('Amber cascade',[
        (-42,64,0,31),(-122,113,-16,35),(-147,183,-49,33),(-181,239,-45,27),
        (-223,307,-1,25),(-212,364,16,21),(-181,406,-11,14),(-159,404,-38,8),
        (-155,384,-56,4),(-162,380,-71,.31)],1,.433,.553)
    loose('Amber · edge',[
        (-75,71,-32,17),(-113,129,-59,24),(-117,175,-99,21),(-151,231,-143,18),
        (-173,223,-176,15),(-152,171,-183,11),(-126,149,-158,.34)],2,.623,.31)
    # S-curves on the lake side keep air between the outer curls when
    # viewing the rider over the handlebars.
    loose('Apricot · swan neck',[
        (-52,77,37,11),(-132,158,47,24),(-192,213,31,29),(-266,277,49,25),
        (-341,314,107,21),(-398,362,121,17),(-433,408,87,14),(-493,418,31,10),
        (-568,397,-8,6),(-616,368,-14,.25)],0,.49,.36)
    loose('Apricot · breeze',[
        (-63,78,13,8),(-154,160,21,24),(-226,248,-11,26),(-278,289,-36,24),
        (-349,372,-28,21),(-435,431,9,19),(-513,468,1,18),(-569,493,-42,14),
        (-624,479,-98,9),(-692,438,-112,7),(-734,412,-89,4),(-746,423,-64,.25)],1,-.57,.51)
    loose('Free strand · leeward',[
        (-59,113,17,4),(-154,171,65,6),(-257,278,52,6),(-318,316,111,4.6),
        (-378,381,139,3),(-417,440,91,2),(-457,447,42,.17)],2,.57,.51,True)
    loose('Apricot · evening loop',[
        (-68,50,-23,14),(-132,122,-56,22),(-211,193,-97,25),(-302,262,-104,23),
        (-388,324,-65,22),(-493,403,-87,23),(-523,447,-149,19),(-602,437,-207,16),
        (-645,403,-236,11),(-701,359,-223,7),(-739,340,-191,3),(-754,359,-174,.22)],0,.588,.62)
    loose('Russet helix',[
        (-51,-39,36,19),(-129,-94,22,38),(-169,-145,11,29),(-202,-202,33,28),
        (-265,-276,15,19),(-337,-297,-24,11),(-391,-257,-43,5),(-441,-232,-19,.34)],0,-.57,.485)
    loose('Copper shoulder · swell',[
        (-64,-45,-1,21),(-128,-112,-29,36),(-166,-169,-49,29),
        (-203,-232,-28,25),(-273,-292,-46,21),(-334,-304,-99,15),
        (-365,-259,-127,13),(-395,-219,-114,9),(-405,-213,-86,.32)],0,.746,.561)
    loose('Copper shoulder · counter curl',[
        (-98,-23,-36,23),(-136,-108,-56,31),(-171,-154,-81,31),
        (-203,-176,-111,23),(-258,-222,-127,18),(-278,-260,-101,15),
        (-327,-273,-72,7),(-354,-268,-41,.22)],2,.47,.317)
    loose('Long copper arc',[
        (-69,-38,26,8),(-153,-98,15,11),(-212,-154,22,12),(-218,-203,29,9),
        (-233,-254,51,7),(-272,-238,21,.23)],2,-.35,.32,True)
    loose('Outer whorl',[
        (-58,42,32,11),(-117,138,57,19),(-141,181,94,17),
        (-169,248,101,15),(-209,281,66,9),(-242,258,46,5),(-274,235,61,.37)],2,-.36,.38,True)



def wind_roots(pivot):
    """A second parting where the hair streams away from the back of the head."""
    back=V((-.966,.281,.214)).normalized()
    # Wrap the whorl over the occiput. The roots sit inside the back of the
    # crown, the middle sections arc over the nape, and the ends are free.
    # Units are millimetres from the neck pivot in the same space as flow().
    def arc(label,tone,phase,glow,path):
        def draw(title,controls,shade,spin,depth,light,fine):
            groom=[(x*.001,y*.001*(1.-.728*smooth(100,300,-x)),z*.001,w*.001) for x,y,z,w in controls]
            curl(title,groom,pivot,back,
                 shade,depth,spin,light,fine,10 if fine else 12)
        draw('Nape · '+label,path,tone,phase,.418,glow,False)
        fine=[]
        for j,(x,y,z,w) in enumerate(path):
            s=j/(len(path)-1)
            a=sin(pi*s)
            fine.append((x-.49*w-5.*a,y+7.*a*sin(7.4*s+phase),z+w*(.44*sin(4.2*s+phase)+.26)+a*6.,
                         .22+min(3.82,w*.18)*a))
        draw('Nape · '+label+' · glint',fine,2,-phase*.387,.42,glow+.077,True)
    # Separate, tapering sections spring from the crown and travel above
    # the body of the hair. Their arcs cross at different heights.
    crown_silk(pivot)
    arc('from the crown',0,.65,.414,[
        (-38,-9,101,6),(-80,-17,109,18),(-124,1,91,31),(-167,33,70,31),
        (-197,78,57,26),(-222,130,61,20),(-267,177,71,13),(-303,195,58,6),(-335,199,42,.16)])
    arc('high wave',1,.54,.347,[
        (-79,-21,83,12),(-114,-23,80,29),(-152,-7,53,38),(-173,25,36,31),
        (-204,76,31,29),(-257,144,40,24),(-291,198,62,12),(-318,238,74,4),(-356,272,71,.13)])
    arc('short scroll',0,.61,.438,[
        (-70,-54,77,11),(-114,-80,60,22),(-156,-71,28,24),(-180,-32,9,28),(-205,16,8,27),
        (-232,57,13,17),(-249,102,32,11),(-269,114,57,5),(-287,99,72,.19)])
    arc('cool underside',1,-.66,.48,[
        (-90,-72,38,13),(-125,-76,16,22),(-167,-45,-20,32),(-193,-13,-32,34),
        (-211,55,-29,34),(-239,100,-9,31),(-295,138,8,23),(-339,179,-3,11),(-362,204,-18,.23)])
    arc('fold',0,-.641,.483,[
        (-62,-48,7,11),(-121,-70,-29,24),(-144,-51,-56,32),(-165,-17,-74,27),
        (-185,36,-76,29),(-234,76,-51,27),(-292,119,-14,21),(-323,132,12,12),
        (-340,121,34,9),(-331,97,36,3),(-327,92,25,.15)])
    arc('through the collar',2,-.615,.32,[
        (-68,28,-7,9),(-113,13,-46,21),(-147,16,-78,26),(-173,40,-108,19),
        (-201,85,-113,17),(-200,123,-95,11),(-221,156,-82,4),(-240,183,-91,.15)])
    arc('lifted strand',2,.252,.512,[
        (-76,-42,55,3),(-135,-43,76,9),(-178,-28,46,13),(-203,-2,20,11),
        (-222,38,4,12),(-241,85,6,6),(-235,107,25,3),(-227,101,31,.16)])
    arc('flying end',0,.614,.39,[
        (-78,-55,19,4),(-115,-83,-33,13),(-143,-66,-76,12),(-175,-22,-103,10),
        (-184,1,-124,7),(-174,-5,-139,4.7),(-172,-27,-146,3),(-168,-42,-135,.17)])

def crown_silk(pivot):
    def lift(title,tone,twist,glow,path):
        spine=[(x*.001,y*.001,z*.001,w*.001) for x,y,z,w in path]
        curl(title,spine,pivot,V((-.285,-.28,.912)).normalized(),tone,.401,twist,glow,False,14)
        edge=[]
        for i,(x,y,z,w) in enumerate(path):
            t=i/(len(path)-1)
            u=sin(pi*t)
            edge.append(((x-w*.29)*.001,(y+w*(.54*sin(t*5.1+twist)-.19))*.001,
                         (z+w*.337+7.*u*sin(6.7*t+twist))*.001,(.17+min(3.2,w*.138)*u)*.001))
        curl(title+' · loose end',edge,pivot,Z,2,.39,-twist*.49,glow+.066,True,12)
    # Tapering open crests, lifted by the same breeze as their parent locks.
    def arc(title,tone,twist,path):
        spine=[(x*.001,y*.001,z*.001,w*.001) for x,y,z,w in path]
        curl(title,spine,pivot,V((0.,-1.,.354)).normalized(),tone,.311,twist,.516,False,16)
    arc('Honeysuckle · high curl',2,-.68,[
        (-135,-33,38,4),(-291,-74,74,9),(-408,-91,67,19),(-512,-122,94,23),
        (-613,-164,125,15),(-683,-184,145,10),(-731,-194,142,7),(-763,-179,120,4),
        (-773,-148,103,2.8),(-751,-112,98,.18)])
    arc('Honeysuckle · horizon',0,1.23,[
        (-101,-46,42,3),(-292,-104,64,11),(-437,-145,117,23),(-563,-155,139,26),
        (-709,-153,72,29),(-832,-147,67,34),(-936,-144,97,37),(-1068,-140,119,26),
        (-1178,-126,113,20),(-1234,-94,97,16),(-1224,-54,62,12),
        (-1172,-8,40,6),(-1152,8,58,.21)])
    arc('Honeysuckle · twill',2,.762,[
        (-594,-114,46,4),(-813,-171,81,10),(-965,-171,61,21),(-1112,-192,3,24),
        (-1294,-126,-62,22),(-1419,-97,-56,14),(-1473,-89,-19,9),(-1463,-78,21,6),
        (-1411,-35,33,3),(-1357,14,-7,.14)])
    arc('Honeysuckle · lower brass',0,-.61,[
        (-926,-93,13,4),(-1033,-143,-25,25),(-1137,-149,-133,27),(-1189,-124,-244,24),
        (-1298,-103,-336,19),(-1362,-64,-413,17),(-1353,-33,-477,9),(-1298,-27,-494,6),
        (-1259,-51,-468,3.7),(-1267,-75,-437,.17)])
    lift('Plume · late sun',0,-.73,.52,[
        (-46,-11,127,5),(-91,16,139,27),(-156,25,128,36),(-246,-13,121,44),
        (-342,-26,133,40),(-441,-36,143,37),(-523,12,118,34),(-614,61,110,24),
        (-683,68,112,16),(-751,13,93,12),(-758,-27,61,5.7),(-733,-49,45,.14)])
    lift('Plume · return',1,-.92,.424,[
        (-58,11,119,4),(-122,-41,117,19),(-177,-88,96,31),(-256,-104,91,40),
        (-323,-86,106,39),(-399,-22,102,35),(-526,55,85,32),(-642,39,65,26),
        (-696,-36,37,17),(-758,-65,24,8),(-807,-48,23,4),(-817,4,18,.13)])
    lift('Plume · ember',0,.93,.481,[
        (-86,-35,107,13),(-143,7,95,28),(-209,53,115,40),(-314,77,132,43),
        (-413,44,118,44),(-517,-33,95,34),(-595,-66,64,22),(-684,-72,35,11),
        (-759,-8,18,7.5),(-741,34,6,.3)])
    lift('Plume · honey',2,.482,.375,[
        (-83,10,109,4),(-137,43,126,12),(-205,40,137,19),(-298,-26,138,23),
        (-357,-84,140,18),(-426,-128,95,12),(-475,-119,47,8),(-479,-89,17,4),
        (-452,-78,-7,.2)])
    lift('Plume · sweep',1,.76,.48,[
        (-135,43,86,4),(-237,86,109,13),(-337,55,126,25),(-415,-18,137,31),
        (-545,-69,141,33),(-677,-75,113,32),(-804,-47,85,27),(-874,32,58,21),
        (-945,39,66,15),(-992,19,57,9),(-976,-32,33,3),(-944,-36,31,.3)])

def marigold(po):
    normal=FLOWER_NORMAL
    setting=FLOWER_FACE-normal*.0197-Y*.0024
    center=setting-normal*.019
    x=Z.cross(normal).normalized()
    y=normal.cross(x)
    frame=M((x,y,normal)).transposed()
    umber=mat('Golden pollen · russet','8E4009',.71)
    seed=mat('Wilted saffron','DB6B0F',.59)
    pollen=mat('Golden pollen · sun','FFD554',.65,e=.053)
    ball('Sunflower mount',center+.007*normal,(.026,.026,.018),umber,po,24,frame)
    foliage=paint_surface('Marigold petals · golden hour','FFAD0F',.095)
    for layer,count in enumerate((15,14)):
        for j in range(count):
            angle=tau*(j+.497*layer)/count+.074*sin(1.56*j)
            u=x*cos(angle)+y*sin(angle)
            v=y*cos(angle)-x*sin(angle)
            length=(.0783-.0061*layer)*(.989+.065*cos(j*2.71+layer))
            rows=[]
            colors=[]
            for f,width in [(0,.0018),(.11,.008),(.36,.0135),(.68,.0159),(.825,.01076),(.946,.00445),(.984,.0021),(1,.00035)]:
                row=[]
                for t in angles(28):
                    k=cos(t)
                    depth=.0014*sin(t)+.0041*(k**2-.24)+.0029*k*sin(pi*f)
                    depth+=.00047*cos(k*15.+f)*sin(pi*f)+.0067*sin(pi*f)+.0044*f*sin(2.9*j)+layer*(.0053+.002*f)
                    travel=u*(.015+(length-.015)*f)+v*width*.925*k
                    # The petals cup the crown and lean back from the face.
                    depth+=.004*f+.013*smooth(-.014,.029,travel.y)*f**1.12+.011*max(0.,-cos(angle))**2*f*f
                    q=setting+travel+normal*depth-Y*(.0036*f+.0013*smooth(.017,.052,travel.x))
                    q.x+=.0051*smooth(.016,.053,travel.x)
                    row.append(q)
                    c=blend(paint('782907'),paint('F17A04'),1.16*f+.12*layer+.091)
                    c=blend(c,paint('FFC322'),(.44+.43*layer)*max(0,sin(t))**.66*f)
                    c*=.904+.09*sin(16*k+.66*sin(pi*f))+.061*cos(31*k+1.94*f)
                    vein=exp(-((k-.144*sin(3.1*f))/.112)**2)
                    c=blend(c,paint('DF6202'),.838*vein*(1.-f*f))
                    ray=smooth(.016,.264,f)*(1-smooth(.61,.965,f))*max(0,sin(t))**.37
                    c=blend(c,paint('FFEF6C'),ray*(.16+.767*exp(-((k+.36)/.143)**2)+.592*exp(-((k-.23)/.121)**2)))
                    c=blend(c,paint('B74704'),.38*smooth(.919,1.,abs(k)))
                    colors.append(c)
                rows.append(row)
            painted(shell('Ray petal',rows,foliage,po,caps=True,sub=1),colors)
    ball('Daisy heart',setting+normal*.0094,(.0257,.0257,.0091),umber,po,26,frame)
    ring('Saffron ridge',setting+normal*.0136,.0224,.0027,seed,po,normal,seg=44,k=10)
    green=mat('Sunflower · heart','897717',.73)
    russet=mat('Sunflower · seed','B74909',.73)
    maize=mat('Sunflower · tips','FF9B0E',.66)
    for i in range(446):
        r=.024*sqrt((i+.14)/446)
        t=2.39996*i
        tip=.0209-.0064*(r/.03)**2-.0018*exp(-((r/.009)**2))+.00053*cos(5.23*i)
        p=setting+r*(cos(t)*x+sin(t)*y)+normal*(tip+.00048)
        if r<.0122:
            m=green if i%4 else umber
        elif r<.0192:
            m=[seed,maize,seed,russet,maize,pollen][i%6]
        else:
            m=[seed,russet,umber,seed,russet][i%5]
        ball('Sunflower seed',p,(.00119,.00119,.00141+.00031*sin(2.16*i)),m,po,8,frame)
    for i in range(97):
        t=tau*i/97
        q=setting+normal*.0174+.0222*(cos(t)*x+sin(t)*y)
        ball('Floret',q,.00074,maize if i%5 else pollen,po,8)
    # Chocolate brown and ivory ribbons from the approved drawing.
    blue=mat('Dark roast silk','45211C',.49,.055)
    blue2=mat('Cocoa silk','69362A',.57)
    silk=mat('Cloud silk','FFF2DA',.88)
    # Loop ribbon folded in and out at the flower clasp.
    for sign in (-1,1):
        points=[]
        eye=setting-normal*.021-x*.011-y*.018
        # Two folds open towards the rear and down behind the flower.
        tilt=.449*sign-.532
        b=-x*cos(tilt)+y*sin(tilt)
        k=y*cos(tilt)+x*sin(tilt)
        for f in [0,.11,.27,.42,.50,.57,.74,.89,1]:
            spread=sin(pi*f)**.74
            centre=eye+(.114 if sign>0 else .102)*b*spread+normal*(.017*sin(tau*f)+.003*sign)
            centre-=Y*(.036 if sign>0 else .038)*spread**1.44
            points.append([centre+k*(.009+.024*spread)*j/6+
                normal*(.004*sin(j*.69+f)+.002*cos(j*.38)) for j in range(-6,7)])
        vs=sum(points,[])
        fs=[]
        for j in range(8):
            for i in range(12):
                a=13*j+i
                fs.append((a,a+13,a+14,a+1))
        thick(geom('Folded satin',vs,fs,blue if sign==1 else blue2,po,sub=2),.003)
    # Tails extend in bicycle space so the wind and hair share a direction.
    pivot=anchor('Flying ribbons',HEAD)
    tails=[
       ([(-.069,-.09,.061,.012),(-.099,-.152,.029,.016),(-.137,-.182,.015,.029),
         (-.178,-.211,.017,.026),(-.222,-.22,.022,.028),(-.294,-.204,.04,.028),
         (-.349,-.175,.032,.027),(-.412,-.171,-.014,.019)],blue),
       ([(-.078,-.085,.0795,.005),(-.111,-.125,.061,.011),(-.144,-.176,.067,.017),
         (-.186,-.192,.084,.014),(-.23,-.203,.093,.016),(-.28,-.187,.082,.017),
         (-.332,-.156,.062,.013),(-.376,-.142,.077,.011)],silk),
       ([(-.062,-.106,.037,.006),(-.098,-.154,.001,.011),(-.139,-.186,-.044,.019),
         (-.187,-.205,-.031,.016),(-.248,-.221,-.043,.021),(-.305,-.206,-.084,.019),
         (-.369,-.139,-.105,.016)],silk)]
    for j,(knots,m) in enumerate(tails):
        path=interp(knots,8)
        rows=[]
        for i,(a,b,z,w) in enumerate(path):
            f=i/(len(path)-1)
            d=(V(path[min(i+1,len(path)-1)][:3])-V(path[max(i-1,0)][:3])).normalized()
            u=d.cross(Y).normalized()
            v=d.cross(u)
            t=.62*sin(7*f+1.34*j)
            row=[]
            for k in range(-6,7):
                h=k/6
                notch=f**13*.024*(1-abs(h))
                spread=(.064,.036,.083)[j]*smooth(.086,.225,-a)
                row.append(V((a,b-spread,z-.007))-notch*d+w*(h*(cos(t)*u+sin(t)*v)+.144*h*h*v))
            rows.append(row)
        vs=sum(rows,[])
        fs=[(a,a+1,a+14,a+13) for i in range(len(rows)-1) for a in range(13*i,13*i+12)]
        thick(geom('Swallowtail',vs,fs,m,pivot,sub=1),.0022)
        for k in [0,-1]:
            tube('Satin weave',[r[k] for r in rows],.00094,sidewall if m==silk else gold,pivot,6)

def build_hair():
    group(HAIR)
    po=head_root()
    hairline(po)
    pivot=long_curls()
    crown_inlays(po)
    flyaway_curls()
    wind_roots(pivot)
    comb_filaments()
    marigold(po)
