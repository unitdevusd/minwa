import json,re,sys,collections
N=dict(jp='Japanese|Japan',cn='Chinese|China',kr='Korean|Korea',tw='Taiwanese|Taiwan',mn='Mongolian|Mongolia',bo='Tibetan|Tibet',vn='Vietnamese|Vietnam',th='Thai|Thailand',la='Lao|Laos',kh='Cambodian|Cambodia|khmer',mm='Burmese|Myanmar|burma',my='Malaysian|Malaysia|malay',sg='Singaporean|Singapore',id='Indonesian|Indonesia|bali,java,javanese,balinese',ph='Filipino|Philippines|filipina,pinoy',bn='Bruneian|Brunei',tl='Timorese|Timor-Leste|east timor',hm='Hmong|Hmong|miao',**{'in':'Indian|India|punjabi,tamil,bengali,gujarati,sikh'},pk='Pakistani|Pakistan',bd='Bangladeshi|Bangladesh|bengali',np='Nepali|Nepal|nepalese',lk='Sri Lankan|Sri Lanka|sinhalese',bt='Bhutanese|Bhutan',mv='Maldivian|Maldives',af='Afghan|Afghanistan',kz='Kazakh|Kazakhstan',uz='Uzbek|Uzbekistan',tm='Turkmen|Turkmenistan',kg='Kyrgyz|Kyrgyzstan',tj='Tajik|Tajikistan',ir='Iranian|Iran|persian,persia',iq='Iraqi|Iraq',sy='Syrian|Syria',lb='Lebanese|Lebanon',jo='Jordanian|Jordan',ps='Palestinian|Palestine',il='Israeli|Israel|jewish',sa='Saudi|Saudi Arabia',ye='Yemeni|Yemen',om='Omani|Oman',ae='Emirati|United Arab Emirates|uae,dubai',qa='Qatari|Qatar',bh='Bahraini|Bahrain',kw='Kuwaiti|Kuwait',tr='Turkish|Turkey|türkiye',ge='Georgian|Georgia (country)',am='Armenian|Armenia',az='Azerbaijani|Azerbaijan|azeri',cy='Cypriot|Cyprus',us='American|United States|usa,america',aa='Asian American|Asian America|aapi',ba='African American|African America|black american,black,gullah,geechee',mx='Mexican|Mexico',fi='Finnish|Finland',yor='Yoruba|Yoruba|nigeria,nigerian',ibo='Igbo|Igbo|ibo,nigeria,nigerian',hau='Hausa|Hausa|nigeria,nigerian,niger',efi='Efik and Ibibio|Efik and Ibibio|ibibio,calabar,nigeria,nigerian',aka='Akan|Akan|ashanti,asante,fante,ghana,ghanaian,ivory coast',ewe='Ewe|Ewe|togo,togolese,ghana,ghanaian',gaa='Ga|Ga|ghana,ghanaian,accra',fon='Fon|Fon|benin,beninese,dahomey',mdk='Mandinka|Mandinka|mandingo,malinke,gambia,gambian,senegal,guinea',wol='Wolof|Wolof|senegal,senegalese,gambia',ser='Serer|Serer|senegal,senegalese',ful='Fulani|Fulani|fula,fulbe,guinea,guinean,senegal,nigeria',bam='Bambara|Bambara|bamana,mali,malian',men='Mende|Mende|sierra leone,sierra leonean',tem='Temne|Temne|sierra leone,sierra leonean',kro='Kru|Kru|liberia,liberian',bal='Balanta|Balanta|guinea-bissau,guinea bissau',kon='Kongo|Kongo|bakongo,congo,congolese,angola',mbu='Mbundu|Mbundu|angola,angolan',til='Bamileke|Bamileke|cameroon,cameroonian',tik='Tikar|Tikar|cameroon,cameroonian',mak='Makua|Makua|mozambique,mozambican',mlg='Malagasy|Madagascar',jm='Jamaican|Jamaica',ht='Haitian|Haiti',tt='Trinidadian and Tobagonian|Trinidad and Tobago|trini,tobago',bb='Barbadian|Barbados|bajan',bs='Bahamian|Bahamas',cu='Cuban|Cuba',dr='Dominican|Dominican Republic',pr='Puerto Rican|Puerto Rico|boricua',ok='Okinawan|Okinawa|okinawa,uchinanchu,ryukyuan,ryukyu',hw='Hawaiian|Hawaii|hawaii,hawaiʻi,hawai’i,native hawaiian,kanaka maoli',gy='Guyanese|Guyana',sr='Surinamese|Suriname',gd='Grenadian|Grenada|carriacou',lc='Saint Lucian|Saint Lucia|st lucia,st. lucia,st lucian',vc='Vincentian|Saint Vincent|st vincent,st. vincent,grenadines',ag='Antiguan and Barbudan|Antigua and Barbuda|barbuda',kn='Kittitian and Nevisian|Saint Kitts and Nevis|st kitts,st. kitts,nevis',dm='Dominican (Dominica)|Dominica',bz='Belizean|Belize',mq='Martinican|Martinique',gp='Guadeloupean|Guadeloupe',cw='Curaçaoan|Curaçao|curacao',vi='Virgin Islander|U.S. Virgin Islands|virgin islands,st thomas,st croix',aw='Aruban|Aruba',gar='Garifuna|Garifuna|garinagu',eg='Egyptian|Egypt|coptic,nubian',ly='Libyan|Libya',tn='Tunisian|Tunisia',dz='Algerian|Algeria|kabyle,amazigh,berber',ma='Moroccan|Morocco|amazigh,berber',mr='Mauritanian|Mauritania|moor',eh='Sahrawi|Western Sahara',sd='Sudanese|Sudan|nubian',et='Ethiopian|Ethiopia|amhara,oromo,tigray,habesha',er='Eritrean|Eritrea|tigrinya,habesha',so='Somali|Somalia',dj='Djiboutian|Djibouti|afar',ke='Kenyan|Kenya|kikuyu,luo,maasai,masai,swahili,samburu,kalenjin',ug='Ugandan|Uganda|baganda,buganda,acholi,ankole',rw='Rwandan|Rwanda',bi='Burundian|Burundi',tz='Tanzanian|Tanzania|maasai,masai,swahili,zanzibar,sukuma,chagga',mw='Malawian|Malawi|chewa',zm='Zambian|Zambia|bemba,lozi,tonga',zw='Zimbabwean|Zimbabwe|shona,ndebele',bw='Botswanan|Botswana|tswana,batswana,san',na='Namibian|Namibia|himba,herero,ovambo,san',za='South African|South Africa|zulu,xhosa,sotho,ndebele,venda,tsonga,afrikaner',ls='Basotho|Lesotho|sotho',sz='Swazi|Eswatini|swaziland',ss='South Sudanese|South Sudan|dinka,nuer',km='Comorian|Comoros',mu='Mauritian|Mauritius',sc='Seychellois|Seychelles',cv='Cape Verdean|Cape Verde|cabo verde',st='São Toméan|São Tomé and Príncipe|sao tome',ga='Gabonese|Gabon|fang',cg='Congolese (Brazzaville)|Republic of the Congo|congo,teke',cf='Central African|Central African Republic|aka,sango',td='Chadian|Chad',ne='Nigerien|Niger|tuareg',bf='Burkinabe|Burkina Faso|mossi',ci='Ivorian|Ivory Coast|côte,baoulé,cote d’ivoire',gq='Equatorial Guinean|Equatorial Guinea|bubi,fang',es='Spanish|Spain|catalan,basque,galician,andalusian,españa',gt='Guatemalan|Guatemala|maya,mayan',hn='Honduran|Honduras|lenca',sv='Salvadoran|El Salvador|salvadorian',ni='Nicaraguan|Nicaragua',cr='Costa Rican|Costa Rica|tico',pa='Panamanian|Panama|guna',co='Colombian|Colombia|wayuu',ve='Venezuelan|Venezuela',ec='Ecuadorian|Ecuador|quechua,kichwa',pe='Peruvian|Peru|quechua,inca,andean',bol='Bolivian|Bolivia|quechua,aymara,andean',py='Paraguayan|Paraguay|guarani',cl='Chilean|Chile|mapuche',ar='Argentine|Argentina|argentinian',uy='Uruguayan|Uruguay',**{'gb':'British|United Kingdom|uk,england,english,scotland,scottish,wales,welsh,britain'},**{'ie':'Irish|Ireland|ireland'},**{'fr':'French|France'},**{'de':'German|Germany'},**{'it':'Italian|Italy'},**{'pt':'Portuguese|Portugal'},**{'nl':'Dutch|Netherlands|holland'},**{'be':'Belgian|Belgium|flemish'},**{'lu':'Luxembourger|Luxembourg'},**{'ch':'Swiss|Switzerland'},**{'at':'Austrian|Austria'},**{'li':'Liechtensteiner|Liechtenstein'},**{'dk':'Danish|Denmark|dane'},**{'no':'Norwegian|Norway'},**{'se':'Swedish|Sweden|swede'},**{'is':'Icelandic|Iceland'},**{'ee':'Estonian|Estonia'},**{'lv':'Latvian|Latvia'},**{'lt':'Lithuanian|Lithuania'},**{'pl':'Polish|Poland'},**{'cz':'Czech|Czechia|czech republic'},**{'sk':'Slovak|Slovakia'},**{'hu':'Hungarian|Hungary|magyar'},**{'si':'Slovenian|Slovenia'},**{'hr':'Croatian|Croatia'},**{'bih':'Bosnian|Bosnia and Herzegovina|bosnia,herzegovina'},**{'rs':'Serbian|Serbia'},**{'me':'Montenegrin|Montenegro'},**{'xk':'Kosovar|Kosovo'},**{'mk':'Macedonian|North Macedonia|macedonia'},**{'al':'Albanian|Albania'},**{'gr':'Greek|Greece'},**{'bg':'Bulgarian|Bulgaria'},**{'ro':'Romanian|Romania'},**{'md':'Moldovan|Moldova'},**{'ua':'Ukrainian|Ukraine'},**{'by':'Belarusian|Belarus'},**{'ru':'Russian|Russia'},**{'mt':'Maltese|Malta'},**{'ad':'Andorran|Andorra'},**{'mc':'Monégasque|Monaco|monegasque'},**{'sm':'Sammarinese|San Marino'},**{'ca':'Canadian|Canada|quebec,québécois'},**{'br':'Brazilian|Brazil|brasil'},**{'au':'Australian|Australia|aboriginal,aussie'},**{'nz':'New Zealander|New Zealand|maori,māori,kiwi,aotearoa'},**{'fj':'Fijian|Fiji'},**{'pg':'Papua New Guinean|Papua New Guinea|png'},**{'ws':'Samoan|Samoa'},**{'to':'Tongan|Tonga'},**{'vu':'Ni-Vanuatu|Vanuatu'},**{'sb':'Solomon Islander|Solomon Islands'},**{'ki':'I-Kiribati|Kiribati'},**{'tv':'Tuvaluan|Tuvalu'},**{'nr':'Nauruan|Nauru'},**{'pw':'Palauan|Palau'},**{'mh':'Marshallese|Marshall Islands'},**{'fm':'Micronesian|Micronesia'},**{'gu':'Guamanian|Guam|chamorro,chamoru'})
N.update(yue='Cantonese|Guangdong|canton,guangzhou,guangdong',tsn='Taishanese|Taishan|toisan,toishan,hoisan',hk='Hong Kong|Hong Kong|hongkong,hong kong',mo='Macanese|Macau|macao,macau',hok='Hokkien|Fujian|minnan,fujianese,hokkien',fzh='Fuzhounese|Fuzhou|foochow,fuzhou',teo='Teochew|Chaozhou|chaozhou,chaoshan,teochiu',hak='Hakka|Hakka|hakka',sha='Shanghainese|Shanghai|shanghai',sch='Sichuanese|Sichuan|sichuan,szechuan',xia='Hunanese|Hunan|hunan',dbe='Northeastern Chinese|Northeast China|dongbei,manchuria',bjg='Beijing|Beijing|beijing,peking',hai='Hainanese|Hainan|hainan')
SUBCN='yue tsn hk mo hok fzh teo hak sha sch xia dbe bjg hai'.split()
IDT=dict(dead='Farewells and ancestors',shoe='Manners and respect',eye='Luck and signs',tree='Home and spirits',bowl='Manners and respect',chop='Food and table',env='New year',four='Luck and signs',moon='Festivals',bath='Health and healing',grave='Farewells and ancestors')
def load(d):
    P=collections.OrderedDict(); EXT={}; cur=None; top=None; T=[]; bad=[]
    for n in '01234567': # 0.txt holds the “Don’t” topic, listed first
        for ln,l in enumerate(open(d+'/%s.txt'%n),1):
            l=re.sub(r'(^|[\s(|])"',r'\1“',l.rstrip('\n').strip()).replace('"','”').replace("'",'’')
            if not l: continue
            if l[0]=='@': top=l[1:]; T.append(top); continue
            if l[0]=='+': cur=EXT.setdefault(l[1:],{}); continue
            if l[0]=='=':
                i,k,pic,name,intro=l[1:].split('|'); 
                if i in P or i in IDT: bad.append((n,ln,'dup id',i))
                P[i]=dict(kind='Belief' if k=='B' else 'Custom',pic=pic,name=name,intro=intro,topic=top,e={}); cur=P[i]['e']; continue
            f=l.split('|')
            if len(f)<4 or len(f)>5: bad.append((n,ln,'fields',l)); continue
            for c in f[0].split(','):
                if c not in N: bad.append((n,ln,'code',c)); continue
                if c in cur: bad.append((n,ln,'dup',c,l[:50])); continue
                cur[c]=[x.strip() for x in f[1:]]
    return P,EXT,T,bad
KEEP=set("""lny nowruz april luckyfood henna teaceremony reddress doorgames strings glass moneydance procession sacredfire cashgift hundred choose firstrice longnoodles birthdaysoup sixty gravevisit savings guesttea coffee iftar fasting doublefold onedish soup kimchi holidaytable billfight kinterms newhome lights holi raksha buddha eidfitr eidadha christmas easter dashain liondance circledance drum nationaldress rangoli calligraphy zodiac yut solstice dead shoe bowl env moon""".split())
AFR='yor ibo hau efi aka ewe gaa fon mdk wol ser ful bam men tem kro bal kon mbu til tik mak mlg'
ENG='jm tt bb bs gy gd lc vc ag kn dm bz vi'
SPA='cu dr pr'
CAR=ENG+' '+SPA+' ht sr mq gp cw aw gar'
NAF='eg ly tn dz ma mr eh sd'
HORN='et er so dj'
BAF='ke ug rw bi tz mw zm zw bw na za ls sz ss km mu sc cv st ga cg cf td ne bf ci gq'
LAT='mx gt hn sv ni cr pa co ve ec pe bol py cl ar uy'
MAC={'%L':LAT,'%N':NAF,'%H':HORN,'%B':BAF,'%A':AFR,'%C':CAR,'%E':ENG,'%S':SPA}
SMALL='bn tl mv qa bh om ae kw sa tm'.split()
def american(P,X,d='content'):
    """own entries: {page:{code:[...]}}; kept: {code:[pages carried over from the home culture]}"""
    own={}; cur=None; bad=[]
    for ln,l in enumerate(open(d+'/american.txt'),1):
        l=re.sub(r'(^|[\s(|])"',r'\1“',l.rstrip('\n').strip()).replace('"','”').replace("'",'’')
        if not l: continue
        if l[0]=='#': cur=l[1:]; assert cur in N; continue
        f=[x.strip() for x in l.split('|')]
        if f[0] not in P and f[0] not in IDT: bad.append((ln,'page',f[0])); continue
        if len(f) not in (4,5): bad.append((ln,'fields',l)); continue
        e=own.setdefault(f[0],{})
        if cur in e: bad.append((ln,'dup',cur,f[0]))
        e[cur]=f[1:]
    return own,bad
def more(d,f,P,X,put):
    bad=[]
    for ln,l in enumerate(open(d+'/'+f),1):
        l=re.sub(r'(^|[\s(|])"',r'\1“',l.rstrip('\n').strip()).replace('"','”').replace("'",'’')
        if not l: continue
        g=[x.strip() for x in l.split('|')]
        if len(g) not in (5,6) or (g[1] not in P and g[1] not in IDT): bad.append((ln,l)); continue
        for c in (MAC[g[0]].split() if g[0] in MAC else g[0].split(',')):
            if c not in N: bad.append((ln,'code',c)); continue
            if not put(g[1],c,g[2:],g[0] in MAC) and g[0] not in MAC: bad.append((ln,'dup',c,g[1]))
    return bad
if __name__=='__main__':
    P,X,T,bad=load('content'); print(*bad,sep='\n'); 
    ct=collections.Counter(c for p in list(P.values()) for c in p['e'])+collections.Counter(c for e in X.values() for c in e)
    print(len(P)+11,'pages',sum(ct.values()),'entries',T); print(ct.most_common())
    print('solo',[k for k,p in P.items() if len(p['e'])<2]); print('long',[ (k,c,len(v[2])) for k,p in P.items() for c,v in p['e'].items() if len(v[2])>170])
    import itertools; print('pics',sorted({p['pic'] for p in P.values()}))
    allt=' '.join(v[2]+' '+v[0] for p in P.values() for v in p['e'].values()); print('dash' , allt.count('—'), [k for k,p in P.items() if '"' in p['name']])
