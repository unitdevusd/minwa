import pycountry
from content import N,ASIA
OWN3=dict(bih='BIH',xk='XKX',hw='HAW',ok='OKI',yue='YUE',tsn='TSN',hok='HOK',fzh='FZH',teo='TEO',hak='HAK',sha='SHA',sch='SCH',xia='XNG',dbe='DBE',bjg='BJG',hai='HAI',kr='KRN',bo='TIB',hm='HMG',bol='BOL',aa='AZN-AM',ba='AFR-AM',yor='YOR',ibo='IGB',hau='HAU',efi='EFI',aka='AKN',ewe='EWE',gaa='GAA',fon='FON',mdk='MDK',wol='WOL',ser='SRR',ful='FUL',bam='BAM',men='MND',tem='TEM',kro='KRU',bal='BAL',kon='KNG',mbu='MBU',til='BML',tik='TIK',mak='MAK',mlg='MDG',dr='DOM',gar='GRF',mu='MUS')
CODE={}
for c in N:
    if c[:-1] in ASIA and c.endswith('u') and c not in OWN3: continue
    CODE[c]=OWN3.get(c) or pycountry.countries.get(alpha_2=c.upper()).alpha_3
for c in ASIA: CODE[c+'u']=CODE[c]+'-AM'
if __name__=='__main__':
    import collections
    print([k for k,v in collections.Counter(CODE.values()).items() if v>1],len(CODE),len(N)); print(' '.join(N[c].split('|')[0]+'='+v for c,v in CODE.items() if not v.endswith('-AM')))
    print('clash with a real country we might confuse:',[(v,pycountry.countries.get(alpha_3=v).name) for c,v in CODE.items() if c in OWN3 and pycountry.countries.get(alpha_3=v)])
