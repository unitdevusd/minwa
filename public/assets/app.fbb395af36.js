const BACKEND=new Promise((ok,no)=>{window.__minwaReady=ok,window.__minwaFailed=no});BACKEND.catch(()=>{});{const HOLE=/\{\{\s*([\w.]+)\s*\}\}/g,ONE=/^\{\{\s*([\w.]+)\s*\}\}$/,look=(p,sc)=>p.split(".").reduce((o,k)=>o?.[k],sc),fill=(t,sc)=>{const m=t.match(ONE);return m?look(m[1],sc):t.replace(HOLE,(_,p)=>{const v=look(p,sc);return v??""})},plan=(n,sc,out)=>{if(n.nodeType===3){const v2=fill(n.data,sc);return v2!=null&&v2!==""&&out.push({n,t:String(v2)}),out}if(n.nodeType!==1)return out;if(n.localName==="sc-if")return fill(n.getAttribute("value"),sc)&&n.childNodes.forEach(c=>plan(c,sc,out)),out;if(n.localName==="sc-for")return(fill(n.getAttribute("list"),sc)||[]).forEach(x=>{const s2=Object.create(sc);s2[n.getAttribute("as")]=x,n.childNodes.forEach(c=>plan(c,s2,out))}),out;const v={n,a:{},h:{},c:[]};for(const{name,value}of n.attributes){const x=fill(value,sc);/^ev-/.test(name)?v.h[name.slice(3)]=x:name==="ref"?v.ref=x:x!=null&&(v.a[name]=String(x))}return n.childNodes.forEach(c=>plan(c,sc,v.c)),out.push(v),out},make=v=>{const d=v.n.cloneNode(!1);if(d.__n=v.n,v.t==null)for(const{name,value}of[...d.attributes])(/^ev-|^ref$|^value$/.test(name)||value.includes("{{"))&&d.removeAttribute(name);return d},patch=(host,list)=>{let old=host.firstChild;for(const v of list){let d=old;for(;d&&d.__n!==v.n;)d=d.nextSibling;if(d)for(;old!==d;){const x=old;old=old.nextSibling,x.remove()}else host.insertBefore(d=make(v),old);if(d===old&&(old=old.nextSibling),v.t!=null){d.data!==v.t&&(d.data=v.t);continue}d.__h=v.h,v.ref&&v.ref(d);const field=d.localName==="input"||d.localName==="textarea";for(const k in v.a)field&&k==="value"?d.value!==v.a[k]&&(d.value=v.a[k]):d.getAttribute(k)!==v.a[k]&&d.setAttribute(k,v.a[k]);for(const{name}of v.n.attributes)!/^ev-|^ref$|^value$/.test(name)&&!(name in v.a)&&d.removeAttribute(name);patch(d,v.c)}for(;old;){const x=old;old=old.nextSibling,x.remove()}},DRAWN=["candle","bowl","shoe","eye","tree","moon","fire","env","tooth","chop","bath","hello"],str=(x,n)=>typeof x=="string"?x.slice(0,n):"",clean1=(id,g)=>({id,kind:g.kind==="Belief"?"Belief":"Custom",pic:DRAWN.includes(g.pic)?g.pic:"candle",name:str(g.name,80)||"Untitled",how:str(g.how,400),who:str(g.who,40)||"Unknown",scope:g.scope==="part"?"part":"all",part:str(g.part,60),src:str(g.src,200),at:+g.at||0}),HASH={explore:"explore",compare:"compare",add:"add",mine:"my-suggestions",review:"review",rules:"house-rules",advertise:"advertise",adsent:"thanks"},PATHS=!0,ADDR={pages:["accordion","afrobeat","afrolatino","afterbirth","alcohol","altar","amulet","anthem","april","ashura","astro","babyname","babysees","babyshower","backgammon","badsigns","barber","bargain","basketname","bath","beads","beckon","bigmama","billfight","birthdaysoup","blues","boogaloo","books","bottletree","bounce","bouquet","bow","bowl","bread","bridegift","broom","buddha","call","calligraphy","cards","careers","carnival","cashgift","cat","cattle","cheekkiss","chess","childday","choose","chop","chopsticks","christmas","churchlife","circledance","clean","coffee","coining","comingofage","compadres","cookout","corn","crossfingers","crossroads","culturenight","cumbia","cupping","cupreading","cureall","cutfruit","dap","dashain","dayname","dayofremembrance","days","dead","debts","divinenine","doorgames","doorguard","doowop","doubledutch","doublefold","dough","dozens","dragon","dragonboat","dream","drill","drum","easter","eclipse","eidadha","eidfitr","elders","eldersfirst","env","epic","excuseme","eye","eyetwitch","facepaint","falcon","fasting","feet","feetbroom","fieldsong","fiesta","filmsongs","fingerpoint","firejump","firstcustomer","firstfoot","firstrice","firstsip","firststeps","flipfish","floorlife","flyhome","four","freedom","fridaynight","funeralfan","fusion","geechee","ghostlady","gifts","glass","gogo","gospel","graduation","grave","gravevisit","groundhog","guesttea","hair","haircut","halloween","handgames","handkiss","harvest","hatindoors","headload","headwrap","henna","heritage","highlife","hiphop","holi","holidaytable","homecoming","homegoing","horses","house","houseluck","hundred","iftar","jazz","jinn","jonkonnu","kabaddi","karaoke","kimchi","kingqueen","kinterms","kitchengod","kites","kizomba","kompa","kwanzaa","late","leaveit","lei","lights","lineup","liondance","littlefolk","lny","longnoodles","losttooth","love","luckydate","luckyfood","luckynumbers","mancala","mariachi","marketwomen","maroons","maskdance","massage","mate","meetsoul","merengue","merit","midnight","mirror","mirrorladder","mirrors","moneydance","monk","month","moon","moonpoint","morningmove","nailsnight","nationaldress","newclothes","newhome","newroots","nightsweep","nopraise","northhead","nose","nosetable","nowruz","okra","oldyear","onedish","opening","oralhistory","pachamama","palm","paper","pda","peoplehood","phonetrain","picnic","pilgrimage","pinata","playcards","pointing","pork","posadas","potluck","pounding","pour","pourown","prayerflags","procession","prom","puppets","purse","rain","raksha","ramdrum","rangoli","reddress","reddrink","redink","redrice","refuse","reggae","reggaeton","removeshoesparty","repast","rest","reunion","reuse","ricewaste","righthand","rnb","rocknroll","rootwork","rumba","sacredfire","salary","salsa","saturday","savings","secondline","serenata","shaman","sharedcup","sharedwork","shoe","sixty","sleepparalysis","smoke","sneeze","sobremesa","solstice","soulfood","soundsystem","soup","spirithouse","spirituals","splitpole","starlovers","steelpan","stepmoney","stepover","stepping","stones","streetlights","strings","superbowl","sweetnews","takeplate","takraw","talkingabout","tango","tattoo","teaceremony","textiles","thetalk","thirteen","threekings","threshold","tiles","tipping","tooth","towns","translate","tree","trickster","tugofwar","twins","twohands","twonames","ubuntu","ululate","umbrella","upsideshoe","walkeat","warmwater","watchnight","water","weeklymeal","wethair","whistle","white","whitewedding","wish","woodknock","wrapgift","wrestle","yut","zodiac","zouk","zydeco"],cul:{japanese:"japanese",chinese:"chinese",korean:"korean",taiwanese:"taiwanese",mongolian:"mongolian",tibetan:"tibetan",vietnamese:"vietnamese",thai:"thai",lao:"lao",cambodian:"cambodian",burmese:"burmese",malaysian:"malaysian",singaporean:"singaporean",indonesian:"indonesian",filipino:"filipino",bruneian:"bruneian",timorese:"timorese",hmong:"hmong",indian:"indian",pakistani:"pakistani",bangladeshi:"bangladeshi",nepali:"nepali","sri-lankan":"sri-lankan",bhutanese:"bhutanese",maldivian:"maldivian",afghan:"afghan",kazakh:"kazakh",uzbek:"uzbek",turkmen:"turkmen",kyrgyz:"kyrgyz",tajik:"tajik",iranian:"iranian",iraqi:"iraqi",syrian:"syrian",lebanese:"lebanese",jordanian:"jordanian",palestinian:"palestinian",israeli:"israeli",saudi:"saudi",yemeni:"yemeni",omani:"omani",emirati:"emirati",qatari:"qatari",bahraini:"bahraini",kuwaiti:"kuwaiti",turkish:"turkish",georgian:"georgian",armenian:"armenian",azerbaijani:"azerbaijani",cypriot:"cypriot",american:"american","asian-american":"asian-american","african-american":"african-american",mexican:"mexican",finnish:"finnish",yoruba:"yoruba",igbo:"igbo",hausa:"hausa","efik-and-ibibio":"efik-and-ibibio",akan:"akan",ewe:"ewe",ga:"ga",fon:"fon",mandinka:"mandinka",wolof:"wolof",serer:"serer",fulani:"fulani",bambara:"bambara",mende:"mende",temne:"temne",kru:"kru",balanta:"balanta",kongo:"kongo",mbundu:"mbundu",bamileke:"bamileke",tikar:"tikar",makua:"makua",malagasy:"malagasy",jamaican:"jamaican",haitian:"haitian","trinidadian-and-tobagonian":"trinidadian-and-tobagonian",barbadian:"barbadian",bahamian:"bahamian",cuban:"cuban",dominican:"dominican","puerto-rican":"puerto-rican",okinawan:"okinawan",hawaiian:"hawaiian",guyanese:"guyanese",surinamese:"surinamese",grenadian:"grenadian","saint-lucian":"saint-lucian",vincentian:"vincentian","antiguan-and-barbudan":"antiguan-and-barbudan","kittitian-and-nevisian":"kittitian-and-nevisian","dominican-dominica":"dominican-dominica-",belizean:"belizean",martinican:"martinican",guadeloupean:"guadeloupean",curacaoan:"curacaoan","virgin-islander":"virgin-islander",aruban:"aruban",garifuna:"garifuna",egyptian:"egyptian",libyan:"libyan",tunisian:"tunisian",algerian:"algerian",moroccan:"moroccan",mauritanian:"mauritanian",sahrawi:"sahrawi",sudanese:"sudanese",ethiopian:"ethiopian",eritrean:"eritrean",somali:"somali",djiboutian:"djiboutian",kenyan:"kenyan",ugandan:"ugandan",rwandan:"rwandan",burundian:"burundian",tanzanian:"tanzanian",malawian:"malawian",zambian:"zambian",zimbabwean:"zimbabwean",botswanan:"botswanan",namibian:"namibian","south-african":"south-african",basotho:"basotho",swazi:"swazi","south-sudanese":"south-sudanese",comorian:"comorian",mauritian:"mauritian",seychellois:"seychellois","cape-verdean":"cape-verdean","sao-tomean":"sao-tomean",gabonese:"gabonese","congolese-brazzaville":"congolese-brazzaville-","central-african":"central-african",chadian:"chadian",nigerien:"nigerien",burkinabe:"burkinabe",ivorian:"ivorian","equatorial-guinean":"equatorial-guinean",spanish:"spanish",guatemalan:"guatemalan",honduran:"honduran",salvadoran:"salvadoran",nicaraguan:"nicaraguan","costa-rican":"costa-rican",panamanian:"panamanian",colombian:"colombian",venezuelan:"venezuelan",ecuadorian:"ecuadorian",peruvian:"peruvian",bolivian:"bolivian",paraguayan:"paraguayan",chilean:"chilean",argentine:"argentine",uruguayan:"uruguayan",british:"british",irish:"irish",french:"french",german:"german",italian:"italian",portuguese:"portuguese",dutch:"dutch",belgian:"belgian",luxembourger:"luxembourger",swiss:"swiss",austrian:"austrian",liechtensteiner:"liechtensteiner",danish:"danish",norwegian:"norwegian",swedish:"swedish",icelandic:"icelandic",estonian:"estonian",latvian:"latvian",lithuanian:"lithuanian",polish:"polish",czech:"czech",slovak:"slovak",hungarian:"hungarian",slovenian:"slovenian",croatian:"croatian",bosnian:"bosnian",serbian:"serbian",montenegrin:"montenegrin",kosovar:"kosovar",macedonian:"macedonian",albanian:"albanian",greek:"greek",bulgarian:"bulgarian",romanian:"romanian",moldovan:"moldovan",ukrainian:"ukrainian",belarusian:"belarusian",russian:"russian",maltese:"maltese",andorran:"andorran",monegasque:"monegasque",sammarinese:"sammarinese",canadian:"canadian",brazilian:"brazilian",australian:"australian","new-zealander":"new-zealander",fijian:"fijian","papua-new-guinean":"papua-new-guinean",samoan:"samoan",tongan:"tongan","ni-vanuatu":"ni-vanuatu","solomon-islander":"solomon-islander","i-kiribati":"i-kiribati",tuvaluan:"tuvaluan",nauruan:"nauruan",palauan:"palauan",marshallese:"marshallese",micronesian:"micronesian",guamanian:"guamanian",cantonese:"cantonese",taishanese:"taishanese","hong-kong":"hong-kong",macanese:"macanese",hokkien:"hokkien",fuzhounese:"fuzhounese",teochew:"teochew",hakka:"hakka",shanghainese:"shanghainese",sichuanese:"sichuanese",hunanese:"hunanese","northeastern-chinese":"northeastern-chinese",beijing:"beijing",hainanese:"hainanese","chinese-american":"chinese-american","taiwanese-american":"taiwanese-american","japanese-american":"japanese-american","korean-american":"korean-american","mongolian-american":"mongolian-american","tibetan-american":"tibetan-american","hmong-american":"hmong-american","vietnamese-american":"vietnamese-american","thai-american":"thai-american","lao-american":"lao-american","cambodian-american":"cambodian-american","burmese-american":"burmese-american","malaysian-american":"malaysian-american","singaporean-american":"singaporean-american","indonesian-american":"indonesian-american","filipino-american":"filipino-american","bruneian-american":"bruneian-american","timorese-american":"timorese-american","indian-american":"indian-american","pakistani-american":"pakistani-american","bangladeshi-american":"bangladeshi-american","nepali-american":"nepali-american","sri-lankan-american":"sri-lankan-american","bhutanese-american":"bhutanese-american","maldivian-american":"maldivian-american","afghan-american":"afghan-american","kazakh-american":"kazakh-american","uzbek-american":"uzbek-american","turkmen-american":"turkmen-american","kyrgyz-american":"kyrgyz-american","tajik-american":"tajik-american","iranian-american":"iranian-american","iraqi-american":"iraqi-american","syrian-american":"syrian-american","lebanese-american":"lebanese-american","jordanian-american":"jordanian-american","palestinian-american":"palestinian-american","israeli-american":"israeli-american","saudi-american":"saudi-american","yemeni-american":"yemeni-american","omani-american":"omani-american","emirati-american":"emirati-american","qatari-american":"qatari-american","bahraini-american":"bahraini-american","kuwaiti-american":"kuwaiti-american","turkish-american":"turkish-american","georgian-american":"georgian-american","armenian-american":"armenian-american","azerbaijani-american":"azerbaijani-american","cypriot-american":"cypriot-american"}},slugOf=n=>String(n).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),toPath=h=>{if(h.indexOf("page-")===0)return"/"+h.slice(5);if(h.indexOf("culture-")===0)try{return"/"+decodeURIComponent(h.slice(8)).toLowerCase().replace(/^-+|-+$/g,"")}catch{return"/explore"}return"/"+h},loc=()=>{if(!PATHS)return location.hash.replace(/^#/,"");const p=location.pathname.replace(/^\/+|\/+$/g,"").toLowerCase();return p?ADDR.pages.includes(p)?"page-"+p:ADDR.cul[p]?"culture-"+encodeURIComponent(ADDR.cul[p]):p:""},setLoc=h=>{if(!PATHS){location.hash!=="#"+h&&(location.hash=h);return}const p=toPath(h);location.pathname!==p&&!(p==="/explore"&&location.pathname==="/dont"&&window.__app&&window.__app.state.tp==="Don’t")&&history.pushState(null,"",p)};PATHS&&location.hash.length>1&&history.replaceState(null,"",toPath(location.hash.slice(1))+location.search);const tidy=h=>{if(h=h.replace(/^#/,""),h==="dont")return{route:"explore",tp:"Don’t"};if(h.startsWith("culture-"))try{return{route:"culture",cul:decodeURIComponent(h.slice(8))}}catch{return{route:"explore"}}return h.startsWith("page-")?{route:"page",id:h.slice(5)}:{route:Object.keys(HASH).find(k=>HASH[k]===h)||"explore"}},newId=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,"0")).join(""),NOTE="We can’t reach saved suggestions right now. Try again in a minute.";class Base{constructor(start){this.state={route:"explore",id:"dead",cul:"",ctp:"",tp:"",n:40,q:"",f:"All",tags:[],open:"",off:{},a:"",b:"",done:!1,msg:"",kind:"Custom",pic:"candle",name:"",how:"",who:"",cq:"",scope:"",part:"",src:"",err:"",tab:"Waiting",ask:0,find:{},link:{},busy:!1,last:null,redo:"",note:"",wipe:!1,rep:"",repOpen:!1,repFor:"",repErr:"",...start,...tidy(loc())},this.trail=[],this.docs={},this.ok=[],this.me=null,this.admin=!1,this.db=null,this.ready=!1}setState(o){Object.assign(this.state,o),this.draw()}draw(){this.q||(this.q=!0,queueMicrotask(()=>{this.q=!1;const wide=innerWidth>=820;if(patch(document.getElementById("app"),plan2(wide,this.renderVals())),this.fold(),clearTimeout(this.ft),this.ft=setTimeout(()=>this.fold(),400),this.state.route==="explore"&&this.saw(),this.land){this.land=!1;const h=document.querySelector("#app h1");h&&(h.tabIndex=-1,h.focus({preventScroll:!0}))}}))}fold(){const box=this.box,top=box?box.scrollTop:scrollY;document.querySelectorAll('#app [aria-label^="Your ad here"]').forEach(el=>{el.style.display="flex",el.getBoundingClientRect().top+top<innerHeight&&(el.style.display="none")})}toChips(){setTimeout(()=>{const tg=[...document.querySelectorAll('[role=group][aria-label="Topic"]')].find(x=>x.offsetParent),ch=document.getElementById("chips"),el=innerWidth>=900&&tg?tg:ch;if(!el)return;const box=this.box&&this.box.scrollHeight>this.box.clientHeight+4?this.box:null,r=el.getBoundingClientRect(),top0=box?box.getBoundingClientRect().top:0,off=r.top-top0-12;if(Math.abs(off)<24)return;const smooth=!matchMedia("(prefers-reduced-motion: reduce)").matches;box?box.scrollBy({top:off,behavior:smooth?"smooth":"auto"}):scrollBy({top:off,behavior:smooth?"smooth":"auto"})},30)}go(route,more){const was=this.state,m=more||{};!this.hop&&(route!==was.route||route==="page"&&m.id!==was.id||route==="culture"&&m.cul!==was.cul)&&this.mark(),route==="explore"&&!this.hop&&this.shown&&(this.deal().set(this.shown,this.last++),this.shown=""),this.hop=!1,this.land=!0,this.setState({route,msg:"",err:"",note:"",wipe:!1,repOpen:!1,fixOpen:!1,pair:null,...more||{}});const h=route==="page"?"page-"+this.state.id:route==="culture"?"culture-"+encodeURIComponent(this.state.cul):HASH[route];h&&setLoc(h),this.box&&(this.box.scrollTop=0),scrollTo(0,0)}deal(){if(!this.turns){const ids=base.filter(c=>c.intro&&ownN(c).length>7).map(c=>c.id),old=recent();for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}ids.sort((x,y)=>old.indexOf(x)-old.indexOf(y)),this.turns=new Map(ids.map((x,i)=>[x,i])),this.last=ids.length}return this.turns}saw(){if(this.shown)try{localStorage.setItem(RECENT,JSON.stringify([...recent().filter(x=>x!==this.shown),this.shown].slice(-60)))}catch{}}mark(){const s=this.state,e={};for(const k of["route","id","pair","cul","ctp","tags","off","open","q","tp","f","n","a","b","done","tab"])e[k]=s[k];e.y=innerWidth>=820?scrollY:this.box?this.box.scrollTop:0,this.trail.push(e),this.trail.length>60&&this.trail.shift()}visit(route,more){this.go(route,{...route==="culture"?{ctp:""}:{},...more})}put(e){const{y,route,...rest}=e;this.hop=!0,this.go(route,rest),setTimeout(()=>{this.box&&(this.box.scrollTop=y),scrollTo(0,y)})}back(){const e=this.trail.pop();e?this.put(e):this.go("explore",{tags:[],q:""}),e||(this.trail=[])}hash(){const t=tidy(loc());if(!(this.state.route===t.route&&(!t.id||t.id===this.state.id)&&(!t.cul||t.cul===this.state.cul))){for(let i=this.trail.length-1;i>=0;i--){const e=this.trail[i];if(e.route===t.route&&(!t.id||t.id===e.id)&&(!t.cul||t.cul===e.cul))return this.trail.length=i,this.put(e)}this.state.route==="sent"&&t.route==="add"||(this.land=!0,this.setState({...t,err:"",msg:"",note:"",repOpen:!1}),this.box&&(this.box.scrollTop=0),scrollTo(0,0))}}sug(){const ok=new Map(this.ok.map(g=>[g.id,g])),out=[];for(const uid in this.docs)for(const[id,g]of Object.entries(this.docs[uid].items||{})){if(!g||typeof g!="object")continue;const y=ok.get(id);ok.delete(id),out.push({...clean1(id,g),uid,mine:uid===this.me,...y?{...y,st:"Approved"}:{st:g.st==="Declined"?"Declined":"Waiting",why:str(g.why,80)}})}return ok.forEach(y=>out.push({...y,st:"Approved",mine:!1})),out.sort((x,y)=>y.at-x.at)}hasMine(){const d=this.docs[this.me];return!!d&&Object.keys(d.items||{}).length+Object.keys(d.reports||{}).length>0}linkParts(page,who,how){const L=((DATA.LK||{})[page]||{})[who]||[],out=[];let rest=String(how||"");for(const[t,id]of L){const i=rest.toLowerCase().indexOf(String(t).toLowerCase());if(i<0)continue;i&&out.push({t:rest.slice(0,i),plain:!0,lk:!1});const pg=DATA.P.find(p=>p[0]===id);out.push({t:rest.slice(i,i+t.length),plain:!1,lk:!0,tip:pg?"See: "+pg[3]:"",go:()=>this.go("page",{id})}),rest=rest.slice(i+t.length)}return rest&&out.push({t:rest,plain:!0,lk:!1}),out}myReports(){const d=this.docs[this.me];return Object.entries(d&&d.reports||{}).filter(([,x])=>x&&typeof x=="object").map(([id,x])=>({id,name:str(x.name,80),note:str(x.note,400),at:+x.at||0,done:!!x.done})).sort((x,y)=>y.at-x.at)}reports(){const out=[];for(const uid in this.docs)for(const[id,x]of Object.entries(this.docs[uid].reports||{}))x&&!x.done&&out.push({id,uid,page:str(x.page,60),name:str(x.name,80),note:str(x.note,400),at:+x.at||0});return out.sort((x,y)=>y.at-x.at)}mineRef(){return this.db&&this.me?this.db.doc("sug/"+this.me):null}why(e){return!this.db||!this.me?"You need to sign in to send this.":"It didn’t send. Check your connection and try again."}async putMine(o){const ref=this.mineRef();if(!ref)throw{};return(await ref.get()).exists?ref.update(o):ref.set(o)}async submit(g){if(!this.me)return this.later({t:"sug",g,redo:this.state.redo||""});const s=this.state;if(this.sug().filter(x=>x.mine&&x.st==="Waiting").length>=10)return this.setState({err:"You have 10 suggestions waiting. Give the admin time to catch up."});const id=s.redo&&this.sug().some(x=>x.mine&&x.id===s.redo&&x.st!=="Approved")?s.redo:newId();this.setState({busy:!0,err:""});try{await this.putMine({items:{[id]:{...g,st:"Waiting",why:"",at:Date.now()}}}),this.setState({busy:!1,last:g,redo:"",name:"",how:"",who:"",cq:"",scope:"",part:"",src:"",kind:"Custom",pic:"candle"}),this.go("sent")}catch(e){this.setState({busy:!1,err:this.why(e)})}}async sendAd(){const s=this.state,v={biz:(s.adBiz||"").trim(),who:(s.adWho||"").trim(),mail:(s.adMail||"").trim(),tel:(s.adTel||"").trim(),what:(s.adWhat||"").trim(),pages:(s.adPages||"").trim()};if(!v.biz||!v.who||!v.what)return this.setState({adErr:"Fill in your business name, your name and what you’d like to promote."});if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.mail))return this.setState({adErr:"Check your email address."});if(!(s.busy||!this.db)){this.setState({busy:!0});try{await this.db.doc("ads/"+newId()).set({...v,at:Date.now()}),this.setState({busy:!1,route:"adsent",adSentTo:v.mail,adBiz:"",adWho:"",adMail:"",adTel:"",adWhat:"",adPages:"",adErr:""})}catch{this.setState({busy:!1,adErr:"That didn’t send. Check your connection and try again."})}}}async report(page){const note=this.state.rep.trim();if(!note)return this.setState({repErr:"Say what’s wrong first."});if(!this.state.busy){if(!this.me)return this.later({t:"rep",page:{id:page.id,name:page.name},note});this.setState({busy:!0});try{await this.putMine({reports:{[newId()]:{page:page.id,name:page.name,note,at:Date.now(),done:!1}}}),this.setState({busy:!1,repOpen:!1,fixOpen:!1,repFor:page.id,rep:""}),this.go("got",{gotNote:note})}catch(e){this.setState({busy:!1,repErr:this.why(e)})}}}async act(f){if(!this.state.busy){this.setState({busy:!0,note:""});try{await f(),this.setState({busy:!1,ask:0})}catch{this.setState({busy:!1,note:"That didn’t save. Try again."})}}}approve(g,link){const{kind,pic,name,how,who,scope,part,src,at}=g;return this.act(()=>this.db.doc("approved/"+g.id).set({kind,pic,name,how,who,scope,part,src,at,link,okAt:Date.now()}))}decline(g,why){return this.act(()=>this.db.doc("sug/"+g.uid).update({items:{[g.id]:{st:"Declined",why}}}))}undo(g){return this.act(async()=>{if(g.st==="Approved"){const own=this.docs[g.uid];if(!g.uid||!own){const{kind,pic,name,how,who,scope,part,src,at}=g;await this.putMine({items:{[g.id]:{kind,pic,name,how,who,scope,part,src,at,st:"Waiting",why:""}}})}await this.db.doc("approved/"+g.id).delete()}else await this.db.doc("sug/"+g.uid).update({items:{[g.id]:{st:"Waiting",why:""}}})})}reportDone(x){return this.act(()=>this.db.doc("sug/"+x.uid).update({reports:{[x.id]:{done:!0}}}))}dropItem(id){return this.act(async()=>{const ref=this.mineRef(),d=JSON.parse(JSON.stringify((await ref.get()).data()||{}));d.items&&delete d.items[id],await ref.set(d)})}wipe(){return this.act(async()=>{await this.mineRef().delete(),this.setState({wipe:!1}),await(await BACKEND).forget()})}later(p){try{localStorage.setItem("minwa-pending",JSON.stringify({...p,at:Date.now()}))}catch{}this.setState({busy:!0,err:"",repErr:"",note:""}),addEventListener("pageshow",e=>{e.persisted&&(this.setState({busy:!1}),this.restore())},{once:!0}),this.signIn().then(()=>this.setState({busy:!1}))}restore(){let p=null;try{p=JSON.parse(localStorage.getItem("minwa-pending")),localStorage.removeItem("minwa-pending")}catch{}if(!p||!(Date.now()-p.at<36e5))return;const m="You didn’t finish signing in, so this hasn’t been sent yet. Your words are still here.";if(p.t==="sug"&&p.g){const g=p.g;this.go("add",{kind:g.kind==="Belief"?"Belief":"Custom",pic:str(g.pic,20)||"candle",name:str(g.name,80),how:str(g.how,400),who:str(g.who,40),scope:g.scope==="part"?"part":"all",part:str(g.part,60),src:str(g.src,200),redo:str(p.redo,40)}),this.setState({err:m})}else if(p.t==="rep"&&p.page){const id=str(p.page.id,60);id==="add"?(this.go("add"),this.setState({fixOpen:!0,rep:str(p.note,400),repErr:m})):(this.go("page",{id}),this.setState({repOpen:!0,rep:str(p.note,400),repErr:m}))}}resume(){history.replaceState&&/[?&]in=1/.test(location.search)&&history.replaceState(null,"",location.pathname+location.hash);let p=null;try{p=JSON.parse(localStorage.getItem("minwa-pending")),localStorage.removeItem("minwa-pending")}catch{}!p||!(Date.now()-p.at<36e5)||(p.t==="sug"&&p.g?(this.setState({redo:str(p.redo,40)}),this.submit(p.g)):p.t==="rep"&&p.page&&(this.setState({rep:str(p.note,400)}),this.report(p.page)))}async signIn(){this.setState({note:"",err:"",repErr:""});try{return await(await BACKEND).signIn(),!0}catch(e){const c=e&&e.code||"",m=/popup-closed|cancelled-popup/.test(c)?"You closed the sign-in window. Try again when you’re ready.":/popup-blocked/.test(c)?"Your browser blocked the sign-in window. Allow pop-ups for this site, then try again.":"Sign-in didn’t work. Check your connection and try again.";return this.setState({note:m,err:m,repErr:m}),!1}}async signOut(){try{await(await BACKEND).signOut(),this.go("explore")}catch{this.setState({note:"That didn’t work. Try again."})}}async connect(){let api;try{api=await BACKEND}catch{return this.setState({note:NOTE})}const db=this.db=api.db;let stop=[];const bad=()=>this.setState({note:NOTE});db.collection("approved").onSnapshot(sn=>{this.ok=sn.docs.map(d=>{const g=d.data();return{...clean1(d.id,g),link:str(g.link,60)||"new",okAt:+g.okAt||0}}),this.draw()},bad),api.onUser(u=>{stop.forEach(f=>f()),stop=[],this.docs={},this.me=u?u.uid:null,this.email=u?u.email:"",this.admin=!!(u&&u.admin),this.admin?stop.push(db.collection("sug").onSnapshot(sn=>{this.docs={},sn.docs.forEach(d=>{this.docs[d.id]=d.data()}),this.draw()},bad)):u&&stop.push(db.doc("sug/"+u.uid).onSnapshot(d=>{this.docs=d.exists?{[u.uid]:d.data()}:{},this.draw()},bad)),this.draw(),setTimeout(()=>u?this.resume():this.restore(),0)})}}const plan2=(wide,vals)=>{const out=[];return document.getElementById(wide?"t1":"t0").content.childNodes.forEach(n=>plan(n,vals,out)),out},C0=[{a:"Japanese",p:"Japan",k:["japan"]},{a:"Mexican",p:"Mexico",k:["mexico"]},{a:"Indian",p:"India",k:["india"]},{a:"Chinese",p:"China",k:["china"]},{a:"Turkish",p:"Turkey",k:["turkey","türkiye"]},{a:"Finnish",p:"Finland",k:["finland"]},{a:"Korean",p:"Korea",k:["korea","south korea"]},{a:"Asian American",p:"Asian American",k:[]}],G={"Asian cultures":["Chinese","Taiwanese","Japanese","Okinawan","Korean","Mongolian","Tibetan","Hmong","Vietnamese","Thai","Lao","Cambodian","Burmese","Malaysian","Singaporean","Indonesian","Filipino","Bruneian","Timorese","Indian","Pakistani","Bangladeshi","Nepali","Sri Lankan","Bhutanese","Maldivian","Afghan","Kazakh","Uzbek","Turkmen","Kyrgyz","Tajik","Iranian","Iraqi","Syrian","Lebanese","Jordanian","Palestinian","Israeli","Saudi","Yemeni","Omani","Emirati","Qatari","Bahraini","Kuwaiti","Turkish","Georgian","Armenian","Azerbaijani","Cypriot","Asian American"],"East Asian cultures":["Chinese","Taiwanese","Japanese","Okinawan","Korean","Mongolian","Tibetan","Hmong"],"Southeast Asian cultures":["Vietnamese","Thai","Lao","Cambodian","Burmese","Malaysian","Singaporean","Indonesian","Filipino","Bruneian","Timorese","Hmong"],"South Asian cultures":["Indian","Pakistani","Bangladeshi","Nepali","Sri Lankan","Bhutanese","Maldivian","Afghan"],"Central Asian cultures":["Kazakh","Uzbek","Turkmen","Kyrgyz","Tajik","Afghan","Mongolian"],"West Asian and Middle Eastern cultures":["Iranian","Iraqi","Syrian","Lebanese","Jordanian","Palestinian","Israeli","Saudi","Yemeni","Omani","Emirati","Qatari","Bahraini","Kuwaiti","Turkish","Georgian","Armenian","Azerbaijani","Cypriot"],"Asian American cultures":["Asian American","Chinese American","Taiwanese American","Japanese American","Korean American","Mongolian American","Tibetan American","Hmong American","Vietnamese American","Thai American","Lao American","Cambodian American","Burmese American","Malaysian American","Singaporean American","Indonesian American","Filipino American","Bruneian American","Timorese American","Indian American","Pakistani American","Bangladeshi American","Nepali American","Sri Lankan American","Bhutanese American","Maldivian American","Afghan American","Kazakh American","Uzbek American","Turkmen American","Kyrgyz American","Tajik American","Iranian American","Iraqi American","Syrian American","Lebanese American","Jordanian American","Palestinian American","Israeli American","Saudi American","Yemeni American","Omani American","Emirati American","Qatari American","Bahraini American","Kuwaiti American","Turkish American","Georgian American","Armenian American","Azerbaijani American","Cypriot American"],"American cultures":["American","African American","Asian American","Hawaiian","Chinese American","Taiwanese American","Japanese American","Korean American","Mongolian American","Tibetan American","Hmong American","Vietnamese American","Thai American","Lao American","Cambodian American","Burmese American","Malaysian American","Singaporean American","Indonesian American","Filipino American","Bruneian American","Timorese American","Indian American","Pakistani American","Bangladeshi American","Nepali American","Sri Lankan American","Bhutanese American","Maldivian American","Afghan American","Kazakh American","Uzbek American","Turkmen American","Kyrgyz American","Tajik American","Iranian American","Iraqi American","Syrian American","Lebanese American","Jordanian American","Palestinian American","Israeli American","Saudi American","Yemeni American","Omani American","Emirati American","Qatari American","Bahraini American","Kuwaiti American","Turkish American","Georgian American","Armenian American","Azerbaijani American","Cypriot American"],"Black American ancestors":["Yoruba","Igbo","Hausa","Efik and Ibibio","Akan","Ewe","Ga","Fon","Mandinka","Wolof","Serer","Fulani","Bambara","Mende","Temne","Kru","Balanta","Kongo","Mbundu","Bamileke","Tikar","Makua","Malagasy"],"African cultures":["Yoruba","Igbo","Hausa","Efik and Ibibio","Akan","Ewe","Ga","Fon","Mandinka","Wolof","Serer","Fulani","Bambara","Mende","Temne","Kru","Balanta","Kongo","Mbundu","Bamileke","Tikar","Makua","Malagasy","Kenyan","Ugandan","Rwandan","Burundian","Tanzanian","Malawian","Zambian","Zimbabwean","Botswanan","Namibian","South African","Basotho","Swazi","South Sudanese","Comorian","Mauritian","Seychellois","Cape Verdean","São Toméan","Gabonese","Congolese (Brazzaville)","Central African","Chadian","Nigerien","Burkinabe","Ivorian","Equatorial Guinean","Ethiopian","Eritrean","Somali","Djiboutian","Egyptian","Libyan","Tunisian","Algerian","Moroccan","Mauritanian","Sahrawi","Sudanese"],"Caribbean cultures":["Jamaican","Trinidadian and Tobagonian","Barbadian","Bahamian","Guyanese","Grenadian","Saint Lucian","Vincentian","Antiguan and Barbudan","Kittitian and Nevisian","Dominican (Dominica)","Belizean","Virgin Islander","Cuban","Dominican","Puerto Rican","Haitian","Surinamese","Martinican","Guadeloupean","Curaçaoan","Aruban","Garifuna"],"African diaspora cultures":["African American","Jamaican","Trinidadian and Tobagonian","Barbadian","Bahamian","Guyanese","Grenadian","Saint Lucian","Vincentian","Antiguan and Barbudan","Kittitian and Nevisian","Dominican (Dominica)","Belizean","Virgin Islander","Cuban","Dominican","Puerto Rican","Haitian","Surinamese","Martinican","Guadeloupean","Curaçaoan","Aruban","Garifuna"],"Spanish-speaking cultures":["Spanish","Mexican","Guatemalan","Honduran","Salvadoran","Nicaraguan","Costa Rican","Panamanian","Colombian","Venezuelan","Ecuadorian","Peruvian","Bolivian","Paraguayan","Chilean","Argentine","Uruguayan","Cuban","Dominican","Puerto Rican","Equatorial Guinean"],"European cultures":["British","Irish","French","German","Italian","Portuguese","Spanish","Dutch","Belgian","Luxembourger","Swiss","Austrian","Liechtensteiner","Monégasque","Andorran","Sammarinese","Maltese","Danish","Norwegian","Swedish","Icelandic","Finnish","Estonian","Latvian","Lithuanian","Polish","Czech","Slovak","Hungarian","Slovenian","Croatian","Bosnian","Serbian","Montenegrin","Kosovar","Macedonian","Albanian","Greek","Bulgarian","Romanian","Moldovan","Ukrainian","Belarusian","Russian","Turkish","Georgian","Armenian","Cypriot"],"Oceanian and Pacific cultures":["Australian","New Zealander","Fijian","Papua New Guinean","Samoan","Tongan","Ni-Vanuatu","Solomon Islander","I-Kiribati","Tuvaluan","Nauruan","Palauan","Marshallese","Micronesian","Guamanian","Hawaiian"],"North American cultures":["American","Canadian","Mexican"],"Latin American cultures":["Mexican","Guatemalan","Honduran","Salvadoran","Nicaraguan","Costa Rican","Panamanian","Colombian","Venezuelan","Ecuadorian","Peruvian","Bolivian","Paraguayan","Chilean","Argentine","Uruguayan","Cuban","Dominican","Puerto Rican","Brazilian"],"Chinese cultures":["Chinese","Taiwanese","Cantonese","Taishanese","Hong Kong","Macanese","Hokkien","Fuzhounese","Teochew","Hakka","Shanghainese","Sichuanese","Hunanese","Northeastern Chinese","Beijing","Hainanese"],"Hispanic cultures":["Spanish","Mexican","Guatemalan","Honduran","Salvadoran","Nicaraguan","Costa Rican","Panamanian","Colombian","Venezuelan","Ecuadorian","Peruvian","Bolivian","Paraguayan","Chilean","Argentine","Uruguayan","Cuban","Dominican","Puerto Rican","Equatorial Guinean"]},FA={"Muslim traditions":["iftar Saudi","iftar Emirati","iftar Qatari","iftar Kuwaiti","iftar Bahraini","iftar Omani","iftar Yemeni","iftar Iraqi","iftar Syrian","iftar Lebanese","iftar Jordanian","iftar Palestinian","iftar Turkish","iftar Iranian","iftar Afghan","iftar Tajik","iftar Uzbek","iftar Turkmen","iftar Kazakh","iftar Kyrgyz","iftar Azerbaijani","iftar Pakistani","iftar Indian","iftar Bangladeshi","iftar Indonesian","iftar Malaysian","iftar Singaporean","iftar Bruneian","iftar Maldivian","iftar Filipino","iftar Thai","iftar Cambodian","iftar Burmese","iftar Sri Lankan","iftar African American","iftar Mandinka","iftar Wolof","iftar Fulani","iftar Bambara","iftar Hausa","iftar Temne","iftar Mende","iftar Yoruba","iftar Somali","iftar Djiboutian","iftar Comorian","iftar Chadian","iftar Nigerien","iftar Bosnian","iftar Egyptian","iftar Libyan","iftar Tunisian","iftar Algerian","iftar Moroccan","iftar Mauritanian","iftar Sahrawi","iftar Sudanese","eidfitr Saudi","eidfitr Emirati","eidfitr Qatari","eidfitr Kuwaiti","eidfitr Bahraini","eidfitr Omani","eidfitr Yemeni","eidfitr Iraqi","eidfitr Syrian","eidfitr Lebanese","eidfitr Jordanian","eidfitr Palestinian","eidfitr Turkish","eidfitr Iranian","eidfitr Azerbaijani","eidfitr Afghan","eidfitr Uzbek","eidfitr Tajik","eidfitr Turkmen","eidfitr Kazakh","eidfitr Kyrgyz","eidfitr Pakistani","eidfitr Indian","eidfitr Bangladeshi","eidfitr Sri Lankan","eidfitr Nepali","eidfitr Filipino","eidfitr Thai","eidfitr Cambodian","eidfitr Burmese","eidfitr Indonesian","eidfitr Malaysian","eidfitr Singaporean","eidfitr Bruneian","eidfitr Maldivian","eidfitr Chinese","eidfitr African American","eidfitr Mandinka","eidfitr Wolof","eidfitr Fulani","eidfitr Bambara","eidfitr Temne","eidfitr Mende","eidfitr Yoruba","eidfitr Serer","eidfitr Hausa","eidfitr Guyanese","eidfitr Trinidadian and Tobagonian","eidfitr Surinamese","eidfitr Somali","eidfitr Djiboutian","eidfitr Tanzanian","eidfitr Comorian","eidfitr Mauritian","eidfitr Chadian","eidfitr Nigerien","eidfitr Burkinabe","eidfitr Bosnian","eidfitr Kosovar","eidfitr Egyptian","eidfitr Libyan","eidfitr Tunisian","eidfitr Algerian","eidfitr Moroccan","eidfitr Mauritanian","eidfitr Sahrawi","eidfitr Sudanese","eidadha Saudi","eidadha Emirati","eidadha Qatari","eidadha Kuwaiti","eidadha Bahraini","eidadha Omani","eidadha Yemeni","eidadha Iraqi","eidadha Syrian","eidadha Lebanese","eidadha Jordanian","eidadha Palestinian","eidadha Turkish","eidadha Iranian","eidadha Azerbaijani","eidadha Afghan","eidadha Uzbek","eidadha Tajik","eidadha Turkmen","eidadha Kazakh","eidadha Kyrgyz","eidadha Pakistani","eidadha Indian","eidadha Bangladeshi","eidadha Indonesian","eidadha Malaysian","eidadha Bruneian","eidadha Singaporean","eidadha Maldivian","eidadha Filipino","eidadha African American","eidadha Mandinka","eidadha Wolof","eidadha Bambara","eidadha Fulani","eidadha Hausa","eidadha Yoruba","eidadha Temne","eidadha Mende","eidadha Serer","eidadha Somali","eidadha Djiboutian","eidadha Comorian","eidadha Chadian","eidadha Nigerien","eidadha Burkinabe","eidadha Egyptian","eidadha Libyan","eidadha Tunisian","eidadha Algerian","eidadha Moroccan","eidadha Mauritanian","eidadha Sahrawi","eidadha Sudanese","ramdrum Turkish","ramdrum Syrian","ramdrum Lebanese","ramdrum Jordanian","ramdrum Palestinian","ramdrum Iraqi","ramdrum Saudi","ramdrum Yemeni","ramdrum Emirati","ramdrum Kuwaiti","ramdrum Bahraini","ramdrum Bangladeshi","ramdrum Indian","ramdrum Pakistani","ramdrum Indonesian","ramdrum Egyptian","ashura Iranian","ashura Iraqi","ashura Lebanese","ashura Bahraini","ashura Kuwaiti","ashura Pakistani","ashura Indian","ashura Azerbaijani","ashura Afghan","ashura Bangladeshi","ashura Turkish","jinn Saudi","jinn Emirati","jinn Qatari","jinn Kuwaiti","jinn Bahraini","jinn Omani","jinn Yemeni","jinn Iraqi","jinn Syrian","jinn Lebanese","jinn Jordanian","jinn Palestinian","jinn Iranian","jinn Afghan","jinn Pakistani","jinn Bangladeshi","jinn Turkish","jinn Azerbaijani","jinn Indonesian","jinn Malaysian","jinn Bruneian","jinn Maldivian","jinn Uzbek","jinn Tajik","jinn Kazakh","jinn Kyrgyz","jinn Turkmen","jinn Somali","jinn Djiboutian","jinn Egyptian","jinn Libyan","jinn Tunisian","jinn Algerian","jinn Moroccan","jinn Mauritanian","jinn Sahrawi","jinn Sudanese","cupping Saudi","cupping Emirati","cupping Yemeni","cupping Iraqi","cupping Malaysian","cupping Pakistani","cupping Iranian","books Saudi","books Iranian","books Afghan","books Indonesian","books Malaysian","books Turkish","books Bruneian","haircut Pakistani","haircut Bangladeshi","haircut Indonesian","haircut Malaysian","haircut Bruneian","haircut Maldivian","haircut Saudi","haircut Emirati","haircut Qatari","haircut Kuwaiti","haircut Bahraini","haircut Omani","haircut Yemeni","haircut Jordanian","haircut Iraqi","pilgrimage Saudi","pilgrimage Iraqi","pilgrimage Iranian","merit Pakistani","merit Bangladeshi","merit Saudi","merit Emirati","merit Qatari","merit Kuwaiti","merit Iranian","merit Turkish","merit Indonesian","merit Malaysian","fasting Saudi","fasting Emirati","fasting Qatari","fasting Kuwaiti","fasting Bahraini","fasting Omani","fasting Yemeni","fasting Iraqi","fasting Syrian","fasting Lebanese","fasting Jordanian","fasting Palestinian","fasting Turkish","fasting Iranian","fasting Afghan","fasting Pakistani","fasting Bangladeshi","fasting Azerbaijani","fasting Uzbek","fasting Tajik","fasting Turkmen","fasting Kazakh","fasting Kyrgyz","fasting Indonesian","fasting Malaysian","fasting Bruneian","fasting Maldivian","fasting Singaporean"],"Buddhist traditions":["dead Japanese","dead Chinese","dead Thai","dead Lao","dead Cambodian","dead Vietnamese","buddha Korean","buddha Japanese","buddha Chinese","buddha Taiwanese","buddha Vietnamese","buddha Sri Lankan","buddha Thai","buddha Lao","buddha Cambodian","buddha Burmese","buddha Nepali","buddha Indian","buddha Singaporean","buddha Malaysian","buddha Indonesian","buddha Bhutanese","buddha Tibetan","buddha Bangladeshi","buddha Mongolian","days Japanese","days Korean","days Chinese","days Taiwanese","days Vietnamese","days Tibetan","days Bhutanese","days Thai","days Cambodian","days Burmese","days Sri Lankan","merit Thai","merit Lao","merit Burmese","merit Cambodian","merit Sri Lankan","merit Nepali","merit Bhutanese","merit Tibetan","prayerflags Tibetan","prayerflags Bhutanese","prayerflags Nepali","altar Japanese","comingofage Burmese","comingofage Thai","comingofage Lao","comingofage Cambodian","lights Lao","lights Burmese","lights Sri Lankan","lights Korean","lights Japanese"],"Hindu traditions":["dead Indian","dead Nepali","tree Indian","tree Nepali","bowl Indian","sacredfire Indian","sacredfire Nepali","sacredfire Bangladeshi","holi Indian","holi Nepali","holi Bangladeshi","holi Pakistani","holi Sri Lankan","holi Singaporean","holi Malaysian","holi Guyanese","holi Trinidadian and Tobagonian","holi Surinamese","raksha Indian","raksha Nepali","raksha Bangladeshi","dashain Indian","dashain Nepali","dashain Bangladeshi","dashain Indonesian","dashain Sri Lankan","lights Indian","lights Nepali","lights Bangladeshi","lights Pakistani","lights Singaporean","lights Malaysian","lights Sri Lankan","haircut Indian","haircut Nepali","firstrice Indian","firstrice Nepali","firstrice Bangladeshi","rangoli Indian","rangoli Nepali","rangoli Sri Lankan","rangoli Bangladeshi","rangoli Singaporean","rangoli Malaysian","days Indian","days Nepali"],"Christian traditions":["dead Filipino","grave Armenian","grave Georgian","grave Filipino","grave Cypriot","christmas Filipino","christmas American","christmas African American","christmas Korean","christmas Japanese","christmas Indian","christmas Sri Lankan","christmas Pakistani","christmas Bangladeshi","christmas Lebanese","christmas Syrian","christmas Jordanian","christmas Palestinian","christmas Iraqi","christmas Armenian","christmas Georgian","christmas Cypriot","christmas Indonesian","christmas Timorese","christmas Singaporean","christmas Vietnamese","christmas Chinese","christmas Igbo","christmas Ewe","christmas Efik and Ibibio","christmas Kongo","christmas Mbundu","christmas Kru","christmas Malagasy","christmas Yoruba","christmas Akan","christmas Ga","christmas Egyptian","christmas Ethiopian","christmas Eritrean","christmas Spanish","christmas Argentine","christmas British","christmas Irish","christmas German","christmas Italian","christmas Portuguese","christmas Dutch","christmas Belgian","christmas Austrian","christmas Danish","christmas Norwegian","christmas Swedish","christmas Icelandic","christmas Lithuanian","christmas Polish","christmas Czech","christmas Slovak","christmas Croatian","christmas Serbian","christmas Montenegrin","christmas Romanian","christmas Moldovan","christmas Ukrainian","christmas Belarusian","christmas Russian","christmas Canadian","christmas Australian","christmas Greek","christmas French","christmas Andorran","christmas Monégasque","christmas Liechtensteiner","christmas Latvian","christmas Luxembourger","christmas Estonian","christmas Slovenian","christmas Macedonian","christmas Maltese","christmas Hungarian","christmas Swiss","christmas Macanese","christmas Jamaican","christmas Trinidadian and Tobagonian","christmas Barbadian","christmas Bahamian","christmas Guyanese","christmas Grenadian","christmas Saint Lucian","christmas Vincentian","christmas Antiguan and Barbudan","christmas Kittitian and Nevisian","christmas Dominican (Dominica)","christmas Belizean","christmas Virgin Islander","christmas Cuban","christmas Dominican","christmas Puerto Rican","christmas Haitian","christmas Surinamese","christmas Martinican","christmas Guadeloupean","christmas Curaçaoan","christmas Aruban","christmas Garifuna","christmas Kenyan","christmas Ugandan","christmas Rwandan","christmas Burundian","christmas Tanzanian","christmas Malawian","christmas Zambian","christmas Zimbabwean","christmas Botswanan","christmas Namibian","christmas South African","christmas Basotho","christmas Swazi","christmas South Sudanese","christmas Comorian","christmas Mauritian","christmas Seychellois","christmas Cape Verdean","christmas São Toméan","christmas Gabonese","christmas Congolese (Brazzaville)","christmas Central African","christmas Chadian","christmas Nigerien","christmas Burkinabe","christmas Ivorian","christmas Equatorial Guinean","christmas Mexican","christmas Guatemalan","christmas Honduran","christmas Salvadoran","christmas Nicaraguan","christmas Costa Rican","christmas Panamanian","christmas Colombian","christmas Venezuelan","christmas Ecuadorian","christmas Peruvian","christmas Bolivian","christmas Paraguayan","christmas Chilean","christmas Uruguayan","easter American","easter African American","easter Armenian","easter Georgian","easter Cypriot","easter Lebanese","easter Syrian","easter Jordanian","easter Palestinian","easter Iraqi","easter Filipino","easter Indian","watchnight African American","watchnight American","churchlife African American","churchlife Korean","churchlife Filipino","churchlife Armenian","churchlife Georgian","churchlife American","churchlife Timorese","churchlife Lebanese","churchlife Igbo","churchlife Yoruba","churchlife Akan","churchlife Ga","churchlife Ewe","churchlife Efik and Ibibio","churchlife Kongo","churchlife Mbundu","churchlife Kru","churchlife Bamileke","churchlife Spanish","churchlife Venezuelan","churchlife Samoan","churchlife Tongan","churchlife I-Kiribati","churchlife Nauruan","churchlife Solomon Islander","churchlife Tuvaluan","churchlife Marshallese","churchlife Micronesian","churchlife Fijian","churchlife Jamaican","churchlife Trinidadian and Tobagonian","churchlife Barbadian","churchlife Bahamian","churchlife Guyanese","churchlife Grenadian","churchlife Saint Lucian","churchlife Vincentian","churchlife Antiguan and Barbudan","churchlife Kittitian and Nevisian","churchlife Dominican (Dominica)","churchlife Belizean","churchlife Virgin Islander","churchlife Cuban","churchlife Dominican","churchlife Puerto Rican","churchlife Haitian","churchlife Surinamese","churchlife Martinican","churchlife Guadeloupean","churchlife Curaçaoan","churchlife Aruban","churchlife Garifuna","churchlife Kenyan","churchlife Ugandan","churchlife Rwandan","churchlife Burundian","churchlife Tanzanian","churchlife Malawian","churchlife Zambian","churchlife Zimbabwean","churchlife Botswanan","churchlife Namibian","churchlife South African","churchlife Basotho","churchlife Swazi","churchlife South Sudanese","churchlife Comorian","churchlife Mauritian","churchlife Seychellois","churchlife Cape Verdean","churchlife São Toméan","churchlife Gabonese","churchlife Congolese (Brazzaville)","churchlife Central African","churchlife Chadian","churchlife Nigerien","churchlife Burkinabe","churchlife Ivorian","churchlife Equatorial Guinean","churchlife Mexican","churchlife Guatemalan","churchlife Honduran","churchlife Salvadoran","churchlife Nicaraguan","churchlife Costa Rican","churchlife Panamanian","churchlife Colombian","churchlife Ecuadorian","churchlife Peruvian","churchlife Bolivian","churchlife Paraguayan","churchlife Chilean","churchlife Argentine","churchlife Uruguayan","fasting Armenian","fasting Georgian","fasting Cypriot","fasting Filipino","fasting African American","fasting American","homegoing African American","days Filipino","days Armenian","days Georgian","days Cypriot"],"Jewish traditions":["eye Israeli","pork Israeli","clean Israeli","luckyfood Israeli","newclothes Israeli","debts Israeli","watchnight Israeli","henna Israeli","strings Israeli","glass Israeli","ululate Israeli","sacredfire Israeli","sharedcup Israeli","haircut Israeli","nopraise Israeli","babyshower Israeli","babyname Israeli","comingofage Israeli","days Israeli","repast Israeli","gravevisit Israeli","leaveit Israeli","mirrors Israeli","opening Israeli","refuse Israeli","bread Israeli","coffee Israeli","cupreading Israeli","fasting Israeli","weeklymeal Israeli","onedish Israeli","takeplate Israeli","soup Israeli","sweetnews Israeli","cookout Israeli","holidaytable Israeli","handkiss Israeli","kinterms Israeli","books Israeli","cheekkiss Israeli","elders Israeli","gifts Israeli","luckynumbers Israeli","thirteen Israeli","woodknock Israeli","luckydate Israeli","wish Israeli","amulet Israeli","doorguard Israeli","newhome Israeli","reuse Israeli","harvest Israeli","lights Israeli","dayofremembrance Israeli","love Israeli","merit Israeli","pilgrimage Israeli","circledance Israeli","drum Israeli","nationaldress Israeli","headwrap Israeli","calligraphy Israeli","wethair Israeli","cureall Israeli","stones Israeli","playcards Israeli","tiles Israeli","backgammon Israeli","chess Israeli","oralhistory Israeli","bigmama Israeli"],"Sikh traditions":["merit Indian","headwrap Indian","sacredfire Indian","april Indian"],"Shinto traditions":["tree Japanese","month Japanese","watchnight Japanese","amulet Japanese","wish Japanese"],"Gullah Geechee traditions":["geechee African American","doorguard African American","bottletree African American","ghostlady African American","circledance African American","water African American"]},base=[["dead","Belief","candle","The dead come back to visit","Once a year, families get ready for relatives who have died. The belief and the welcome look alike in places an ocean apart.",{Mexican:["Día de Muertos","November 1 and 2","Families build an ofrenda with photos, marigolds, bread and the person’s favorite food."],Japanese:["Obon","Mid-August in most regions, July in some","Small fires or lanterns welcome ancestors home. Towns gather for bon odori dances."],Chinese:["Ghost Festival","15th day of the seventh lunar month","People set out food and burn paper offerings. Some places float lanterns on water."],Indian:["Pitru Paksha","A lunar fortnight, usually in September","Many Hindu families offer rice balls and water to past generations."],Korean:["Chuseok","Full moon of the eighth lunar month","Families set a table of food for their ancestors and tidy the graves."]}],["shoe","Custom","shoe","Shoes come off at the door","The street stays outside. In many homes, taking off your shoes is the first polite thing a guest does.",{Japanese:["","","You step up from the genkan in socks or slippers."],Chinese:["","","Many homes keep slippers by the door for guests."],Korean:["","","Shoes stay in the entryway, below the level of the floor."],Indian:["","","Off at many homes, and at temples too."],Turkish:["","","Hosts often keep spare slippers for visitors."],Finnish:["","","Guests leave shoes in the hallway without being asked."],"Asian American":["","","Common, but not in every home."]}],["eye","Belief","eye","A jealous look can harm you","Envy is thought to travel through a look, even one meant kindly. People use small charms to turn it away.",{Turkish:["Nazar","","A blue glass bead hangs by the door or on clothes."],Mexican:["Mal de ojo","","Babies may wear a red bracelet for protection."],Indian:["Nazar","","A dot of kajal on a child’s face spoils the perfection."]}],["tree","Belief","tree","Nature has a spirit","Forests, rivers and mountains are treated as someone, not something.",{Japanese:["Kami","","In Shinto, kami can dwell in trees, rocks and waterfalls."],Finnish:["Tapio","","In old folklore, Tapio rules the forest and hunters ask his favor."],Indian:["Ganga","","Many Hindus honor the Ganges as a goddess."],Korean:["Sanshin","","The mountain spirit has shrines at many temples."]}],["bowl","Custom","bowl","A guest never leaves hungry","Feeding a visitor is how many hosts say they’re welcome.",{Chinese:["","","Hosts keep adding food to your bowl."],Indian:["","","An old Sanskrit teaching asks hosts to treat a guest as a god."],Turkish:["","","Tea is poured almost as soon as you sit down."],Mexican:["","","Refusing a plate can take more than one try."]}],["chop","Custom","chop","Never stand chopsticks up in rice","At the table it looks like something done for the dead, so people lay their chopsticks down instead.",{Japanese:["","","It looks like the bowl of rice offered at a funeral."],Chinese:["","","It looks like incense burning for the dead."],Korean:["","","It recalls the rice set out in rites (ceremonies) for the dead."]}],["env","Custom","env","Children get new year money","Elders start the year by giving children money and good wishes.",{Japanese:["Otoshidama","January 1","It comes in small decorated envelopes."],Chinese:["Hongbao","Lunar New Year","The envelopes are red, for luck."],Korean:["Sebaetdon","Lunar New Year","Children bow deeply to elders, then receive it."],"Asian American":["","Lunar New Year","Common in Chinese, Vietnamese and Korean American families."]}],["four","Belief","four","Four is an unlucky number","In several languages, the word for four sounds like the word for death. Some buildings skip the fourth floor.",{Japanese:["","","One way to say it, shi, also means death."],Chinese:["","","Sì sounds close to sǐ, the word for death."],Korean:["","","Sa sounds like the word for death."]}],["moon","Custom","moon","The autumn moon is celebrated","The brightest full moon of the year brings families together with food made for the night.",{Japanese:["Tsukimi","","People view the moon with rice dumplings."],Chinese:["Mid-Autumn Festival","","Families share mooncakes."],Korean:["Chuseok","","Families make rice cakes called songpyeon."]}],["bath","Custom","bath","Bathing is a social event","Getting clean is only part of it. The bath is a place to rest and talk.",{Japanese:["Onsen","","You wash first, then soak in a shared hot spring."],Korean:["Jjimjilbang","","Families spend hours at a heated bathhouse."],Turkish:["Hammam","","It has long been a place to meet and talk."],Finnish:["Sauna","","Friends and family sit together in the heat."]}],["grave","Custom","fire","Candles are lit on graves","A small light on a dark night shows that someone is remembered.",{Mexican:["Día de Muertos","November 1 and 2","Families light them through the night."],Finnish:["","Christmas Eve","Cemeteries glow with candles in the snow."]}]].map(r=>({id:r[0],kind:r[1],pic:r[2],name:r[3],intro:r[4],e:{...r[5]}})),DATA={SUBCN:["Cantonese","Taishanese","Hong Kong","Macanese","Hokkien","Fuzhounese","Teochew","Hakka","Shanghainese","Sichuanese","Hunanese","Northeastern Chinese","Beijing","Hainanese"],AMER:["midnight","babyshower","bouquet","losttooth","comingofage","homecoming","harvest","halloween","freedom","love","cookout","potluck","takeplate","superbowl","fridaynight","prom","graduation","tipping","streetlights","kabaddi","doubledutch","handgames","playcards","lineup","wish","woodknock","anthem","reunion","groundhog","coffee","weeklymeal","soup","birthdaysoup","cashgift","dap","opening","thirteen","repast"],KEEP:["april","billfight","birthdaysoup","bowl","buddha","calligraphy","cashgift","choose","christmas","circledance","coffee","dashain","dead","doorgames","doublefold","drum","easter","eidadha","eidfitr","env","fasting","firstrice","glass","gravevisit","guesttea","henna","holi","holidaytable","hundred","iftar","kimchi","kinterms","lights","liondance","lny","longnoodles","luckyfood","moneydance","moon","nationaldress","newhome","nowruz","onedish","procession","raksha","rangoli","reddress","sacredfire","savings","shoe","sixty","solstice","soup","strings","teaceremony","yut","zodiac"],U:["cn","tw","jp","kr","mn","bo","hm","vn","th","la","kh","mm","my","sg","id","ph","bn","tl","in","pk","bd","np","lk","bt","mv","af","kz","uz","tm","kg","tj","ir","iq","sy","lb","jo","ps","il","sa","ye","om","ae","qa","bh","kw","tr","ge","am","az","cy"],N:{jp:["Japanese","Japan"],cn:["Chinese","China"],kr:["Korean","Korea"],tw:["Taiwanese","Taiwan"],mn:["Mongolian","Mongolia"],bo:["Tibetan","Tibet"],vn:["Vietnamese","Vietnam"],th:["Thai","Thailand"],la:["Lao","Laos"],kh:["Cambodian","Cambodia","khmer"],mm:["Burmese","Myanmar","burma"],my:["Malaysian","Malaysia","malay"],sg:["Singaporean","Singapore"],id:["Indonesian","Indonesia","bali,java,javanese,balinese"],ph:["Filipino","Philippines","filipina,pinoy"],bn:["Bruneian","Brunei"],tl:["Timorese","Timor-Leste","east timor"],hm:["Hmong","Hmong","miao"],in:["Indian","India","punjabi,tamil,bengali,gujarati,sikh"],pk:["Pakistani","Pakistan"],bd:["Bangladeshi","Bangladesh","bengali"],np:["Nepali","Nepal","nepalese"],lk:["Sri Lankan","Sri Lanka","sinhalese"],bt:["Bhutanese","Bhutan"],mv:["Maldivian","Maldives"],af:["Afghan","Afghanistan"],kz:["Kazakh","Kazakhstan"],uz:["Uzbek","Uzbekistan"],tm:["Turkmen","Turkmenistan"],kg:["Kyrgyz","Kyrgyzstan"],tj:["Tajik","Tajikistan"],ir:["Iranian","Iran","persian,persia"],iq:["Iraqi","Iraq"],sy:["Syrian","Syria"],lb:["Lebanese","Lebanon"],jo:["Jordanian","Jordan"],ps:["Palestinian","Palestine"],il:["Israeli","Israel","jewish"],sa:["Saudi","Saudi Arabia"],ye:["Yemeni","Yemen"],om:["Omani","Oman"],ae:["Emirati","United Arab Emirates","uae,dubai"],qa:["Qatari","Qatar"],bh:["Bahraini","Bahrain"],kw:["Kuwaiti","Kuwait"],tr:["Turkish","Turkey","türkiye"],ge:["Georgian","Georgia (country)"],am:["Armenian","Armenia"],az:["Azerbaijani","Azerbaijan","azeri"],cy:["Cypriot","Cyprus"],us:["American","United States","usa,america"],aa:["Asian American","Asian America","aapi"],ba:["African American","African America","black american,black,gullah,geechee"],mx:["Mexican","Mexico"],fi:["Finnish","Finland"],yor:["Yoruba","Yoruba","nigeria,nigerian"],ibo:["Igbo","Igbo","ibo,nigeria,nigerian"],hau:["Hausa","Hausa","nigeria,nigerian,niger"],efi:["Efik and Ibibio","Efik and Ibibio","ibibio,calabar,nigeria,nigerian"],aka:["Akan","Akan","ashanti,asante,fante,ghana,ghanaian,ivory coast"],ewe:["Ewe","Ewe","togo,togolese,ghana,ghanaian"],gaa:["Ga","Ga","ghana,ghanaian,accra"],fon:["Fon","Fon","benin,beninese,dahomey"],mdk:["Mandinka","Mandinka","mandingo,malinke,gambia,gambian,senegal,guinea"],wol:["Wolof","Wolof","senegal,senegalese,gambia"],ser:["Serer","Serer","senegal,senegalese"],ful:["Fulani","Fulani","fula,fulbe,guinea,guinean,senegal,nigeria"],bam:["Bambara","Bambara","bamana,mali,malian"],men:["Mende","Mende","sierra leone,sierra leonean"],tem:["Temne","Temne","sierra leone,sierra leonean"],kro:["Kru","Kru","liberia,liberian"],bal:["Balanta","Balanta","guinea-bissau,guinea bissau"],kon:["Kongo","Kongo","bakongo,congo,congolese,angola"],mbu:["Mbundu","Mbundu","angola,angolan"],til:["Bamileke","Bamileke","cameroon,cameroonian"],tik:["Tikar","Tikar","cameroon,cameroonian"],mak:["Makua","Makua","mozambique,mozambican"],mlg:["Malagasy","Madagascar"],jm:["Jamaican","Jamaica"],ht:["Haitian","Haiti"],tt:["Trinidadian and Tobagonian","Trinidad and Tobago","trini,tobago"],bb:["Barbadian","Barbados","bajan"],bs:["Bahamian","Bahamas"],cu:["Cuban","Cuba"],dr:["Dominican","Dominican Republic"],pr:["Puerto Rican","Puerto Rico","boricua"],ok:["Okinawan","Okinawa","okinawa,uchinanchu,ryukyuan,ryukyu"],hw:["Hawaiian","Hawaii","hawaii,hawaiʻi,hawai’i,native hawaiian,kanaka maoli"],gy:["Guyanese","Guyana"],sr:["Surinamese","Suriname"],gd:["Grenadian","Grenada","carriacou"],lc:["Saint Lucian","Saint Lucia","st lucia,st. lucia,st lucian"],vc:["Vincentian","Saint Vincent","st vincent,st. vincent,grenadines"],ag:["Antiguan and Barbudan","Antigua and Barbuda","barbuda"],kn:["Kittitian and Nevisian","Saint Kitts and Nevis","st kitts,st. kitts,nevis"],dm:["Dominican (Dominica)","Dominica"],bz:["Belizean","Belize"],mq:["Martinican","Martinique"],gp:["Guadeloupean","Guadeloupe"],cw:["Curaçaoan","Curaçao","curacao"],vi:["Virgin Islander","U.S. Virgin Islands","virgin islands,st thomas,st croix"],aw:["Aruban","Aruba"],gar:["Garifuna","Garifuna","garinagu"],eg:["Egyptian","Egypt","coptic,nubian"],ly:["Libyan","Libya"],tn:["Tunisian","Tunisia"],dz:["Algerian","Algeria","kabyle,amazigh,berber"],ma:["Moroccan","Morocco","amazigh,berber"],mr:["Mauritanian","Mauritania","moor"],eh:["Sahrawi","Western Sahara"],sd:["Sudanese","Sudan","nubian"],et:["Ethiopian","Ethiopia","amhara,oromo,tigray,habesha"],er:["Eritrean","Eritrea","tigrinya,habesha"],so:["Somali","Somalia"],dj:["Djiboutian","Djibouti","afar"],ke:["Kenyan","Kenya","kikuyu,luo,maasai,masai,swahili,samburu,kalenjin"],ug:["Ugandan","Uganda","baganda,buganda,acholi,ankole"],rw:["Rwandan","Rwanda"],bi:["Burundian","Burundi"],tz:["Tanzanian","Tanzania","maasai,masai,swahili,zanzibar,sukuma,chagga"],mw:["Malawian","Malawi","chewa"],zm:["Zambian","Zambia","bemba,lozi,tonga"],zw:["Zimbabwean","Zimbabwe","shona,ndebele"],bw:["Botswanan","Botswana","tswana,batswana,san"],na:["Namibian","Namibia","himba,herero,ovambo,san"],za:["South African","South Africa","zulu,xhosa,sotho,ndebele,venda,tsonga,afrikaner"],ls:["Basotho","Lesotho","sotho"],sz:["Swazi","Eswatini","swaziland"],ss:["South Sudanese","South Sudan","dinka,nuer"],km:["Comorian","Comoros"],mu:["Mauritian","Mauritius"],sc:["Seychellois","Seychelles"],cv:["Cape Verdean","Cape Verde","cabo verde"],st:["São Toméan","São Tomé and Príncipe","sao tome"],ga:["Gabonese","Gabon","fang"],cg:["Congolese (Brazzaville)","Republic of the Congo","congo,teke"],cf:["Central African","Central African Republic","aka,sango"],td:["Chadian","Chad"],ne:["Nigerien","Niger","tuareg"],bf:["Burkinabe","Burkina Faso","mossi"],ci:["Ivorian","Ivory Coast","côte,baoulé,cote d’ivoire"],gq:["Equatorial Guinean","Equatorial Guinea","bubi,fang"],es:["Spanish","Spain","catalan,basque,galician,andalusian,españa"],gt:["Guatemalan","Guatemala","maya,mayan"],hn:["Honduran","Honduras","lenca"],sv:["Salvadoran","El Salvador","salvadorian"],ni:["Nicaraguan","Nicaragua"],cr:["Costa Rican","Costa Rica","tico"],pa:["Panamanian","Panama","guna"],co:["Colombian","Colombia","wayuu"],ve:["Venezuelan","Venezuela"],ec:["Ecuadorian","Ecuador","quechua,kichwa"],pe:["Peruvian","Peru","quechua,inca,andean"],bol:["Bolivian","Bolivia","quechua,aymara,andean"],py:["Paraguayan","Paraguay","guarani"],cl:["Chilean","Chile","mapuche"],ar:["Argentine","Argentina","argentinian"],uy:["Uruguayan","Uruguay"],gb:["British","United Kingdom","uk,england,english,scotland,scottish,wales,welsh,britain"],ie:["Irish","Ireland","ireland"],fr:["French","France"],de:["German","Germany"],it:["Italian","Italy"],pt:["Portuguese","Portugal"],nl:["Dutch","Netherlands","holland"],be:["Belgian","Belgium","flemish"],lu:["Luxembourger","Luxembourg"],ch:["Swiss","Switzerland"],at:["Austrian","Austria"],li:["Liechtensteiner","Liechtenstein"],dk:["Danish","Denmark","dane"],no:["Norwegian","Norway"],se:["Swedish","Sweden","swede"],is:["Icelandic","Iceland"],ee:["Estonian","Estonia"],lv:["Latvian","Latvia"],lt:["Lithuanian","Lithuania"],pl:["Polish","Poland"],cz:["Czech","Czechia","czech republic"],sk:["Slovak","Slovakia"],hu:["Hungarian","Hungary","magyar"],si:["Slovenian","Slovenia"],hr:["Croatian","Croatia"],bih:["Bosnian","Bosnia and Herzegovina","bosnia,herzegovina"],rs:["Serbian","Serbia"],me:["Montenegrin","Montenegro"],xk:["Kosovar","Kosovo"],mk:["Macedonian","North Macedonia","macedonia"],al:["Albanian","Albania"],gr:["Greek","Greece"],bg:["Bulgarian","Bulgaria"],ro:["Romanian","Romania"],md:["Moldovan","Moldova"],ua:["Ukrainian","Ukraine"],by:["Belarusian","Belarus"],ru:["Russian","Russia"],mt:["Maltese","Malta"],ad:["Andorran","Andorra"],mc:["Monégasque","Monaco","monegasque"],sm:["Sammarinese","San Marino"],ca:["Canadian","Canada","quebec,québécois"],br:["Brazilian","Brazil","brasil"],au:["Australian","Australia","aboriginal,aussie"],nz:["New Zealander","New Zealand","maori,māori,kiwi,aotearoa"],fj:["Fijian","Fiji"],pg:["Papua New Guinean","Papua New Guinea","png"],ws:["Samoan","Samoa"],to:["Tongan","Tonga"],vu:["Ni-Vanuatu","Vanuatu"],sb:["Solomon Islander","Solomon Islands"],ki:["I-Kiribati","Kiribati"],tv:["Tuvaluan","Tuvalu"],nr:["Nauruan","Nauru"],pw:["Palauan","Palau"],mh:["Marshallese","Marshall Islands"],fm:["Micronesian","Micronesia"],gu:["Guamanian","Guam","chamorro,chamoru"],yue:["Cantonese","Guangdong","canton,guangzhou,guangdong"],tsn:["Taishanese","Taishan","toisan,toishan,hoisan"],hk:["Hong Kong","Hong Kong","hongkong,hong kong"],mo:["Macanese","Macau","macao,macau"],hok:["Hokkien","Fujian","minnan,fujianese,hokkien"],fzh:["Fuzhounese","Fuzhou","foochow,fuzhou"],teo:["Teochew","Chaozhou","chaozhou,chaoshan,teochiu"],hak:["Hakka","Hakka","hakka"],sha:["Shanghainese","Shanghai","shanghai"],sch:["Sichuanese","Sichuan","sichuan,szechuan"],xia:["Hunanese","Hunan","hunan"],dbe:["Northeastern Chinese","Northeast China","dongbei,manchuria"],bjg:["Beijing","Beijing","beijing,peking"],hai:["Hainanese","Hainan","hainan"],cnu:["Chinese American","Chinese America"],twu:["Taiwanese American","Taiwanese America"],jpu:["Japanese American","Japanese America"],kru:["Korean American","Korean America"],mnu:["Mongolian American","Mongolian America"],bou:["Tibetan American","Tibetan America"],hmu:["Hmong American","Hmong America","miao american"],vnu:["Vietnamese American","Vietnamese America"],thu:["Thai American","Thai America"],lau:["Lao American","Lao America"],khu:["Cambodian American","Cambodian America","khmer american"],mmu:["Burmese American","Burmese America","burma american"],myu:["Malaysian American","Malaysian America","malay american"],sgu:["Singaporean American","Singaporean America"],idu:["Indonesian American","Indonesian America","bali american,java american,javanese american,balinese american"],phu:["Filipino American","Filipino America","filipina american,pinoy american"],bnu:["Bruneian American","Bruneian America"],tlu:["Timorese American","Timorese America","east timor american"],inu:["Indian American","Indian America","punjabi american,tamil american,bengali american,gujarati american,sikh american"],pku:["Pakistani American","Pakistani America"],bdu:["Bangladeshi American","Bangladeshi America","bengali american"],npu:["Nepali American","Nepali America","nepalese american"],lku:["Sri Lankan American","Sri Lankan America","sinhalese american"],btu:["Bhutanese American","Bhutanese America"],mvu:["Maldivian American","Maldivian America"],afu:["Afghan American","Afghan America"],kzu:["Kazakh American","Kazakh America"],uzu:["Uzbek American","Uzbek America"],tmu:["Turkmen American","Turkmen America"],kgu:["Kyrgyz American","Kyrgyz America"],tju:["Tajik American","Tajik America"],iru:["Iranian American","Iranian America","persian american,persia american"],iqu:["Iraqi American","Iraqi America"],syu:["Syrian American","Syrian America"],lbu:["Lebanese American","Lebanese America"],jou:["Jordanian American","Jordanian America"],psu:["Palestinian American","Palestinian America"],ilu:["Israeli American","Israeli America","jewish american"],sau:["Saudi American","Saudi America"],yeu:["Yemeni American","Yemeni America"],omu:["Omani American","Omani America"],aeu:["Emirati American","Emirati America","uae american,dubai american"],qau:["Qatari American","Qatari America"],bhu:["Bahraini American","Bahraini America"],kwu:["Kuwaiti American","Kuwaiti America"],tru:["Turkish American","Turkish America","türkiye american"],geu:["Georgian American","Georgian America"],amu:["Armenian American","Armenian America"],azu:["Azerbaijani American","Azerbaijani America","azeri american"],cyu:["Cypriot American","Cypriot America"]},T:["Don’t","New year","Weddings","Babies and birthdays","Farewells and ancestors","Business and community","Food and table","Manners and respect","Luck and signs","Home and spirits","Festivals","Faith and gathering","Music, dress and craft","Health and healing","Games and play","American life","Black American traditions","Asian American life","African and Caribbean roots","Latin American and Spanish traditions"],X:{dead:`ph|Undas|November 1 and 2|Families clean graves, light candles and share a meal at the cemetery.
kh|Pchum Ben|15 days, around September or October|Families bring food to pagodas for up to seven generations of ancestors.
la|Boun Khao Padap Din|Around August or September|Small parcels of food are left out for the dead before dawn.
vn|Vu Lan|15th day of the seventh lunar month|A day to honor parents and make offerings to wandering souls.
tw|Ghost Month|Seventh lunar month|Families and shops set out tables of food for visiting spirits.
sg|Hungry Ghost Festival|Seventh lunar month|Tents go up for feasts and stage shows, with the front row left empty for spirits.
my|Hungry Ghost Festival|Seventh lunar month|Chinese Malaysian families burn offerings and hold street opera.
np|Gai Jatra|Around August|Families who lost someone that year walk in a procession with a cow, or a child dressed as one.
tl|Loron Matebian|November 2|Families travel home to lay flowers and candles on graves.
id|Galungan|Every 210 days|In Bali, ancestors’ spirits are believed to visit. Tall bamboo poles line the roads.
th|Sart Thai|Around September or October|Families make merit at temples for relatives who have died.
ht|Fèt Gede|November 1 and 2|People bring rum with hot peppers to the spirits of the dead.
gar|Dügü||Families fly home for days of drumming and food for the ancestors.
mlg|||The dead give blessings, scold and visit in dreams.
yor|Egúngún||Masked dancers in layers of cloth bring the ancestors back.
aka|Adae||The stools of past leaders are fed and greeted.
ser,bal|||Ancestors are given food at family shrines.
lc,dm,tt,gd|All Saints’ Night|November 1|Candles are lit along the graves.
zw|Kurova guva||A year later, the spirit is welcomed home as a guardian.
gq|Abira||A ceremony clears the community of bad spirits.
es|Todos los Santos|November 1|Chrysanthemums, and sweets called saint’s bones.
ec|Día de los Difuntos|November 2|Bread babies and thick purple colada morada (a spiced purple corn drink).
pe|Día de los Muertos|November 1|Bread babies and lunch at the grave.
bol|Todos Santos, Ñatitas|November 1, 2 and 8|Tables for souls, and flowers for decorated skulls.
py|||Crosses get a white cloth on the Day of the Cross.
teo|Hungry Ghost Festival|Seventh lunar month|Offerings are laid out for wandering spirits.
mx,gt,hn,sv,ni,cr,pa,co,ve,cl,ar,uy|Día de los Difuntos|November 1 and 2|Families bring flowers, food and talk to the cemetery.`,shoe:`tw,vn,la,kh,mn|||Shoes come off before you step inside.
th|||Off at homes, at temples and in some small shops.
mm|||At pagodas, socks come off too.
my,id,sg,bn|||Shoes wait outside the door of most homes.
ph|||Many homes keep a pair of tsinelas, or slippers, for guests.
hm|||Shoes come off at the door in many homes.
bd,pk|||Shoes come off before stepping onto a carpet or into a prayer space.
np,lk,bt|||Off at homes, and always at temples.
mv|||Sandals stay at the step, even in many guesthouses.
af,tj,uz,tm,kz,kg|||Shoes come off so the carpet stays clean for sitting, eating and praying.
ir|||Hosts often offer slippers kept just for guests.
az,ge,am|||Many hosts hand you slippers at the door.
sa,ae,qa,kw,bh,om,ye,iq|||Guests slip off their shoes before the carpet, unless the host says otherwise.
tl|||Shoes often stay at the door of family homes.
eg,ly,tn,dz,ma,mr,eh,sd|||Shoes come off before the rug.`,eye:`us|||Some families pass it down from Mediterranean, Latin American or Middle Eastern roots.
ba|||Some elders say not to let just anyone admire a baby or touch your hair.
ir|Cheshm zakhm||People say “mashallah” (“God has willed it”) and burn esfand (wild rue) seeds after praise.
af|Nazar||Blue beads and smoke from spand (wild rue) seeds guard children and homes.
pk|Nazar||Parents say “mashallah” (“God has willed it”) and may dab a black spot on a baby.
bd|Nojor||A dot of kajal is placed off-center on a baby’s forehead.
np|Aankha lagne||Black kajal on a child’s eyes is thought to turn away envy.
lk|Aes vaha||Scary masks hang on new houses to draw away the envious eye.
az|Göz dəymək||Blue eye beads hang in homes and cars.
am|Char achk||A blue eye charm is pinned on babies or hung at home.
ge|Avi tvali||Eye beads are common gifts for a new baby.
uz,tj|Koz / Chashm||Beads and small charms are sewn on children’s clothes.
kz,kg,tm|Köz||Beads or owl feathers may be fixed to a child’s hat or cradle.
sy,lb,jo,ps,iq|Al-ayn||People worry that envy can bring bad luck, so a blue eye bead or a hand-shaped charm hangs by the door to block it.
il|Ayin hara||After sharing good news, people add “bli ayin hara,” meaning “without the evil eye,” so no one’s envy spoils it.
sa,ae,qa,kw,bh,om,ye|Al-ayn||People say “mashallah” (“God has willed it”) when they praise something, so no envy sticks.
cy|Mati||Olive leaves are burned and passed over someone who feels its effects.
mn|||Compliments on a baby are played down so nothing bad takes notice.
mv|||Verses are read over a child who cries for no reason.
tt|Maljo||A child gets blue beads, or is brushed with sweet broom.
ht|Maldjok||A safety pin or red thread protects the baby.
jm,gy,bb,gd,lc,ag,vc,dm,bz,bs|Bad eye||Praise a baby, then touch it or say “God bless”.
mq,gp,cw,aw,sr|||Blue, jet or red beads guard babies.
yor,ibo,hau,wol,mdk,ful,bam,aka,ewe|||A jealous look or mouth can bring harm.
es|Mal de ojo||Red thread or a small jet hand for babies.
it|Malocchio||A red horn charm keeps the evil eye away.
al|Dordolec||A doll or stuffed toy hangs on a new house to catch the evil eye.
gr|Mati||A blue eye charm, and a fake spit, “ftou ftou”, after praise.
mt|The eye of Osiris||Painted on the bows of fishing boats.
ro|A red thread||Babies wear a red thread against the evil eye.
cu,dr,pr|Mal de ojo||Babies wear a jet or red bead against a strong look.
eg,ly,tn,dz,ma,mr,eh,sd|||A hand, an eye or a blue bead keeps envy away.
et,er,so,dj|||A jealous eye can make a child sick.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Mal de ojo||A strong look can make a baby cry all night. An egg or a red thread helps.`,tree:`ph|Balete||Old balete trees are said to house spirits, so people ask leave to pass.
th|Nang Ta-khian||A female spirit is said to live in the takhian tree (a tall forest tree). People leave dresses for her.
kh|Neak ta||Guardian spirits live in old trees, rocks and hills.
la|Phi||Certain forests are kept untouched because spirits live there.
mm|Nats||Nat spirits guard trees, hills and water, with shrines beneath big trees.
id|||In Bali, large banyans are wrapped in checkered cloth and given offerings.
mn|Ovoo||Stone piles on high places honor the spirits of the land. You walk around them clockwise.
bo|||Mountains and lakes are homes of protective deities, so people walk around them in prayer.
bt|||Some peaks are never climbed, out of respect for the deities there.
tw|||Very old trees are honored as tree gods and wrapped in red cloth.
hm|||Spirits live in forests, water and hills, and are asked before land is used.
tl|Lulik||Sacred trees, stones and springs are protected by strict local rules.
np|||Peepal (sacred fig) and banyan trees are worshipped and circled with thread.
kg,kz|||Springs and lone trees are treated as holy places.
wol,ser|Baobab||Griots (hereditary praise singers and historians) were once laid to rest inside them.
yor,ibo,fon|Iroko||Nobody cuts one without asking.
aka,ewe|||Sacred groves are never cleared.
jm,cu,ht,bz,tt|Ceiba||The silk cotton tree is home to spirits.
mlg|Baobab||Some are wrapped in cloth and given honey and rum.
bal,mbu,kon,mak|||Certain trees shelter the ancestors.`,bowl:`jp|Omotenashi||A host thinks ahead about what the guest will need.
kr|||Side dishes are refilled before you ask.
vn|||The host keeps placing the best pieces in your bowl.
ph|Kain tayo||“Come eat” is said to anyone who walks in during a meal.
th|Kin khao rue yang||“Have you eaten yet?” works as a hello.
la,kh,mm|||Visitors are asked if they’ve eaten, then given a plate.
id,my,bn|||Leaving without tasting anything may hurt the host’s feelings.
mn|||Travelers are given milk tea and food, even if nobody expected them.
bo,bt|||Your cup is topped up after each sip.
pk|Mehman nawazi||A guest is called a blessing from God.
bd|||The host serves guests first and keeps adding rice.
np|||Guests are treated as gods, following the saying “Atithi devo bhava” (“The guest is god”).
lk|||Even a short visit means tea and something sweet.
af|Melmastia||Hosting a guest is a point of honor in Pashtun tradition.
ir|Mehman navazi||Fruit, nuts, tea and sweets appear before the real meal.
uz,tj,tm,kz,kg|||The table is set with bread and sweets as soon as a guest arrives.
ge|||A saying calls a guest a gift from God.
am|||The table is filled until no cloth shows.
az|||Tea comes first, then far more food than anyone can finish.
sy,lb,jo,ps,iq|||“Ahlan wa sahlan” (“Welcome”) is followed by coffee, food and more food.
sa,ae,qa,kw,bh,om,ye|||By old custom, a traveler may be hosted for three days before being asked their business.
il|Hachnasat orchim||Welcoming guests is counted as a good deed.
cy|Kopiaste||“Come and join us” is called out to people passing a meal.
us|Southern hospitality||In the South, guests are met with sweet tea and a full plate.
ba|||“Did you eat?” comes before “How are you?” and you take a plate home.
mv|||Visitors are offered tuna, flatbread and something sweet.
tl|Bua malus||Betel leaf and areca nut (a palm nut) are offered to a guest before any talk.
ful|||Milk is the first thing offered.
it|Mangia!||Hosts keep refilling plates until you beg them to stop.
gr|Philoxenia||Welcoming strangers has been a duty since ancient times.
pl|Gość w dom, Bóg w dom||“A guest in the house is God in the house.”
ru|||The table is full before guests arrive, and plates never stay empty.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||A visitor is offered water, then food.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Nobody visits without being fed.
et,er,so,dj|||A guest must eat, then eat more.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||A guest is fed before being asked why they came.
eg,ly,tn,dz,ma,mr,eh,sd|||A stranger is fed first and asked questions later.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||“¿Ya comiste?” (Have you eaten?) is not really a question.`,chop:`vn|||It looks like incense at an altar.
tw|||It’s called “foot-end rice”, set out at funerals.
sg,my|||Chinese families avoid it because it looks like joss sticks.`,env:`vn|Lì xì|Tết|Elders give red envelopes after children wish them long life.
tw|Hong bao|Lunar New Year|Amounts are even numbers, but never four.
sg|Ang bao|Lunar New Year|Married people give them to children and single relatives.
my|Ang pow|Lunar New Year|Malay families borrowed the idea, with green packets at Eid.
ph|Ang pao|Lunar New Year|Chinese Filipino families give them, and many others now do too.
id|Angpao|Lunar New Year|Chinese Indonesian families give red packets to the unmarried.
th|Ang pao|Lunar New Year|Thai Chinese families hand them out on the visiting day.
mn||Tsagaan Sar|Hosts give every visitor a small gift, and children do well.
hm||Hmong New Year|Elders give money with words of blessing.
bn|Duit raya|Hari Raya|Children get money in small envelopes, often green.`,four:`tw|||Hospitals often skip the fourth floor.
sg,my|||Some buildings label the fourth floor “3A”.
vn|||Some people avoid it because of the Chinese word for death.
hk|||Many buildings skip floors with a four in them.`,moon:`tw|Moon Festival||Families barbecue outside and eat mooncakes (sweet festival pastries) and pomelo (a large citrus fruit).
vn|Tết Trung Thu||Children carry lanterns and watch lion dances.
sg,my|Mooncake Festival||Children walk with lanterns after dark.
ph|||Chinese Filipinos play a dice game for mooncakes (sweet festival pastries).
th|||Thai Chinese families offer mooncakes (sweet festival pastries) to the moon.
kh|Bon Sampeah Preah Khae||Families pray to the full moon and eat flattened rice with banana.
la|That Luang Festival||Crowds gather at the great stupa on the full moon of the twelfth lunar month.
hk|Tai Hang fire dragon|Mid-Autumn|A dragon stuck with burning incense winds through the streets.
hok|Bo bing|Mid-Autumn|Families roll dice in a bowl to win mooncakes (sweet festival pastries).
bjg|Tu’er ye|Mid-Autumn|Clay rabbit figures are a gift for children.
cnu|Mid-Autumn Festival|September or October|Chinatowns hold street fairs, and mooncake (a sweet festival pastry) tins get passed between families.`,bath:`tw|||Beitou and other towns grew up around public hot springs.
ge|||Tbilisi is known for its domed sulfur baths.
sy,iq,ps|Hammam||The bathhouse was a place to prepare brides and share news.
ir|Hammam||Bathhouses hosted celebrations, including the groom’s bath.
uz|Hammom||Old domed bathhouses served as neighborhood meeting places.
ma|Hammam||Black soap, a rough glove and an hour of talk.
tn|Hammam||The bride goes with her friends before the wedding.
ee|Smoke sauna||Families gather in the smoke sauna, a tradition on UNESCO’s list.
ru|Banya||Steam, birch branches and cold plunges.
lv|Pirts||The sauna, with birch whisks.
is|Hot pools||Everyone meets at the local geothermal pool.`,grave:`am|Merelots|The day after major church feasts|Families burn incense and bring flowers to graves.
ge||Easter|Families roll red eggs on graves and share food and wine there.
ph|Undas|November 1 and 2|Cemeteries glow all night while families keep company with their dead.
cy|||An oil lamp is kept burning at many graves.
us||Memorial Day and Christmas|Some towns place small flags or candles at every grave.
mq,gp|La Toussaint|November 1|Cemeteries glow with candles at dusk.`},O:{dead:4,shoe:7,eye:8,tree:9,bowl:7,chop:6,env:1,four:8,moon:10,bath:13,grave:4},P:[["fingerpoint","Custom","hand","Don’t point with one finger","It feels rude or aggressive.",0,`my,id|||Point with your right thumb instead, fingers folded under.
cn,jp,in|||Point with your whole open hand.
ph,pr,pa,ni|||People point with their lips instead (Filipinos call it “nguso”).`],["beckon","Custom","hand","Don’t call someone over with a curled finger","That’s how you call a dog.",0,`ph|||It’s seen as so rude it can start a fight. Wave with your palm facing down instead.
kr,jp,cn,sg,my|||Beckon with your palm facing down and fingers moving toward you.`],["chopsticks","Custom","bowl","Don’t stand chopsticks up in rice","It looks like the incense sticks at a funeral.",0,"jp,cn,kr,tw,vn|||Lay them across the bowl or on a rest instead. Passing food from one pair of chopsticks to another is also funeral-only in Japan."],["redink","Custom","book","Don’t write a name in red ink","Red ink was used for the names of the dead.",0,`kr|||Writing a living person’s name in red is like wishing them dead. Red name stamps are fine.
cn,tw,jp|||Names in red can bring bad luck. In old China, condemned prisoners’ names were written in red.`],["badsigns","Custom","hand","Don’t give a thumbs up","A friendly sign in America can be a crude insult elsewhere.",0,`ir,iq,af|||A thumbs up is as rude as the middle finger. Many younger people now use it to mean “good,” the way Americans do.
tr|||The “OK” circle sign can be a crude insult.`],["pourown","Custom","cup","Don’t pour your own drink","You fill other people’s glasses, and they fill yours.",0,"kr,jp,cn|||Watch for empty glasses around you. In Korea, turn away from elders when you drink."],["twohands","Custom","hand","Don’t hand things over with one hand","Using both hands shows respect.",0,"kr,jp,cn,tw,vn|||Give and take gifts, business cards and money with both hands, or with the right hand while the left touches your wrist."],["stepover","Custom","house","Don’t step over a person, or over food","It’s a sign of disrespect.",0,`in|||Don’t step over someone sitting or lying down, or over books.
th,la|||Walk around people sitting on the floor, and lower your body when passing in front of elders.`],["nosetable","Custom","bowl","Don’t blow your nose at the table","Step away and do it privately.",0,"jp,kr|||Blowing your nose in front of others while eating is seen as rude. Sniffling is more acceptable."],["walkeat","Custom","bowl","Don’t eat while walking","Food is for sitting down.",0,"jp|||People stand by the stall or vending machine until they finish."],["upsideshoe","Custom","shoe","Don’t leave a shoe upside down","A sole facing the sky is an insult.",0,"sa,ae,kw,eg,iq,jo,lb,sy|||Grandmothers flip it right side up on sight. The dirty sole shouldn’t face people, or the sky."],["flipfish","Custom","fish","Don’t flip a whole fish over","It looks like a boat capsizing.",0,`cn,hk,tw|||Lift the spine out and eat the meat underneath instead. Some northern Chinese families don’t mind.
vn|||Pull out the bones to reach the other side. Flipping it is said to bring bad luck to fishermen.`],["stepmoney","Custom","coin","Don’t step on money","Feet are low, and money can carry a sacred image.",0,"th|||The king’s picture is on every coin and bill. Stepping on one to stop it blowing away is a serious insult, and can break the law."],["crossfingers","Custom","hand","Don’t cross your fingers","It isn’t good luck everywhere.",0,"vn|||Crossed fingers are a crude gesture, especially pointed at someone."],["pork","Custom","bowl","Don’t serve pork, or beef, without asking","Many people’s faith forbids it.",0,`sa,ae,kw,qa,bh,om,ye,iq,jo,eg,ir,af,pk,bd,id,my,tr|||Muslims don’t eat pork, and meat should be halal. Check what’s in the sauce and the oil too.
il|||Many keep kosher: no pork or shellfish, and no meat with milk.
in,np|||Many Hindus don’t eat beef, and many people are fully vegetarian.`],["alcohol","Custom","cup","Don’t offer alcohol without asking","For many guests, it’s forbidden.",0,"sa,ae,kw,qa,bh,om,ye,iq,jo,eg,ir,af,pk,bd,id,my|||Most Muslims don’t drink. Have juice, tea or soda ready instead."],["monk","Custom","hand","Women, don’t touch a monk","Even handing him something directly is off limits.",0,"th,la,kh,mm,lk|||Set the item down near him, or give it to a man to pass along. Monks sit apart on buses and boats."],["pda","Custom","heart","Don’t kiss or cuddle in public","Affection is for home.",0,`sa,ae,kw,qa,ir,af,pk|||Even holding hands can draw attention, though men often walk hand in hand as friends.
in,id,my|||Couples keep it low-key in public, especially around elders.`],["salary","Custom","coin","Don’t ask how much someone makes","Money talk is private.",0,"us|||Income, rent and what someone paid for their house are off limits with people you don’t know well. So is a woman’s age or weight."],["whitewedding","Custom","dress","Don’t wear white to a wedding","It takes attention from the bride, or means death.",0,`us|||White is for the bride only.
cn,vn,kr|||White is the color of funerals, so wear red or bright colors instead.`],["hatindoors","Custom","hat","Don’t wear a hat indoors","Taking it off is a sign of respect.",0,`us|||Hats come off at the dinner table, in church and for the national anthem.
fj|||Hats come off in villages, out of respect for the chief.`],["late","Custom","book","Don’t be late","Being on time means being early.",0,`jp|||Trains apologize for being a minute late. Arrive five or ten minutes early.
us|||At work and for appointments, late is rude. At a party, a little late is fine.
de|||Being on time is a sign of respect.
ch|||As punctual as the trains.
li|||Being on time matters.`],["phonetrain","Custom","hello","Don’t talk on the phone on the train","Keep it quiet for everyone else.",0,"jp|||Set your phone to silent, and step off or wait to take a call."],["lny","Custom","lantern","The new year follows the moon","The first new moon of the season brings everyone home. Days are spent on food, visits and good wishes.",1,`cn|Spring Festival|January or February|The reunion dinner on the last night is the biggest family meal of the year.
tw|Nongli Xinnian|January or February|Married daughters visit their parents on the second day.
kr|Seollal|January or February|Families bow to elders, honor ancestors and eat rice cake soup.
vn|Tết|January or February|Homes fill with peach or apricot blossom and kumquat (a small citrus fruit) trees.
sg,my|Chinese New Year|January or February|Guests bring two mandarin oranges and leave with two.
id|Imlek|January or February|Chinese Indonesian families gather, and the day is a national holiday.
ph|Chinese New Year|January or February|Binondo, Manila’s Chinatown, fills with dragon dances and tikoy cakes (sticky rice cake).
th|Trut Jin|January or February|Thai Chinese families pay respects first, then visit and celebrate.
mn|Tsagaan Sar|January to March|The “White Month” starts with visits to the oldest relatives.
bo|Losar|February or March|Prayers, barley offerings and visits can last for two weeks.
bt|Losar|February or March|Families play archery and darts and share special meals.
np|Lhosar|December to March|Gurung, Tamang and Sherpa families each keep their own date.
mlg|||The royal bath festival, Fandroana, once opened the year.
ma,dz|Yennayer|January 12 or 13|The Amazigh new year, with couscous and wishes for rain.
et|Enkutatash|September 11|Girls sing and hand out yellow daisies.
tz|Mwaka Kogwa|July|In Makunduchi, men fight with banana stems and end the year’s quarrels.
mu|||Firecrackers, red decorations and wax cake (a sticky sweet).
yue|Flower markets||Streets fill with flower stalls on the nights before New Year.
hok|Jade Emperor’s birthday|Ninth day of New Year|Families pray to the Jade Emperor, often with sugarcane on the altar.
bjg|Temple fairs||Parks hold fairs with snacks, crafts and shows.
cnu|Chinese New Year parade|January or February|San Francisco’s parade goes back to the 1800s. Its golden dragon needs a huge crew.
vnu|Tết|January or February|Tết (the Lunar New Year) comes from Vietnam. The Vietnamese American part is Little Saigon’s street fairs and parades, with flower markets and áo dài (a long Vietnamese tunic dress).
hmu|Hmong New Year|November and December|Fresno and St. Paul host some of the largest, with ball tossing and dress shows.`],["nowruz","Custom","flower","The new year starts on the first day of spring","Nowruz, or “new day”, arrives at the spring equinox. It has been kept for more than 3,000 years.",1,`ir|Nowruz|Around March 20|Families set a haft-sin table with seven items that start with S.
af|Nawroz|Around March 20|Families make haft mewa, a drink of seven dried fruits and nuts.
az|Novruz|Around March 20|Trays hold sprouted wheat, painted eggs and diamond-shaped pakhlava (layered nut pastry).
tj|Navruz|Around March 20|Neighbors stir sumanak, a sweet wheat pudding, all night.
uz|Navro’z|March 21|Women sing while stirring sumalak (wheat sprout pudding) in a giant pot until dawn.
kz|Nauryz|March 21 to 23|People share nauryz kozhe, a soup made with seven ingredients.
kg|Nooruz|March 21|Homes are cleansed with juniper smoke, and horse games follow.
tm|Nowruz|March 21 and 22|Families cook semeni (wheat sprout pudding) and visit one another.
tr|Nevruz|March 21|Bonfires and songs mark the day, especially in Kurdish communities.
iq|Newroz|March 21|Kurds carry torches up the mountain in Akre and wear bright dress.
sy|Newroz|March 21|Kurdish families picnic and dance around fires.
in|Navroz|March, and August for many Parsis|Parsi families visit the fire temple and share sweet dishes.
pk|Nowruz|March 21|Communities in Gilgit-Baltistan paint and tap eggs.`],["april","Custom","water","The new year arrives in April","The sun enters a new sign, the old year is washed away, and a new one starts in the hottest season.",1,`th|Songkran|April 13 to 15|Scented water is poured on elders’ hands, then the streets turn into a water fight.
la|Pi Mai|Mid-April|Buddha images are bathed, and people throw water and flour.
kh|Choul Chnam Thmey|Mid-April|Families bring food to pagodas, play games and wash their elders.
mm|Thingyan|Mid-April|Days of water throwing end with prayer and good deeds.
lk|Aluth Avurudda|April 13 or 14|The hearth is lit and the first meal eaten at times set by astrologers.
in|Baisakhi, Vishu, Puthandu|Around April 14|Punjabis, Malayalis, Tamils and others each have their own way to start the year.
bd|Pohela Boishakh|April 14|People wear red and white, join parades and eat fermented rice with fish.
np|Naya Barsha|Mid-April|Bhaktapur pulls giant chariots through the streets.
cn|Water-Splashing Festival|Mid-April|Dai people in Yunnan splash water as a blessing.
my,sg|||Tamil, Malayali, Sikh and Thai communities mark their new year in temples.
eg|Sham el-Nessim|Monday after Coptic Easter|Families picnic by the Nile with salted fish and colored eggs.`],["clean","Custom","broom","The house is cleaned before the new year","Dust from the old year goes out so luck can come in. Once the year starts, the broom rests.",1,`cn|||Sweeping on New Year’s Day could sweep away luck.
tw|||Families clean, then put brooms away for the first days.
jp|Osoji|December|The year ends with a deep clean of homes, schools and offices.
kr|||Homes are cleaned before Seollal (the Korean Lunar New Year) so the year starts fresh.
vn|||Nobody sweeps in the first days of Tết (the Lunar New Year).
sg,my|||Spring cleaning stops before New Year’s Eve dinner.
bo|||The kitchen is scrubbed on the 29th day of the last month.
mn|Bituun||Homes and debts are cleaned up before the old year ends.
ir|Khaneh tekani|March|“Shaking the house” means washing every rug and curtain.
af,tj,uz,az|||Homes are washed from top to bottom before spring.
kz,kg|||People say a clean home at Nauryz (the New Year on the first day of spring) brings a healthy year.
th|||Houses and temples are cleaned on the eve of Songkran (the Thai New Year water festival).
in||Before Diwali|Homes are cleaned and often repainted to welcome Lakshmi.
np||Before Tihar|Homes are cleaned and lit so Laxmi will enter.
il||Before Passover|Every crumb of leavened bread is hunted down.
ba||New Year’s Eve|The house must be clean and the trash out before midnight.
us||Spring|“Spring cleaning” is a yearly ritual in many homes.
tm|||Homes are scrubbed before Nowruz (the New Year on the first day of spring).
bt|Losar||Houses are swept before the new year.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Everything is scrubbed and new curtains go up before the year ends.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Sweep the house before midnight and throw the old year out.`],["luckyfood","Custom","bowl","Lucky foods for the new year","What you eat as the year turns stands for what you hope to get.",1,`cn|||Dumplings look like old gold ingots, and fish sounds like “plenty”.
jp|Osechi|January 1|Each item in the stacked boxes has a meaning, such as black beans for health.
kr|Tteokguk|January 1 or Seollal|A bowl of rice cake soup marks turning a year older.
vn|Bánh chưng, bánh tét|Tết|Square or round sticky rice cakes are boiled overnight.
tw|||Pineapple means fortune, and long mustard greens mean long life.
sg,my|Yusheng|Lunar New Year|Everyone tosses a raw fish salad high and shouts wishes.
ph|Media Noche|December 31|Round fruits, often twelve, stand for money in each month.
bo|Guthuk|Two nights before Losar|A soup hides dough balls, and what’s inside teases your character.
mn|Buuz|Tsagaan Sar|Families make hundreds, even thousands, of steamed dumplings.
il|||Apples dipped in honey ask for a sweet year at Rosh Hashanah.
ir|Sabzi polo ba mahi|Nowruz|Herbed rice with fish stands for rebirth and life.
lk|Kiribath|April New Year|Milk rice is the first food shared, often fed by hand.
am|||The New Year table holds dried fruit, nuts, dolma (stuffed grape leaves) and a large ham.
ge|Gozinaki|New Year|Walnuts in honey are eaten for a sweet year.
cy|Vasilopita|January 1|Whoever finds the coin in the cake has luck all year.
us||January 1|In the South it’s black-eyed peas, greens and cornbread. Elsewhere, pork and sauerkraut.
ba||January 1|Black-eyed peas for luck, collard greens for money, cornbread for gold.
bt|Losar||The day starts with a warm rice porridge.
ht|Soup joumou|January 1|Pumpkin soup once denied to the enslaved is freedom in a bowl.
cu,pr,dr|Twelve grapes|Midnight|One for each bell.
tt,bb,gd,vc,vi|||Black-eyed peas, pork or cook-up for New Year.
gy|Cook-up rice|Old Year’s Night|Black-eyed peas bring luck.
mq,gp|||Pork, pigeon peas and yam.
es|Las doce uvas|December 31|Twelve grapes with twelve bells, and nobody chews properly.
pe|||Grapes, lentils in your pocket and yellow everywhere.
cl|Lentils|December 31|A spoonful at midnight brings money.
ar|Ñoquis|29th of each month|Put money under the plate.
uy|Ñoquis|29th of each month|A coin goes under the plate.
gr|Vasilopita|January 1|A coin is baked into the cake.
hu|Lentils and pork|January 1|Pigs root forward, so pork brings progress. Chicken scratches backward, so it’s skipped.
hk|Poon choi|New Year|Layers of meat and seafood are packed into one big basin and shared.
sha|Eight treasure rice|New Year|Sweet sticky rice with dried fruit ends the New Year meal.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,bol,py|Twelve grapes|December 31|One wish for every stroke of midnight.
jpu|Oshogatsu|New Year’s Day|Ozoni and lucky dishes come from Japan. The Japanese American part is adding sushi and Chinese roast pork to the table.`],["midnight","Custom","fire","Loud noise at midnight on New Year’s","Bangs, bells and shouts at midnight scare off bad spirits and wake up good luck.",1,`cn|||Firecrackers come from a tale about scaring off a beast called Nian.
tw|||Strings of firecrackers open the year and new shops.
jp|Joya no Kane|December 31|Temple bells ring 108 times, once for each worldly desire.
ph|||Families bang pots, blow horns and jump at midnight to grow taller.
vn|Giao thừa||Fireworks and prayers mark the moment between years.
kr||December 31|Crowds gather for the ringing of the Bosingak bell in Seoul.
mm|||At Thingyan’s start, a cannon or gun signals the water to begin.
us|||A ball drops in New York, people count down, kiss and set off fireworks.
ba|Watch Night|December 31|Churches pray and sing into the new year, with shouts of joy at midnight.
cw,aw|Pagara||Long strings of firecrackers burn off bad luck.
sr|Pagara|December 31|Red firecracker ribbons run down the street.
jm|||Fireworks in Kingston, and church before that.
de|Silvester|December 31|Fireworks, and wax poured into water to read the coming year.
it|||Red underwear and lentils at midnight. Some once threw old plates out the window.
pt|||Twelve raisins at midnight, one wish for each.
nl|Oliebollen|December 31|Fried dough balls and fireworks.
at|||The big bell of Saint Stephen’s rings, then everyone waltzes to the Blue Danube.
dk|||People jump off chairs at midnight and smash old plates on friends’ doors.
is|||Bonfires, and more fireworks per person than almost anywhere.
ru|||People write a wish, burn it and drink the ash in champagne as the clock strikes.
br|Réveillon|December 31|White clothes, jumping seven waves and flowers for Iemanjá, the sea goddess.
cu,dr,pr|||Firecrackers, pots and a bucket of water out the door.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Run around the block with a suitcase if you want to travel.`],["firstfoot","Belief","door","The first visitor of the new year brings your luck","Who steps in first matters, so some families choose that person ahead of time.",1,`vn|Xông đất|Tết|A successful, cheerful person with a matching zodiac sign is invited first.
ge|Mekvle|January 1|The first-footer brings sweets and a wish for a sweet year.
ba||January 1|Many elders want a man to be the first through the door.
ir||Nowruz|A person with a “light foot” is asked to enter first.
cn|||Cheerful, lucky visitors are welcomed early in the day.
az||Novruz|The first guest of the year is thought to shape what comes.
gb|First-footing|New Year’s Day|In Scotland, a tall, dark-haired first visitor brings coal, salt and shortbread for luck.
rs|Polaznik|Christmas Day|The first visitor stirs the fire to bring luck for the year.
hr|Polaznik|Christmas Day|The first guest of the day brings luck for the year.`],["newclothes","Custom","dress","You start the year in new clothes","Fresh clothes mean a fresh start.",1,`cn,tw|||Red is the favorite, and black is avoided.
sg,my|||New clothes are bought weeks ahead, in bright colors.
vn|||Families dress in áo dài (a long Vietnamese tunic dress) for the first visits.
kr|Seolbim||Children wear a new hanbok (traditional Korean dress) or outfit.
ph|||Polka dots are worn at midnight because circles look like coins.
ir,af,tj,uz|||Children get new outfits for Nowruz (the New Year on the first day of spring).
th|||Flowered shirts are the look of Songkran (the Thai New Year water festival).
in||Diwali|New clothes are worn for prayers and visits.
bd|||Red and white saris fill the streets on Pohela Boishakh (the Bengali New Year).
mn|Deel||A new or best deel (a long Mongolian robe) is worn for Tsagaan Sar (the Mongolian Lunar New Year).
ba||New Year’s Eve and Easter|Church calls for a new outfit, shoes included.
bo|Losar||The new dress or robe waits for the first morning.
il|Rosh Hashanah||Many people put on something new, often white.
es|||Red underwear, ideally a gift.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Yellow underwear for money, red for love.`],["debts","Custom","coin","Pay what you owe before the year ends","Nobody wants to carry debt or anger into a new year.",1,`cn,tw|||Accounts are settled before New Year’s Eve.
vn|||Borrowing in the first days of Tết (the Lunar New Year) is avoided.
kr|||Debts were traditionally cleared by the last day of the year.
mn|||Quarrels and loans are settled before Tsagaan Sar (the Mongolian Lunar New Year).
ir|||Nowruz (the New Year on the first day of spring) visits are a time to end grudges.
il||Before Yom Kippur|People ask forgiveness from those they’ve hurt.
bd,in|Haal khata||Shopkeepers close old account books and open new ones with sweets.
ba|||Bills get paid and money stays in your pocket at midnight.
ph|||Wallets and rice jars should be full at midnight.`],["watchnight","Custom","book","People pray as the new year begins","Instead of a party, or before one, people meet in prayer as one year becomes the next.",1,`ba|Watch Night|December 31|It recalls Freedom’s Eve in 1862, when people waited for the Emancipation Proclamation.|National Museum of African American History and Culture
jp|Hatsumode|First days of January|Millions visit a shrine or temple for the first prayer of the year.
kr||January 1|People climb hills or go to the sea for the first sunrise.
vn||Tết|Families pray at temples and bring home a lucky bud.
id|Nyepi|March|Bali spends its new year in silence, with no lights, travel or work.
th||December 31|Temples hold midnight chanting.
il|Rosh Hashanah|September or October|The shofar, a ram’s horn, is sounded in synagogue.
us||December 31|Many churches hold a late service.
cn,tw|||Crowds race to place the first incense of the year.
aka,ewe,gaa,ibo,yor,fon,kon,efi|December 31||Crossover service: pray the old year out.
jm,bb,tt,gy,ag,gd,bs,kn,vc,lc,dm,bz,vi|Old Year’s Night|December 31|Be in church when the year turns, and have money in your pocket.
ht,gar|December 31||Church, then soup or drums until morning.
ke,tz,ug,za,zw,zm,mw,na,bw,ls,sz,ss,rw,bi,ga,cg,cf,ci,bf,gq|December 31||Overnight prayers carry people into the new year.`],["firejump","Custom","fire","Jumping over fire for good luck","The flames are said to take away sickness and bad luck, so you start fresh.",1,`ir|Chaharshanbe Suri|Last Tuesday night before Nowruz|Jumpers tell the fire, “Give me your red, take my yellow.”
az|Od Çərşənbəsi|Four Tuesdays before Novruz|Each Tuesday honors water, fire, wind or earth.
tr|Nevruz, Hıdırellez|March and May|People jump over bonfires and make wishes.
iq||Newroz|Kurdish families gather around large fires.
tj,uz|||Jumping over a fire is part of some spring and wedding customs.
am|Trndez|Mid-February|Newlyweds circle and jump over a church bonfire.
ge|Chiakokonoba|Before Easter|People jump over fires to chase away bad spirits.
in|Lohri|January|Punjabi families circle a bonfire and toss in sesame and popcorn.
jp|||Some temple festivals include walking across hot coals.
es|San Juan|June 23|Jump the bonfire, then run into the sea.
sv|Bolas de fuego|August 31|Teams throw fireballs in Nejapa.
py|San Juan ára|June 24|Walk on coals, climb the greased pole, chase the burning ball.
bg|Nestinarstvo|June|Dancers walk barefoot on hot coals.
ad|Falles|June 23|People swing burning torches on Saint John’s Eve.
lv|Jāņi|June 23|People jump over bonfires and stay up all night.
ee|Jaanipäev|June 23|Bonfires, and lovers search for the fern flower.
lt|Joninės|June 23|Bonfires and flower wreaths on midsummer night.
by|Kupalle|July 7|People jump over bonfires and search for the fern flower.
iru|Chaharshanbe Suri|Tuesday night before Nowruz|Jumping over fire comes from Iran. The Iranian American part is gathering at beach fire pits in Southern California.`],["picnic","Custom","tree","Families picnic outside to welcome spring","Staying indoors on this day is a bad idea, or at least a waste.",1,`ir|Sizdah Bedar|13th day of Nowruz|Families picnic and throw sprouted greens into running water.
af|Sizdah Bedar|13th day of Nawroz|People spend the day in gardens and fields.
jp|Hanami|March to May|Friends and coworkers eat under cherry blossoms.
kr|Beotkkot|March and April|Towns hold cherry blossom festivals.
cn|||Families fly kites and walk outdoors around Qingming (the Chinese grave-sweeping festival).
tw|||Flower season fills Yangmingshan with visitors.
az|||Spring outings follow Novruz (the New Year on the first day of spring).
us||Spring|Washington, DC, celebrates cherry trees given by Japan in 1912.
iq,sy||Newroz|Kurdish families head for the hills with food and music.
es|Romería||A pilgrimage with a saint, carts and lunch.
ca|Cabane à sucre|Spring|Maple taffy poured on snow at the sugar shack.`],["henna","Custom","hand","Hands are painted with henna before a wedding","Family and friends gather to sing, eat and stain the bride’s hands. A dark stain is a good sign.",2,`in|Mehndi||The groom’s name may be hidden in the design.
pk|Mehndi||Families dress in yellow and green and compete in dance.
bd|Gaye holud||Henna goes along with a turmeric ceremony.
np|||Mehndi is popular in the Terai, and women also wear it in the month of Shrawan.
lk|||Muslim and Tamil brides wear henna.
af|Takht-e khina||The couple sit on decorated seats while henna is placed in their palms.
ir|Hana-bandan||The couple’s families share a henna night.
tr|Kına gecesi||Sad songs are sung until the bride cries, then everyone dances.
az|Xına gecəsi||Women of both families meet the night before.
iq,sy,jo,ps,lb|Laylat al-henna||Women sing while henna is passed around.
il|Hina||Moroccan, Yemenite and other Mizrahi Jewish families hold a henna night.
sa,ae,qa,kw,bh,om,ye|Laylat al-henna||The bride is honored with a night of henna, song and gifts.
my,bn|Berinai||The couple’s fingertips are stained before the big day.
id|Malam bainai||Minangkabau brides in West Sumatra have their nails reddened.
sg|||Malay and Indian brides each have a henna night.
ma|||Two nights of patterns, with songs and milk and dates.
xk|Kanagjegji||The bride’s henna night, with songs from the women.
eg,ly,tn,dz,mr,eh,sd|||The bride’s hands are painted the night before.
et,er,so,dj|||Hands and feet are painted for weddings.`],["teaceremony","Custom","tea","The couple serve tea to their elders","Kneeling or bowing with a cup of tea, the couple thank their parents and join each other’s family.",2,`cn|Jing cha||Elders drink, then give red envelopes or gold.
tw|Feng cha||Sweet tea is served, and guests tuck envelopes in the empty cups.
vn|||The couple offer tea to both families before the altar.
sg,my|||Each relative is served in order of age.
kr|Pyebaek||The couple bow, offer wine and catch dates and chestnuts in a cloth.
th|Yok nam cha||Thai Chinese couples serve tea to elders.
id|Teapai||Chinese Indonesian couples serve tea before the reception.
yue|||The couple serve tea to their elders and get red envelopes back.
cnu||Wedding day|The tea ceremony comes from China. The Chinese American part is fitting it in before or after a white-dress wedding.`],["reddress","Custom","dress","The bride wears red","Red means joy, luck and new life, so white waits its turn.",2,`cn|Qipao, qun kwa||Gold dragons and phoenixes are stitched on the cloth.
tw,sg|||Many brides change into red for the tea ceremony.
vn|Áo dài||A red áo dài (a long Vietnamese tunic dress) is often worn with a round headpiece.
in|Lehenga, sari||Red is the classic choice, especially in the north.
pk|||Deep red is traditional for the main day.
bd|Benarasi||A red silk sari is the classic bridal look.
np|||Red saris, red beads and red sindoor (red powder in the hair part) mark a bride.
tr|Bindallı||Red or purple velvet is worn on henna (a plant dye that stains the skin) night, and a red sash goes on the white dress.
am|||Traditional Armenian brides wore red.`],["doorgames","Custom","door","The groom must pay or play games to reach the bride","Her friends block the way. He needs cash, courage and a sense of humor.",2,`cn|Chuangmen||Bridesmaids set silly tests until enough red envelopes appear.
sg,my|Gatecrash||Tasks often include sour, sweet, bitter and spicy foods.
tw|||The groom answers questions and does push-ups.
th|Khan maak||Gold and silver chains block the path, each with a toll.
la|||Family members stop the groom with questions and a drink.
in|Joota chupai||The bride’s side steals his shoes and sells them back.
pk|Joota chupai||Sisters of the bride bargain hard for the shoes.
bd|Gate dhora||Younger relatives block the gate until he pays.
np|Jutta lukaune||Shoe stealing is part of the fun.
kr|Ham||The groom’s friends shout “Buy the box!” and bargain with the bride’s family.
tr|||Children may block the wedding car until coins are handed over.
iq,az,tj,uz|||Someone stands at the door or holds a rope until a gift is given.
us|||Friends decorate, or play tricks with, the couple’s car.
yor|Alága||Two hired women tease, sing and charge the groom’s side.
hau,ibo,efi|||Friends of the bride ask for money before he may see her.`],["strings","Custom","knot","Blessing strings are tied on the wrist","White or colored threads hold good wishes, or the soul itself, in place.",2,`th|Sai sin||Elders tie white thread on the couple and wish them well.
la|Baci||Guests tie strings for weddings, births, trips and farewells.
kh|Chang dai||Guests tie red or white threads on the couple.
hm|Khi tes||White strings protect babies, newlyweds and the sick.
in|Mauli, raksha||A red and yellow thread is tied during prayers.
np|Doro||Priests tie a sacred thread at Janai Purnima (a sacred thread festival).
lk|Pirith nool||Monks bless a white thread during chanting.
bo,bt|Sungdü||A blessed cord from a lama is worn until it falls off.
mm|||Blessed threads are tied on at pagodas.
il|||A red string is worn on the left wrist by some.
mx|||Red thread on a baby’s forehead stops hiccups.
gt|||Red bracelets guard babies.
bg|Martenitsa|March 1|Red and white strings are worn until you see a stork.
ro|Mărțișor|March 1|A red and white string with a small charm, for spring.
md|Mărțișor|March 1|Red and white strings welcome spring.
mk|Martinka|March 1|Red and white strings for spring.`],["glass","Custom","bowl","A glass or plate is broken at the wedding","A crack and a cheer mark the end of one life and the start of another.",2,`il|||The groom steps on a glass, and guests shout “Mazel tov!”
am|||The couple break plates at the doorway.
id|Wiji dadi||A Javanese groom steps on an egg, and the bride washes his foot.
in|||Some Bengali and Punjabi customs include breaking or kicking over a pot.
ir|||Some couples break an egg or a plate for luck.
ge|||A groom may break a plate as he enters the home.
cy|||Plates were once smashed at wedding parties.
gr|Plate smashing||Plates were once broken for joy at weddings and parties.`],["moneydance","Custom","coin","Money is pinned on the newlyweds","Guests dance, pin or shower cash to give the couple a start.",2,`ph|||Guests pin bills on the couple as they dance.
tr|Takı||Gold coins and bills are pinned on in front of everyone.
cy|||Guests pin money on the couple during a dance.
us|Dollar dance||Common in Polish American and some Midwestern weddings.
ba|||Nigerian American and other families “spray” the couple with bills. Elsewhere, guests fill a money tree.
in|||Garlands may be made of crisp banknotes.
pk|||Notes are strung into a garland for the groom.
lb|||Guests toss bills during the zaffe (the wedding procession with drums and dancers).
af|||Guests place money on the dancers.
yor|Spraying||Guests press bills on the couple’s foreheads.
ibo,efi|Spraying||Crisp notes fall while the couple dances.
aka,gaa,ewe|||Notes are pinned or waved while the band plays.
wol,mdk|||Guests press money on griots (hereditary praise singers and historians) who sing their praises.
ke|||Guests line up with gifts, dancing all the way.
mw|Perekani-perekani||Guests throw cash to music at weddings.
mx|Baile del billete||Guests pin bills on the couple.`],["procession","Custom","drum","The groom arrives with a band","The whole neighborhood should know there’s a wedding.",2,`in|Baraat||He may come on a horse, or in a car, with dancers ahead.
pk|Barat||Drummers and dancing relatives lead the way.
np|Janti||A traditional band walks with the groom’s party.
bd|Borjatri||The groom’s party arrives together and is welcomed with sweets.
lb,sy,jo,ps|Zaffe||Drummers and dancers lead the couple in.
iq|Zaffa||Cars, drums and horns fill the street.
my,sg,bn|Kompang||Hand drums and palm flower sprays greet the couple.
id|||In many regions, music and dancers walk the groom to the bride.
th|Khan maak||Long drums and gift trays head for the bride’s house.
kh|Hai goan chamnoun||A line of guests carries trays of fruit and gifts at dawn.
uz,tj|Karnay||Long brass horns announce the wedding.
ba|Second line||In New Orleans, a brass band leads guests with umbrellas and handkerchiefs.
eg|Zaffa||Drums, horns and a belly dancer lead the couple in.
ly|||Cars, drums and singing follow the bride.
inu|Baraat||The baraat (the groom’s wedding procession) comes from India. The Indian American part is the horse and dhol (a big two-sided drum) arriving in a hotel driveway.`],["ululate","Custom","hello","Women make a high, trilling call to celebrate","It’s called ululating. You’ll hear it at weddings and when there’s good news.",2,`lb,sy,jo,ps|Zaghareet||Older women often sing a rhyme before the call.
il|Kululu||Mizrahi families call out at weddings and bar mitzvahs.
iq|Halahil||The call starts as soon as the bride appears.
ye,om,ae,sa,kw,qa,bh|||It is heard at weddings and births.
in|Ululudhvani||Bengali, Assamese, Odia and some southern families do it at weddings and prayers.
bd|Uludhoni||Hindu families call out at key moments of a wedding.
lk|||Some Tamil ceremonies include the call.
eg,ly,tn,dz,ma,mr,eh,sd|||Women’s trills announce the bride.
et,er,so,dj|||High trills greet the couple.`],["bridegift","Custom","ring","The groom’s family brings gifts","Trays, gold or money show respect for the family who raised the bride.",2,`cn|Caili||Gifts and money are given at the engagement, often in lucky numbers.
tw|||Twelve gifts are a traditional set.
vn|Đám hỏi||Red lacquer boxes of betel, tea, cakes and fruit are carried in.
th|Sin sod||Money and gold are shown to guests, and sometimes returned.
la,kh|||An agreed gift is given to the bride’s family.
jp|Yuino||Families exchange symbolic items tied with paper cords.
kr|Ham||A box of silk and a letter is sent to the bride.
tl|Barlake||Families exchange animals, cloth and other goods.
id|Seserahan||Decorated trays carry clothes, jewelry and food.
my,bn|Hantaran||Both families exchange an odd number of gift trays.
ph|Pamamanhikan||The groom and his parents visit with food to ask for her hand.
kz,kg|Kalym||Livestock or money was traditionally given.
tm|||Gifts and bright cloth bundles are brought by the groom’s side.
pk,bd,af,ir,iq,jo,sa,ae|Mahr||The groom promises a gift that belongs to the bride alone.
hm|||Go-betweens from both families settle the marriage at a table.
qa,bh,kw,om,ye|Mahr||The gift, often gold, belongs to the bride herself.
mv|Rann||The bride names the amount, and it is hers.
uz|||Trays of bread, sweets and cloth arrive with the matchmakers.
bt|||Couples are blessed with white scarves and piled-up gifts.
az|Khoncha||Decorated trays of sweets and gifts go to the bride.
mm|||The groom’s parents ask formally with gifts.
yor|Eru ìyàwó||Yams, kola, honey and cloth, unpacked with jokes.
ibo|Ime ego||The list is long, and the talks are private.
aka|Knocking||The groom’s family “knocks” with drinks and asks for the “flower”.
hau,ful|Kayan lefe||Suitcases of cloth and shoes, or cattle.
ewe,gaa,fon,efi,til,tik,men,tem,kon,mbu,kro,bal,ser,mak|||Two families meet, and gifts seal it.
wol,mdk,bam|Kola||Kola nuts are shared to announce it.
mlg|Vodiondry||A symbolic piece of mutton, now often money.
so|Yarad, meher||Camels or money, and a gift for the bride herself.
ug|Kwanjula||The bride’s family hides her while speakers joke and bargain.
rw|Gusaba||A debate between two clever speakers decides the day.
bi|||Speeches, beer and a cow.
zw|Roora||A go-between carries the messages and takes the blame.
bw|Bogadi||Cattle, paid in even numbers.
za|Lobola||Families bargain in cattle or cash, through uncles.
ls|Bohali||Paid in cattle, over years.
sz|Lobola||Cattle are given to the bride’s family, with songs and blessings.
ss|||Long talks settle the number of cattle.
km|Grand mariage||A huge wedding that makes a man an elder.
pg|Bride price||Pigs, shell money and cash go to the bride’s family.
sb|Shell money||Strings of shell money are paid as bride price.
fm|Rai stones||On Yap, giant stone disks still change hands at weddings and deals.
vu|Pigs and mats||The groom’s family pays with pigs, mats and kava.
pw|Udoud||Bead money passes between families at weddings and births.
ke,tz,mw,zm,na,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Families negotiate gifts, money or livestock, with jokes and patience.`],["sacredfire","Custom","fire","The couple circle a fire or an altar","Circles and steps make the promise real.",2,`in|Saptapadi||Hindu couples take seven steps by the fire. Sikh couples circle the holy book four times.
np|||The couple circle the fire as priests chant.
bd|Saat paak||A Hindu bride is carried around the groom seven times.
lk|Poruwa||Buddhist couples stand on a decorated platform and have their fingers tied.
il|||The bride may circle the groom three or seven times under the chuppah (the wedding canopy).
am,ge,cy|||The priest leads the crowned couple around the altar table.
ba|Jumping the broom||Couples leap over a decorated broom together.
sd|Jirtig||Red silk, beads and milk bless the couple.
mx|El lazo||A rope or rosary loops the couple together.`],["broom","Custom","broom","Newlyweds jump over a broom","The sweep clears the past, and the jump lands both in a new life.",2,`ba|||Enslaved couples were denied legal marriage and used the broom to make vows public. Many couples bring it back with pride.
us|||Some families in Appalachia and the South kept the custom, also known among Welsh and Romani people.`],["mirror","Custom","moon","The couple first see each other in a mirror","The first look as husband and wife comes by reflection.",2,`ir|Ayeneh va shamdan||A mirror and two candlesticks sit at the head of the wedding spread.
af|Ayina mosaf||The couple look in a mirror under a shawl and read a verse.
pk,in|Arsi mushaf||In Muslim weddings, a mirror is set between the couple.
bd|||The groom is asked what he sees, and is expected to flatter her.
az|||A mirror is carried ahead of the bride to light her way.
tj|||The couple look in a mirror so their life will be bright.`],["sharedcup","Custom","tea","The couple drink from the same cup","One cup, two people, one life.",2,`jp|San-san-kudo||The couple take three sips from each of three sake cups.
kr|Hapgeunrye||They drink from two halves of one gourd.
cn|Jiaobei||Couples link arms and drink.
il|||The couple sip wine under the chuppah (the wedding canopy).
am,ge,cy|||They share wine during the church service.
ph|||Unity candles, a cord and a veil join the couple in church.
us|||The couple link arms for a toast.
ibo|Palm wine||The bride carries a cup through the crowd to find her groom.
rw|||Friends once drank sorghum beer from one pot through long straws.
bi|||Banana beer, one pot and many straws.`],["kingqueen","Custom","star","The couple are treated like royalty","Thrones, crowns and grand clothes are for everyone on their wedding day.",2,`my,bn|Bersanding||The couple sit on a raised dais as “raja sehari”, or royalty for a day.
id|Pelaminan||Couples sit on a carved stage, often in gold headdresses.
sg|||Malay couples sit on the dais while guests give blessings.
kr|||Common people could wear court-style robes on this day.
am,ge,cy|||Crowns are placed on the couple in church.
lb,sy,jo,ps,iq|Kosha||The couple sit on decorated seats above the dance floor.
in|||A groom may wear a turban with a veil of flowers or beads.
th,kh|||Couples change through several royal-style outfits.
yor,ibo,aka,gaa|||The couple sits on thrones, with beads and crowns.
ma|Amariya||The bride is lifted and carried on a throne, and changes outfit many times.`],["cashgift","Custom","env","Wedding guests bring an envelope","Cash is practical, and the amount says a lot.",2,`jp|Goshugi||New, crisp bills go in a decorated envelope, in an amount hard to split in two.
kr|Chugui-geum||Names and amounts are written in a guest book.
cn,tw|||Lucky numbers are in. Four is out.
vn,kh|||The invitation envelope is often reused for the gift.
sg|||People look up the going rate for each hotel.
my,id|||Money is pressed into the parents’ hands or placed in a box.
th|||The invitation envelope comes back with cash.
us|||Many couples make a gift registry, or ask for money toward a trip.
bn|||Guests slip an envelope into the couple’s hands.
es|||Guests pay for their plate, and then some.
eg,ly,tn,dz,ma,mr,eh,sd|||Money in an envelope helps the couple start out.`],["bouquet","Custom","flower","Wedding charms and tosses for luck","Small charms and games carry luck from one couple to the next.",2,`us|||Something old, new, borrowed and blue. Then the bouquet flies.
ba|||Family heirlooms and a seat of honor for those who have passed.
ph|||Bouquet and garter games are common, along with dove releases.
kr|||A chosen friend catches the bouquet and is expected to marry soon.
tr|||Names of single friends are written under the bride’s shoe.
cy|||Single friends write their names on the bride’s shoe.
jpu|Senbazuru|Weddings|A thousand folded paper cranes wish the couple a long life together. In Hawaii, brides fold one more for luck.`],["dough","Custom","bread","Something sticky goes on the newlyweds’ door","If it sticks, so will the marriage.",2,`ps,lb,sy,jo|||The bride presses dough with leaves or flowers above the door.
af,tj|||Sweets are showered on the bride as she enters.
in|||The bride tips over a pot of rice with her foot to bring plenty.
np|||She steps in with her right foot.
tr|||Honey or butter may be rubbed above the door.
kz|Shashu||Candies and coins are thrown over the couple.
kg|Chachyla||Sweets are tossed, and children race for them.`],["month","Custom","egg","A baby’s first month is a milestone","Once, reaching this day was never certain. Now it’s a reason for a feast.",3,`cn|Manyue|30 days|Red eggs are handed out to share the joy.
tw|Manyue|30 days|Friends get oil rice, eggs or a cake.
sg,my|Full moon|30 days|Families send boxes of red eggs and sticky rice.
vn|Đầy tháng|One month|Families thank the twelve midwives who shape a child.
hm|Hu plig|Third day|The soul is called home and the baby gets a name.
id|Selapanan|35 days|Javanese families shave the hair and share a meal.
th|Tham khwan duean|One month|The first hair is cut to welcome the soul.
kr|Samchil-il|21 days|A straw rope on the gate once warned visitors to stay away.
jp|Omiyamairi|About 30 days|Grandparents and parents bring the baby to a shrine.
tl|Fase matan||Soon after birth, relatives gather to wash the baby’s eyes and welcome it.
eg|Sebou|7th day|The baby is placed in a sieve, and loud noises teach it to be brave.
cv|Sete|7th night|Family stays up to guard the new baby.`],["hundred","Custom","cake","A party when the baby is 100 days old","A hundred stands for fullness and long life.",3,`kr|Baegil|100 days|White rice cakes are shared with a hundred people.
cn|Bairi|100 days|Babies get silver locks to keep them safe.
jp|Okuizome|About 100 days|A pretend first meal includes a stone for strong teeth.
tw|Shou xian|Four months|A string of cookies is hung on the baby to stop drooling.
vn|||Some families mark a hundred days with a small meal.
bo|||Purification comes a few days after birth, with scarves and barley.`],["choose","Custom","game","A baby picks an object that shows its future","Objects are laid out, and whatever the baby grabs hints at a career.",3,`kr|Doljabi|First birthday|Thread, money, a brush, and now microphones and gavels.
cn|Zhuazhou|First birthday|Books, coins, an abacus and food are set out.
vn|Thôi nôi|First birthday|A tray holds a mirror, scissors, pen and clay.
tw|Zhuazhou|First birthday|Parents add modern tools and laugh at the choice.
jp|Erabitori|First birthday|Babies also carry a large mochi on their back.
am|Agra hadig|First tooth|A cloth covers the child’s head, grain is poured, then the child chooses.
in,bd|||At the first rice ceremony, Bengali babies pick from a pen, soil, a book and gold.
np|Pasni||Books, clay and jewelry are offered after the first rice.
mt|Il-quċċija|First birthday|A baby picks from a tray of objects to show its future.`],["firstrice","Custom","bowl","A ceremony for the baby’s first food","Rice or something sweet is fed by elders, one by one.",3,`in|Annaprashan|About six months|Relatives each feed a spoon of sweet rice.
bd|Mukhe bhaat|Six or seven months|An uncle or grandfather often gives the first bite.
np|Pasni|Five or six months|Family members feed the baby with a gold coin or leaf.
lk|||Milk rice is fed at a lucky time.
bt|||Families offer butter and porridge early on.
jp|Okuizome|About 100 days|The eldest guest touches food to the baby’s lips.
sa,ae,om,ye,pk,id,my|Tahnik|After birth|A taste of softened date is rubbed on the baby’s gums.
qa,bh,kw|Tahnik||A bit of softened date touches the newborn’s lips.
bn|||Relatives touch something sweet to a baby’s lips.`],["tooth","Custom","tooth","A party for the baby’s first tooth","Boiled wheat looks like little teeth, and everyone gets some.",3,`am|Agra hadig||Boiled wheat is sprinkled on a veil held over the child’s head.|USC Dornsife Magazine
tr|Diş buğdayı||Cooked wheat is shared with neighbors.
lb,sy|Snayniyeh||Sweet wheat is served with nuts and sugar.
jo,ps,iq|||Families share sweet boiled wheat.
az|Hədik||Whole wheat and beans are cooked and sent to neighbors.
ge|||Boiled wheat with honey is also made for special days.
cy|||Boiled wheat is shared with family.`],["losttooth","Custom","tooth","What to do with a lost baby tooth","Roof, mouse, crow or fairy. Nobody just throws it out.",3,`us|Tooth fairy||It goes under the pillow and turns to money overnight.
ba|Tooth fairy||Cash appears under the pillow, and the cousins compare.
jp|||Lower teeth go on the roof, upper teeth go under the floor.
kr|||It’s thrown on the roof for a magpie to bring a new one.
cn,tw|||Upper teeth go low and lower teeth go high so new ones grow straight.
vn|||Children throw them to the roof or under the bed for the mouse.
ph|||A mouse is asked to swap it for a stronger one.
in,np,bd,lk|||It’s buried, thrown on a roof or given to a mouse or squirrel.
th,la,kh,id,my|||Upper teeth go under, lower teeth go up on the roof.
mn|||It’s wrapped in fat and given to a dog.
kz,kg|||It’s hidden in fat or bread for a dog or mouse.
tr|||It’s buried where parents hope the child will study or work.
lb,jo,iq,sy,ps|||Children throw it toward the sun and ask for a better one.
mx|Ratón Pérez||A little mouse leaves a coin.
kw,bh,qa,sa,ye|||Some children throw it at the sun and ask for a better one.
es|Ratoncito Pérez||The mouse was born in a story written for a boy king.
gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Ratón Pérez||A mouse trades a coin for the tooth under the pillow.`],["haircut","Custom","hello","The baby’s first haircut is a ceremony","The hair from birth goes, and the child steps into the next stage.",3,`mn|Daah urgeeh|Age two to five|Each guest snips a lock and gives a gift.
in|Mundan|First or third year|The head is shaved, often at a temple or river.
np|Chudakarma|Early childhood|Boys’ heads are shaved, leaving a small tuft.
pk,bd,id,my,bn,mv|Aqiqah|Often the seventh day|Hair is shaved, its weight given in silver, and a meal is shared.
sa,ae,qa,kw,bh,om,ye,jo,iq|Aqiqah|Often the seventh day|Families share meat to give thanks for the child.
il|Upsherin|Age three|Some Jewish boys get their first haircut and start learning letters.
lk|||Hair is cut at a time picked by an astrologer.
th,kh|||A topknot was once cut in a grand ceremony near age eleven or thirteen.
ba|||Many families wait until after the first birthday, then head to the barber.
us|||A curl is taped in the baby book.
mdk,wol,ful,hau,bam|7th day||The baby’s head is shaved at the naming.
jm,tt,bb,ht,gy|||Cut a child’s hair before it talks, and it may talk late.
pe|Rutuchi||Guests each cut a lock and leave a gift.
bol|Rutucha||The first cut earns gifts, or an animal.
eg,ly,tn,dz,ma,mr,eh,sd|7th day||A lamb, a name and sometimes a shaved head.`],["firststeps","Custom","shoe","A ceremony for the baby’s first steps","A child learning to walk gets a little help from tradition.",3,`kz|Tusau kesu||A cord around the ankles is cut so the child walks well through life.
kg|Tushoo kesüü||Children race, and the winner cuts the cord.
uz,tm|||Elders cut a thread between the feet with a wish.
az,tr|||A ribbon tied to the ankles is cut by someone quick.
jp|Issho mochi|First birthday|A one-year-old walks with about 4 pounds of mochi on their back.
vn|||A sticky cake and silly rhyme help with first steps.
bd,in|||Tiny anklets jingle with each step.`],["rest","Custom","house","A new mother stays in and stays warm","For weeks she rests, eats special food and avoids the cold while family helps.",3,`cn|Zuo yuezi|30 days|Ginger, pork trotters and red dates, and no cold water.
tw|Zuo yuezi|30 days|Many go to a center that cooks and cares for them.
kr|Sanhujori|Three weeks or more|Seaweed soup comes with nearly every meal.
vn|Ở cữ|About a month|Mothers keep warm and avoid wind.
hm||30 days|Boiled chicken with herbs is the main meal.
th,la|Yu fai|Up to a month|Mothers rest near a fire and drink herbal teas.
kh|Ang pleung|Several days|The bed is set above warm coals.
my,bn,sg|Pantang|About 44 days|A masseuse, hot stones and belly wraps help recovery.
id||40 days|Jamu (Indonesian herbal tonics) drinks and massage are part of the routine.
ph|||To avoid “binat”, or relapse, she skips cold showers and chores. She washes with warm water boiled with guava leaves instead.
mm|||Turmeric and warmth are used in the first weeks.
in||40 days|Sweets with ghee, nuts and ginger build strength.
pk,bd|Chilla / Chollish|40 days|The mother stays home with the baby.
ir,af,tj,uz,tm,kz,kg|Chilla|40 days|Mother and baby are kept from crowds and strangers.
tr|Kırk|40 days|A special bath marks the end.
az|Qırx|40 days|Mother and baby stay away from others who are in their forty days.
lb,sy,jo,iq,sa,ae|Nifas|40 days|Relatives cook and keep her company.
cy,ge|||Forty days end with a blessing at church.
jp|Satogaeri||Many women go to their parents’ home to give birth and rest.
mn|||Mutton soup is served, and visitors are limited.
ba|||Elders say to stay in the house six weeks and keep your feet warm.
qa,bh,om,ye|||Forty days at home, with rich food from her mother.
mv|||New mothers rest for about forty days with help from family.
tl|Tuur ahi||A new mother stays warm beside the fire.
bo|||New mothers are kept warm and fed rich broth.
yor,ibo|Omugwo, ojojo omo||Grandmother moves in to bathe the baby and cook pepper soup.
hau|Wankan jego||Forty days of hot baths and spiced porridge.
aka,ewe,fon,efi,til,men,wol,mdk|||Hot baths, massage and soup for the new mother.
mak,mlg|||Mother and baby stay in and stay warm.
jm,tt,bb,gy,gd,lc,vc,ag,kn,dm,bz,bs|||Nine days in, or forty, with the head tied and no cold water.
ht|||Leaf baths, warm drinks and closed windows.
pw|Ngasech||A new mother is bathed with hot water and steam, then presented to the clan.
gr|Forty days||Mother and baby stay home for 40 days, then go to church for a blessing.
cu,dr,pr|La cuarentena||Forty days of soup, rest and warm feet.
et,er,so,dj|||Forty days of rest, porridge and visitors.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||A new mother is bathed, fed and kept at home.
gaa,ser,ful,bam,tem,kro,bal,kon,mbu,tik|||A new mother is bathed, fed and kept from work.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|La cuarentena||Forty days with soup, a covered back and no chores.`],["nopraise","Belief","baby","Praising a baby can bring it bad luck","Many believe a compliment can draw envy or evil spirits to a baby. So people add a blessing after praising, use a charm, or give the baby a plain nickname.",3,`th|||Elders may call a baby “ugly” so spirits lose interest.
vn|||Babies once got ugly nicknames for safety.
cn|||Humble nicknames such as “Dog’s leftovers” kept bad luck away.
ph|Pwera usog||People say “pwera usog” (“away from the evil eye”) after praising a child, or dab on a little saliva.
in,bd|||A black dot spoils the child’s perfect look.
pk,af,tj|||“Mashallah” (“God has willed it”) must follow any compliment.
id,my,bn|||Saying “masya Allah” (“God has willed it”) keeps praise safe.
tr|Maşallah||A pin with the word goes on the baby’s clothes.
ir,iq,sy,lb,jo,ps|||Say “mashallah”, or the parents will worry.
il|||“Pu, pu, pu” follows a compliment.
sa,ae,qa,kw,bh,om,ye|||Praise without “mashallah” (“God has willed it”) makes people uneasy.
mn|||Some children are named “Nobody” or “Not This One” to confuse spirits.
kz,kg|||Elders say “tfu, tfu” (a mock spit) to push back bad luck.
hm|||Praise may make a spirit want to keep the child.
la|||A baby may be called unattractive to keep spirits away.
mv|||Elders add “mashallah” (“God has willed it”) so a compliment does no harm.
cy|Ftou ftou||A small pretend spit follows a compliment.
tm|||A baby may wear charms sewn on a cap.
uz|||Babies wear black and white beads.
bt|||A bit of soot may be put on a baby’s nose.
bo|||A black smudge on the nose hides a baby from harm.
ge|||A quiet pretend spit keeps harm away.
az|||People say “mashallah” (“God has willed it”) after a compliment.
ru|||Praise for a baby is followed by “tfu, tfu (a mock spit), tfu” to undo it.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Too much praise for a baby makes elders uneasy.
eg,ly,tn,dz,ma,mr,eh,sd|||“Mashallah” (“God has willed it”) goes with every compliment.
et,er,so,dj|||Praise for a baby comes with a blessing.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Too much praise for a baby invites trouble.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Touch the baby after you say how cute it is.`],["babyshower","Custom","baby","The baby gets a party before birth","Gifts, games and blessings surround the mother.",3,`us|Baby shower||Games, diaper cakes, and lately gender reveals.
ba|Baby shower||Men, women and all the cousins come, with plenty of food.
in|Godh bharai, seemantham|Seventh month|Her lap is filled with fruit, and bangles chime for the baby.
bd|Shaadh|Seventh month|She eats everything she’s been craving.
np|Dahi chiura||Curd and beaten rice are given late in pregnancy.
lk|||Tamil families hold a bangle ceremony.
id|Tujuh bulanan|Seventh month|She is bathed with flower water and changes cloth seven times.
my|Lenggang perut|Seventh month|A midwife rocks her gently with cloths.
ir|Sismooni||Her family supplies the baby’s things.
il|||Many wait until after birth, to avoid tempting fate.`],["babyname","Custom","book","How a baby gets its name","Stars, scripture, elders or the day of the week may all have a say.",3,`in|Namkaran||The first letter may come from the baby’s birth star.
np|Nwaran|11th day|A priest whispers the name in the baby’s ear.
bt,bo|||A lama often gives the name, and families may not share a surname.
mm|||The first letter can show which day of the week you were born.
th|||Everyone has a formal name and a short nickname for life.
cn,tw|||The strokes and elements in each character are weighed.
kr|||Siblings and cousins may share one syllable.
jp|Meimeishiki|Seventh night|The name is brushed on paper and hung up.
hm|Npe laus||A married man receives an added elder name from his in-laws.
pk,bd,id,my,bn,mv,af|Adhan||The call to prayer is spoken in the newborn’s ear.
tr,az,iq,sy,jo,sa,ae,om|Adhan||The call to prayer is said softly in the ear before the name.
il|Brit milah, simchat bat|Eighth day for boys|Many are named after a relative who has died.
ps,qa,bh,kw,ye,lb|Kunya||When the first child, usually a son, is born, people start calling the parents by his name. Ahmad’s dad becomes Abu Ahmad, “father of Ahmad,” and his mom becomes Umm Ahmad.
lk|||An astrologer gives the lucky letters.
ph|||Nicknames such as Bong, Baby or Jun-Jun last a lifetime.
ba|||Names honor elders, Africa, faith or pure creativity.
us|||Juniors and IIIs carry a family name on.
tl|||Baptism gives a saint’s or Portuguese name, kept beside a family name.
cy|||A first child is often named after a grandparent.
tm|||Names often carry a wish, such as long life.
uz,tj,kz,kg|||Names can carry a wish for strength, beauty or a long life.
ge|||Grandparents’ and saints’ names return.
mn|||Some children got names such as “No Name” to fool bad spirits.
yor|Ìsọmọlórúkọ|8th day|Honey, salt, water and kola are tasted, and elders each give a name.
aka,gaa,ewe|Outdooring|8th day|The baby is carried outside for the first time and named.
wol|Ngente|7th day|The name is whispered, hair is shaved, and lakh porridge is served.
mdk|Kulliyo|7th day|An elder shaves the head and a griot (a hereditary praise singer and historian) calls out the name.
hau,ful,bam|Naming day|7th day|A ram, prayers and kola nuts.
ibo|||Names are sentences, such as Chukwuemeka, “God has done well”.
fon,efi,til,tik,men,tem,kon,ser|||Names remember a grandparent, a wish or what was happening that day.
kro,bal,mbu,mak,mlg|||Relatives choose a name that honors an ancestor or an event.
rw|Kwita izina||Neighbors and children suggest names at a party. Baby gorillas get one too.
bi|Kuvamukiriri||The baby is brought outside and named.
ke,tz,ug,mw,zm,zw,mu,sc,st,cv,km,ga,cg|||Names remember a grandparent, a season or a hope.
za,ls,sz,bw,na,ss,td,ne,bf,ci,gq,cf|||Names can tell what was happening when you were born.
es|||Two last names, and no one changes theirs at marriage.
is|Patronymics||Last names come from a parent’s first name, like Jónsdóttir, “Jón’s daughter”.
gr|||The first son is often named after his father’s father.
eg,ly,tn,dz,ma,mr,eh,sd|||A grandparent’s or a prophet’s name is a common choice.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Two last names, one from each side.
inu|||Families look for a name that works in both languages.`],["afterbirth","Custom","tree","The placenta is buried near home","It ties a person to the land or family.",3,`id|Ari-ari||In Java and Bali it’s buried by the house with a lamp.
my|||It’s washed, wrapped and buried.
hm|||It’s buried under the house, where the soul returns after death.
ph|||It may be buried with a pencil or book for a bright child.
kh,la,th|||It’s buried in a lucky spot, or near the steps.
tl|||It may be hung in or buried under a tree.
np|||Some families bury it deep where nothing can disturb it.
mn|Toono nutag||Burying it marks a person’s lifelong homeland.
jp|Heso no o||The umbilical cord is kept in a small wooden box.
jm|Navel string tree||The cord is buried with a new tree, and the tree belongs to the child.|Jamaica Gleaner
aw,cw|||The navel string ties a person to the land.|Aruba Today
ibo|||The cord is buried under a palm or fruit tree that is yours for life.
yor,aka,ewe,fon,men,til|||It’s buried carefully, so the child stays tied to home.
tt,bb,gy,gd,lc,vc,dm,ag,kn,ht,gar,bz,vi|Navel string||“My navel string is buried there” means that’s home.`],["longnoodles","Custom","bowl","Long noodles mean a long life","Slurp them whole. Cutting them is like cutting your years.",3,`cn|Changshou mian|Birthdays|One endless noodle fills the bowl.
tw|Mian xian|Birthdays|Thin noodles come with pig trotters.
ph|Pancit|Birthdays|No party is complete without it.
jp|Toshikoshi soba|December 31|Easy-to-cut soba also means letting go of the old year.
kr|Janchi guksu|Weddings|“When will you feed us noodles?” means “When will you marry?”
sg,my|||Served at birthdays and Lunar New Year.
fzh|Taiping noodles||Noodles with duck eggs are served at birthdays and weddings.`],["birthdaysoup","Custom","bowl","A special food for birthdays","The food says happy birthday before anyone sings.",3,`kr|Miyeokguk||Seaweed soup honors the mother, who ate it after birth.
us|||Cake, candles, a secret wish and a song.
ba|||Stevie Wonder’s “Happy Birthday” follows, or replaces, the old song.
in|||Sweets go to the temple, school or office, and cake is fed by hand.
cn,tw|||Peach-shaped buns are served to older people.
vn|||Many families care more about the death day than the birthday.
ph|||Pancit (Filipino noodles), spaghetti and lechon (roast pig) if there’s money.`],["sixty","Custom","cake","A big celebration at age 60","In the Asian zodiac, the cycle starts over at sixty, so it’s like being born again.",3,`kr|Hwangap||A grand table and deep bows, though seventy is now more common.
jp|Kanreki||Red hats and vests recall baby clothes.
cn|Da shou||Big birthdays begin at sixty.
vn|Mừng thọ||Families honor elders at 60, 70, 80 and beyond.
th|Sae yid||The fifth twelve-year cycle is marked with merit-making.
tw|||Children host a banquet.
in|Shashtiabdapurthi||Couples in the south renew their wedding vows.
hm|||Children may host a blessing to lengthen a parent’s life.`],["comingofage","Custom","star","A ceremony for becoming an adult","A dress, a robe or a scripture marks the change.",3,`jp|Seijin no Hi|January|New adults wear kimono and meet in town halls.
kr|||Adults are given roses, perfume and a kiss in a modern custom.
ph|Debut|Age 18|Eighteen roses, eighteen candles and a waltz.
il|Bar and bat mitzvah|Age 12 or 13|A teen reads from the Torah, then everyone dances.
in|Upanayana||Some Hindu boys receive a sacred thread.
np|Bratabandha, Gunyo Cholo||Boys take the thread, and girls receive a sari set.
mm|Shinbyu||Boys dress as princes, then become novice monks for a while.
th,la,kh|||Young men may spend weeks or months as monks.
lk|||Families celebrate when a girl comes of age.
us|Sweet sixteen|Age 16|A party, and maybe a driver’s license. Prom and graduation follow.
ba|Cotillion||Debutantes are presented in white after months of service and lessons.
mx|Quinceañera|Age 15|A church service, a court of friends and a waltz.
cn|Guan and ji li||Some young people are reviving ancient capping rites (coming-of-age ceremonies).
ke|||Maasai warriors leap high in the adumu (a jumping dance) and later shave their long hair.
zm|Chisungu||Older women teach a bride-to-be in songs and clay figures.
za|Ulwaluko||Xhosa boys spend weeks apart and come home as men.
ls|Lebollo||Young people return in new blankets.
sz|Umhlanga|August or September|Thousands of young women bring reeds to the queen mother.
cf|||Dances mark the end of forest camps.
vu|Land diving|April to June|Men leap from towers with vines tied to their ankles.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi|||Twenty-one means a key and a party.
cu,dr,pr|Quinceañera|15th birthday|A dress, a waltz and a whole year of planning.
gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Quinceañera|15th birthday|A Mass, a waltz with Dad and a court of friends.`],["white","Belief","flower","White is the color of mourning","The dead are sent off in white, so white flowers and cards need care.",4,`cn,tw|||Avoid white envelopes and white flowers as gifts.
kr|||Mourners once wore undyed hemp, and now many wear black.
vn|Khăn tang||Family members tie a white band around the head.
in|||Guests usually wear white to Hindu funerals.
np|||Sons wear white for thirteen days, and some for a year.
lk|||White flags line the road to a funeral.
kh|||Family members wear white.
sg,my|||Plain white or dark clothes, never red.
jp|||The dead are dressed in white, while guests wear black.
aka|||White is for someone who lived long and well. Red and black show grief.
yor,ewe,fon|||White marks spirits, priests and peaceful deaths.
kon|||White is the color of the dead and the other world.
jm,tt,ht|||White is common at the funeral of an elder.`],["days","Custom","candle","Prayers on set days after a death","Prayers on set days help the soul travel and the family heal.",4,`jp|Shijukunichi|49th day|Prayers come every seventh day until the 49th.
kr|Sasipguje|49th day|Buddhist families hold a service for the soul’s next life.
cn,tw|Zuo qi|49 days|Rites (ceremonies) are held each seventh day.
vn||49th and 100th days|Families hold memorial meals.
bo,bt||49 days|Prayers guide the spirit to its next birth.
th||7, 50 and 100 days|Monks are invited to chant.
kh||7th and 100th days|Families make offerings for the soul.
mm||7th day|Monks are fed so the spirit can move on.
lk||7 days, 3 months, 1 year|Almsgivings are held for monks.
ph|Pasiyam|9 and 40 days|Nine nights of prayer, then a meal on the 40th day.
id|Tahlilan|3, 7, 40, 100 and 1,000 days|Neighbors gather to pray and eat.
my,bn|Tahlil||Neighbors gather to recite prayers for several nights.
in||13 days|Hindu families end the main mourning with a feast.
np|Kriya|13 days|Sons keep strict rules on food and dress.
pk|Chehlum|40th day|Families recite the Quran and share food.
ir,af|Chehelom|3rd, 7th and 40th days|Guests gather again, and at one year.
iq,sy,lb,az|Arba’een|40th day|A memorial is held with food and prayer.
tr|Mevlit|7th, 40th and 52nd days|Poems and prayers are read, and sweets are given.
am|Karasunk|40th day|A church service and meal are held.
ge|Ormotsi|40th day|A feast with toasts sends the soul on.
cy|Mnemosyno|40 days|Sweetened wheat is blessed and shared.
kz,kg|||Meals are held on the 7th and 40th days, and a large ash at one year.
il|Shiva, shloshim|7 and 30 days|Family sit at home on low seats while others bring food.
ps|Arbaeen||Family and neighbors gather for three days of mourning, and again on the fortieth day.
tl|Kore metan|One year|Black clothes come off in a ceremony.
hm|||A funeral may last several days and nights, with the qeej pipes (bamboo pipes) guiding the soul.
mv|||Prayers are held on set days after a death.
tm|||Meals are given on the third, seventh and fortieth days.
jm|Nine-night||On the last night a table is set for the spirit, and nobody eats before midnight.
tt,gd,dm,gy,ag,bz,lc,vc|Nine-night||Prayers, coffee, rum and singing until morning.
ht|Dènye priyè||Nine nights of prayer end with the last prayer.
gar|Beluria||A wake with punta (a fast Garifuna dance) and stories on the ninth night.
yor,hau,ful,mdk,wol,bam,tem|||Prayers are held on the third, seventh or eighth, and fortieth days.
aka,ewe,gaa|One-week||Family gathers a week later to plan the funeral.
gr|Mnemosyno|40 days and one year|Memorial services after a death.
ro|Pomană||Food is given away in memory of the dead.
ru|Sorokoviny|9 and 40 days|Family and friends gather to remember the dead.
rs|Parastos|40 days|A memorial with koljivo (sweet boiled wheat).
bg|Pomen|40 days|Bread and boiled wheat are shared in memory.
ua|Sorokovyny|40 days|A memorial meal for the dead.
me|Forty days||A memorial is held 40 days after a death.
mk|Forty days||Memorials with boiled wheat.
cu,dr,pr|Novena||Nine nights of prayer after a death, with coffee.
eg,ly,tn,dz,ma,mr,eh,sd|||Prayers mark the third and fortieth days.
et,er,so,dj|||The fortieth day brings prayers and a meal.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Novena||Nine nights of rosary, coffee and bread after a burial.`],["homegoing","Custom","note","A funeral can be a celebration","Tears and joy share the room. A life is praised, sung and danced home.",4,`ba|Homegoing||Choirs, testimonies, printed programs and fine clothes honor someone going home to God.
ph|Lamay||A wake lasts days, with food, cards and stories through the night.
id|Ngaben||Balinese cremations have tall towers, music and crowds.
tw|||Some families hire marching bands or performers.
hm|||Guests cook, play music and stay up around the clock.
cn|||An elder’s long life may be honored as a “happy funeral”.
vn|||Brass bands or traditional music play.
lk|||Drummers lead Buddhist funeral processions.
us|||A “celebration of life” with photos, favorite songs and bright clothes.
aka|Ayie||Huge weekend funerals in red and black, with drums, donations and dancing.
gaa|Fantasy coffins||A fisherman may be buried in a fish, a pilot in a plane.
yor|||When someone old dies, the family throws a party with a live band.
ibo|Ikwa ozu||A second burial sends the person home properly.
ewe|||Drumming goes on through the night.
til,tik|Cry-die||A celebration held months or years later.
mlg|Famadihana||Families rewrap their ancestors in new cloth and dance with them.
jm|||A glass hearse, a sound system and a program with color photos.
tt,gy,bb,bs|||A brass band, church hats and a full choir.
gar|||Punta (a fast Garifuna dance) is danced at the ninth-night wake.
ht|||Brass bands play as the coffin dances down the road.
sr|Dede oso||Bearers dance with the coffin so the spirit won’t find its way back.
ke,ug,tz,za,zw,bw,mw,zm,gq,cg,ga,ci,cf|||Funerals draw hundreds, with choirs, speeches and shared meals.
co|Lumbalú||Palenque sings its dead home for nine nights.
cnu|Funeral band||In San Francisco’s Chinatown, a brass band may lead the funeral car past the places the person loved.`],["repast","Custom","pot","Neighbors feed the grieving","Nobody in mourning should have to cook.",4,`ba|Repast||After burial, the church serves fried chicken, greens and cake.
us|||Casseroles arrive with names taped to the dish.
il|Se’udat havra’ah||The first meal is brought by friends, often eggs and lentils.
ps,iq,sy,lb,jo|||Bitter coffee is served, with food from relatives.
kr|Yukgaejang||Funeral guests are served spicy beef soup.
tr|||Neighbors cook for days, and helva (a dense sweet) is made for the dead.
ir,af|Halva||Sweet halva (a dense sweet) and dates are passed around.
sa,ae,qa,kw,bh,om,ye|Azza||Guests visit for three days with condolences.
pk,bd,in|||The family’s stove stays cold, so others bring food.
am|Hokejash||A meal is shared in the name of the soul.
ge|Kelekhi||Guests toast the dead in a set order.
kz,kg|||Relatives arrive with food, and seven flatbreads may be fried.
ph|||Visitors give “abuloy”, money to help with costs.
id,my|||Neighbors arrive with rice and money.
mv|||Neighbors cook for the family and come to pray.
tl|||Relatives arrive with rice, animals and candles.
cy|||Coffee, olives, bread and wine after the burial.
tm|||Neighbors cook in big pots for the mourners.
uz|||Morning plov (rice pilaf) is served to hundreds of mourners.
bn|Tahlil||Neighbors gather to pray and eat after a death.
bt|||Neighbors bring rice, butter and help for weeks.
bo|||Friends bring scarves, tea and money.
az|Ehsan||Tea, halva (a dense sweet) and a meal are given in the person’s name.
mn|||Visitors bring money, milk and tea.
mm|||The house stays open, with food and tea for a week.
ie|The wake||The body rests at home, and neighbors bring food, stories and tea all night.
gr|Koliva||Boiled wheat with sugar and nuts is shared at memorials.
nz|Tangihanga||The body lies on the marae (a meeting ground) for days, and everyone is fed.
to|||Mourners wear black and a large mat for months.
sb|||The whole village gathers and feeds the mourners for days.
pw|||Relatives bring money and food to the funeral.
mh|||Families gather for days with food after a death.
gu|Novena||Nine nights of the rosary after a death, with food for everyone.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi|||Wake, nine-night or set-up: food, hymns, dominoes and stories.
eg,ly,tn,dz,ma,mr,eh,sd|||Neighbors cook for the grieving family for three days.
et,er,so,dj|||A tent goes up, and neighbors feed everyone.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Neighbors sleep at the house until the burial is done.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Neighbors cook, sit and sleep over until the burial is done.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Neighbors arrive with coffee, bread and chairs.`],["paper","Custom","fire","Paper gifts are burned for the dead","What turns to smoke here arrives there.",4,`cn|||Money, clothes, houses and even phones are made of paper.
tw|||Each kind of paper money is for a certain god, ghost or ancestor.
vn|Vàng mã||Paper goods are burned on death days and at Tết (the Lunar New Year).
sg,my|||Metal bins are set out in the seventh month.
hm|||Folded spirit money shaped like boats is burned.
th,id,ph|||Chinese families burn paper at graves and festivals.`],["gravevisit","Custom","flower","Families clean the graves","Weeds come out, flowers go in, and lunch is often served right there.",4,`cn|Qingming|Early April|Families sweep tombs and leave food and tea.
tw|Qingming|Early April|Families tidy graves and eat thin rolled pancakes.
kr|Beolcho, seongmyo|Before Chuseok|Grass is cut, then everyone bows.
jp|Ohaka-mairi|Equinox weeks and Obon|Stones are washed with water.
vn|Tảo mộ|Before Tết|Ancestors are invited home for the holiday.
sg,my|Cheng Beng|Early April|Colored paper is laid on the tombs.
id|Nyekar, ziarah|Before Ramadan|Families scatter petals and pray.
ph|Undas|Late October|Graves are scrubbed and repainted.
ir||Last Friday of the year|Graves are washed with rosewater.
af,tj,uz,az|||Families visit before Nowruz (the New Year on the first day of spring) or on Eid.
tr|Arife|The day before Eid|Families water the graves and pray.
iq,sy,lb,jo,ps||Eid morning|Many visit after the Eid prayer.
il|||Visitors leave a small stone, not flowers.
am|Merelots||Incense is burned at the stone.
ge||Easter|Red eggs and wine are shared at the grave.
tl||November 2|Villages empty out to tend family graves.
us|Decoration Day, Memorial Day|May|Flowers and flags are placed on graves.
ba|||Families clean church cemeteries at homecoming. In 1865, freed people in Charleston honored Union dead in an early Decoration Day.
mv|||Families visit to pray, often on Eid.
cy|||Families tend graves and light the oil lamp.
tm|||Families also visit the shrines of holy people.
kz,kg|||Families pray at graves before big holidays.
bn|||Families clean graves around Ramadan and Hari Raya (the feast after Ramadan).
mlg|||Tombs may be finer than the houses.
es|Todos los Santos|November 1|Families clean and flower the graves.
ok|Shīmī|April|Families picnic at the big turtleback family tombs and share food with the ancestors.
fr|Toussaint|November 1|Families bring chrysanthemums to the graves.
pl|All Saints’ Day|November 1|Cemeteries glow with thousands of candles.
cz,sk|Dušičky|November 2|Candles are lit on graves.
it|All Souls’ Day|November 2|Flowers and candles on family graves.
hr|All Saints’ Day|November 1|Candles fill the cemeteries.
lt|Vėlinės|November 2|Candles are lit on graves.
hu,si|All Saints’ Day|November 1|Candles at the graves.
mc|Toussaint|November 1|Families bring flowers to the graves.
sm|All Souls’ Day|November 2|Families visit the graves.
lv|Kapusvētki|Summer|Cemetery festivals, where families tidy the graves and gather.
md|Paștele Blajinilor|A week after Easter|Families eat and share food at the graves.
ee|Hingedeaeg|October and November|Candles in the windows for the souls of the dead.
be|All Saints’ Day|November 1|Families bring chrysanthemums to the graves.
at|All Saints’ Day|November 1|Candles and flowers at the graves.
eg,ly,tn,dz,ma,mr,eh,sd|||Families visit graves at the holidays.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|All Souls’ Day|November 2|Graves are washed, painted and covered in flowers.`],["altar","Custom","candle","A place at home to honor ancestors","A shelf, a photo and a cup of tea keep them in the family.",4,`vn|Bàn thờ||The altar sits in the best spot in the house.
cn|||Tablets or photos are given incense and fruit.
tw|||Many homes light incense morning and night.
jp|Butsudan||The first rice of the day is placed at the family altar.
kr|Jesa, charye||Food is set out in strict order on death days and holidays.
hm|Xwm kab||A gold and silver paper altar is renewed each new year.
sg,my,th|||Chinese families keep tablets and burn joss sticks.
id|Sanggah||Balinese family compounds have their own temple.
la,kh|||Small shrines or photos receive rice and incense.
ph|||Photos and candles sit beside saints.
in|||Garlanded photos of grandparents hang on the wall.
mx|Ofrenda|November|Photos, food and marigolds guide them home.
ba|||Framed photos, funeral programs and the family Bible keep names alive.
tl|||A home shelf holds saints, candles and photos of the dead.
cy|||Icons and an oil lamp have their own corner.
bt|Choesham||The best room holds the altar and seven bowls of water.
bo|Choesham||Seven water bowls are filled each morning.
mn|||The place of honor at the back holds the altar and family photos.
mm|||A Buddha shelf with fresh flowers sits higher than people’s heads.
yor,fon,aka,ewe,ibo,kon,til|||A family shrine holds the names of those who came before.
ht,cu,pr,dr|||Candles, flowers, water and a saint.
na|Okuruwo||A holy fire links Himba families to their ancestors.
ar|Gauchito Gil, Difunta Correa||Red flags and water bottles line the highways.
ok|Tōtōme||Ancestor tablets on the family altar, usually passed to the eldest son.`],["firstsip","Custom","water","Pouring out a drink for the ancestors","Some is poured out or set aside before anyone eats or drinks.",4,`ba|Libation||Water or drink is poured while names are called, at Kwanzaa, weddings and gatherings.
mn|||Drops of milk or vodka are flicked to the sky, earth and ancestors.
ph|Atang, alay||Ilocano families set aside a plate for spirits.
hm|Laig dab||Ancestors are called to eat before the family does.
kr|Gosurae||A bit of food is tossed for spirits before eating outdoors.
ge|||A toast is always raised to those who have died.
id|Canang, segehan||Balinese families put out small offerings each day.
th,la|||Rice is given to monks at dawn.
np,in|||A portion is set aside for gods, crows or cows before eating.
jp|||Fresh rice and tea go to the family altar first.
bo|||A drop of drink is flicked into the air as an offering.
kz,kg|||Bread is fried so the smell reaches the ancestors.
yor,ibo,aka,gaa,ewe,fon,efi,kon,mbu,kro,men,tem,til,tik,bal,ser|Libation||A little drink is poured for the ancestors before anyone else.
za,zw,sz,ls,bw,na,zm,mw,ke,ug|||A little beer or water is poured out for the ancestors.`],["leaveit","Custom","water","Cleanse yourself after a funeral","You wash, change or take the long way so sorrow doesn’t follow.",4,`ph|Pagpag||Stop somewhere else before going home, so the spirit won’t follow.
jp|Kiyome no shio||A pinch of salt is sprinkled before you enter.
kr|||Some families scatter salt at the door.
il|||Hands are washed when leaving the cemetery.
cn|||Guests get a candy and a coin, to be used before home.
sg,my|||Guests take red thread and wash with flower water.
in,np|||People bathe before going in.
vn|||Some step over a small fire or smoke.
hm|||Water or a small fire is used to part from the spirit.
th|||Guests rinse their hands or face with herbal water.
mm|||Some wash hands and face with blessed water after a funeral.
jm|||Turn around three times, or walk in backward, so the duppy (a ghost) can’t follow.
tt,gd,bb,gy,lc|||Enter your house backward after midnight.
ht,gar|||Wash with leaves before you go in.`],["mirrors","Belief","moon","Mirrors are covered after a death","So the soul won’t be trapped, or so the living won’t think of looks.",4,`il|||Mirrors stay covered during shiva.
ba|||Elders cover mirrors, and may stop the clock.
us|||An old practice in the South and Appalachia.
cn|||Mirrors are covered so nobody sees the coffin reflected.
ph|||Mirrors are covered during a wake at home.
in|||Some families cover or turn mirrors.
ge,am|||Some older families cover mirrors in a house of mourning.
sd|||Mourners may put away mirrors and scent.`],["savings","Custom","coin","Friends pool money and take turns","Everyone puts in each month, and one person takes the pot. It has started many shops and bought many homes.",5,`ba|Susu||West African and Caribbean roots. A trusted person holds “the hand”.
kr|Gye||Friends, alumni and business owners run circles.
ph|Paluwagan||Coworkers and neighbors draw lots for their turn.
vn|Hụi, họ||Members may bid for an early turn.
cn|Hui||Village and family circles helped people start out.
tw|Biaohui||Members bid for the pot.
jp|Tanomoshi, mujin||Old village credit circles, where each member took a turn with the pot.
id|Arisan||The monthly draw is also a social event.
in|Chit fund, kitty party||From registered funds to friends over lunch.
pk|Committee, BC||Families, shops and offices run them.
np|Dhikuti||Long used by Thakali traders.
lk|Seettu||Neighbors and coworkers take turns.
kh|Tontine||Widely used among Cambodian families at home and abroad.
ir|||Families run interest-free loan circles.
sa,ae,kw,jo,lb,ps|Jam’iyya||Relatives and coworkers rotate a monthly sum.
aa|||Korean American kye, Chinese American hui, Vietnamese American hụi and Filipino American paluwagan circles have helped open many small businesses.
om,qa,bh,ye|Jam’iyya||Friends pay in each month, and one takes the whole pot.
bo|Kyidug||Mutual-aid groups help members with weddings and funerals.
yor|Èsúsú||The likely source of the word “susu”.|Essence
ibo|Isusu||Women’s groups have funded shops and school fees.
aka,gaa,ewe|Susu||A collector walks the market each day.
wol,ser|Tontine, natt||Meetings are also parties.
mdk,men,tem|Osusu||Each member takes a turn at the pot.
hau,ful|Adashi||Often run by women at home.
til,tik|Njangi||The monthly meeting comes with food and fines for lateness.
kon|Kitemo, likelemba||Friends at work or church take turns.
mbu|Kixikila||Market women trust it more than banks.
mak|Xitique||A gift and a party go with each turn.
fon,bam|Tontine||It pays for cloth, weddings and stock.
kro|Susu||Found in every market.
jm|Pardna||The banker holds the hand until your draw.
ht|Sòl, min||It can have over a hundred members.|Stabroek News
tt,gd,lc,vc,dm,ag,kn|Sou-sou||Everyone “throws a hand” (pays in) each week, and each takes a turn getting the pot.
bb|Meeting turn||Usually led by an older woman everyone trusts.|Ethnology journal
bs|Asue||It has put many children through school.
gy|Box hand||Mothers pay school fees with it.|Stabroek News
dr|San||Neighbors draw numbers for a turn.
sr|Kasmoni||Popular with Surinamese families everywhere.
cw,aw|Sam||Coworkers put in each payday.
bz|Syndicate||One big payout before Christmas.
vi|Susu||A habit shared with the other islands.
cu|||Friends form a rotating pot to buy what’s hard to find.
et|Equb||Coworkers and neighbors draw names for the pot.
er|Ekub||Women often run it.
so|Hagbad, ayuuto||Women fund shops and weddings.
dj|||Women’s groups share a pot.
ke|Chama||Investment clubs buy land and matatus (minibus taxis).
tz|Upatu||Market women pay in daily.
ug|||Circle members visit each other’s homes with gifts.
zm|Chilimba||Two or more friends swap paydays.
zw|Mukando||Grocery clubs split food at Christmas.
bw|Motshelo||A group pot with a year-end party.
za|Stokvel||Groups save for groceries, funerals and property.
cv|Totocaixa||Coworkers pool paychecks.
cg|Likelemba||Friends take turns.
cf|Kelemba||Women’s groups in the market.
td|Paré||Women pool market money.
ne|Foyandi||Women meet weekly.
bf|Tontine||It pays for cloth and school.
ci|Tontine||Every office has one.
mx|Tanda||Friends and coworkers take turns at the pot.
co|Natillera||Friends save all year for December.
ve|Susu, bolso||Coworkers take turns.
pe,bol,ec,pa|Junta, pasanaku, susú||Friends draw numbers for the month’s pot.
ok|Moai||Friends pool money every month and take turns, and the group stays close for life.
pw|Ocheraol||Relatives pool money to help a family build a house.
eg,ly,tn,dz,ma,mr,eh,sd|||Friends and neighbors pay into a pot and take turns.`],["opening","Custom","lantern","A new business gets a blessing","The first day needs noise, flowers, food or prayer.",5,`cn,tw|||Lion dancers grab lettuce at the door to bring wealth.
sg,my|||Pineapples are rolled through the door for luck.
kr|Gosa||Owners bow to a pig’s head, or a cake or photo of one now.
jp|||Flower stands line the front, and a lucky cat waves inside.
vn|||An altar to the god of wealth sits on the floor facing the door.
th|||Monks bless the shop, and Nang Kwak beckons customers.
kh,la,mm|||Monks are invited to chant and are offered food.
in|Puja||Coconuts are broken and account books are blessed.
np|||Tools, machines and books are blessed at Dashain (Nepal’s biggest Hindu festival) and Tihar (a Nepali festival of lights).
pk,bd|Milad, Quran khwani||Verses are read and sweets are given out.
ph|||A priest sprinkles holy water, and coins may be scattered.
id|Tumpeng||A cone of yellow rice is cut for the first guest of honor.
lk|||A lamp is lit and milk boiled over at a lucky time.
bt|||Monks perform rites (ceremonies) and raise flags.
us|||A ribbon is cut and the first dollar is framed.
ba|||The pastor prays over the doors, and family fills the room.
mv|||A prayer and snacks mark a new boat or shop.
tl|||A blessing and shared food start a new work.
cy|||A priest blesses a new shop.
bo|||Incense, scarves and a blessing.
il|||A mezuzah (a small scroll case on the doorframe) goes up on the doorpost of a new shop.
ge|||A priest may bless a new business.`],["firstcustomer","Belief","coin","The first customer brings the day’s luck","Make the first customer happy, even at a discount, and money follows.",5,`ph|Buena mano||The first bills may be tapped on the goods.
vn|Mở hàng||Sellers want a cheerful first buyer who doesn’t haggle.
in|Bohni||The first money may be touched to the forehead.
pk|Bohni||Shopkeepers avoid giving credit on the first sale.
bd|Bouni||The first sale of the day is never refused lightly.
np|Bohani||The first customer is asked to buy something, even small.
tr|Siftah||Some toss the first coin down or touch it to the chin.
lb,sy,jo,iq|Istiftah||The first sale is welcomed with a blessing.
az|||Sellers thank God for the first sale.
th|||The first bills may be tapped over the goods.
id|Penglaris||Sellers brush the first money over their wares.
kr|Magasuri||The first sale shows how the day will go.
us|||Owners frame the first dollar they earn.
ps|Istiftah||The first sale of the day brings a blessing.
tt,jm,bb,gy,gd,vc,ag|Hansel||The first sale or gift sets the luck.
aka,yor,ibo,hau,ewe,gaa,wol,mdk|||Sellers let the first buyer win, so the day goes well.
eg|Istiftah||The first coin of the day is kissed.
mx|Persignarse||Vendors make a cross with the first bill.`],["sharedwork","Custom","house","Neighbors show up to help for free","A house, a harvest or a wedding is too much for one family, so everybody comes.",5,`ph|Bayanihan||Neighbors once carried whole bamboo houses on their shoulders.
id|Gotong royong||Villages build, clean and cook together.
my|Rewang||Neighbors cook for a wedding all night.
kr|Pumasi, dure||Farmers traded labor at planting time.
jp|Yui||Villages re-thatch each other’s roofs.
kz,kg|Asar, ashar||Friends build a house together.
uz,tj,af|Hashar||Neighbors clean streets, dig canals and build.
tr|İmece||Villagers share farm work and cooking.
in|Shramdaan||People give their labor for public good.
np|Parma||Farm families trade days of work.
bd|||Neighbors move houses and repair banks after floods.
bt|||Communities repair temples and paths together.
la,kh,th,mm,vn|||Neighbors take turns planting and harvesting rice.
hm|||Clan members share farm work, funeral duties and costs.
tl|||Families rebuild sacred houses together.
us|Barn raising||Amish neighbors raise a barn in a day.
ba|||Church members build, cook, drive and raise money for each other.
jm,ht,gy,tt,bb|Day-for-day, konbit||Today my field, tomorrow yours.
dr|Convite||Neighbors clear land with songs.
gar,sr,cu,pr|||Boats, fields and roofs are a group job.
ec|Minga||The whole community turns out to work.
pe|Minka||Today for you, tomorrow for me.
bol|Ayni||Help given will be returned.
cl|Minga||Neighbors once pulled whole houses with oxen.
ki|Maneaba||The village meeting house, where everyone has a set seat and decisions are made together.
sb|||Villages build houses and gardens together.
tv|Falekaupule||The island’s meeting house, where everyone decides together.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Neighbors farm, build and harvest together, and the host cooks.
et,er,so,dj|||Neighbors harvest together for food and songs.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Fields and houses are done as a group, then everyone eats.
mx,gt,hn,sv,ni,cr,pa,co,ve,py,ar,uy|||Neighbors raise roofs, clear roads and cook for the crew.
btu|||Community gardens grow mustard greens and chilies.
hmu|||Farmers’ markets in Minnesota and California rely on Hmong growers.`],["billfight","Custom","coin","Everyone fights to pay the bill","Grabbing the check shows love. Letting go too soon looks bad.",5,`cn|||People slip the waiter a card early.
tw,sg,my|||Expect tugging, shouting and secret payments.
kr|||The oldest or the host pays, then someone else buys coffee.
vn|||Whoever invites usually pays.
ph|||“Ako na!” means “I’ve got it!”
ir|||Offers are made several times, and you must insist.
in,pk,bd|||Friends take turns, and nobody keeps exact count.
lb,sy,jo,ps,iq|||Hosts pay before dessert so guests can’t.
sa,ae,kw,qa,om,bh|||The one who invites would be hurt if you paid.
tr|||Splitting the bill is jokingly called “German style”.
am,ge|||The host wouldn’t hear of it.
aa|||Uncles race to the register, and someone slips the waiter a card on the way to the restroom.
ba|||“Put your money away” settles it.
cy|||Letting a guest pay would be an embarrassment.
az|||The host pays, and the argument is loud.
es|||“I’ll get this one, you get the next.”`],["refuse","Custom","tea","Say no before you say yes","A polite person refuses once or twice. A polite host keeps offering.",5,`ir|Ta’arof||Shopkeepers may say “It’s nothing”. You still pay.
cn|||Gifts and food are refused a few times first.
tw,jp,kr,vn|||A first “no, thank you” may not be final.
in,pk,bd|||The host will serve you again anyway.
af,tj|||Guests hold back, and hosts insist.
ph|Hiya||People may hold back until asked again.
am|||A host asks until you give in.
iq,jo,sy,lb,ps|||Hosts swear that you must eat.
il|||Grandmothers don’t accept the first no.
qa,bh,kw,om,ae,sa,ye|||Hosts press food on you, and a first no is rarely believed.
cy|||Say no, then eat anyway.
tm|||A guest should at least taste the bread.
kz,kg|||Even if you can’t stay, taste the bread.
bn|||Touch the dish with your right hand if you can’t eat.
bt|Meshu meshu||Cover your mouth, say no, then accept on the second or third offer.
bo|||Polite guests say no a few times before tea is poured.
ge|||Leaving the table early takes real skill.
az,eg,ly,tn,dz,ma,mr,eh,sd|||Say no once, then accept the tea.
mn|||Take at least a sip of what you’re handed.
mm|Ah-nar-de||Not wanting to trouble anyone makes people say no.
ibo|Oji||Kola comes first. “He who brings kola brings life.”
yor,aka,wol,mdk|||Refusing food hurts the host, so taste a little.
jm,tt,ht,gy,bb|||“You too proud to eat my food?”
mx|||Say no, and you’ll get a bigger plate.`],["bargain","Custom","coin","People bargain at the market","At markets, the first number is where the talk begins.",5,`in,pk,bd,np,lk|||Walk away slowly and the price may drop.
th,la,kh,vn,mm|||Smiles work better than arguing.
id,my,ph|||Buying several things earns a discount.
tr|||Tea is served while you talk about carpets.
ir,af,uz|||Bazaars expect polite back-and-forth.
sy,lb,jo,iq,ye,sa,om,ps|||The souk is for talk as much as trade.
cn|||Markets expect bargaining, while stores don’t.
mx|||“¿Cuánto es lo menos?” (“What’s your lowest price?”)
gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py|||Smile, offer less and walk away slowly.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||The first price is a greeting.
et,er,so,dj|||Nobody pays the first price.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Haggling is half the fun of the market.
eg,ly,tn,dz,ma,mr,eh,sd|||Tea first, then the price.`],["cards","Custom","hello","Give and receive with both hands","Both hands show care, for a card, a gift, a drink or money.",5,`jp|Meishi koukan||Read the card before you put it away.
kr|||One hand may support the other arm instead.
cn,tw,sg|||Cards, gifts and tea are passed with both hands.
vn,hm|||Use both hands with elders.
np,bt,bo|||Both hands, or the right hand touched by the left.
mn|||The right hand gives while the left supports the elbow.
th|||A small wai or bow goes with it.
lk|||Betel leaves are offered with both hands.`],["bread","Custom","bread","Bread is sacred","A piece on the ground is picked up, kissed and put somewhere high.",6,`tr|||Dropped bread is kissed and touched to the forehead.
am|Lavash||Thin bread is baked in a ground oven and never thrown away.
ge|Shoti||Canoe-shaped loaves come from a deep clay oven.
az|||People may swear an oath on bread.
uz|Non||Round loaves are never placed upside down.
tj,tm|||Bread is torn by hand, not cut.
kz,kg|||Leaving food unfinished is fine, but never waste bread.
af|Naan||Dropped bread is kissed and moved aside.
ir|Sangak, barbari||Wasting bread is thought shameful.
sy,lb,jo,ps,iq|||Old bread is left for birds or neighbors, not in the trash.
il|Challah||Two braided loaves are blessed on Friday night.
cy|||Decorated breads mark weddings and feasts.
pk|||Roti is treated as a gift from God.
ye|Malawah||Flaky flatbread is torn and shared, never cut.
es|||Dropped bread was once kissed, and it’s still set right side up.
fr|The baguette||Bread is bought fresh every day. Setting a loaf upside down is bad luck.
bg|Pogacha||Round bread welcomes guests and new babies.
by|Karavai||A big round bread for weddings.
bih|Somun||Fresh round bread, a must during Ramadan.
eg,ly,tn,dz,ma,mr,eh,sd|||Bread is never thrown away or stepped on.
geu|Khachapuri||Cheese bread has become a brunch favorite.`],["ricewaste","Belief","bowl","Don’t waste a grain of rice","Farmers, gods or your future spouse will know if you leave some.",6,`jp|||Seven gods are said to live in each grain.
kr,tw|||Kids are told to think of the farmer’s sweat.
cn|||Children are told each leftover grain is a mark on a future spouse’s face.
sg,my|||The same warning still works on kids.
th|Mae Phosop||The rice goddess deserves thanks after a meal.
la,kh|||Rice has a spirit that should not be insulted.
id|Dewi Sri||Wasted rice makes the rice goddess cry.
vn|||Rice is called “heaven’s pearl”.
ph|||Dropped rice is picked up with respect.
in,np,bd,lk|||Food is linked to the goddess of plenty, so it isn’t wasted or stepped on.
mm|||People say thanks before eating and avoid waste.
bn|||Children are told the rice will cry.`],["righthand","Custom","hand","Eat and give with the right hand","The left hand is for other jobs.",0,`in,pk,bd,np,lk,mv|||Food, money and gifts go from the right hand.
af,tj|||Guests share one dish using the right hand.
id,my,bn|||Using the left is rude, even for pointing.
sg|||Good manners in Malay and Indian homes.
sa,ae,qa,kw,bh,om,ye,iq,jo|||Rice and meat are shaped into a bite with the right hand.
sy,lb,ps|||Greetings and food favor the right hand.
ph|Kamayan||A feast on banana leaves is eaten by hand.
mm|||Many eat rice and curry with their fingers.
tm|||Bread and tea are passed with the right hand.
kz,kg|||Cups and bread are passed with the right hand.
mn|||Give with the right, with the left hand at the elbow.
mlg|||Give with the right hand, or both.
et|Gursha||Feeding someone a bite by hand is love.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak|||The left hand is for other things, so don’t greet, give or eat with it.
eg,ly,tn,dz,ma,mr,eh,sd|||Eat, give and greet with the right hand.
er,so,dj|||Wash, then eat with the right hand.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Give with the right hand, with the left touching the arm.`],["eldersfirst","Custom","bowl","Nobody eats before the elders","Wait for the oldest person to lift a spoon.",6,`kr|||Wait until they start, and don’t finish long before them.
cn,tw|||The best seat and best piece go to the eldest.
vn|Mời||Younger people invite each elder to eat, by name.
jp|Itadakimasu||Everyone says thanks together before the first bite.
sg,my|||Children call each elder before eating.
in,np,pk,bd|||Elders and guests are served first.
kh,la,th|||The eldest takes the first portion.
kz,kg|||The head of a sheep is given to the most honored guest.
mn|||The oldest person cuts or tastes the meat first.
uz,tj,af,tm|||Elders sit farthest from the door.
hm|||Elders and men once ate first at ceremonies.
ba|||Elders’ plates get fixed first, and somebody blesses the food.
aa|||Kids wait for the grandparents to start, and the best pieces go to them first.
qa,bh,kw,om,ae,sa,ye,jo,ps,lb,sy|||The oldest person, or the guest, is served first.
mv|||Plates go to grandparents before children.
tl|||Guests and elders eat before the family does.
cy|||Grandfather often takes the head of the table.
bn|||Younger people wait for elders to begin.
bt|||Monks, elders and guests are served first.
bo|||Elders get the first cup.
az|||The oldest person starts.
mm|||A spoonful goes to the elders first.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Elders eat first, or get the best pieces.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Good evening first, to every elder in the room.
eg,ly,tn,dz,ma,mr,eh,sd|||The oldest person reaches into the dish first.
et,er,so,dj|||Elders sit, eat and bless first.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Elders are greeted and served first.`],["pour","Custom","tea","Pour for others, not for yourself","Watch your neighbor’s cup, and they’ll watch yours.",6,`jp|||Keep others’ glasses full.
kr|||Turn your head away when drinking with elders.
cn|||Tap two fingers on the table to thank whoever pours tea.
tw,sg,my|||Tap two fingers on the table to say thanks when someone pours.
vn|||Younger people fill elders’ glasses.
la,kh|||One glass may go around the circle.
bt,bo|||Hosts refill after every sip.
ge|Tamada||A toastmaster leads toasts to peace, family and the dead.
am|Tamada||Nobody drinks without a toast.
az|||Tea is kept coming until you lay the spoon across the glass.
mn|||The same bowl is refilled and passed back.`],["guesttea","Custom","tea","Tea is the first thing offered","Saying yes to a cup is saying yes to the visit.",6,`cn,tw|||Tea is brewed in small pots and poured many times.
jp|||Green tea and a small sweet are set in front of you.
kr|||Barley tea, ginseng or coffee, with fruit.
vn|||A tiny cup of green tea starts every talk.
in|Chai||Milk tea with spices comes at any hour.
pk|||Doodh patti (milk-boiled tea), and pink tea in Kashmiri homes.
bd|Cha||Roadside tea stalls are where news spreads.
np|Chiya||Milk tea comes morning and afternoon.
lk|||Ceylon tea, often with a piece of jaggery.
af|||Green or black, with sugared almonds.
ir|||Held with a sugar cube between the teeth.
tr|||Tulip glasses, all day long.
az|||Served in pear-shaped glasses with jam.
uz,tj|||The first cups are poured back into the pot three times.
kz,kg,tm|||A half-full bowl means stay longer. A full one hints it’s time to go.
mn|Suutei tsai||Salty milk tea comes before any talk.
bo,bt|||Butter tea is salty, rich and always topped up.
my|Teh tarik||Tea is “pulled” between cups to make it foam.
sg|||Kopi or teh (coffee or tea) at the kopitiam (a coffee shop).
iq|||Strong tea in small glasses.
mm|||Teahouses serve sweet milk tea and free plain tea.
th|||Cold water or iced tea greets guests.
us|Sweet tea||In the South, it’s iced and very sweet.
qa,bh,ae,om,kw|Karak||Strong milk tea with cardamom is poured for anyone who stops by.
ye|Shai adeni||Milky spiced tea, boiled in a pot.
sa|||Mint tea follows the coffee.
mv|Sai||Black tea comes with small fried snacks called hedhikaa.
cy|Glyko||A spoon of preserved fruit and a glass of water greet a guest.
bn|||Milk tea with small cakes called kuih.
ps|||Sweet tea with sage or mint.
lb,jo|||Tea with mint or sage after the meal.
ge|||Georgia grew tea for a whole region, and it’s poured with jam.
hau,ful,wol,mdk|Ataya, shayi||Three rounds of strong green tea: bitter, sweet, sweeter.
bam,ser|||Three small glasses and a long talk.
ma|Atay||Mint tea is poured from high up, three glasses for a guest.
dz|||Tuareg tea in the south: three rounds, each sweeter.
ly|||Thick green tea with foam, then with peanuts.
mr|Ataya||Three glasses: bitter as life, strong as love, gentle as death.
eh|||Tea is never hurried in the tent.
so|Shaah||Spiced tea with milk.
ke|Chai||Milk, ginger and plenty of sugar.
tz|||Spiced tea and fried mandazi (fried dough).
td|||Red hibiscus or strong green tea.
ne|||Tuareg tea in three rounds.
gb|A cuppa||Tea with milk goes on the moment a guest walks in.
ie|||The kettle goes on before the coat comes off.
rs|Slatko||Guests get a spoonful of fruit preserves and a glass of water.
fj|Kava||A shared bowl of kava welcomes guests.
ws|ʻAva||A kava ceremony for honored guests.
to|Kava||Men drink kava late into the night.
vu|Kava||Kava bars, called nakamals, open at dusk.
gr|Spoon sweet||Guests get preserved fruit and a glass of cold water.
ru|Tea with jam||Guests always get tea, often with jam or sweets.
xk|Çaj||Small glasses of tea come out for every guest.
al|Besa||A guest is sacred, and a host keeps their word.
fm|Sakau||In Pohnpei, kava is shared at every gathering.
mk|Slatko||Fruit preserves and a glass of water for guests.
yue|||Tap two fingers on the table to thank whoever pours your tea.
hok|Gongfu tea||Small cups of oolong are poured again and again.
teo|Gongfu tea||The host fills three small cups in turn and keeps pouring.
hak|Lei cha||Tea is pounded with herbs, nuts and seeds.
sch|Teahouses||Chengdu teahouses fill with people playing cards over long afternoons.
hai|Laoba tea||Old-style teahouses serve cheap tea and snacks all day.`],["coffee","Custom","tea","Coffee has its own ceremony","How it’s poured, held and refused all mean something.",6,`sa,ae,qa,om|Gahwa||Light, cardamom-scented coffee is poured with the left hand and served with the right.
kw,bh,jo|Gahwa||Shake the small cup side to side when you’ve had enough.
ye|||Coffee trade grew from the port of Mocha. Many also drink qishr (coffee husk tea), made from the husks.
tr|||Foam on top is a must. A bride-to-be may serve the groom a salty one.
sy,lb,ps,iq|||Cardamom coffee welcomes guests and marks grief.
il|||Strong black coffee for soldiers, farmers and hikers.
am,cy|||Brewed in a small long-handled pot.
vn|||Dripped slowly over condensed milk.
id,tl|||Grown in the hills and served strong and sweet.
us|||Free refills and “let’s get coffee” mean let’s talk.
eg|Ahwa||Backgammon, tea with mint and a water pipe.
sd|Jabana||Ginger coffee from a clay pot, sold by women under trees.
et|Buna||Three rounds: abol, tona and baraka (first, second and third cups), the blessing.
er|Bun||Three rounds, with popcorn.
at|The coffeehouse||A coffee comes with a glass of water, and you can stay all day.
se|Fika||A coffee and pastry break, built into the workday.
bih|Bosnian coffee||Served in a copper pot with a sugar cube and a slow chat.
al|Kafe turke||Hours can pass over one small coffee.
hk|Milk tea||Strong, silky milk tea is the drink of the local diner, the cha chaan teng (a Hong Kong diner).
cu,dr,pr|||Small, sweet and offered at any hour.
ly,tn,dz,ma,mr,eh|||Coffeehouses are for news, chess and football.
so,dj|||Beans are roasted in front of guests, and the smoke is fanned toward you.
yeu|Yemeni coffeehouses||Open late, with adeni chai (spiced milk tea from Aden) and honeycomb bread.`],["cupreading","Belief","tea","Fortunes are read in a coffee or tea cup","Turn it over, let it cool, and someone will read the shapes.",6,`tr|||“Don’t believe in fortunes, but don’t go without one.”
sy,lb,jo,ps,iq|||Neighbors read cups over morning coffee.
il|||Many families have an aunt who reads coffee.
am,cy,az|||A road means travel, and a bird means news.
ir|||Coffee and tea leaves are both read.
in,cn|||Some people read tea leaves.
ge|||Turkish-style coffee is read by a friend.`],["iftar","Custom","moon","Breaking the Ramadan fast together at sunset","During Ramadan, the day’s first bite is shared, often with strangers.",6,`sa,ae,qa,kw,bh,om,ye|||Dates and water come first, and mosques set out meals for all.
iq,sy,lb,jo,ps|||Lentil soup, salads and stuffed sweets fill the table.
tr|||Lines form for warm Ramadan pide (flatbread) bread.
ir|||Zoolbia (fried syrupy swirls) and bamieh (fried dough soaked in syrup) sweets go with tea.
af,tj,uz,tm,kz,kg,az|||Neighbors invite each other in turns.
pk|||Pakoras (fried fritters), fruit chaat (tangy snacks) and rose drinks are musts.
in|||Streets near old mosques turn into night food markets.
bd|||Puffed rice, chickpeas and fritters are mixed in one big bowl.
id|Buka puasa||Old friends plan reunions around it.
my,sg,bn|||Ramadan bazaars open before sunset.
mv|||Fish dishes, melon juice and short eats.
ph,th,kh,mm,lk|||Muslim communities share rice porridge and sweets.
ba|||Black Muslim communities break the fast together, often with bean pie.
mdk,wol,ful,bam,hau|Ramadan||Dates and porridge first, then a big shared bowl.
tem,men,yor|Ramadan||Muslim families eat together, and neighbors send food.
so|||Sambusa (fried pastries), dates and watermelon.
dj|||Samosas and soup at sunset.
km|||Soup, banana and fish.
td|||Millet porridge and dates.
ne|||Millet, milk and dates.
bih|The iftar cannon||In Sarajevo, a cannon fires at sunset to end the fast.
eg,ly,tn,dz,ma,mr,eh,sd|||Dates, milk and soup, then the long meal.
yeu||Ramadan|Dearborn’s night markets stay open until early morning.
tru||Ramadan|Community centers invite the neighbors.`],["fasting","Custom","moon","People fast as a form of prayer","Skipping food for a day, or some foods for weeks, clears the mind.",6,`sa,ae,qa,kw,bh,om,ye,iq,sy,lb,jo,ps,tr,ir,af,pk,bd,az,uz,tj,tm,kz,kg|Ramadan||Adults fast from dawn to sunset for a month.
il|Yom Kippur||No food or drink for about 25 hours.
id,my,bn,mv,sg|Ramadan||Many children try a half-day fast first.
in|||Navratri (a nine-night Hindu festival), Ekadashi (a Hindu fasting day), Karva Chauth (a day wives fast for their husbands), Ramadan, and Jain fasts all have their own rules.
np|Teej||Women fast for their husbands and families, and dance in red.
am,ge,cy|Lent||Church tradition gives up meat and dairy before Easter.
mm,th,la,kh|||Some people keep extra rules on holy days, such as no food after noon.
ph|||Meat is off the table on Fridays in Lent.
ba|Daniel fast|January|Many churches start the year with fruits, vegetables and prayer.
us|||Many Christians give something up for Lent.
kr|||Temple food skips meat, garlic and onion.
tl|||Many Catholics skip meat on Fridays in Lent.
mdk,wol,ful,bam,hau,tem|Ramadan||Days of fasting, nights of visiting.
et|||Orthodox Christians go without meat and dairy on about 180 days a year.
er|||Long fasts with lentils and greens.
so|Ramadan||Night prayers fill the mosque.
dj|Ramadan||The city wakes at night.
km|Ramadan||Nobody eats in the street.
td|Ramadan||Tea and prayers until late.
ne|Ramadan||The call to prayer sets the day.
bf|||Muslims and Catholics often respect each other’s fasts.
eg,ly,tn,dz,ma,mr,eh,sd|Ramadan||Streets are quiet by day and full by night.`],["weeklymeal","Custom","pot","A big family meal every week","Same table, same people, plenty of leftovers.",6,`ba|Sunday dinner||After church, the family meets at Big Mama’s for chicken, greens and mac and cheese.
us|||Sunday roast, pizza night or pancakes on Saturday.
il|Shabbat dinner||Candles are lit before sunset on Friday.
ps,lb,sy,jo,iq|||Friday or Sunday lunch lasts all afternoon.
sg|||Sunday lunch with the grandparents.
sa,ae,qa,kw,bh,om|||Friday lunch is at the family elder’s home.
ph|||Sunday lunch after Mass.
cy,ge,am|||Sunday lunch stretches into the evening.
cn,tw|||Grandparents cook enough for twice the crowd.
in|||Sunday lunch may be the only meal everyone sits for.
ye|||Friday lunch after prayers, with honey and bread to start.
mv|||Friday breakfast of tuna, coconut and flatbread.
tl|||Sunday lunch follows Mass.
tm|||Friday is a day for visits and plov (rice pilaf).
ma|Couscous|Friday|After prayers, seven vegetables and the whole family.
dz|Couscous|Friday|Every region swears by its own sauce.
tn|Couscous|Sunday|With fish on the coast.
gb|Sunday roast||Roast meat, potatoes, Yorkshire pudding and gravy.
fr|Sunday lunch||Grandparents host the long family meal.
it|Sunday lunch||Lunch at grandma’s, with pasta first.
sm|Sunday lunch||A long family lunch, as in Italy.
yue|Yum cha|Weekend mornings|Families meet over dim sum and tea.
hk|Yum cha||Weekend dim sum with the whole family.
eg,ly,mr,eh,sd|Friday lunch||After prayers, everyone eats at the grandparents’ house.`],["doublefold","Custom","bowl","The family makes dumplings together","Folding is the real party. Lumpy ones belong to whoever made them.",6,`cn|Jiaozi||Families in the north fold on New Year’s Eve.
tw|||Dumplings, zongzi (sticky rice in bamboo leaves) and rice cakes are made in batches.
kr|Mandu, songpyeon||Pretty songpyeon (half-moon rice cakes) means a pretty daughter, or so they say.
jp|Gyoza||A favorite family cooking night.
mn|Buuz||Everyone folds for days before Tsagaan Sar (the Mongolian Lunar New Year).
np,bo,bt|Momo||Friends fold and steam by the hundred.
uz,kz,kg,tj|Manti||Steamed and eaten by hand.
af|Mantu, ashak||Women fold together before a feast.
tr|Mantı||Tiny ones prove a cook’s skill.
ge|Khinkali||Count the top knots to see who ate most.
am|||Little boat-shaped manti are baked crisp.
sg,my,id,ph|||Wontons (dumplings), siomay (steamed dumplings) and lumpia (spring rolls) bring the cousins to the table.
vn|||Families wrap spring rolls for every big day.
tm|||Dumplings are folded together for guests.
az|Dushbara||Tiny dumplings, with as many as ten on one spoon.
pl|Pierogi||Families fold dumplings together for Christmas Eve.
ua|Varenyky||Families make dumplings together.
dbe|Jiaozi|New Year’s Eve|Families fold dumplings together, sometimes with a coin hidden in one.`],["onedish","Custom","pot","Everyone eats from the same dish","Sharing a plate means trusting each other.",6,`sa,ae,qa,kw,bh,om,ye|||A tray of rice and lamb sits in the middle of the floor.
jo|Mansaf||Lamb in dried yogurt sauce is eaten standing around a tray.
iq,sy,lb,ps|||Small plates cover the table, and nobody orders alone.
il|||Salads fill the table and bread does the work.
af,tj,uz|Palaw, osh||A mountain of rice is shared by hand.
kz,kg|Beshbarmak||The name means “five fingers”.
kr|||Stews bubble in the center of the table.
cn,tw|||Dishes spin on a turntable, and hot pot keeps all talking.
jp|Nabe||One pot in winter warms the whole family.
vn,th,la,kh,mm|||All dishes come at once, with rice for each person.
ph|Boodle fight||Food covers banana leaves from end to end.
id|Tumpeng, megibung||In Bali, groups eat from one platter.
mv,lk|||Family feasts are served from shared platters.
in,pk,bd|||Breads are torn and dipped into shared curries.
tl|||Community feasts serve everyone from big pots.
bn|Ambuyat||Sago starch is twirled on bamboo forks from one shared bowl.
bt|||Red rice and chili cheese are shared from common pots.
ly|Bazin||Barley dough in a ring of stew, eaten by hand.
cv|Cachupa||Slow corn and bean stew, fried the next day.
es|Paella|Sunday|Purists eat from the pan with a spoon.
sch|Hot pot||Everyone cooks in one bubbling, spicy pot.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||A shared bowl, and you eat from the part in front of you.
eg,tn,dz,ma,mr,eh,sd|||One big plate in the middle, and you eat from your side.
et,er,so,dj|||Everyone tears from one round of flat bread.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,st,ga,cg,cf,td,ne,bf,ci,gq|||Hands are washed together, then everyone shares.`],["takeplate","Custom","pot","Guests take food home","Foil and old tubs are love in container form.",6,`ba|||Wrap a plate in foil, and one for whoever’s at home.
ph|Balot, pabaon||The host packs food before you can say no.
aa|||Nobody leaves an auntie’s house without leftovers, packed in old takeout containers or butter tubs.
lb,ps,sy,jo|||Refusing leftovers will not work.
il|||Boxes of Shabbat food go home with soldiers and students.
in,pk,bd|||Steel tiffins (lunch boxes) go home full, and come back with something in them.
kr|||Moms send kimchi and side dishes by the box.
vn|||Parents pack fruit, rice and dried fish for the trip back.
us|||Thanksgiving leftovers are the best part.
ir,am,tr|||A dish is never returned empty.
qa,bh,kw,om,ae,sa,ye|||Covered dishes travel between neighbors, above all before sunset in Ramadan.
mv|||Dishes go over the wall to neighbors in Ramadan.
cy|||Leftovers go home with whoever is leaving.
bn|Tapau||Hosts pack food for guests.
ge|||Cheese bread is wrapped for the road.
mm|||Packets of tea leaf salad go home with you.
es|||Tapas are for sharing, never for one.
hw|Make plate||Hosts tell guests to “make plate” and take food home.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Foil comes out before you find your keys.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||A visitor doesn’t leave with empty hands.
eg,ly,tn,dz,ma,mr,eh,sd|||A dish goes next door, and it never comes back empty.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||A guest leaves with something in hand.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Leftovers leave in margarine tubs.`],["soup","Custom","pot","The soup or dish you eat when you’re sick","Grandmothers knew what to make before anyone called a doctor.",6,`us|||Chicken noodle soup, crackers and ginger ale.
ba|||Chicken soup, hot toddies and ginger ale.
cn|Congee||Plain rice porridge with ginger.
tw|||Porridge, or herbal chicken soup.
kr|Juk||Rice porridge with pine nuts, abalone or pumpkin.
jp|Okayu||Soft rice with a sour plum.
vn|Cháo hành||Porridge with green onion and perilla makes you sweat.
ph|Arroz caldo||Ginger rice porridge with chicken.
th|Khao tom||Rice soup with garlic.
hm|||Boiled chicken with fresh herbs.
il|||Chicken soup with matzo balls.
ps,lb,jo,sy|||Lentil soup with lemon.
in|Khichdi, rasam||Rice and lentils, or a peppery broth.
pk,bd|Yakhni, khichuri||Broth or soft rice and lentils.
ir|||Barley or noodle soup.
id|Bubur||Rice porridge or clear chicken soup.
kh|Borbor||Rice porridge with dried fish or salted egg.
tl|Batar da’an||Corn, beans and pumpkin in one pot.
cy|Trahanas||Dried wheat and yogurt soup warms the winter.
bt|||Hot rice porridge with ginger and chili.
bo|Thukpa||Noodles with ginger and beef, or barley porridge.
mn|Bantan||A creamy meat and flour soup for tired people.
mm|Mohinga||Fish noodle soup from morning to night.
es|Caldo, sopa de ajo||Garlic soup for cold mornings.
pt|Canja||Chicken and rice soup for the sick.
pl|Rosół||Chicken broth with noodles, for colds and for Sundays.
ru|Bulyon||Chicken broth, and tea with raspberry jam for a cold.
yue|Lou fo tong||A slow-boiled soup starts many family dinners.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi|||Saturday is soup day.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Caldo (soup) for colds, heartbreak and hangovers.`],["sweetnews","Custom","cake","Good news comes with sweets","A new job, a baby or an exam? Someone will hand you dessert.",6,`in|Muh meetha karo||“Make your mouth sweet”, people say.
pk,bd|Mithai, mishti||Boxes go to every neighbor.
np,lk|||Sweets are fed by hand.
tr|||Ashura (a Shia day of mourning) pudding, lokma (fried dough balls) and baklava are given out.
ir,af|||Buying the sweets is called giving “shirini”.
sy,lb,jo,ps,iq|||Trays of baklava, or rice pudding for a birth.
il|||Candy is thrown at a bar mitzvah or before a wedding.
sa,ae,kw,qa,om|||Halwa (a dense sweet), dates and chocolates are sent around.
uz,tj,az|||Halva (a dense sweet) and candies fill the table.
kr|||Sticky rice cake or taffy helps students “stick” to a pass.
jp|||Red bean rice marks happy days.
cn,tw|||Wedding candy or cakes announce a marriage.
us|||Donuts show up at the office.
bh,ye|||A tray of sweets goes to neighbors when there’s good news.
mv|||Sweets and snacks go round the neighborhood.
cy|||Sweets are passed round on a name day.
tm|||Whoever brings good news gets a small gift.
kz,kg|Suyunchu||Whoever brings good news first may ask for a gift.
bn|||Cakes go round to neighbors.
mn|||Milk sweets and candy for every guest.
nl|Beschuit met muisjes||Rusks with pink or blue sugared aniseed welcome a new baby.
et,er,so,dj|||Popcorn or candy is tossed and shared.
eg,ly,tn,dz,ma,mr,eh,sd|||Sweets for a birth, an exam or a new job.`],["soulfood","Custom","pot","Great dishes that came from hard times","Cooks turned scraps and memory into food people now cross town for.",6,`ba|Soul food||Greens, cornbread, catfish, okra and sweet potato pie carry West African and Southern history.
us|||Chili, gumbo, meatloaf and casseroles stretched a budget.
kr|Budae jjigae||“Army stew” began with canned meat after the Korean War.
ph|Sisig||Started with parts of the pig nobody else wanted.
vn|Cơm tấm||Broken rice was once the cheap kind.
jp|Okonomiyaki||Grew popular when rice was scarce after the war.
in|Vada pav||A cheap snack for Mumbai’s mill workers.
jm|||Run-down, mackerel and green banana. Salt fish became the national dish.
ht,bb,tt,gy,ag,bs,cu,dr,pr|||Salt cod, pig feet and provisions became favorites.
sr|Heri heri||Root vegetables and salt fish, eaten on Keti Koti (Suriname’s emancipation day).
gar|||Cassava bread, coconut and fish.
hak|Mei cai kou rou||Pork with preserved mustard greens comes from a people who moved often and kept food that lasts.`],["cookout","Custom","fire","Grilling outdoors with family and friends","Smoke, music and folding chairs mean the day is going well.",6,`ba|The cookout||Ribs, potato salad from someone trusted, spades (a card game) and line dances.
us|||Burgers on July 4 and tailgates before the game.
kr|||Pork belly is grilled at the table and wrapped in lettuce.
mn|Khorkhog||Mutton is cooked with hot stones, which are then held for health.
ge|Mtsvadi||Skewers cook over grapevine coals.
am|Khorovats||The men argue over the fire.
az,tr,ir|||Kebabs at picnics are a weekend ritual.
ph|Lechon||A whole pig turns over coals for fiestas.
id|||Whole suckling pig or satay for feasts.
cn,sg|||Roast pork and satay bring a crowd.
iq|Masgouf||River carp is grilled by an open fire.
uz,tj,kz,kg|Shashlik||Any day off is a reason.
cy|Souvla||Large cuts of meat turn slowly over charcoal on Sundays.
tm|||Lamb on skewers, or meat baked in hot sand.
il|Mangal|Independence Day|Smoke rises from every park.
jm|Jerk||Pimento wood, scotch bonnet and a drum pan. Maroons (people who escaped slavery and built their own towns) cooked it first.
wol,mdk,hau|Dibi, suya||Grilled meat, onions and pepper on paper.
aka,yor,ibo|||Suya (spiced grilled meat), kebabs and a speaker.
ke|Nyama choma||Grilled goat, kachumbari (tomato and onion salad) and a long Sunday.
bw|Seswaa||Beef boiled and pounded by men at big events.
na|Braai, kapana||Grilled meat straight from the fire.
za|Braai|September 24|Heritage Day is also called Braai Day.
pe|Pachamanca||Meat and potatoes cook in the ground with hot stones.
cl|Curanto||Shellfish and meat steam in a hole in Chiloé.
ar|Asado|Sunday|The asador (grill master) gets applause.
uy|Asado||Wood, never gas.
br|Churrasco|Sunday|Barbecue with the whole family.
au|The barbie||Barbecues everywhere, even on Christmas Day.
nz|Hāngī||Food cooked in an earth oven over hot stones.
fj|Lovo||A feast cooked in an earth oven.
pg|Mumu||A feast cooked in an earth oven.
ws|Umu|Sunday|Food baked on hot stones every Sunday.
ki|Earth oven||Pork and fish are baked underground for feasts.
nr|Earth oven||Fish and pork baked for celebrations.
vu|Laplap||Grated root dough baked in banana leaves in an earth oven.
sb|Motu||A feast cooked in an earth oven.
tv|Pulaka||Swamp taro baked in an earth oven.
to|ʻUmu||Food baked in an earth oven.
gu|Barbecue||Every party is built around the grill.
tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Beach, river or yard, with one person guarding the pot.
kru|LA galbi||Thin-cut short ribs on a park grill, with rice from the cooker.`],["cutfruit","Custom","bowl","A plate of cut fruit means “I love you”","Some parents don’t say it. They peel oranges.",6,`cn,tw,sg|||Every meal ends with fruit.
kr|||Guests are served apple and pear, peeled in one ribbon.
vn|||A bowl of peeled pomelo (a large citrus fruit) says more than words.
jp|||Melon is cut for guests.
ir|||Guests get a plate, a knife and a pile of fruit.
th,la,kh|||Fruit comes with salt, sugar and chili.`],["kimchi","Custom","pot","Families make a winter’s worth of food together","Relatives turn up with knives and aprons, and go home with jars.",6,`kr|Kimjang|November|Hundreds of cabbages are salted, stuffed and shared.
jp|Miso, umeboshi||Families make miso in winter and salt plums in June.
cn|||Cured meats hang from balconies before the new year.
vn|||Pickled onions and mustard greens are made for Tết (the Lunar New Year).
in|Achaar|Summer|Mango pickles dry on rooftops.
am,ge,az,tr|||Jars of pickles, jam and tomato sauce line the cellar.
ir,iq|Torshi||Vegetables are pickled in vinegar.
sy,lb,ps,jo|Mouneh||Olives, stuffed eggplants and dried herbs are stored for winter.
us|||Canning and jam-making with the harvest.
ba|||Grandmothers put up peaches, okra and chow-chow.
cy|||Halloumi, olives and pickles are made for the year.
bt|||Red chilies dry on every roof in autumn.
tn|Oula|Summer|Families dry peppers, harissa (chili paste) and couscous for the year.
dbe|Suancai|Late autumn|Cabbage is pickled in big jars to last the winter.`],["holidaytable","Custom","bread","The dish every holiday needs","Ask who made it before you take any.",6,`us||Thanksgiving|Turkey, stuffing, cranberry sauce and pumpkin pie.
ba||Thanksgiving, Christmas|Dressing, candied yams, mac and cheese, and sweet potato pie, not pumpkin.
ph||Christmas|Ham, queso de bola (Edam cheese), bibingka (baked rice cake) and puto bumbong (purple sticky rice).
cn,tw,sg||Dragon Boat Festival|Sticky rice wrapped in leaves.
kr||Chuseok|Songpyeon (half-moon rice cakes) steamed on pine needles.
in||Diwali|Laddoo (sweet balls), barfi (milk fudge), chakli (crunchy spiral snack) and more.
pk,bd||Eid|Sweet vermicelli starts the morning.
id,my,bn||Eid|Ketupat rice cakes and beef rendang (slow-cooked spiced beef).
lb,sy,ps,jo||Eid and Easter|Ma’amoul (filled semolina) cookies stuffed with dates or nuts.
il||Hanukkah|Latkes (potato pancakes) and jelly donuts fried in oil.
ge||Christmas and New Year|Walnut turkey and cheese bread.
am||Christmas Eve, January 5|Fish, rice and spinach.
cy||Easter|Cheese-filled flaounes (Easter cheese pastries).
vn||Tết|Sticky rice cake, pickles and candied fruit.
tl|Katupa||Coconut rice is cooked in woven palm parcels.
jm|Bun and cheese|Easter|Spiced bun with a thick slice of cheese.
tt|Pastelles, black cake|Christmas|Parang singers sing in Spanish for rum and ham.
gy|Pepperpot|Christmas morning|Meat in cassava sauce with fresh plait bread.
cu,dr,pr|Lechón|Christmas Eve|The pig roasts all day, and everyone has advice.
bb|Great cake, jug-jug|Christmas|Fruit soaked in rum for months.
cw,aw|Ayaka||Cornmeal and meat, wrapped in banana leaf.
gd,lc,vc,ag,kn,dm,bz,vi,bs|Black cake|Christmas|Ham, black cake and ginger beer.
mq,gp|Matoutou|Easter|Crab on the beach.
sr|Pom||Pom (a baked dish of chicken and grated root) is a must at every birthday.
ht|Griot||Fried pork, pikliz (spicy pickled slaw) and plantains.
gt|Fiambre|November 1|A cold salad with dozens of ingredients.
sv|Panes con pavo|December|Turkey sandwiches dripping with sauce.
ni|Nacatamal, gallina rellena|December 24|Steamed overnight.
ve|Hallacas|December|The whole family wraps them, with one job each.
ec|Fanesca|Holy Week|A soup with twelve grains and salt cod.
py|Chipa|Holy Week|Families bake it in the clay oven.
pt|Bacalhau||Salt cod, said to have 365 recipes.
se|Smörgåsbord||Herring, meatballs and potatoes at every holiday.
sm|Torta Tre Monti||A layered wafer cake named for the three towers.
cnu|||Turkey on Thanksgiving, sometimes with sticky rice stuffing.`],["bow","Custom","hello","Greetings without a handshake","A bow, pressed palms or a hand on the heart says it all.",7,`jp|Ojigi||A deeper, longer bow shows more respect.
kr|Insa||Bow to elders first, then shake with two hands.
th|Wai||The higher the hands, the greater the respect.
la|Nop||Palms meet at the chest with a small bow.
kh|Sampeah||Hand height changes for friends, elders, monks and kings.
mm|||Palms are joined for monks and elders.
in|Namaste||Also vanakkam (a Tamil greeting), namaskar (a Hindu greeting with joined palms), sat sri akal (a Sikh greeting) and adaab (a Muslim greeting).
np|Namaste||Palms together, for hello and goodbye.
lk|Ayubowan||“May you live long”, with palms together.
bt|||A slight bow with hands open and palms up.
id|Sembah||Palms together in Java, Bali and Sunda.
my,bn|Salam||A light touch of hands, then the hand goes to the heart.
af,pk,tj,uz|||The right hand rests on the heart.
ir|||A hand on the heart and a small bow.
mn|Zolgokh||At the new year, the younger person supports the elder’s arms.
bo|||A white scarf, or khata (a white silk scarf given as a blessing), is offered with both hands.
cn|Gongshou||Fist in palm is used at New Year and by martial artists.
us|||A firm handshake, eye contact and “How are you?”`],["dap","Custom","hand","Greeting each other with a nod","No words needed, even between strangers.",7,`ba|The nod, the dap||Down for respect, up for friends. The dap grew among Black soldiers in Vietnam.
us|||Fist bumps, high fives and the two-finger wave from a truck.
tr|||A nod with a hand on the chest greets from afar.
ph|||A quick lift of the eyebrows means hello, or yes.
in|||A side-to-side head wobble can mean yes, fine or I hear you.
kro,aka,gaa|Snap handshake||The handshake ends with a finger snap.
cr|“Pura vida”||Hello, goodbye, thanks and all is well.`],["handkiss","Custom","hand","Greet the elders first","You go to them, and you bow, kneel or bring their hand to you.",7,`ph|Mano||The elder’s hand is touched to your forehead.
id,my,bn,sg|Salim||The elder’s hand is brought to the nose, lips or forehead.
tr|||Kiss the hand, then touch it to your forehead.
in|Pranam||Touch their feet and receive a blessing.
np|Dhog||Younger relatives bow to the feet.
bd|Salaam, pranam||Feet or hands are touched at festivals and before exams.
lk|||Children kneel with betel leaves for parents and teachers.
kr|Sebae|New Year|A full bow earns a blessing and money.
hm|Pe||Men kneel and bow in thanks at weddings and funerals.
vn|||Children fold their arms and bow.
th,la,kh,mm|||Children bow to the floor before parents on special days.
az|||Elders are kissed on the hand or cheek.
sa,ae,kw,qa,om,bh,ye|||Kiss the forehead, nose or shoulder of an elder.
jo,iq,sy,lb,ps|||Kiss a grandparent’s hand and then your own forehead.
il|||Many touch the mezuzah (a small scroll case on the doorframe) and kiss their fingers.
ba|||Speak to every elder when you walk in, or hear about it.
aa|||Walk in, find every auntie and uncle, and say hi to each one.
tl|||Children kiss or press the hand of elders and priests.
cy|||Many Orthodox people kiss the priest’s hand.
mn|Zolgokh||The younger person supports the elder’s arms from below.
yor|Ìdọ̀bálẹ̀||Boys lie flat and girls kneel to greet elders.
hau,ibo,ful|||Lower yourself a little when you greet an older person.
aka,gaa,ewe|||Greet from right to left, elders first.
wol,mdk,ser,bam|||Long greetings ask after everyone, one by one.
ug|||Many girls and women kneel to greet elders.
zw|||Clap softly with cupped hands when greeting or receiving.
gu|Mangnginge’||Sniffing an elder’s hand as a greeting.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Walk in without greeting and you’ll hear about it.
et,er,so,dj|||Bow a little, or kiss the hand or knee of an elder.
ke,rw,bi,tz,mw,zm,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Greet first, and take your time about it.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Greet everyone in the room, one by one.`],["kinterms","Custom","hello","Elders are called auntie, uncle, Miss or Mister","Calling an elder by first name sounds wrong, related or not.",7,`aa|||Across almost every Asian American community, parents’ friends are “auntie” and “uncle.”
ba|||Elders are Miss Brenda or Mr. James, not just their first name. Close family friends become aunties, uncles and “play cousins”.
in|||Aunty, uncle, bhaiya, didi (older brother, older sister), and special words for each side.
pk,bd|||Apa, bhai, khala (aunt) and chacha (uncle) are used for strangers too.
np|||Dai, didi, bhai and bahini (older brother, older sister, younger brother, younger sister) are used with everyone.
lk|||Akka, aiya, nangi and malli (older sister, older brother, younger sister, younger brother) are used for friends too.
ph|Kuya, ate||Also tito, tita, lolo and lola, for anyone.
vn|||You pick your own word for “I” by age and relation.
cn,tw|||Each aunt and uncle has an exact title.
sg,my|||The food seller and the bus driver are uncle or auntie.
kr|||Hyung, oppa, noona and unni depend on who’s talking.
jp|||Older siblings are called by title, not name.
th|Phi, nong||Older and younger, for coworkers too.
la,kh,mm|||Family words are used with shopkeepers and strangers.
id|||Bapak, ibu, mas, mbak and kak (sir, ma’am, brother, sister) are used for strangers too.
ir,af,tj,uz|||Uncle and auntie are polite for strangers.
tr|Abi, abla||Big brother and big sister, for nearly anyone.
hm|||Clan ties decide what you call each other.
us|||“Sir” and “ma’am” are taught young in the South.
qa,bh,kw,om,ae,sa,ye,jo,ps,lb,sy|||Older people are called by words for aunt and uncle, related or not.
il|||Small children call parents’ friends aunt and uncle.
mv|Beybe and dhaththa||Words for older brother and older sister are used for neighbors too.
tl|Tiu and tia||Used for any older man or woman.
cy|Thia and thios||Used for parents’ friends too.
tm|||Words for older brother and sister are used for strangers too.
kz,kg,mn,bt|||Older people are called big brother or big sister.
bn|||Older people are called by words for aunt and uncle.
bo|Acha and chola||Big sister and big brother, for anyone a bit older.
az|||Older people are called aunt and uncle.
zw|Mutupo||People greet each other by clan animal.
es|Tío, tía||Also what friends call each other.
hw|Aunty and uncle||Any older person is “aunty” or “uncle.” ʻOhana (family) includes people who aren’t related by blood.
gu|Tan and Tun||Any older woman or man is Tan or Tun, auntie or uncle.
xk|Daja, halla||Every relative has a precise title, like a mother’s brother or a father’s sister.
it|Zio, zia||Close family friends become uncles and aunts.
gr|Theia, theios||Any older family friend is an auntie or uncle.
ru|Tyotya, dyadya||Children call any adult “auntie” or “uncle”.
pl|Ciocia, wujek||Kids call family friends auntie and uncle.
ua|Titka, dyadko||Adults are auntie and uncle to every child.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Every older person is an aunt, uncle, mother or father.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Auntie, uncle, granny and godmother, related or not.
eg,ly,tn,dz,ma,mr,eh,sd|||Khalti, amm and lalla: older people get a family title.
et,er,so,dj|||Older people are called mother, father, aunt or uncle.
ke,ug,rw,bi,tz,mw,zm,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Every elder is a mother, father, aunt or uncle.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Tío, tía||Mom’s friends count, too.`],["feet","Belief","shoe","Don’t touch heads or point your feet at people","The head is seen as the highest part of a person, and the feet as the lowest.",0,`th|||Never point feet at people or Buddha images.
la|||Don’t touch anyone’s head or step over them.
kh|||Duck a little when passing elders who are seated.
mm|||Sit with your feet tucked back at pagodas.
lk|||Never sit with feet toward a Buddha statue.
in|||If your foot touches a person or book, you apologize with a gesture.
np,bt,bo|||Feet stay away from altars, the hearth and people.
id|||A child’s head is touched gently, and soles aren’t shown.
my,bn|||Pass in front of elders with a lowered hand and back.
sa,ae,kw,iq,jo,sy,om,eg,lb,tr,ir|||Showing the sole of your shoe is insulting. Keep your feet flat on the floor when you sit, and never touch anyone with your shoe.
hm|||Ask before touching a child’s head.
mn|||Don’t point your feet at the hearth.
qa,bh,ye,ps|||The sole of a shoe shouldn’t point at anyone.
tl|||Many people avoid stepping over someone who is sitting.
tm|||Never step over bread or the eating cloth.
mlg|||Don’t step over someone’s legs.
yor,ibo,aka,hau,efi|||Stepping over a child can stop it growing.
jm,tt,gy,bb,ht|||Don’t step over a child. They’ll stop growing unless you step back.
fj|||Touching someone’s head is rude.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Don’t step over a person who is sitting or lying down.`],["books","Belief","book","A book is never put on the floor","Paper holds knowledge, so it’s treated like something holy.",7,`in|||Touch a book to your forehead if your foot brushes it.
np|||Students pray over their books at Saraswati Puja.
bd|||Books are kept off the floor and away from feet.
pk|||Sacred writing goes on the highest shelf.
lk|||Children start writing at a lucky time, guided by an elder.
cn|||Paper with writing was once burned with respect, not thrown out.
th|||Teachers are honored with flowers once a year.
mm|||Books are stored high, above the head.
sa,ir,af,id,my,tr,bn|||The Quran is wrapped, shelved high and kissed.
il|||A dropped prayer book is picked up and kissed.
ps|||Bread and holy books are picked up, kissed and placed high.
ba|||Nothing goes on top of the Bible.
bo,bt|||Scriptures are wrapped in cloth and carried over the head.
bh,qa,kw,om,ae,ye|||The Quran sits on a high shelf and never on the floor.
mv|||The Quran is kept high and handled with clean hands.`],["pointing","Custom","hand","Don’t point with one finger","Use an open hand, a thumb or even your lips.",7,`my,id,bn|||The right thumb points, with fingers folded.
ph|||Lips point the way.
hm,la|||Lips or chin will do.
jp,kr,cn,tw|||An open hand is kinder.
th,kh,mm,vn|||Pointing is for things, never people.
in,np,lk,bd|||Use the whole hand or the chin.
mn|||An open right hand is polite.`],["cheekkiss","Custom","heart","People greet with a kiss on the cheek","The count and who goes first depend on where you are.",7,`lb,lu,ch,mk,li,bih,md,me|||Three kisses.
sy,jo,ps,iq|||Two or more, between people of the same sex.
il,cy|||Common among friends.
tr|||One on each side, for friends and family.
am,ge|||One is enough.
az,ir,af,tj|||Two or three among relatives and close friends.
sa,ye|||Several, starting on one side.
ph|Beso||A quick cheek touch among friends and titas (aunts).
qa,bh,kw,om,ae|||Friends of the same sex greet with cheek kisses, and some families touch noses.
es|Dos besos||Two kisses, right cheek first.
fr|La bise||One to four kisses, depending on the region.
it|||Two kisses, starting on the right.
nl|||Three kisses: left, right, left.
be|||One kiss on the cheek.
ad,sm,gr,pt,mc,mt,at,sk,hr,bg|||Two kisses.
br|||One to three kisses, depending on the city.
ru|||Three kisses, above all at Easter.
rs|||Three kisses: right, left, right.
cu,dr,pr|||One kiss for everyone in the room.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||A kiss on the cheek for hello and again for goodbye.`],["nose","Custom","hello","People greet by touching noses","Two people, one breath. It says we’re equals.",7,`ae,qa,bh,kw|||Men may tap noses once or more.
om,sa,ye|||Bedouin and Gulf men greet this way.
hw|Honi||Touching noses and foreheads to share ha, the breath of life.
nz|Hongi||Māori press noses and foreheads to share breath.`],["threshold","Belief","door","Don’t step on the doorsill","Step over it. Spirits, owners or luck live there.",0,`mn|||Stepping on it is like stepping on the owner’s neck.
th|||A household spirit is said to live there.
la,kh|||Doorways are respected because spirits guard them.
cn|||Temple thresholds are high, so step over.
tw|||Right foot first, over the beam.
jp|||Stepping on the sill is like stepping on the family head.
kr|||Standing or sleeping on it blocks luck.
kz,kg|||Never greet or hand things over across it.
vn|||Sitting in the doorway blocks luck and business.
np,in|||Women may decorate it, and nobody should stand on it.
id,my|||Sitting in the doorway may keep away a marriage match.
bd,pk|||Don’t sit there at dusk.
ir|||Standing between two doors is thought unlucky.
tm|||Don’t stand on it or shake hands across it.
bo|||Step over it, never on it.
az|||Don’t shake hands across it.
ru|||Don’t shake hands or pass things across a doorway.`],["elders","Custom","house","Parents live with their children","Home has three generations, plus opinions.",7,`in,pk,bd,np,lk|||A son’s family often stays with his parents.
cn,tw|||Caring for parents is the first duty.
kr|||The eldest son once took charge, and now siblings share.
jp|||Some homes are built for two generations.
vn,kh,la,th,mm|||Often the youngest child stays.
ph|||Grandparents help raise the kids.
af,ir,iq,sa,ye,sy,jo|||Elders are heard first in family matters.
kz,kg|||The youngest son traditionally inherits the family home.
hm|||Sons carry on the household and its ceremonies.
am,ge,az|||Grandparents run the kitchen and the stories.
ba|||Grandmothers hold families together, and nobody’s put in a home lightly.
qa,bh,kw,om|||Married sons often live in or right beside the family house.
mv|||Several generations often share one house and yard.
tl|||Grandparents, parents and cousins often share a house.
cy|||Grandparents often live next door or upstairs.
tm|||The youngest son usually stays with his parents.
uz|||The youngest son often stays with his parents.
tj|||Several generations share one courtyard.
bn|||Many households hold three generations.
bt|||In many western families, the house passes to a daughter.
bo|||Grandparents help raise the children and lead prayers.
il|||Grandparents often live close and help every day.
ps|||Extended families often build one floor at a time.
lb|||Children often live at home until they marry.
mn|||The youngest son often kept the family hearth.
ws|Faʻa Sāmoa||Big families live together, led by a matai (chief).
ki|||Extended families share one compound, and the old men guide decisions.
vu|||Extended families live close together in the village.
sb|||Several generations share a house or a family compound.
tv|||Extended families share homes and food.
mh|||Extended families live together on family land.
fm|||Extended families live together on clan land.
pg|||Extended families live together in the village.
to|Fahu||Big families live together, and a father’s sister outranks everyone.
fj|||Big families live together in the village, under the chief.
it|||Grown children often live at home until they marry.
gr|||Grandparents often live with, or next door to, their children.
pt|||Adult children often stay at home into their thirties.
pl|||Grandparents often live with the family and help raise the kids.
hr|||Many young adults live with their parents until they marry.
hak|Tulou||Whole clans once lived together in round earthen buildings.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Old people are cared for at home.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Grandparents often raise the children and keep the house.
et,er,so,dj|||Parents live with, or near, their children.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Looking after your parents is not a question.
eg,ly,tn,dz,ma,mr,eh,sd|||Parents grow old with their children around them.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Grandparents often live with the family, and their word counts.
btu|||Adult day centers give grandparents a place to talk and garden.`],["gifts","Belief","env","Gifts you should never give","A kind gift can sound like an insult or a curse.",7,`cn|||No clocks (they sound like a funeral), no split pears, no green hats.
tw|||No umbrellas, fans or knives.
sg,my|||If someone gives a clock, pay them a coin for it.
jp|||Avoid sets of four or nine, and potted plants for hospital visits.
kr|||Shoes may make your love walk away.
vn|||Skip black items, sharp things and handkerchiefs.
th,la|||Handkerchiefs mean tears.
ph|||A wallet needs a coin in it. Shoes may “step on” the friendship.
us|||Give a knife with a penny so it won’t cut the friendship.
ir|||Knives and scissors need a coin in return.
in|||Add one rupee to a cash gift so it’s an odd number.
tr|||A knife isn’t passed hand to hand.
ge,am,az|||Flowers come in odd numbers. Even is for funerals.
kz,kg,uz|||Even numbers of flowers are for mourning.
mv|||Guests bring sweets or something for the children.
tl|Tais||Handwoven cloth is laid on the shoulders of a guest.
cy|||Bring pastries, never arrive with empty hands.
tm|||Cloth and scarves are given at every big event.
bn|||Guests bring cakes or fruit, and avoid pork and alcohol.
bt|||A basket should not go back empty.
bo|Khata||A white scarf is given at hello, goodbye and everything between.
il|||Books are a common gift, and wine for Shabbat.
jm,tt,ht,gy,bb,gd|The barrel||Relatives abroad ship food, shoes and school supplies.
fr|||Chrysanthemums are for graves, so they’re never a gift.
ru|||Flowers come in odd numbers. Even numbers are for funerals.
phu|Balikbayan box||Some families fill a big box for months, then ship it to relatives.`],["wrapgift","Custom","env","Don’t open a gift in front of the giver","Ripping it open in front of the giver can look greedy.",0,`cn,tw,vn,th|||Set it aside with thanks.
jp|||The wrapping matters as much as what’s inside.
kr|||Ask before opening.
in,np,lk,bd|||Guests leave first, then the paper comes off.
id,my,sg,ph|||The giver may say “It’s nothing much”.
bt|||Opening it right away is thought rude.
et,er,so,dj|||A gift is put aside, not opened in front of the giver.`],["nightsweep","Belief","broom","Don’t sweep at night","You might sweep the luck, or the goddess of wealth, right out the door.",8,`in|||Lakshmi visits at dusk, so the broom rests.
np,bd,pk|||Sweeping after dark sends money away.
ph|||Grandparents will stop you mid-sweep.
id,my|||Sweeping at night chases off fortune.
vn|||The rule is strictest during Tết (the Lunar New Year).
tr,az,ir|||Wealth leaves with the dust.
th|||Good luck goes out with the dirt.
ba|||Don’t sweep trash out the door after dark.
tm,uz,tj,kg,kz|||Some say you sweep your luck out.
yor,ibo,aka,hau,wol|||You sweep your wealth out the door.
jm,ht,tt,gy,cu,pr,dr|||You may sweep out the luck.`],["feetbroom","Belief","broom","Don’t let a broom touch your feet","Brooms move more than dirt.",8,`ba|||Spit on the broom, or you’ll go to jail, stay single or have bad luck.|BET
us|||Swept feet mean you’ll never marry. Don’t take an old broom to a new house.
in|||Stepping on a broom insults the goddess of wealth.
th|||Being hit with a broom brings misfortune.
ph|||If your feet are swept, you won’t marry.
tr|||A broom passed over you stops you from growing or marrying.
mm|||A broom shouldn’t be pointed or raised at anyone.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Sweep someone’s feet and they may never marry.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Sweep a single woman’s feet, and she won’t marry.`],["nailsnight","Belief","moon","Don’t cut your nails at night","Reasons run from lost luck to hungry rats.",8,`jp|||You won’t be with your parents when they die.
kr|||A mouse may eat the clippings and turn into you.
in,np,bd,pk|||It drives away luck.
ph|||It invites bad luck or a death in the family.
id,my|||It may shorten a life.
th|||It disturbs the spirits.
tw,vn|||Ghosts may come.
tr,az|||It shortens your life.
bn|||Cut them in the daytime, elders say.`],["whistle","Belief","note","Don’t whistle at night","Something may whistle back.",0,`jp|||It calls snakes or thieves.
kr|||It calls snakes and ghosts.
hm|||Spirits will follow the sound.
th,la|||Spirits take it as an invitation.
vn,tw|||Ghosts may answer.
tr|||It calls the devil.
ph|||Whistling may wake bad spirits.
mn|||Whistling indoors brings wind and misfortune.
kz,uz|||Whistling indoors empties the house of money.
id,my|||Night whistling may call something unseen.
sa,ye,om,qa,bh,kw|||Some elders say it calls the jinn (unseen spirits in Islamic belief).
bn|||Not after dark, the old people say.
yor,ibo,aka,ewe,fon,hau|||Whistling at night calls snakes or spirits.
jm,tt,gy,bb|||Night whistling calls a duppy (a ghost) or jumbie (a spirit).
za,zw,sz,ls,bw,mw,zm|||Elders say whistling at night calls snakes or witches.
ru|||Whistling indoors whistles your money away.`],["umbrella","Belief","water","Never open an umbrella indoors","Rain belongs outside, and so does bad luck.",8,`us|||Bad luck rains down on the house.
ba|||Elders will make you take it back outside.
cn,tw|||The word sounds like “scatter”, and ghosts hide underneath.
ph|||A centipede or lizard may drop from the ceiling.
kr,vn,th,hm|||It’s said to invite ghosts.
gb|||Opening an umbrella indoors brings bad luck.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Not inside the house.`],["luckynumbers","Belief","game","Some numbers are lucky","People pay extra for the right phone number, plate or address.",8,`cn,tw|||Eight sounds like getting rich, and six means smooth.
sg,my|||License plates full of eights cost more.
vn|||Nine stands for lasting, and eight for wealth.
th|||Nine sounds like moving forward.
kr|||Three and seven feel lucky.
jp|||Seven and eight are favorites.
in|||Cash gifts end in one, such as 101 or 501.
pk,bd|||786 stands for the opening words of the Quran.
il|||Eighteen spells “life”, so gifts come in multiples.
us|||Seven is lucky.
ba|||Dream books once matched dreams to lucky numbers.
ir|||Seven appears in stories, spreads and sayings.`],["thirteen","Belief","game","The number 13 is unlucky","Especially on a Friday.",8,`us|||Many tall buildings skip the 13th floor.
ba|||Friday the 13th gets extra prayer.
ph|||Thirteen at a table or in a photo is avoided.
il|||Here it’s a good number. It’s the age of a bar mitzvah.
in|||Some buildings and hotels skip it.
es|Martes 13||The unlucky day is Tuesday.
it|||In Italy, 17 is the unlucky number, not 13.
gr|Tuesday the 13th||Tuesday, not Friday, is the unlucky day.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Martes 13||“On Tuesday, don’t marry or set sail.”`],["palm","Belief","hand","An itchy palm means money","Which hand matters, and families argue about it.",8,`ba|||Right hand, money’s coming. Left hand, money’s leaving. Some families say the reverse.
us|||Scratch the left on wood to keep the money coming.
in,np,bd,pk|||One side brings money, the other spends it.
tr|||Right for money in, left for money out in many homes.
ph|||Scratch it and money comes.
lb,sy,jo,iq|||One palm receives and the other pays.
lk|||The right palm brings money for men.
cy|||An itchy palm means money is on the move.
tm,uz,tj,kg,kz|||An itchy palm is said to mean money.
ge|||Itchy palms mean money.
yor,ibo,aka,gaa,wol,hau|||Money is on the way.
cu,pr,dr,ht|||Scratch it on wood and wait for money.
gb|||An itchy palm means money is coming.
ru|||An itchy left palm means money. An itchy right one means a handshake.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi|||One palm means money coming, the other money going.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||The left hand receives, the right hand pays.`],["eyetwitch","Belief","eye","A twitching eye means news is coming","Left or right, good or bad, depends on who you ask.",8,`cn,tw|||“Left eye, money. Right eye, trouble.”
in,np|||For men the right is good, and for women the left.
bd,lk,pk|||It may warn of bad news.
kr|||A shaking eyelid hints something is coming.
vn|||The time of day changes the meaning.
tr|||One eye brings good news, the other bad.
hm|||Upper lid or lower lid changes the answer.
ph|||It may mean a visitor or news.
ba|||Right for good news, left for bad, in many families.
ir,iq|||A guest or news is on the way.
cy|||A twitching eye means you’ll see someone soon.
yor,ibo,aka,efi|||The upper lid brings good news, the lower one tears.
jm,tt,ht,gy|||One eye means joy, the other bad news.`],["talkingabout","Belief","hello","Signs that someone is talking about you","Burning ears, hiccups or a sneeze: your body gets the news first.",8,`us|||Burning ears mean gossip.
ba|||Left ear for spite, right ear for love. A dropped fork means company’s coming.
jp|||One sneeze is praise, two is criticism.
cn,tw|||Sneezing means someone misses you.
kr|||Itchy ears mean someone’s talking.
in,np,bd|||Hiccups mean someone’s thinking of you.
tr,az|||Ringing ears mean your name came up.
ph|||Bite your tongue and someone’s talking about you.
vn|||Sneezes and hot ears mean gossip.
ir|||Hiccups or a hot ear mean you’re being mentioned.
cy|||Hiccups mean someone is saying your name.
gb|Burning ears||Your ears burn when someone talks about you.
de|||Ringing in your ears means someone is talking about you.
ru|||Hiccups mean someone is remembering you.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||A hot ear means someone is saying your name.`],["sneeze","Belief","hello","Wait if someone sneezes before you leave","One sneeze before leaving the house can delay the whole trip.",8,`ir|Sabr||One sneeze says be patient. A second one clears you to go.
af|||Wait a moment before you start.
in|||Sit, drink some water and then go.
np,bd,pk|||A sneeze as you leave is a warning.
us|||“Bless you!” is said to the sneezer.
tj,uz|||People pause before doing what was planned.
az|Sabir||One sneeze means patience, so wait.
ru|Sit before the road||Everyone sits quietly for a moment before a trip.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|“Salud”||Health, money and love, for three sneezes.`],["cat","Belief","eye","A cat crossing your path means something","Some cats bring bad luck, and some bring customers.",8,`us|||A black cat is bad luck, except to those who own one.
ba|||Some drivers turn around or mark an X on the windshield.
in,np,bd,pk|||Wait for someone else to pass first.
tr|||People hold a lock of hair or say a prayer.
jp|Maneki-neko||A beckoning cat statue brings in money.
th|||Si Sawat cats and lucky cat figures bring good fortune.
ph|||A black cat means turn back.
id|||Hitting a cat with your car brings bad luck.
cy|||People joke there are more cats than people.
gb|||A black cat crossing your path is good luck in Britain.
de|||A black cat crossing from left to right is bad luck.
ru|||If a black cat crosses the road, turn back or spit three times.
it|||Black cats are bad luck, worse on a Friday.`],["mirrorladder","Belief","moon","Broken mirrors and ladders bring bad luck","Some accidents cost more than others.",8,`us|||Seven years of bad luck. Don’t walk under ladders either.
ba|||Some bury the pieces to break the spell.
in|||Broken glass or mirrors shouldn’t stay in the house.
cn|||A broken mirror stands for a broken marriage.
ph|||Cracked mirrors are thrown out quickly.
ir|||A broken dish may mean bad luck just passed you by.
tr|||Broken glass takes the evil eye with it.
gb|||Walking under a ladder and breaking a mirror both bring bad luck.
ru|||A broken mirror brings seven years of bad luck.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Seven years for a mirror, and never under a ladder.`],["purse","Belief","coin","Keep your purse off the floor","Money on the floor walks out the door.",8,`ba|||“A purse on the floor is money out the door.”|Revolt
ph|||It chases money away.
cn,tw|||Wealth will leak away.
vn|||A bag on the ground loses money.
th|||A purse is near the head, so it stays high.
in|||Money is a form of the goddess, so it’s never on the floor.
jm,ht,dr,pr,cu,tt|||A bag on the floor stays empty.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||A bag on the floor loses its money.`],["splitpole","Belief","tree","Don’t split the pole","If two friends walk on opposite sides of a post, they’ll fall out.",8,`ba|||Go back around, or say “bread and butter”.|USC Folklore Archives
us|||“Bread and butter” saves the friendship.`],["woodknock","Belief","tree","Knock on wood","You said something good out loud. Now protect it.",8,`us|||Knock twice, and cross your fingers.
ba|||Knock on wood, or say “I rebuke that”.
tr|||Pull your earlobe and knock three times.
ir|||Knock on wood or a table.
lb,sy,jo|||People say “touch wood” and knock.
in,lk,my,sg|||“Touch wood”, said in English.
ph|||Knock on real wood three times.
ge,am,az|||Knock, and pretend to spit three times.
il|||“Bli ayin hara”, without the evil eye.
es|Tocar madera||Said and done at once.
gb|Touch wood||Said out loud, with a tap on anything wooden.
de|||Knock three times on wood.
it|Tocca ferro||Italians touch iron, not wood.
ru|||Knock three times and spit over your left shoulder.
pl|Odpukać||Knock on unpainted wood.
cu,dr,pr|Toca madera||Say it, then find a table.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Tocar madera||Knock on wood that has no legs, so not a chair or table.`],["zodiac","Belief","star","The year you were born has an animal","It says something about you, your year and who you should marry.",8,`cn|Shengxiao||Your own animal year calls for red underwear.
tw|||Dragon years bring more babies.
kr|Tti||People ask your animal to guess your age.
jp|Eto||The last animal is a wild boar.
vn|||The cat takes the place of the rabbit.
mn|||Animals join with elements and colors.
bo,bt|||Animals pair with wood, fire, earth, iron and water.
th|||Pilgrims visit the temple of their birth animal.
sg,my|||Predictions fill the newspapers each new year.
kz,kg|Mushel||Every twelve-year turn is thought risky, so you give something away.
hm|||Elders count years with animals.
ph|||Chinese Filipino predictions make the evening news.
mm|||Your sign is the animal for the weekday you were born.`],["astro","Belief","star","Astrology helps choose a husband or wife","Before a wedding, someone compares charts, signs or blood types.",8,`in|Kundli||Charts are matched for points before families agree.
np,lk|||An astrologer’s yes may matter as much as the couple’s.
bd|||Some Hindu families match charts.
kr|Saju, gunghap||Birth year, month, day and hour are compared. Many also ask for your MBTI.
cn,tw|Bazi||Eight characters from the birth time are read.
jp|||Blood type is said to show your character.
vn|||Zodiac signs that clash worry parents.
th|||The day of the week you were born says a lot.
mm|Mahabote||Your weekday has an animal and a direction.
us|||“What’s your sign?” is a classic dating question.
id|Weton||Javanese families add up birth days from two calendars.
bt|||An astrologer reads a baby’s birth chart.
bo|||An astrologer is asked about marriages and funerals.`],["luckydate","Belief","star","Choosing a lucky date for big events","Weddings, moves and openings wait for the right day, or even minute.",8,`cn,tw|||An almanac lists what each day is good for.
in|Muhurat||The ceremony may start at 4:17 in the morning.
np,lk|||Astrologers set the exact time.
bt,bo|||A monk or astrologer is asked first.
mm|||Weddings avoid the months of Buddhist Lent.
th|||Number nine times are popular, such as 9:09.
kr|Son eomneun nal||Movers charge more on “days without harm”.
vn|||No weddings in the seventh lunar month.
kh,la|||Weddings pause during the rainy-season retreat.
jp|Taian||Wedding halls fill up on “great peace” days.
id,my|||Families consult an elder or calendar.
us|||Wedding dates such as 7/7 sell out.
il|||Tuesday is a favorite wedding day, since “it was good” appears twice in its creation story.
mlg|Vintana||A diviner chooses the day to build, marry or bury.
fon,yor,aka|||A diviner or calendar picks the day.
bol|Alasitas|January 24|Buy a tiny house, car or diploma from Ekeko’s market, and it may come true.`],["dream","Belief","fish","Dreams tell you what’s coming","Elders always know what it means.",8,`ba|||Dream of fish and someone’s pregnant. The phone calls start right away.|Black Youth Project
kr|||A pig means money. A birth dream, or taemong, hints at the baby.
cn|||Fish and water are signs of wealth.
vn|||People turn dreams into lottery numbers.
th|||A dream of a snake means you’ll meet your match.
ph|||Losing a tooth in a dream warns of a death.
kh,la,hm|||Dreams may be visits from ancestors or spirits.
id|||Dreams of snakes hint at marriage.
tr,ir,pk,iq,sa|||A good dream is shared only with someone you trust.
in,bd,np|||Dreams near dawn are said to come true.
mn|||Tell a bad dream to running water.
qa,bh,kw,om,ae,ye|||A good dream is told only to someone you trust.
tl|||The dead may visit in dreams to ask for something.
cy|||People ask an older aunt what a dream meant.
tm,uz,tj,kg,kz|||Elders say to tell only the good ones.
bt|||A lama may be asked what it meant.
bo|||Some families ask a lama about a strong one.
ps,lb,jo,sy|||Tell a good dream only to someone who loves you.
ge|||Mother asks what you saw before you leave.
az|||Whisper a bad dream to running water.
mm|||Dreams are read for lucky numbers.
jm,tt,bb,bs,gy,gd,ag|||Dream of fish and somebody’s pregnant. Dream of a wedding and expect a funeral.
ht,cu,pr,dr,cw,aw|||A dream can give you a lottery number.
eg|||Dream books are still sold on the street.
ru|||Dreams from Thursday night to Friday morning come true.
it|La smorfia||In Naples, every dream image has a number to play in the lottery.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Elders are asked what a dream about the dead means.
et,er,so,dj|||Dreams are told to an elder in the morning.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||A visit from an ancestor in a dream is taken seriously.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Dreaming of teeth means a death, and someone always knows the lottery number.`],["wish","Custom","star","Ways to make a wish","Candles, coins, stars, trees and eyelashes all take requests.",8,`us|||Birthday candles, first stars, wishbones and fountains.
ba|||Hit the knuckles on a lucky penny, heads up only.
jp|Ema, tanzaku||Wishes go on wooden plaques and bamboo branches.
cn,tw|||Names and hopes are written on lanterns and ribbons.
kr|||Small stones are stacked on paths to temples.
tr,az|||Cloth strips are tied to a wishing tree.
am,ge|||A piece of cloth is tied near a chapel or spring.
kz,kg,uz,tm|||Rags flutter on trees near holy places.
mn|||Blue silk scarves are tied to trees and stone piles.
ir|||Green grass is knotted on the 13th day of Nowruz (the New Year on the first day of spring).
in|||Threads are tied at shrines and untied when wishes come true.
pk,bd|||Threads and locks hang at Sufi shrines.
il|||Notes are tucked into the Western Wall.
cy|||Ribbons hang on trees near old chapels.
th|||Promise an offering, then come back and pay it.
es|||Wishes float on a paper lantern or a dandelion.`],["amulet","Belief","knot","Charms that protect you","A small thing, close to the skin, keeps trouble away.",8,`th|Phra khrueang||Tiny Buddha images are worn and collected.
jp|Omamori||Shrine charms for exams, safe driving and love.
kr|Bujeok||Yellow paper with red writing.
cn|||Jade is said to guard the wearer.
tw|||Folded charms from temples hang in cars.
ph|Anting-anting||Amulets said to give strength or stop harm.
id|Jimat||Daggers, stones or written charms.
my,bn|Azimat||Written verses kept in a pouch.
in|Taveez, raksha||Lockets with prayers, or an iron ring.
pk,bd,af|Taweez||Verses sewn in leather.
tr|Muska||A triangle holding a prayer.
ir,iq,sy|||Prayers kept in small silver cases.
uz,tj,tm|Tumar||Triangular pendants sewn to clothes.
hm|||Silver locks and necklaces keep the soul in place.
bo,bt,np,mn|||Amulet boxes and blessed cords.
il|Hamsa||A charm shaped like an open hand, often with an eye in the palm. It’s hung at home or worn as a necklace to keep bad luck away.
ps|Khamsa||A charm shaped like an open hand, often blue. It’s worn as a necklace or hung at home to keep bad luck away.
kh,la|||Blessed strings, tiger teeth and sacred tattoos.
ge,am|||A cross, worn from baptism.
lk|Yantra, suraya||Metal cases with blessed writing.
us|||A rabbit’s foot, horseshoe or lucky socks.
ba|||A mojo hand, dime anklet or a piece of red flannel in older Southern tradition.
mv|Fanditha||Written charms are asked for health, love and safe fishing.
cy|||Crosses and blue beads are pinned on babies.
lb,jo|||A blue bead is pinned near the baby’s heart.
az|||Blue beads and wild rue.
mm|||Tattoos and small charms guard the wearer.
wol,mdk,ful,bam,hau,ser|Gris-gris||Verses or herbs are sewn into leather.
tem,men,fon,kon,ewe|||Small bundles of medicine are worn or hung.
yor|||Beads and charms from a diviner.
jm,gy,tt|Guard||Beads, a ring or a Bible under the pillow.
ht|||A small packet wrapped in cloth and ribbon.
mx|Ojo de venado||A deer’s-eye seed for babies.
gt,hn,sv,ni,co,ve,ec,pe,bol,pa,cr|||Red bracelets, holy medals or a seed on a cord.
ar,uy,py,cl|||A red ribbon on the crib, the car or the wrist.
pt|Figa||A fist charm against envy.
br|Figa||A wooden fist charm hung for protection.
ua|Motanka||A faceless rag doll that protects the home.
cu,dr,pr|Azabache||A small black stone, often shaped like a fist.
et,er,so,dj|||A cross, a verse or a leather pouch is worn at the neck.`],["smoke","Custom","fire","Smoke clears out bad energy","Wave it around the person, the baby or the whole house.",8,`ir|Esfand||Wild rue seeds pop on hot coals.
af|Spand||Children carry smoking tins through the street for coins.
tj|Hazorispand||Used after illness or a bad day.
uz|Isiriq||Vendors walk the bazaars with smoke.
tm|Yuzarlik||Bunches hang in homes, cars and shops.
az,tr|Üzərlik||Burned when someone feels envied.
pk,in|||Chilies, mustard seeds or salt are circled and burned.
bd,np|Dhup||Evening incense is carried through the rooms.
kz,kg|Adyraspan, archa||Wild rue or juniper cleans the home.
mn,bo,bt|||Juniper smoke is offered at dawn.
sa,ae,om,ye,kw,qa,bh|Bakhoor||Scented wood perfumes guests and clothes.
iq,sy|||Incense is circled over a child’s head.
kr,cn|||Mugwort is burned or hung for health.
am,ge,cy|||Church incense is carried through the house.
us|||Many Native nations smudge with sage, cedar or sweetgrass.
ba|||Some families burn sage or pray and anoint doors with oil.
hm|||A shaman’s incense opens the way to spirits.
mv|||Scented smoke freshens clothes and rooms.
tl|||Incense and fire smoke are part of blessings.
ps|||Incense is passed over guests and newborns.
lb|||Incense is used in church and at home.
sd|Dukhan||Brides sit over scented wood smoke before the wedding.
so|Uunsi||Scented smoke for clothes, hair and home after dinner.
mx|Copal||Resin smoke opens ceremonies and welcomes the dead.
gt|Pom||Copal (tree resin incense) rises at the church steps in Chichicastenango.
hn,sv,ni,cr,pa,co,ve,ec,pe|||Herbs or incense clear a house with heavy air.
au|Smoking ceremony||Aboriginal elders burn native plants to cleanse and welcome.
et,er,dj|||Frankincense burns with coffee and prayer.`],["moonpoint","Belief","moon","Don’t point at the moon","It might come down and cut your ear.",8,`cn,tw|||Wake up with a cut behind your ear? You pointed.
hm|||The moon will slice your ear.
vn,kh,la|||Children are warned to bow or say sorry.
id|||Pointing at a rainbow may cost you a finger.
th|||Point at a rainbow and your finger may fall off.`],["eclipse","Belief","moon","Beliefs about eclipses","When the sky goes dark, people make noise or stay inside.",8,`cn|||A heavenly dog bites the sun or moon.
kr|||Fire dogs try to bring back the light.
vn|||A frog, or a bear, swallows the moon.
th,la,kh|Rahu||A demon swallows the moon, so people make noise.
in|||No cooking or eating, and pregnant women stay in.
np,lk|||People fast, then bathe after it ends.
bd,pk|||Pregnant women avoid knives and scissors.
id|Batara Kala||People once beat rice mortars to scare the giant.
ph|Bakunawa||A sea serpent eats the moon, so bang the pots.
mn|||A noisy crowd scares off the sky beast.
tr,iq|||People fired guns or beat drums in the past.
am|||Dragons were said to block the light.
mx|||Pregnant women wear a safety pin or red underwear.`],["houseluck","Belief","house","Where things go in the house affects your luck","Doors, mirrors, stairs and water should let luck in and keep it there.",8,`cn|Feng shui||Feet shouldn’t point at the door.
tw,sg|||Some home buyers hire a feng shui master (an expert in arranging a space for good luck) to check a place before they buy it.
my|||Many new homes are planned with it in mind.
kr|Pungsu||Mountains behind and water in front is best.
vn|Phong thủy||Direction depends on your birth year.
jp|Kaso||The northeast is the demon’s gate.
in|Vastu||The kitchen goes southeast, and prayer goes northeast.
np,lk|||Vastu rules (traditional building rules) shape many homes.
ph|||Stairs shouldn’t end on a multiple of three: oro, plata, mata.
th|||Never sleep with your head to the west.
id|||Balinese homes follow mountain and sea directions.
mm|||Sleep with your head to the east or south.
tsn|Diaolou||Families who worked abroad sent money home to build tall, fortified houses.`],["northhead","Belief","house","Don’t sleep with your head to the north","That’s how the dead are laid.",8,`jp|||The Buddha lay with his head to the north.
in|||It’s said to steal sleep and health.
kr|||The north is for the dead.
np,lk,bd|||South or east is better.
tw,cn|||Feet toward the door is the bigger problem.`],["ghostlady","Belief","mask","The ghost of a woman in white","Nearly every country has her. Nobody wants to give her a ride.",8,`ph|White Lady||Balete Drive in Quezon City is her street.
id|Kuntilanak||Her laugh is loud when she’s far, soft when she’s near.
my,sg|Pontianak||The smell of frangipani (a sweet-smelling flower) gives her away.
th|Mae Nak||She waited for her husband even after death.
jp|Yurei||Long black hair and a white robe.
kr|Cheonyeo gwisin||A maiden who died before marriage.
cn,tw|||Wronged women return in white or red.
in|Churel||Look at her feet. They point backward.
pk|Pichal peri||A spirit woman whose feet point backward.
bd|Petni, shakchunni||She waits in trees.
kh|Ap||A floating head glows at night.
la|Phi Kasu||A floating head hunts after dark.
vn|Ma||Children are warned about the river and banana trees.
us|||A hitchhiker who vanishes from the back seat.
ba|||Haints and boo hags ride you while you sleep.
tt,gd,lc|La Diablesse||She hides one cow foot under a long dress.
dm,mq,gp|Ladjablès||She leads men off the path at night.
jm|White Witch of Rose Hall||The most famous ghost story on the island.
pr,dr|||The Ciguapa of Dominican tales has long hair and backward feet.
bz|Xtabai||She waits under the ceiba tree (a giant sacred tree).
cu,ht|||A woman in white on an empty road.
gar|Agayuma||She takes the shape of someone you love.
mx|La Llorona||She weeps by the river for her children.
gt|La Siguanaba||A beautiful woman with the face of a horse.
hn|La Sucia||She waits at the creek at night.
sv|La Siguanaba||She laughs, and her face turns into a horse’s.
ni|La Cegua||She appears to unfaithful men on dark roads.
cr|La Segua, La Llorona||Told to anyone riding home late.
pa|La Tulivieja||She searches the riverbanks for her child.
co|La Patasola||One leg, and no mercy for men in the forest.
ve|La Sayona||She visits unfaithful husbands.
gb|White ladies||Castles and manor houses each have their own lady in white.
ie|The banshee||Her wail at night warns that someone in the family will die.
de|The White Lady||She appears in castles before a death in the family.
cz|Bílá paní||A white lady haunts castles like Český Krumlov.
pt|Moura encantada||Enchanted Moorish maidens guard treasure at springs.
br|Loira do banheiro||The blonde in the bathroom, a ghost story every school knows.
ws|Saumaiafe||A beautiful spirit woman who appears to men at night.`],["sleepparalysis","Belief","eye","A spirit sits on your chest while you sleep","You wake up and can’t move. Many cultures have a name for who’s there.",8,`jp|Kanashibari||Bound by metal.
kr|Gawi nullim||Literally “pressed by scissors”: being pinned down in your sleep.
cn,tw|Gui ya shen||“Ghost pressing on the body.”
vn|Bóng đè||Pressed by a shadow.
th|Phi am||A widow ghost.
la|Phi am||A spirit sits on the sleeper.
hm|Dab tsog||A pressing spirit that comes at night.
kh|Khmaoch sangkat||The ghost pushes you down.
ph|Bangungot||Bite your thumb or wiggle a toe to wake up.
id|Ketindihan||Someone is lying on you.
bd|Boba||The spirit that makes you speechless.
tr|Karabasan||A spirit-like creature from Turkish folk tradition.|Transcultural Psychiatry, 2020
ir|Bakhtak||If you grab its nose, it must tell you where treasure is.
pk|||Recite a prayer before sleeping.
us|||An old hag, in southern stories.
ba|||“The witch is riding you.”
gb|The Old Hag||A hag sits on your chest at night.
ca|The Old Hag||In Newfoundland, being “hagged” means waking up unable to move.
de|The Mahr||A spirit that sits on sleepers, the source of the word “nightmare”.
pl|Zmora||A spirit that chokes sleepers at night.
gr|Vrachnas||A demon that sits on the sleeper’s chest.
br|Pisadeira||A tall woman who steps on the chests of people who go to bed on a full stomach.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi|||An old woman sheds her skin and sits on your chest.`],["babysees","Belief","baby","Babies can see spirits","A baby laughs at an empty corner, and the adults go quiet.",8,`hm|||A fright may shake a child’s soul loose, so it’s called back.
ph|Usog||A stranger’s greeting may make a baby ill.
cn,tw|Shou jing||A scared child is taken for a soul-calming rite (a small ceremony).
vn|||Babies may be carried with garlic or a knife for safety.
th,la|||Baby powder or soot on the forehead confuses spirits.
ba|||A child born with a veil, or caul, can see spirits.
in,bd|||A black thread or bit of iron guards the crib.
mn|||Soot is drawn on the nose at night so spirits see a rabbit.
id,my|||Babies laughing alone are playing with spirit siblings.
us|||A caul was once kept by sailors for luck.
tj|||Family keep watch over a baby’s first weeks.
jm|||A baby who smiles at nothing is seeing a duppy (a ghost).
tt,gy,bb,gd,ag,ht|||Babies and dogs see spirits.`],["doorguard","Custom","door","Something by the front door keeps harm out","A sign, a color or a face tells trouble to keep walking.",9,`cn|Menshen||Paper generals stand on each door.
tw|||Door gods are painted on temple doors.
jp|||Lion dogs, rope and, in Okinawa, shisa (lion-dog guardians) on the roof.
kr|||Poems for spring are pasted on gates, and salted fish with thread hangs inside.
il|Mezuzah||A scroll in a case is touched on the way in.
ps,ir,iq,sy,lb,jo,ye|||Verses, hands or beads sit over the entrance.
vn|||A small mirror hangs above the door.
in|Toran||Mango leaves, or a lemon with seven green chilies.
np|||Pictures of snake gods are pasted up at Nag Panchami (a snake festival).
lk|||Demon masks face the street.
bt|||Bold painted symbols on walls keep gossip and evil away.
bo|||Yak horns, scripture and painted signs sit over doors.
th,la,kh|||Cloths with sacred drawings hang over the entrance.
mm|||Branches of thabyay (a sacred tree) leaves bring victory and safety.
ph|||Palms blessed on Palm Sunday stay on the door all year.
tr,az|||A horseshoe or blue bead hangs outside.
kz,kg,uz,tm|||Wild rue, chili peppers or horns hang at the door.
us|||A horseshoe, points up, so luck won’t run out.
ba|Haint blue||In the Lowcountry, many Gullah Geechee families painted porch ceilings blue to keep spirits out.|Historic New England
hm|||Woven bamboo stars and bracelets mark a home under protection.
tj|||Wild rue hangs above the door.
mn|||Blue scarves and horseshoes hang inside the door.
mlg|||Northeast is the ancestors’ corner.
jm,gy,tt|||A horseshoe, or salt by the door, stops the old higue (a blood-sucking witch).
kon,fon,ewe|||A figure or buried bundle protects the gate.
cu,pr|||Eleguá (the spirit of the crossroads), a saint or a bundle of herbs.
ma|Khamsa||A hand on the door turns back envy.
tn|||Fish and hands are painted on blue doors.
ok|Shīsā||A pair of lion-dogs on the roof or gate: one mouth open, one closed.
ie|Brigid’s cross|February 1|A cross woven from rushes is hung over the door.
gb|A horseshoe||Hung points up, so the luck doesn’t run out.`],["bottletree","Custom","tree","Bottles hung in a tree catch bad spirits","Light draws them in, and morning sun finishes them off.",9,`ba|||Blue glass bottles on branches trap wandering spirits. It’s a Gullah tradition with African roots.|Beaufort.com
us|||Southern gardens picked up the look.
jm|||Bottles and bright objects are hung to keep duppies (ghosts) off.
tt,ag,bs|||A blue bottle in the garden guards crops from thieves and bad eyes.
kon|||Shining objects on graves and trees hold spirits, a likely root of the custom.`],["newhome","Custom","house","A ceremony for moving into a new home","Bread, rice, milk or a kettle goes in before the couch.",9,`in|Griha pravesh||Milk boils over, and a cow or coconut may bless the steps.
lk|||Milk is boiled until it spills in a new clay pot.
np|||Priests, fire and a feast open the house.
us|||Bread, salt and a casserole from the neighbors.
il|Hanukkat habayit||Bread, salt and a mezuzah (a small scroll case on the doorframe).
ps,qa,bh,kw,om,ye,lb|||Verses are recited and a meal is served to neighbors.
ba|||Pray over each room, and leave the old broom behind.
cn,tw|||A full rice bin and lights in every room.
sg,my|||Roll a pineapple and turn on the taps.
kr|Jipdeuri||Guests bring tissue and detergent so luck unrolls and bubbles.
jp|||Hand soba noodles or towels to the neighbors.
vn|||A stove or a lit coal goes in first.
ph|||Rice, salt and coins go first, and coins are scattered in the living room.
id|Selamatan||Neighbors pray and share a meal.
th|Khuen ban mai||Monks chant and tie thread around the house.
kh,la,mm|||Monks bless the home before the first night.
tr,az|||A mirror, Quran and bread or sugar go in first.
ir,af|||A mirror, water and a holy book go in first.
am,ge|||Bread, salt and wine, and a priest’s blessing.
kz,kg,uz|||The eldest steps in first, and a feast follows.
sa,ae,iq,jo,sy|||An animal may be slaughtered and the meat shared.
mn|||A new ger is blessed with milk, poems and scarves.
mv|||A prayer is read before the first night.
tl|||A priest blesses the house and relatives share a meal.
cy|||A priest blesses the rooms with holy water.
tm|||A meal and a prayer welcome the family in.
bn|Doa selamat||Neighbors pray and eat together.
bt|||Monks bless a house, and families repeat a blessing each year.
bo|||Monks bless the rooms, and flags go up.
de|Bread and salt||Given to new neighbors so they never go without.
pl|Bread and salt||Newlyweds and guests are greeted with bread and salt.
ua|Bread and salt||Round korovai bread and salt welcome guests.
ru|Bread and salt||Guests and newlyweds are greeted with bread and salt.
by,md,sk|Bread and salt||Guests are welcomed with bread and salt.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Prayers and shared food come before moving in.
eg,ly,tn,dz,ma,mr,eh,sd|||Salt, milk or a sacrifice before moving in, then a meal.`],["kitchengod","Belief","pot","A god lives in the kitchen","He sees everything, so he gets something sweet before he reports.",9,`cn|Zao Jun||Honey on his lips keeps the report sweet.
tw|Zao Jun||He goes up a week before the new year and returns on the fourth day.
vn|Ông Táo||Carp are set free so he can ride to heaven.
kr|Jowangsin||A bowl of fresh water was set by the stove.
jp|Kojin||A guardian of the hearth.
sg,my|||Sticky candy is offered.
mn,kz|||Fire is never stepped over, poked with a knife or given trash.
id|||Offerings are set on the stove in Balinese homes.
in,np|||The kitchen is kept pure, and the first bread goes to a cow or the fire.`],["spirithouse","Custom","house","A small house outside for the spirits","Give them a nice one, and they won’t move into yours.",9,`th|San phra phum||A tiny temple gets flowers, incense and red Fanta.
la|Ho phi||Rice and flowers are offered at small shrines.
kh|||Golden shrines stand in front of homes and shops.
mm|||A coconut with a red cloth hangs for the house spirit.
vn|||A small shrine on the ground serves the earth god.
jp|Inari||Little shrines with fox statues sit among houses.
id|||Balinese gates and corners have their own shrines.
ph|||Small shrines of saints stand in gardens.
my,sg|Datuk Kong||Red roadside shrines honor local guardian spirits.
tw|Tudigong||The earth god has a shrine in every neighborhood.
thu|||Many Thai restaurants keep one by the door.`],["excuseme","Belief","hello","Ask the spirits for permission before you pass","Forest, old tree or dark corner, just say excuse me.",9,`ph|Tabi-tabi po||“Excuse me, passing through.”
id|Permisi||Say it at old trees, rivers and empty houses.
my,bn|||Ask leave from the grandparent of the land before going into the woods.
th,la|||Ask before camping or stopping in the woods.
tw|||Knock on the hotel room door before going in.
sg|||Knock first, and leave a light on.
mm,kh|||Hunters and farmers ask the local spirit.
jp|||Bow at the gate before you walk into a shrine.
ye,om,iq,sa|||Say God’s name before pouring hot water outside, so you won’t hurt a jinn (unseen spirits in Islamic belief).
hm|||Call the children by name when leaving the woods, so no soul stays behind.
mv|||People are careful at old trees and empty beaches at dusk.
tl|||People ask leave before entering a sacred place.
bt|||Peaks, lakes and cliffs have their own deities.
bo|||Mountains, springs and trees have owners you can’t see.
gu|Taotaomo’na||Ask the ancestor spirits’ permission before entering the jungle.`],["jinn","Belief","fire","Jinn, unseen beings who live beside us","Made of fire, they marry, eat and can be good or bad.",9,`sa,ae,qa,kw,bh,om,ye|Jinn||Empty wells, ruins and deserts are theirs.
iq,sy,lb,jo,ps|Jinn||Old houses may have a tenant.
ir|Jenn||Bathhouses were a favorite spot in stories.
af,pk,bd|Jinn||Trees and empty roads at dusk are avoided.
tr,az|Cin||People call them “the three-letter ones” to avoid the name.
id,my,bn|Jin||A healer may be called to make peace.
mv|Dhevi, jinni||Stories tell of spirits from the sea.
uz,tj,kz,kg,tm|||Spirits are blamed for sudden illness.
so|||Prayer and incense keep them away.
dj|||Salt lakes and empty places belong to them.
eg,ly,tn,dz,ma,mr,eh,sd|||Say “bismillah” before pouring hot water down a drain.`],["littlefolk","Belief","hat","Small spirits that play tricks and hide things","They live under the floor, in the woods or on your roof.",9,`ph|Duwende||Don’t throw water out at night without warning them.
id|Tuyul||A small bald child who steals money for its owner.
my|Toyol||Scatter beans to keep it busy.
kr|Dokkaebi||Goblins with clubs who love wrestling and jokes.
jp|Zashiki-warashi||A child spirit that brings luck to a house.
th|Kuman thong||A golden boy figure is given toys and red soda.
us|||Gremlins and leprechauns take the blame.
tw|||Mischievous mountain spirits lead hikers astray.
la,kh|||Little spirits play with people’s belongings.
za,sz,zw,ls|Tokoloshe||Raise your bed on bricks so he can’t reach you.
mx|Chaneques, duendes||They hide your keys and guard the woods.
gt|El Sombrerón||A tiny man in a big hat who braids girls’ hair.
hn|El Duende||He likes girls with long hair.
sv|El Cipitío||A boy with backward feet who eats ashes.
ni|Duendes||They leave gifts, then take children away.
py|Pombero||Leave him tobacco and honey, and he’ll leave you alone.
cl|El Trauco||A forest dwarf from Chiloé.
ie|The fairies||Fairy forts are left alone, and some roads were built around them.
is|Huldufólk||Hidden people live in the rocks, and some roads bend around them.
gb|Brownies and pixies||Brownies do the chores at night if you leave out cream. Pixies lead travelers astray in Cornwall and Devon.
de|Heinzelmännchen||Little house spirits in Cologne did all the work at night, until someone spied on them.
dk|Nisse||A small farm spirit in a red cap. Leave him rice porridge at Christmas, or he plays tricks.
no|Nisse||A farm gnome who expects his Christmas porridge, with butter on top.
se|Tomte||A little old man guards the farm, as long as you treat him well.
ru|Domovoi||A house spirit lives behind the stove. Families invite him along when they move.
ua|Domovyk||A house spirit, kept happy with a bit of food.
by|Damavik||A house spirit who guards the family.
pl|Skrzat||A little house spirit that brings luck or mischief.
lt|Kaukai||Tiny spirits that bring wealth to the house.
it|Munaciello||In Naples, a little monk spirit hides things or leaves coins.
fr|Lutins||Mischievous imps that braid horses’ manes at night.
br|Saci||A one-legged boy in a red cap who hides things and tangles horses’ manes.
nz|Patupaiarehe||Pale fairy people of the forest who play flutes and lure people away.`],["water","Belief","water","Water spirits that pull people under","A story that keeps children out of rivers.",9,`jp|Kappa||It loves cucumbers and sumo.
cn,tw|Shui gui||A drowned ghost looks for a replacement.
kr|Mul gwisin||A water ghost grabs swimmers.
th,la|Phaya Naga||A great serpent lives in the Mekong.
kh|Naga||The people are said to come from a naga princess.
vn|Ma da||Never swim alone at noon.
ph|Siyokoy, sirena||Mermen and mermaids guard the deep.
id|Nyi Roro Kidul||The Queen of the South Sea dislikes green clothes.
in,np,lk|Naga||Serpents guard water and treasure.
bd|||River spirits ask for fish.
ba|Mami Wata, Simbi||Water spirits from West and Central Africa live on in Gullah and Louisiana stories.
tl|||The crocodile is called grandfather, and the island is its body.
hm|Zaj||The dragon rules lakes and rivers.
ewe,ibo,efi|Mami Wata||A beautiful water spirit who gives wealth and takes it back.
yor|Yemọja, Ọ̀ṣun||Osun’s festival in August brings people to her river.
wol|Mame Coumba Bang||The spirit of Saint-Louis is given milk and cakes.
kon|Simbi||Spirits of springs and pools.
mbu|Kianda||Luanda’s fishermen feed the sea spirit.
gaa,fon,aka|||No fishing on the day that belongs to the sea, or to the river god.
jm|River Mumma||She guards the deep pool and a golden table.
ht|Lasirèn||A mermaid who can take you under and send you back wise.
tt|Mama D’Leau||Half woman, half snake, she protects the river.
gy|Fairmaid||She combs her hair on the riverbank.
sr|Watramama||The rivers have their own mothers.
cu|Yemayá||Blue, white and the sea at Regla.
dm,lc,gd,mq,gp|Maman Dlo||Don’t take her comb.
bz,gar|||Old stories warn about river spirits.
et|||Lake and river spirits are treated with care.
uy|Iemanjá|February 2|Boats with candles and melon go out to sea.
ru|Rusalka||Drowned maidens who lure young men into rivers.
ua|Rusalka||Water nymphs who come out during Rusalka Week in early summer.
by|Rusalka||Water maidens who tickle swimmers until they drown.
cz|Vodník||A green water goblin keeps drowned souls under teacups.
sk|Vodník||A water goblin in a dripping coat waits by ponds.
pl|Topielec||A drowner spirit lurks in lakes.
de|Lorelei||A siren on a Rhine cliff whose song sinks boats.
gb|Jenny Greenteeth||A river hag who grabs children who get too close to the edge.
no|Nøkken||A shape-shifting water spirit who plays the fiddle.
se|Näcken||He plays the violin in streams and lures people in.
lt|Jūratė||The goddess of the Baltic Sea, whose amber palace was smashed by thunder.
au|Bunyip||A creature said to live in swamps and billabongs.
nz|Taniwha||Powerful beings in rivers and seas. Some protect, some harm.
br|Iara||A river mermaid who drowns men in the Amazon.
ca|Ogopogo||A lake monster said to live in Okanagan Lake.
fj|Dakuwaqa||A shark god who guards the reefs.
dk|Nøkken||A water spirit who drags people under.`],["dragon","Belief","star","Dragons bring rain and good luck","They don’t burn villages. They water the fields.",9,`cn|||The sign of emperors, rivers and power.
tw|||Carved on every temple roof.
vn|||People are said to descend from a dragon and a fairy.
kr|||A carp that climbs the falls becomes one.
jp|||Sea gods and shrine guardians.
bt|Druk||“Thunder Dragon” is the country’s own name, and it’s on the flag.
bo|||Thunder is said to be a dragon’s voice in the clouds.
hm|||Stitched and cast in silver for protection.
id|||Carved on kris blades and temple steps.
sg,my|||Dragon year babies are thought lucky.
pl|The Wawel Dragon||Kraków’s dragon was tricked into eating a sheep stuffed with sulfur.
gb|Y Ddraig Goch||The red dragon on the Welsh flag.
si|The Ljubljana dragon||The city’s guardian, on its bridge and its coat of arms.`],["meetsoul","Custom","egg","A lost soul can be called home","Fear, sickness or a long trip can loosen it.",9,`hm|Hu plig||An egg, chicken and incense call the soul back through the door.|St. Olaf College Hmong project
la|Su khwan||Thirty-two souls are tied in with string.
th|Tham khwan||Done for babies, monks, patients and even new cars.
kh|Hau pralung||Nineteen souls are called.
cn,tw|||Parents call a child’s name and wave their shirt.
vn|||Three souls and seven or nine spirits make up a person.
mm|Leippya||The soul is a butterfly that travels in dreams.
ph|Kaluluwa, kuyog||Call the person’s name at the place they were scared.
id|Semangat||Rice is scattered to call back strength.
mn|||A lama or shaman calls the soul by name.
kr|||A shaman calls back a soul lost at sea.
kg,kz|Kut||A healer returns the life force to a frightened child.
bt|||A rite (a small ceremony) calls the life force back after illness.
bo|||A ceremony calls back a lost life force.`],["shaman","Belief","drum","Healers who talk to the spirits","Many say they were chosen, often after an illness.",9,`kr|Mudang||She dances in bright robes at a gut ritual.
mn|Böö, udgan||The drum is the horse that carries the spirit.
hm|Txiv neeb||A bench becomes a horse to the spirit world.
jp|Itako, yuta||Blind mediums in the north and priestesses in Okinawa.
tw|Tangki||A god speaks through a medium at temples.
sg,my|Tangki, bomoh||Mediums and healers are asked for help.
id|Dukun||Healer, matchmaker and advisor.
ph|Babaylan, albularyo||Once community leaders, often women.
np|Jhankri||The drum, beads and porcupine quills mark the healer.
kz,kg|Baqsy, bakshy||Healing with music, prayer and fire.
in|Theyyam and others||In Kerala, a dancer becomes a god for a night.
mm|Nat kadaw||Spirit spouses dance at nat festivals.
th,la|||Mediums give advice for new ventures.
bo|||The state oracle enters a trance.
tl|Matan-dook||A seer finds the cause of illness.
ba|||Rootworkers, conjure women and praying mothers.
mv|Fanditha healer||Someone learned in verses and charms is asked for help.
bn|||Some still visit a traditional healer.
bt|Pawo and pamo||Village healers speak for local spirits.
mlg|Tromba||Spirits of old kings speak through someone.
yor,fon,ewe,aka,ht,cu|||Spirits “ride” a person during the drumming.
zw|Bira||Mbira (a thumb piano) music calls the ancestors through the night.
za|Sangoma||Healers throw bones and speak with ancestors.
sz|Sangoma||Healers train for years.
mx|Curandera||Herbs, prayer and an egg for a cleansing.
ec|Limpia||Herbs, an egg and a puff of smoke clear bad air.
bol|Yatiri||Coca leaves are read.
cl|Machi||Mapuche healers drum before a carved step pole.
gt,hn,sv,ni,cr,pa,co,ve,pe|Curandero||A healer cures fright with herbs and prayer.
ok|Yuta||Spirit mediums, most of them women, help families talk to their ancestors.
hmu|Txiv neeb||Some hospitals let shamans visit patients.`],["floorlife","Custom","house","Sitting, eating and sleeping on the floor","Eat, sleep, study and nap on the same warm floor.",9,`kr|Ondol||Heat runs under the floor.
jp|Tatami, kotatsu||Straw mats, futons and a heated table.
af,tj|Toshak||Cushions line the walls.
ir|||Meals are spread on a cloth called a sofreh.
in,bd,np,lk|||Family meals on mats, legs crossed.
th,la,kh,mm|||Mats are rolled out for guests and meals.
mn,kz,kg|||The place across from the door is for honored guests.
sa,ae,qa,kw,om,ye,bh|Majlis||Cushioned rooms for talk, coffee and news.
id,my,ph|||Reed mats and shared rooms when family visits.
vn|||A bamboo bed serves as sofa, table and bed.
uz,tm|||Quilts are stacked to show a ready home.
mv|Joali||People talk in rope seats and swings outside the house.
bn|||Guests sit on mats for prayers and feasts.
dbe|Kang||Families once ate and slept on a heated brick bed.`],["reuse","Custom","pot","Saving and reusing everything","Bags in bags. Jars with no label. Cookie tins full of thread.",9,`aa|||The cookie tin holds sewing supplies, the dishwasher is a drying rack, and plastic bags live inside another bag.
ba|||Grease in the coffee can, bags under the sink and Cool Whip bowls in the fridge.
ph|||Ice cream tubs hold frozen fish.
in,pk,bd,np,lk|||Old saris turn into quilts, curtains and rags.
jp|Mottainai||“What a waste” is a way of life.
cn,vn,kr,tw|||Bags, boxes and ribbons are saved for next time.
us|||Coffee cans and butter tubs remember the Depression.
ir,tr,am|||Glass jars wait for jam season.
bh,qa,kw,om,ye|||Extra food goes to a neighbor, a worker or the birds.
mv|||Coconut palms give food, rope, roofs and brooms.
tl|||Palm leaves become mats, baskets and roofs.
cy|||Glass jars are filled with olives and sweets.
il|||Wire cages on the sidewalk collect empty bottles. Street shelves hold free books: take one, leave one.
ps|||Old dresses give their embroidery to new ones.
lb|||Yogurt tubs hold everything but yogurt.
ge|||Every balcony has jars and grapevines.
ki|||The coconut tree gives food, drink, rope, mats and roofs.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Tins, tires and wire become lamps, sandals and toys.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Tins, cloth and rubber get a second life.`],["harvest","Custom","flower","A harvest feast to give thanks","The work is done, the pantry is full, and everybody eats.",10,`kr|Chuseok|September or October|Songpyeon (half-moon rice cakes), bows to ancestors and traffic jams to hometowns.
in|Pongal, Onam, Makar Sankranti|January, and August or September|Rice boils over in new pots, and cows are dressed up.
lk|Thai Pongal|January|Tamil families cook sweet rice at sunrise.
us|Thanksgiving|Fourth Thursday of November|Turkey, football, travel and saying what you’re thankful for.
ba|Kwanzaa|December 26 to January 1|“First fruits” celebrations in Africa inspired it.
jp|Niiname-sai|November|New rice is offered, and shrines hold autumn festivals.
ph|Pahiyas|May 15|Houses in Lucban are covered in rice wafers and vegetables.
my|Gawai, Kaamatan|May and June|Dayak and Kadazan-Dusun people give thanks for rice.
id|||Many islands hold rice feasts, such as Bali’s and Sunda’s Seren Taun.
tw|||Amis, Bunun and other Indigenous peoples hold harvest festivals in summer.
bd|Nabanna|November|New rice becomes cakes and pudding.
np|||New rice is tasted before Dashain (Nepal’s biggest Hindu festival) and at Yomari Punhi (a rice harvest festival).
hm|Noj peb caug|November or December|The new year comes after the rice is in.
il|Sukkot|September or October|Families eat in huts with leafy roofs.
ps|Olive harvest|October|Whole families go out to pick olives together, then share the first fresh oil.
tl|Sau batar||The first corn is blessed and eaten together.
ir|Mehregan|October|A festival of friendship and autumn.
tj,uz,tm|||Melon, cotton and wheat days fill the fall.
ge|Rtveli|September and October|Grapes are picked and wine goes into clay jars.
am||August|Grapes are blessed in church before anyone eats them.
pk|Baisakhi|April|Wheat harvest fairs fill Punjab.
bt|Thrue Bab|September|A blessed rainy day marks the end of the monsoon.
ibo|Iri ji|August|No one eats new yam before the elder offers it.
aka|Odwira||New yams, cleansing and a royal parade.
gaa|Homowo|August|“Hooting at hunger”, with kpokpoi (a festive corn dish) sprinkled for the ancestors.
ewe|||Yam festivals reunite families.
yor,efi,fon,til,tik|||New yam or corn is blessed first.
men,tem,bal,kro|||New rice is cooked for the ancestors.
bb|Crop Over||The last canes once came in on a decorated cart.
gar|Cassava bread||Grated, squeezed and baked together.
vi,ag|||Fairs show off yams, fruit and livestock.
et|Irreecha|September or October|Oromo crowds thank God at the lake with fresh grass.
sz|Incwala|December or January|The king tastes the first fruits.
ci|Yam festival||Akan and Baoulé families bless the first yams.
gt|||Maya communities bless seeds before planting.
ec|Inti Raymi|June|Dancers circle the square for the sun and the corn.
pe|Inti Raymi|June 24|Cusco welcomes the sun in Quechua.
bol|Willkakuti|June 21|Hands rise to the first sun of the Aymara new year.
cl|We Tripantu|June 24|The Mapuche new year begins at the river.
hw|Makahiki|About October to February|A season honoring Lono, god of rain and harvest, with tribute, games and a pause from war.
de|Erntedankfest|October|Churches are decorated with harvest food.
si|Martinovanje|November 11|Grape juice becomes wine, with roast goose and a toast.
md|Wine Day|October|Wine and dancing in Chișinău.
ca|Thanksgiving|Second Monday of October|Turkey dinner, earlier than in the U.S.
fm|Yam feasts||Pohnpei families compete to grow the biggest yams for the chief.
li|Alpabfahrt|September|Cows come down from the mountain pastures wearing flowers.`],["lights","Custom","lantern","Festivals of light","Lamps, candles and lanterns fill the longest or most hopeful nights.",10,`in|Diwali|October or November|Rows of clay lamps, sweets and fireworks.
np|Tihar|October or November|Crows, dogs, cows and brothers each get their day.
lk|Deepavali, Vesak|October, and May|Oil lamps for one, giant lanterns for the other.
sg,my|Deepavali|October or November|Little India streets glow for weeks.
pk|Diwali|October or November|Hindu families in Sindh light lamps.
bd|Diwali, Kali Puja|October or November|Lamps float on rivers.
th|Yi Peng, Loy Krathong|November|Lanterns rise, and leaf boats carry candles away.
la|Boun Ok Phansa|October|Boats of fire float down the Mekong.
mm|Thadingyut|October|Homes and pagodas are lit to welcome the Buddha back.
kh|Bon Om Touk|November|Lit boats glide on the river.
cn|Lantern Festival|15th day of the first month|Lanterns, riddles and sweet rice balls.
tw|Pingxi Sky Lanterns|15th day of the first month|Wishes are written on paper and sent up.
kr|Yeondeunghoe|April or May|Lotus lanterns parade through Seoul.
jp|Toro nagashi|August|Paper lanterns carry souls downriver.
vn|||Hoi An turns off its lights for lanterns each full moon.
il|Hanukkah|December|One more candle each night for eight nights.
ba|Kwanzaa|December 26 to January 1|Seven candles for seven principles.
us|Christmas lights|December|Neighbors compete, and families drive around to look.
ph|Parol|September to January|Star lanterns hang in every window.
tl|||Candles burn along the graves on All Souls’ Day.
bn|||Oil lamps line the yard at the end of Ramadan.
bo|||Butter lamps are lit for the dead and on holy days.
gy,tt,sr|Divali|October or November|Deyas (clay oil lamps) line yards and roads in Indian Caribbean communities.
bs,lc,vc,dm,gd|Festival of Lights||Lanterns and boat lights brighten December.
eg|Fanous|Ramadan|Colored lanterns hang in every street.
mu|Divali|October or November|Clay lamps in every window, and sweets for neighbors of every faith.
es|||Towns compete for the brightest Christmas streets.
sv|Día de los Farolitos|September 7|Towns glow with paper lanterns.
co|Día de las Velitas|December 7|Candles line every sidewalk.
se|Lucia|December 13|A girl in white with candles in her hair leads a singing procession.
fj|Diwali||A public holiday, kept by Fiji’s large Indian community.
ke|Diwali|October or November|Kenya’s Indian community lights oil lamps and sets off fireworks in Nairobi and Mombasa.
jpu|Toro nagashi|Summer, and Memorial Day in Honolulu|Lantern floating comes from Japan. The Japanese American part is holding it on Memorial Day, and Honolulu’s draws tens of thousands.`],["holi","Custom","flower","A festival of throwing colors","Rank, age and clean shirts don’t matter for a day.",10,`in|Holi|March|Powder, water, songs and a bonfire the night before.
np|Fagu Purnima|March|Hills celebrate one day, plains the next.
bd|Dol Jatra|March|Students smear colors and sing.
pk|Holi|March|Hindu families and friends celebrate in Sindh.
lk,sg,my|||Indian communities host color parties.
gy,tt,sr|Phagwah|March|Powder, water and chowtal (an Indo-Caribbean spring folk style) singing.`],["raksha","Custom","knot","A day for brothers and sisters","She ties a thread, and he promises to look out for her.",10,`in|Raksha Bandhan, Bhai Dooj|August, and October or November|Rakhis (sacred wrist threads) are mailed around the world.
np|Bhai Tika|Last day of Tihar|A seven-color mark is placed on the forehead.
bd|Bhai Phonta||Sisters dot their brothers’ foreheads for long life.`],["buddha","Custom","flower","The Buddha’s birthday is celebrated","Flowers, water and kindness for all living things.",10,`kr|Seokga Tansinil|April or May|Temples serve free bibimbap (rice mixed with vegetables).
jp|Hana Matsuri|April 8|Sweet tea is poured over a baby Buddha.
cn,tw||Eighth day of the fourth month|Bathe the baby Buddha three times.
vn|Phật Đản|May|Flower floats and lanterns.
lk|Vesak|May|Free food stalls called dansal feed everyone.
th|Visakha Bucha|May|Walk three times around the temple with a candle.
la,kh|||Candlelit walks and merit-making.
mm|Kason|May|Water is poured on the Bodhi tree.
np|Buddha Jayanti|May|Pilgrims fill Lumbini, his birthplace.
in|Buddha Purnima|May|Prayers at Bodh Gaya.
sg,my,id|Vesak|May|Parades, donations and lanterns at Borobudur.
bt,bo|||Good deeds in the holy month count many times over.
bd|||Buddhist families visit monasteries.
mn|||Temples hold dances and prayers in early summer.`],["eidfitr","Custom","moon","Eid al-Fitr, the feast after Ramadan","A month of fasting ends, and the visits begin.",10,`sa,ae,qa,kw,bh,om,ye|Eid al-Fitr||Children collect eidiya (holiday money), and majlis (a sitting room for guests) doors stay open.
iq,sy,lb,jo,ps|Eid al-Fitr||Kleicha (Iraqi date cookies) or ma’amoul (filled semolina) cookies, swings and street rides.
tr|Ramazan Bayramı||Kids go door to door for candy.
ir,az|||Prayers, charity and family lunch.
af,uz,tj,tm,kz,kg|||Tables of dried fruit and sweets wait for guests.
pk|Meethi Eid||Moon night means bangles, henna (a plant dye that stains the skin) and last-minute shopping.
in|Eid||Sheer khurma (vermicelli milk pudding) and hugs, three times.
bd|Eid||Shemai (vermicelli pudding), new clothes and crowded ferries home.
lk,np,ph,th,kh,mm|||Muslim communities pray, visit and share food.
id|Lebaran||Millions travel home, and people ask each other’s forgiveness.
my,sg,bn|Hari Raya||Open houses welcome friends of every faith.
mv|||Community feasts, music and games on the beach.
cn|||Hui, Uyghur and other Muslim families fry sanzi (fried dough twists) and visit.
ba|||Prayer in the park, bean pie and family photos.
mdk,wol,ful,bam,tem,men,yor,ser|||Prayer, new clothes and coins for children.
hau|Sallah||Horsemen in bright robes ride before the emir at the Durbar.
gy,tt,sr|||Sawine (vermicelli pudding) and an open house for neighbors of every faith.
so|Ciid||Halwa (a dense sweet), perfume and visits.
dj|||New clothes and visits.
tz|||Zanzibar’s parks fill for four nights.
km|Ide||Whole villages pray together.
mu|||Biryani is shared with the street.
td|||Horse riders in fine robes parade in some towns.
ne|||Visits and new robes.
bf|||Neighbors of every faith visit.
bih|Bajram||New clothes, visits and baklava.
xk|Bajram||Families visit each other in new clothes.
eg,ly,tn,dz,ma,mr,eh,sd|||Cookies, new clothes and coins for children.`],["eidadha","Custom","bowl","Eid al-Adha, when meat is shared","One part for family, one for friends, one for those in need.",10,`sa|Eid al-Adha||It comes at the end of the Hajj (the pilgrimage to Mecca) in Mecca.
ae,qa,kw,bh,om,ye,iq,sy,lb,jo,ps|||Prayers, lamb and visits.
tr|Kurban Bayramı||Families often share in one cow.
ir,az,af,uz,tj,tm,kz,kg|||Neighbors knock with fresh meat.
pk,in,bd|Bakrid, Qurbani||Kids get attached to the goat.
id,my,bn,sg,mv|||Mosques pack and deliver meat to homes.
ph|||A national holiday, with community meals in Mindanao.
ba|||Many give through charities or local farms.
mdk,wol,bam|Tabaski||New robes, a ram and visits to ask forgiveness.
ful,hau,yor,tem,men,ser|||A ram is shared with family and neighbors.
so|||Meat is shared three ways.
dj|||Goats are shared with neighbors.
km|||Visits from house to house.
td|||Meat for every neighbor.
ne|Tabaski||Mutton is dried on sticks around fires.
bf|Tabaski||Plates go to Christian neighbors, who send some back at Christmas.
eg,ly,tn,dz,ma,mr,eh,sd|||A sheep is shared with family, neighbors and the poor.
bdu|||Families go to farms together, or send money home.`],["ramdrum","Custom","drum","A drummer wakes the street before dawn","During Ramadan, the pre-dawn meal has its own alarm clock.",10,`tr|Davulcu||Drummers chant rhymes and collect tips at Eid.
sy,lb,jo,ps,iq|Musaharati||He calls families by name.
sa,ye,ae,kw,bh|Musaharati||The role lives on in old quarters.
bd|||Groups sing and call through the lanes of old Dhaka.
in,pk|Sehri khwan||Singers and drummers walk the old city.
id|||Boys beat bamboo, buckets and mosque drums.
eg|Mesaharati|Ramadan|A drummer calls each family by name before dawn.`],["ashura","Custom","book","A day of mourning and remembrance","Processions, plays and free food honor Husayn, the Prophet’s grandson.",10,`ir|Ashura|10th of Muharram|Passion plays and black banners.
iq|Arbaeen|40 days after Ashura|Millions walk to Karbala, and strangers feed them.
lb,bh,kw|||Processions and gatherings in Shia communities.
pk,in|Muharram||Replica shrines and horse processions.
az,af|||Mourning songs and charity.
bd|||A procession leaves Hussaini Dalan in Dhaka.
tr|Aşure||A pudding of grains and fruit goes to every neighbor.`],["christmas","Custom","star","How each culture celebrates Christmas","Same birthday, very different parties.",10,`ph|Simbang Gabi|December 16 to 24|Nine dawn Masses, rice cakes, and songs since September.
us||December 25|Trees, stockings, cookies for Santa and movies.
ba|||Black Santa, church pageants, Motown and Donny Hathaway.
kr|||A date night with cream cake.
jp|||Fried chicken, strawberry cake and lights.
in|||Star lanterns, plum cake and midnight Mass in Kerala, Goa and the northeast.
lk,pk,bd|||Cake, carols and church at midnight.
lb,sy,jo,ps|||Nativity scenes, and crowds in Bethlehem.
iq|||Families light a bonfire and jump over the ashes.
am||January 6|Christmas and the baptism of Jesus on one day.
ge|Alilo|January 7|Singers walk the streets collecting gifts for children in need.
cy|||Sweet bread, spiced cookies and stories of goblins.
id,tl|||Church, carols and big shared meals.
sg|||Orchard Road lights up for weeks.
vn|||Crowds fill the streets around churches.
cn|||Some give apples on Christmas Eve, because “apple” sounds like “peace”.
ibo,ewe,efi,kon,mbu,kro,mlg|||City families travel home to the village.
yor|||Jollof (rice cooked in spiced tomato sauce), rams or turkey, and carols at church.
aka,gaa|Bronya||Children greet neighbors with “Afehyia pa” (“Happy New Year”).
eg||January 7|Copts break a long fast after midnight church.
et|Genna|January 7|White robes, candles and a hockey-like game.
er|Lidet|January 7|Church through the night, then a feast.
es|Nochebuena|December 24|Seafood, turrón (nougat) and Midnight Mass.
ar|Nochebuena|December 24|Vitel toné (veal in tuna sauce), fireworks and summer heat.
gb|Crackers and pudding|December 25|Paper crowns from crackers, the King’s speech at 3 p.m., and Boxing Day on the 26th.
ie|A candle in the window|Christmas Eve|A lit candle welcomes travelers. January 6 is Women’s Christmas.
de|Advent and markets|December|Christmas markets, an Advent wreath, and gifts opened on Christmas Eve.
it|Feast of the Seven Fishes|Christmas Eve|Fish on the eve, and La Befana brings gifts on January 6.
pt|Consoada|Christmas Eve|Salt cod with potatoes and cabbage.
nl|Sinterklaas|December 5|Gifts and funny poems arrive the night before Saint Nicholas’s Day.
be|Saint Nicholas|December 6|Children get treats, and Christmas itself is quieter.
at|Krampus|December 5|A horned beast follows Saint Nicholas and scares naughty kids.
dk|Dancing around the tree|Christmas Eve|Families hold hands and sing around the tree.
no|||Rice porridge hides one almond, and whoever finds it wins a marzipan pig.
se|||Donald Duck cartoons at 3 p.m. on Christmas Eve.
is|The Yule Lads|December 12 to 24|Thirteen trickster brothers visit one by one and leave gifts in shoes.
lt|Kūčios|Christmas Eve|Twelve meatless dishes, and a place set for the dead.
pl|Wigilia|Christmas Eve|Dinner starts at the first star, with an empty seat for a stranger.
cz|Carp in the bathtub|Christmas Eve|The fish lives in the tub until dinner, and a scale in your wallet brings money.
sk|Kapustnica|Christmas Eve|Sauerkraut soup, and thin wafers with honey.
hr|Wheat sprouts|December 13 to 25|Wheat is planted on Saint Lucy’s Day, and a full green dish means a good year.
rs|Badnjak|January 7|An oak branch is burned, and a coin is hidden in the česnica (Christmas bread).
me|Badnjak|January 7|The Yule log is burned.
ro|Colinde|Christmas Eve|Carolers go house to house for treats.
md|Colinde|Christmas|Carols and a paper star go door to door.
ua|Sviat Vechir|Christmas Eve|Twelve meatless dishes and kutia, wheat with honey and poppy seed.
by|Kaliady|January|Carolers in masks go door to door.
ru|Ded Moroz|New Year’s Eve|Grandfather Frost brings gifts to the New Year tree.
ca|Boxing Day|December 26|Sales and leftovers.
au|||Christmas lunch at the beach, with seafood and pavlova.
gr|Kalanta|Christmas Eve|Children sing carols door to door, ringing triangles.
fr|Réveillon|Christmas Eve|A late feast with oysters and a bûche de Noël (a log-shaped cake).
ad|Tió de Nadal|December|Kids hit a log with sticks until it “poops” presents.
mc|Pain de Noël|Christmas Eve|Christmas bread topped with a cross of walnuts.
li|Samichlaus|December 6|Saint Nicholas visits the children.
lv|Ziemassvētki|December|Mummers in masks go house to house.
lu|Kleeschen|December 6|Saint Nicholas brings treats.
ee|||Blood sausage and sauerkraut.
si|Potica|Christmas|A rolled walnut cake.
mk|Badnik|January 6|Oak branches burn on Christmas Eve.
mt|Presepju|December|Nativity scenes in homes and churches.
hu|Szaloncukor|December|Candies wrapped in foil hang on the tree.
ch|Samichlaus|December 6|Saint Nicholas brings nuts and oranges.
mo|||Catholic families mix Portuguese and Chinese food and customs.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Houses are painted, curtains changed, and cooking takes days.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Everyone travels home to the village.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,uy|Nochebuena|December 24|The big dinner starts late, and gifts open at midnight.`],["easter","Custom","egg","Easter eggs and traditions","Dyed, cracked, hunted or rolled.",10,`us|||Baskets, egg hunts and a bunny.
ba|||New suits, hats, shiny shoes and Easter speeches.
am|Zatik||Tap eggs, and the uncracked one wins.
ge|||Eggs are dyed red with madder root.
cy|||Red eggs, bonfires and egg cracking after midnight.
lb,sy,jo,ps,iq|||Egg battles and stuffed cookies.
ph|Salubong||At dawn, statues of Mary and Jesus meet, and an angel lifts the veil.
ir,az,af,tj,kg|||Painted eggs sit on the Nowruz (the New Year on the first day of spring) table.
in|||Marzipan eggs in Kerala and Goa.
tl|||Holy Week processions fill the roads with candles.
gy,tt|||Kites fill the sky on Easter Monday in Guyana. In Tobago, goats race.
ht,dr,cu,pr|Semana Santa||Processions, beans and beach.
jm,bb,bs,bz|||An egg white in a glass of water on Good Friday shows your future.
et|Fasika||Fifty-five days of fasting end with doro wat.
er|Fasika||The long fast ends after midnight.
es|Semana Santa||Hooded brotherhoods carry heavy floats to slow drums.
gb|Hot cross buns|Good Friday|Spiced buns marked with a cross.
fr|The flying bells|Easter|Church bells fly to Rome and come back with chocolate.
de|Easter egg trees|Easter|Painted eggs hang from branches and trees.
be|||Church bells bring the Easter eggs.
lu|Klibberen|Holy Week|Boys use wooden rattles in place of church bells.
no|Easter crime|Easter|Cabin trips, skiing and crime novels.
lt|Margučiai|Easter|Eggs are decorated with wax and rolled down a slope.
pl|Święconka|Holy Saturday|A basket of eggs, bread and salt is blessed at church.
cz|Pomlázka|Easter Monday|Boys tap girls with braided willow switches and get eggs.
sk|Oblievačka|Easter Monday|Boys splash girls with water.
hu|Locsolás|Easter Monday|Boys sprinkle perfume on girls and recite a poem.
mk|The first red egg|Easter|The first egg dyed red is kept all year to protect the house.
gr|Red eggs and lamb|Orthodox Easter|Candles at midnight, and red eggs tapped together.
ro|||Red eggs are tapped together with “Hristos a înviat!” (“Christ is risen!”)
ua|Pysanky|Easter|Eggs drawn with wax and dye, in patterns passed down.
ru|Kulich and red eggs|Orthodox Easter|Sweet bread is blessed at church, and eggs are tapped together.
rs|Red eggs|Orthodox Easter|Eggs are cracked together, and the last unbroken one wins.
bg|Red eggs|Orthodox Easter|The first red egg is rubbed on the children’s cheeks for health.
by|Krashanki|Easter|Dyed eggs and egg-tapping games.
ad|Caramelles|Easter|Groups sing songs door to door.
lv|||Eggs are dyed with onion skins, and swings are put up so you won’t be bitten by mosquitoes.
md|||Red eggs are tapped together.
si|Pirhi||Decorated eggs and a blessed basket of food.
me|Red eggs|Orthodox Easter|Eggs are tapped together.
mt|Figolli|Easter|Almond cakes shaped like lambs and hearts.
at|Easter fires|Holy Saturday|Bonfires on the hills.
dk|Gækkebrev|Easter|Kids send riddle letters with a snowdrop. Guess the sender or owe an egg.
is|Easter eggs|Easter|Chocolate eggs hide a proverb inside.
hr|Pisanice|Easter|Painted eggs, given as gifts.
au|The Easter bilby|Easter|Chocolate bilbies stand in for rabbits.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Semana Santa||Processions, carpets of flowers, fish and the beach.`],["solstice","Custom","moon","Celebrating the longest night of the year","Stay up, eat red or round things, and wait for the light.",10,`ir|Yalda|December 20 or 21|Pomegranates, watermelon and Hafez poems until late.
af,tj|Yalda|December|Stories, fruit and family.
az|Çillə gecəsi|December|Watermelon is saved for this night.
cn|Dongzhi|December 21 or 22|Dumplings in the north, rice balls in the south.
tw|Dongzhi|December|Eat tangyuan (sweet rice balls) and turn a year older.
kr|Dongji|December|Red bean porridge keeps ghosts out.
jp|Toji|December|Pumpkin, and a hot bath with yuzu.
sg,my,vn|||Chinese families roll sweet rice balls.
yue|Dung zi|Around December 21|Families gather for a dinner some say matters as much as New Year.`],["dragonboat","Custom","water","Dragon boat races","Paddles, rain prayers and sticky rice.",10,`cn|Duanwu|May or June|It honors the poet Qu Yuan.
tw|Duanwu|May or June|People try to stand an egg upright at noon for luck.
sg,my|||Teams from around the world race.
kr|Dano|May or June|Wash hair in iris water, ride swings and wrestle.
jp|Peiron, hari||Nagasaki and Okinawa hold boat races.
vn,la|||Villages race longboats at festivals.
kh|Bon Om Touk|November|Hundreds of boats race as the river turns around.
th|||Long wooden boats race after the rains.
mm|||Rowers on Inle Lake paddle with one leg.
in|Vallam kali|August|Snake boats in Kerala carry up to a hundred rowers.
id,ph|||River towns race painted boats.
ok|Hārī|May|Fishing towns race long boats to pray for good catches and safe seas.
hk|Tuen Ng||Crews race at beaches and harbors across the city.
xia|||Races honor the poet Qu Yuan, who drowned in Hunan’s Miluo River.
khu|Water festival|August|Lowell races boats on the Merrimack River.`],["starlovers","Custom","star","A festival for two stars in love","Parted lovers cross the Milky Way on a bridge of birds.",10,`cn|Qixi|Seventh day of the seventh month|Now a day for roses and dinner.
tw|Qixi||Parents thank the goddess who guards children.
jp|Tanabata|July or August|Wishes hang on bamboo.
kr|Chilseok||If it rains, the lovers are crying.
vn|Thất Tịch||Young people eat red beans for luck in love.`],["rain","Custom","water","Water and rain festivals","Throw it, pour it or dance for it.",10,`th,la|Bun Bang Fai|May|Homemade rockets are fired to ask the sky for rain.
kh,mm|||April’s water is for elders first, then everyone.
am|Vardavar|July|Buckets from balconies. Nobody stays dry.
cn|||Dai, De’ang and other peoples splash for luck.
in|||Some villages hold a wedding for frogs to ask for rain.
np|Asar 15|June or July|Farmers dance in the mud, then plant rice.
jp|||White paper dolls hang to bring the sun back.
us|||Native nations hold rain and corn dances.
zm|Kuomboka|March or April|The Lozi king moves by royal barge from the flood plain.
hn|Lluvia de peces|May to July|Yoro celebrates the year it “rains fish”.
pl|Śmigus-dyngus|Easter Monday|Everyone drenches everyone with water.`],["kites","Custom","kite","Flying kites","Some are for beauty, some for battle.",10,`in|Uttarayan|January 14|Rooftops shout when a line is cut.
pk|Basant|Spring|Yellow clothes and kite fights.
af|Gudiparan bazi||Boys race after falling kites.
bd|Shakrain|January|Old Dhaka ends the day with fire breathers.
np||Dashain|Kites tell the rain god to stop.
cn|Weifang|April|Dragon kites stretch hundreds of feet.
jp||New Year and May|Teams of dozens fly giant kites.
kr||New Year|Cut the string to let bad luck go.
id|||Balinese teams fly kites as big as trucks.
my|Wau bulan||The moon kite hums in the wind.
th|Chula and Pakpao||Male and female kites fight.
vn|||Bamboo flutes are tied on to make music.
lk|||Beaches fill with kites in August.
kh|Khleng ek||A bow on the kite plays notes.
gy,tt,jm,bb,ag|||Children build them from paper and bamboo.
gt|Barriletes gigantes|November 1|Giant kites in Sumpango and Santiago carry messages to the dead.
cl|Volantines|September|The sky fills in the national week.
bjg|Swallow kites||Kite makers still paint them by hand.`],["childday","Custom","kite","A holiday for children","Kids run the show, for a day.",10,`jp|Hinamatsuri, Kodomo no Hi|March 3 and May 5|Dolls for girls, carp streamers for all.
kr|Eorini Nal|May 5|Zoo, gifts and no homework.
tr|April 23|April 23|Children sit in parliament’s seats.
in||November 14|Schools put on shows and teachers perform.
th||Second Saturday of January|Kids climb on tanks and planes.
cn,vn,kh,la,mn|||June 1 comes with shows and treats.
tw|||April 4 comes with a day off.`],["dashain","Custom","star","A festival of good beating evil","Statues burn, drums roll and families gather.",10,`in|Dussehra, Durga Puja|September or October|Giant demon statues burn, while Kolkata builds art for the goddess.
np|Dashain|September or October|Elders place red tika (a blessing mark on the forehead) and barley sprouts on the family.
bd|Durga Puja|September or October|Clay goddesses are danced to the river.
bt|Tshechu||Masked dances teach how good wins.
id|Galungan|Every 210 days|Penjor poles (decorated bamboo pole) bend over every road in Bali.
kh|||The dry season brings stories of the Reamker (the Cambodian Ramayana epic).
lk|||Navaratri (a nine-night Hindu festival) honors three goddesses.
btu||September or October|Many Bhutanese American families are Nepali-speaking and came as refugees from 2008.`],["freedom","Custom","fire","Independence and freedom days","Flags, food and speeches for a day people waited for.",10,`ba|Juneteenth|June 19|In 1865, news of freedom reached Galveston, Texas. Red drinks, barbecue and parades.
us|Independence Day|July 4|Fireworks, parades and hot dogs.
in|||Flags rise on August 15, and kites fly in Delhi.
pk|||Green and white everything on August 14.
bd|||Victory Day parades on December 16.
id||August 17|Climb the greased pole and win a bicycle.
ph||June 12|Flags, floats and job fairs.
kr|Gwangbokjeol|August 15|“The day the light returned.”
vn||September 2|Red flags line every alley.
my,sg|||August fireworks and songs everyone knows.
jm|Emancipation and Independence|August 1 and 6|Bells, drums and yellow, green and black.
ht|Independence Day|January 1|The first Black republic, won in 1804.
tt,bb,gd,lc,vc,kn,dm,ag,gy,bs|Emancipation Day|August 1 or nearby|It marks the end of slavery in British colonies in the 1830s.
vi|Emancipation Day|July 3|In 1848, the enslaved on St. Croix took their freedom.
sr|Keti Koti|July 1|“The chains are cut”, marked with parades in koto dress.
cw|Tula Day|August 17|It honors the 1795 uprising.
mq|Abolition Day|May 22|In 1848, an uprising ended slavery.
gp|Abolition Day|May 27|Drums and speeches.
pr|Abolition Day|March 22|Slavery ended there in 1873.
dr|Independence Day|February 27|The last day of carnival month.
cu|October 10||In 1868, a planter freed those he enslaved and rose against Spain.
aw|Himno y Bandera|March 18|A day for the flag and the song.
bz|Independence Day|September 21|The end of three weeks of events.
gar|Settlement Day|November 19|Boats reenact the arrival in Belize in 1832.
aka,gaa,ewe|Independence Day|March 6|Ghana was the first sub-Saharan colony to win freedom, in 1957.
yor,ibo,hau,efi|Independence Day|October 1|Green and white.
wol,ser|Independence Day|April 4|Parades in Dakar.
za|Freedom Day|April 27|The first vote for everyone came in 1994.
ss|Independence Day|July 9|The world’s newest country, since 2011.
mx|Independence Day|September 16|The day after the Grito (the cry of independence) comes the parade.
gt|Independence Day|September 15|Torch runs and school bands.
hn|Independence Day|September 15|Drumlines march for hours.
sv|Independence Day|September 15|Bands, batons and flags.
ni|Independence Day|September 14 and 15|Drumlines, and a battle remembered.
cr|Faroles|September 14|Children march with homemade lanterns.
pa|November holidays|November|Five patriotic days of drums and brass.
co|Independence Day|July 20|Flags on every house.
ve|Independence Day|July 5|Parades and flags.
ec|First Cry of Independence|August 10|The first call came in 1809.
pe|Fiestas Patrias|July 28|Every house must fly the flag.
bol|Independence Day|August 6|Marches and salteñas (baked meat pastries).
py|Independence Day|May 14 and 15|Mother’s Day falls on the same day.
cl|Fiestas Patrias|September 18|Empanadas, cueca (Chile’s handkerchief dance) and kites, for at least two days.
ar|Independence Day|July 9|Locro (a thick corn stew) and hot chocolate.
uy|Independence Day|August 25|Nostalgia Night parties come the night before.
fr|Bastille Day|July 14|A parade in the morning and fireworks at night.
nl|King’s Day|April 27|Everyone wears orange, and the streets become one big flea market.
lu|National Day|June 23|A torchlight parade and fireworks.
ch|Swiss National Day|August 1|Bonfires on the hills and paper lanterns.
li|National Day|August 15|The prince invites everyone to the castle for a drink.
no|Constitution Day|May 17|Children’s parades, flags and national dress.
ee|Song festival||Tens of thousands sang together, and the songs helped win freedom.
lv|Song and Dance Festival||Thousands of singers in national dress.
lt|Independence Day|March 11|Flags and song.
hu|Saint Stephen’s Day|August 20|Fireworks over the Danube.
si|Statehood Day|June 25|Marks independence in 1991.
me|Independence Day|May 21|Marks 2006.
xk|Independence Day|February 17|Marks 2008.
mk|Ilinden|August 2|Remembers the 1903 uprising.
al|Flag Day|November 28|Marks independence in 1912.
ua|Independence Day|August 24|Marks 1991.
ad|Meritxell Day|September 8|The day of Andorra’s patron saint.
mc|National Day|November 19|Fireworks, and the royal family on the balcony.
sm|Saint Marinus Day|September 3|Marks the founding of one of the world’s oldest republics.
ca|Canada Day|July 1|Fireworks, red and white everywhere.
au|Anzac Day|April 25|A dawn service remembers the war dead.
nz|Waitangi Day|February 6|Marks the 1840 treaty.
ki|Independence Day|July 12|Marks 1979, with canoe races and dancing.
tv|Independence Day|October 1|Marks 1978.
nr|Independence Day|January 31|Marks 1968.
pw|Independence Day|October 1|Marks 1994.
mh|Constitution Day|May 1|Marks self-rule in 1979.
fm|Independence Day|November 3|Marks 1986.
vu|Independence Day|July 30|Marks 1980.
sb|Independence Day|July 7|Marks 1978.
bih|Independence Day|March 1|Marks 1992.
md|Independence Day|August 27|Marks 1991.
mt|Independence Day|September 21|Marks 1964.
pg|Independence Day|September 16|Marks 1975.
be|National Day|July 21|Parades in Brussels.
dk|Constitution Day|June 5|Marks the 1849 constitution.
is|National Day|June 17|Parades and the mountain woman reads a poem.
sk|Constitution Day|September 1|Marks 1992.
hr|Statehood Day|May 30|Marks 1990.
to|Emancipation Day|June 4|Marks the end of serfdom in 1862.
gu|Liberation Day|July 21|Marks 1944 with a parade and a carnival.
cz|Independence Day|October 28|Marks 1918.
ro|Great Union Day|December 1|Marks 1918.
se|National Day|June 6|Flags and national dress.
ws|Independence Day|June 1|Marks 1962.
inu|India Day Parade|August|New York’s fills Madison Avenue each year.
pku|Independence Day parades|August|Green and white fill the street in New York, Chicago and Houston.
iru|Persian Parade|April|Floats go down Madison Avenue in New York.
ilu|Israel parade|Spring|Schools and synagogues march up Fifth Avenue.
sau|National Day|September 23|Student clubs at many universities mark National Day.
tru|Turkish Day Parade|May|Marching bands and flags in New York.`],["dayofremembrance","Custom","candle","Days to remember those who were lost","Say the names, tell the story, do better.",10,`ba|MLK Day, Black History Month|January and February|Marches, service and stories schools skipped.
us|Memorial Day|Last Monday of May|A moment of silence at 3 p.m.
am||April 24|Families lay flowers for victims of the genocide.
il|Yom HaShoah|Spring|Sirens sound and the whole country stops.
ps|Nakba Day|May 15|Families remember the villages they left in 1948, often holding up old house keys.
kr|||A siren marks one minute of silence on June 6.
tw|||February 28 honors those killed in 1947.
kh||May 20|Victims of the Khmer Rouge are remembered.
bd||February 21|Barefoot crowds bring flowers for the language martyrs.
jp||August|Bells ring in Hiroshima and Nagasaki.
rw|Kwibuka|April 7|One hundred days honor those killed in the 1994 genocide.
cnu|Exclusion Act anniversary|May 6|Some groups mark the 1882 law that barred most Chinese workers for decades.
jpu|Day of Remembrance|February 19|It marks the 1942 order that sent about 120,000 people of Japanese descent to camps.
kru|Sa-i-gu|April 29|It marks the 1992 Los Angeles unrest, when many Korean-owned shops burned.
vnu|Black April|April 30|Many families mark the fall of Saigon in 1975 and those lost leaving by sea.
phu|Delano grape strike|September|Filipino farmworkers led by Larry Itliong walked out in 1965, and Mexican workers joined.
hmu|Veterans remembrance day|May 14|Families honor those who served in the Secret War in Laos.
bou|March 10||Marches remember the 1959 uprising.
yeu|Bodega strike|February 2|In 2017, store owners in New York closed for a day to protest a travel ban.`],["heritage","Custom","drum","Months and weeks that celebrate a culture","Food booths, dancers and elders on folding chairs.",10,`aa|AAPI Heritage Month|May|It marks the first known Japanese immigrants in 1843 and Chinese workers on the railroad, finished in May 1869.
ba|Black History Month|February|It grew from a week started by Carter G. Woodson in 1926.
us|||Towns hold St. Patrick’s, Oktoberfest, powwows and county fairs.
ph|||October is Filipino American History Month.
sc|Festival Kreol|October|A week for the language and food.
twu|Taiwanese American Heritage Week|May|Night markets, concerts and talks in several cities.
jpu|Nisei Week, Cherry Blossom Festival|August, April|Nisei Week in Los Angeles began in 1934. San Francisco’s Cherry Blossom Festival began in 1968.
kru|Korean American Day|January 13|It marks the arrival of the first large group in Hawaii in 1903.
phu|Filipino American History Month|October|It recalls Filipino sailors who landed at Morro Bay, California, in 1587.
inu|Nagar Kirtan|November|Yuba City, California, hosts one of the largest Sikh parades outside India.
hmu|Hmong festival|Around July 4|Families travel to St. Paul for soccer, food and cousins.`],["halloween","Custom","mask","Costumes and masks to scare off spirits","Scary faces keep the scary things away.",10,`us|Halloween|October 31|Costumes, candy and carved pumpkins.
ba|||Trunk-or-treat at church and the best homemade costumes.
jp|Namahage|December 31|Men dressed as ogres ask if there are any lazy children.
tr|||In the northeast, costumed players visit houses in winter.
ge|Berikaoba||Masked men in sheepskin tease the village in spring.
ph|Pangangaluluwa|November 1|Singers go house to house as lost souls.
kr|||People make noise with peanuts and walnuts on the first full moon.
ie|Samhain|October 31|Halloween began here, with turnip lanterns and bonfires.
gb|Guising|October 31|In Scotland, kids dress up and do a joke or song for treats.`],["love","Custom","heart","How each culture does Valentine’s Day","Who gives, who gets and who eats noodles alone.",10,`jp|White Day|February 14 and March 14|Women give chocolate, and men return the favor.
kr|Black Day|April 14|Singles eat black bean noodles.
tw,cn|||There’s more than one Valentine’s Day a year.
us|||Cards for the whole class, and roses at double the price.
vn|||White Day and Women’s Day bring flowers too.
ph|||Mass weddings and traffic jams.
il|Tu B’Av|Summer|An old holiday of love in white clothes.`],["reunion","Custom","house","The whole family comes home","Planes, matching shirts and too many people in one kitchen.",10,`ba|Family reunion|Summer|Matching T-shirts, a banquet, a church service and the family tree.
us|||Potato salad, name tags and cousins once removed.
cn|Chunyun|Lunar New Year|The biggest yearly trip on earth.
kr|||Seollal (the Korean Lunar New Year) and Chuseok (the Korean harvest festival) empty out Seoul.
id|Mudik|Eid|Whole families on one motorbike.
bd|||Boats and trains overflow before Eid.
vn|||Everyone heads to the home village for Tết (the Lunar New Year).
ph|||Balikbayan boxes arrive before the cousins do.
np|||Dashain (Nepal’s biggest Hindu festival) buses are packed to the roof.
in|||Weddings count as reunions.
kh|||Phnom Penh goes quiet for Khmer New Year.
jm,bb,bs,ag,gy,vc|||Cousins fly in at Christmas with barrels and stories.
ibo,aka,yor,ewe,til|||Everyone goes home to the village once a year.
cv|||Emigrants fly home for the island’s saint.
es|||August means everyone is back in the village.`],["homecoming","Custom","drum","Homecoming, when everyone comes back","Bands, food and people who knew you when.",10,`ba|HBCU homecoming|Fall|The band show, the yard, the tailgate and the stroll-offs. Church homecoming brings back old members.
us|||Football, a parade and a king and queen.`],["horses","Custom","shoe","Horse racing and riding contests","Speed, pride and very brave riders.",10,`mn|Naadam|July|Wrestling, archery and horse races with child jockeys.
kz,kg|Kokpar, kok-boru||Two teams fight over a goat carcass on horseback.
af,tj|Buzkashi||Riders chase the same prize in a wild field.
tm|||Akhal-Teke horses have their own holiday.
uz|Kopkari||Played at weddings and Navruz (the New Year on the first day of spring).
bo||Summer|Riders lean down to grab scarves at full speed.
in,pk|||Polo at high altitude, and tent pegging.
jp|Yabusame||Archers shoot from galloping horses.
ph|||Rodeo in Masbate.
us|||Rodeo season, and the Kentucky Derby’s hats.
ba|||Black cowboys and trail rides keep a long history moving.
sa,ae,qa,om|||Camel races, some with robot jockeys.
id|||Bull races on Madura and bareback riding on Sumba.
ls|||Races in the mountains in winter.
td|||Races fill N’Djamena’s track.
es|||Riders jump the fire on St. Anthony’s night.
cr|Tope|December 26|Riders parade through San José.
ar|Doma||Riders test wild horses at festivals.
uy|Semana Criolla|Holy Week|Gaucho (an Argentine cowboy) riding fills the capital.
hu|Puszta horsemen||Riders stand on the backs of two horses at once.`],["churchlife","Custom","note","The church is the center of everything","Worship, school, politics, food and family under one roof.",11,`ba|||Ushers in white, mothers of the church, choir stands and a long goodbye in the parking lot.
kr|||Dawn prayer and lunch after the service.
ph|||Mass, then the mall.
am,ge|||The church kept the language and nation alive.
us|||Potlucks, vacation Bible school and bake sales.
tl,lb|||Saints’ days bring the whole village.
ibo,yor,aka,gaa,ewe,efi,kon,mbu,kro,til|||Services run long, with dancing up to the offering.
es|||Baptisms and first communions fill the calendar.
ve|Misas de aguinaldo|December|Dawn Mass, once reached on roller skates in Caracas.
ws|||Sunday is for church, rest and family.
to|||Sunday is so strict that working is against the law.
ki|||Most people are Christian, and Sunday is for church.
nr|||Most Nauruans are Christian, and church is the center of community.
sb|||Church is the center of village life.
tv|||Sunday is for church and rest.
mh,fm|||Church is the center of community life.
fj|||Sunday is for church.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Sunday best, and a pew that belongs to your family.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Choirs in uniform, and services that take all morning.
mx,gt,hn,sv,ni,cr,pa,co,ec,pe,bol,py,cl,ar,uy|||Baptisms, first communions and the feast after.
jpu|Buddhist churches||Temples took the name “church” during World War II. They still host Obon (a summer festival for ancestors), mochitsuki (rice cake pounding) and youth basketball teams.
kru|Korean church||A Sunday service, a full lunch and the news from everyone.
syu|||Early families founded Orthodox, Melkite and Maronite churches.
btu|||Hindu, Buddhist, Kirat and Christian families all have groups.`],["call","Custom","note","Call and response","One person calls out, and everyone answers.",11,`ba|Call and response||“Can I get an amen?” It runs through church, blues, jazz and hip-hop.
in,pk|Qawwali, kirtan||The group repeats each line until it lifts.
sa,ae,bh,kw|Fijiri||Pearl divers sang to keep time.
kr|Chuimsae||The audience shouts “Eolssigu!” (“Hooray!”) at pansori (Korean sung storytelling).
id|Kecak||A hundred voices chant “cak” around a fire.
th,la|Mor lam||Singers trade jokes and flirt in verse.
ph|Balagtasan||Poets debate, and the crowd takes sides.
jp|Kakegoe||Fans shout an actor’s name at the right second.
us|||Crowds sing and shout back at games and marches.
yor|Àlọ́ o||The storyteller calls, and children answer “Àlọ̀!” (“A story!”)
hau|“Ga ta, ga ta nan ku”||“Here she is.” “Let her come, so we can hear.”
aka,ewe,gaa|||Listeners interrupt a story with a song.
wol,mdk|“Léebóon!” “Lippóon!”||The set words that open a Wolof tale.
ht|“Krik?” “Krak!”||No answer, no story.
tt,gd,lc,dm,mq,gp,vc|“Crick?” “Crack!”||The audience has to prove it’s awake.
jm|||Hymns are lined out, and the church sings them back.
bs|Rhyming||Sponge fishermen’s songs, led by one voice.
cu|Coro-pregón||The singer calls, the chorus answers, the rumba lifts.
pr|Bomba||The dancer challenges the drummer, who must answer.
dr|Palos||Long drums and a singer lead the crowd.
gar|||Women answer the lead singer at a dügü (a Garifuna ancestor ceremony).
cf|||Forest peoples sing in many interlocking voices.
ch,li|Yodeling||Calls that carry across the valleys.
hr|Klapa||Men sing in close harmony without instruments.
al|Iso-polyphony||Voices weave over a steady drone.
ee|Regilaul||Old songs where one person sings a line and the group repeats it.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,td,ne,bf,ci,gq,ibo,efi,fon,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||A story starts only when the listeners answer.`],["anthem","Custom","note","Songs that make everyone stand","First note, and the room is on its feet.",11,`ba|Lift Every Voice and Sing||James Weldon Johnson wrote the words in 1900. It’s known as the Black national anthem.
us|||Hand on heart before the ball game.
th|||The anthem plays at 8 a.m. and 6 p.m. in public places.
ph|||Sing with your hand on your chest at the movies.
kr|Arirang||Arirang (Korea’s best-known folk song) is sung like an anthem at games and rallies. Every region has its own version.
za|Nkosi Sikelel’ iAfrika||One anthem in five languages.
cv|Morna||Songs of sodade, the ache of missing home.
mx|El Grito|September 15|The president rings the bell and shouts “¡Viva México!”
hw|Hawaiʻi Ponoʻī||King Kalākaua wrote the words. It’s now the state song.
gb|God Save the King||Everyone stands. The words change with the monarch.
lu|Ons Heemecht||“Our Homeland”, sung in Luxembourgish.
li|Oben am jungen Rhein||Sung to the same tune as Britain’s anthem.
nr|Nauru Bwiema||“Nauru, our homeland”.
mc|Hymne Monégasque||Sung in French and in Monégasque.
sm|Inno Nazionale||It has no words.
tv|Tuvalu mo te Atua||“Tuvalu for the Almighty”.
pw|Belau rekid||“Our Palau”.
mh|Forever Marshall Islands||The national anthem.
no|Ja, vi elsker||“Yes, we love this country”.
nl|Wilhelmus||One of the oldest anthems in the world.
gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Hands on hearts at school, on Monday mornings or patriotic days.
vnu|||The old South Vietnam anthem is sung under the yellow flag with three red stripes, which many use as their heritage flag.`],["merit","Custom","bowl","Giving to others brings blessings","Small gifts each day add up.",11,`th,la|Tak bat||Monks walk at dawn, and people fill their bowls.
mm|||One of the most generous places in the world, by many surveys.
kh,lk|||Families take turns cooking for monks.
in|Langar||Sikh kitchens feed anyone, free, every day.
pk,bd|Langar||Sufi shrines feed all who come.
sa,ae,qa,kw,ir,tr,id,my|Zakat, sadaqa||A share of savings goes to those in need.
il|Tzedakah||Coins go in a box before Shabbat.
tw|||Volunteers sort recycling and cook after storms.
np,bt,bo|||Butter lamps are lit for all beings.
ba|||Tithes, second offerings and giving circles.
us|||Food drives, bell ringers and online fundraisers.
bn|||Giving rises in the last ten days of Ramadan.
mn|||Families give to the monastery at new year.
thu|Wat food fair|Weekends|Wat Thai of Los Angeles is known for its food stalls.
mmu|||Some monasteries are in ordinary houses.`],["pilgrimage","Custom","shoe","Walking or traveling to a holy place","The trip is the prayer.",11,`sa|Hajj, umrah||Muslims who are able go to Mecca at least once.
in|Kumbh Mela||Tens of millions bathe in holy rivers.
jp|Shikoku henro||88 temples in white clothes.
bo|Kora||Some measure the path with their bodies.
bt,np|||Climb to cliff temples and mountain lakes.
lk|Sri Pada||Climb at night and see sunrise at the footprint.
mm|||Gold leaf is pressed onto a balanced rock.
iq,ir|||Shrines in Karbala, Najaf and Mashhad draw millions.
il,ps|||Jerusalem is holy to three faiths.
tw|Mazu|Spring|Crowds walk nine days with the sea goddess.
ph|Traslacion|January 9|Barefoot crowds pull the Black Nazarene.
kh,th,vn|||Mountain temples fill on holy days.
tl|||Villages climb to statues on the peaks.
ba|||Selma’s bridge, Mother Emanuel and the Motherland.
ma|Moussem||Fairs at the tombs of saints, with horse charges and music.
et|Lalibela||Pilgrims walk for days to churches cut from rock.
mu|Maha Shivaratri|February or March|Thousands walk to the sacred lake.
es|Camino de Santiago||People have walked it for over a thousand years.
mx|Guadalupe|December 12|Millions walk to the basilica.
cr|Romería|August 2|Crowds walk to the Virgin in Cartago.
pe|Señor de los Milagros|October|Purple robes fill Lima.
py|Caacupé|December 8|Pilgrims walk through the night.
ar|Luján|October|A long walk to the basilica.
ie|Croagh Patrick|Last Sunday in July|Pilgrims climb the holy mountain, some barefoot.
pt|Fátima|May 13 and October 13|Pilgrims walk for days, some finishing on their knees.
lu|The Octave|Spring|Pilgrims walk to Our Lady, Comforter of the Afflicted.
jpu|Camp pilgrimages||Families visit Manzanar, Tule Lake, Minidoka and other sites.
vnu|Marian Days|August|Tens of thousands of Vietnamese Catholics camp in Carthage, Missouri.`],["fiesta","Custom","star","Every town celebrates its patron saint","The whole place cooks, and strangers are invited in.",11,`ph|Fiesta||Bands, beauty pageants and open houses.
jp|Matsuri||Neighbors carry a shrine on their shoulders and shout.
in|||Temple chariots are pulled by hundreds.
np|||Living goddess, masked dancers and tall chariots.
tw|||Temple parades with tall puppets and firecrackers.
lk|Esala Perahera|July or August|Elephants, drummers and fire dancers in Kandy.
id|Odalan||Each Balinese temple has a birthday.
la|Boun||There’s a festival for every month.
th|||Temple fairs come with rides, food stalls and music.
vn|||Village festivals honor founders.
sg,my|Thaipusam|January or February|Devotees carry decorated frames and climb to the shrine.
tl,lb,cy,ge,am|||Saints’ days bring music and shared food.
us|||County fairs, block parties and fire hall pancakes.
ba|||Block parties, church anniversaries and Founder’s Day.
cu,pr,dr,ht,tt,cw,aw|||Each town’s saint gets a procession, music and food.
st|||Each town has its saint and parade.
gq|||Spanish-era saints and African drums.
es|Fiestas patronales||Every village has its week. Some run with bulls, some throw tomatoes.
py|Kambá la Mercé|September|Afro-Paraguayan drums honor Our Lady of Mercy.
it|Festa del patrono||Each town parades its saint with a band and fireworks.
pt|Santos Populares|June|Lisbon grills sardines for Saint Anthony, and Porto taps heads with plastic hammers for Saint John.
be|Ommegang, Holy Blood|Spring and summer|Medieval processions in Brussels and Bruges.
rs|Slava||Each family has its own patron saint and hosts everyone on that day.
mt|Festa|Summer|Each parish sets off fireworks and parades its saint.
mc|Sainte Dévote|January 27|A boat is burned for the patron saint.
br|Festa Junina|June|Square dancing, bonfires and corn treats for Saint John.
gu|Village fiesta||Each village feeds everyone on its patron saint’s day.
ad|Festa major|Summer|Each parish holds its big town festival.
sm|Saint Agatha|February 5|A second patron saint’s day, for an old rescue from invasion.
lu|Echternach procession|Whit Tuesday|Thousands hop through town for Saint Willibrord.
me|Slava||Each family honors its own patron saint.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,cl,ar,uy|Fiestas patronales||The town’s saint gets music, rides, food and fireworks.
lbu|Mahrajan|Summer|Church festivals with grape leaves, music and dabke (a stomping line dance).`],["prayerflags","Custom","kite","Prayer flags in the wind","Every flap is said to send a blessing.",11,`bo|Lungta||Five colors for five elements.
bt|||Tall white flags stand for the dead.
np|||Strings cross passes and stupas.
mn|||Blue scarves flutter on stone piles.
in|||Ladakh and Sikkim hang flags on roofs and bridges.
us|||Trail camps and backyards borrowed the look.`],["liondance","Custom","mask","The lion dances for luck","Two people, one lion, plenty of drumming.",12,`cn|||Northern lions do acrobatics, and southern lions eat greens.
tw,sg,my|||Lions leap across tall poles.
vn|Múa lân||A round-faced man teases the lion.
jp|Shishimai||A bite on the head brings health.
kr|Saja-noreum||Bukcheong’s lion chases out spirits.
id|Barong, barongsai||Bali’s barong (a lion-like protector spirit) fights the witch Rangda.
ph,th|||Chinese communities dance at every opening.
bo|Seng ge||The snow lion dances in white fur.
yue|Southern lion||The lion with big eyes and a mirror on its forehead comes from Guangdong.`],["maskdance","Custom","mask","Masked dances","Gods, demons, nobles and fools take the stage.",12,`kr|Talchum||Common people made fun of nobles.
jp|Noh, kagura||The mask seems to change as it tilts.
bt,bo,mn|Cham, tsam||Monks dance as fierce protectors.
th|Khon||Masked dancers act out the Ramakien (the Thai Ramayana epic).
kh,la|||Monkeys, giants and princes tell the Ramayana (an ancient Hindu epic) story.
id|Topeng||Clowns carry the jokes.
lk|Kolam, tovil||Eighteen masks for eighteen sicknesses.
in|Chhau, Theyyam||Leaps, headdresses and hours of makeup.
np|Lakhey||A red-haired demon dances to protect children.
cn|Nuo, bian lian||Faces change faster than you can see.
ph|MassKara, Ati-Atihan||Smiling masks and street dancing.
ba|Black Masking Indians||New Orleans tribes sew beaded, feathered suits all year for Mardi Gras.
us|Mardi Gras||Beads, floats and masks before Lent.
yor|Gẹ̀lẹ̀dẹ́||Men in masks honor the power of mothers.
ibo|Mmanwu||Masquerades are spirits, not costumes.
efi|Ekpe||The leopard society’s masked runner. In Cuba it became Abakuá.
men|Sowei||A black helmet mask worn by women.
tem|||Society masks dance in town at holidays.
bam|Chiwara||Antelope dancers praise good farmers.
mdk|Kankurang||A bark-covered figure guards boys at initiation.
til,tik|||Beaded elephant masks at royal events.
fon|Zangbeto||Haystack figures spin through town as night guards.
kon|||White-faced masks speak for the ancestors.
tt|Midnight Robber||He scares you with a speech, then takes your coin.
pr|Vejigante|July, Loíza|Coconut-shell masks at the festival of Santiago.
mw|Gule Wamkulu||Nyau (a secret masked society) dancers appear as animals and spirits.
zm|Makishi||Masked figures bring boys back from initiation.
st|Tchiloli||Islanders perform an old tale of Charlemagne in masks.
ga|Fang, Punu||White-faced masks honor ancestors.
cg|||Teke disk masks in red, white and black.
bf|Bwa, Mossi||Plank and leaf masks dance for rain and funerals.
ci|Zaouli||A Guro dancer’s feet move faster than the eye.
gq|Balélé||Dances at Christmas and Independence Day.
mx|Viejitos, diablos||Old-man masks and devil dances.
gt|||Dances of the conquest, deer and monkeys.
ni|El Güegüense|January|A masked comedy that mocks colonial rulers.
pa|Diablicos|Corpus Christi|Devils dance with castanets.
co|Marimonda||Long nose, big ears and no respect.
ve|Diablos Danzantes|Corpus Christi|Devils in red masks kneel before the church.
ec|Diablada de Píllaro|January 1 to 6|Horned masks fill the town.
pe|La Diablada|February|Puno dances for the Virgin of Candelaria.
bol|Diablada||Horned masks that took months to make.
cl|La Tirana|July|Devils dance for the Virgin in the desert.
at|Perchtenlauf|Winter|Masked figures with bells chase winter away.
hu|Busójárás|February|Mohács chases winter away with horned wooden masks.
si|Kurentovanje|February|Shaggy kurent costumes with bells scare off winter.
bg|Kukeri|Winter|Men in huge masks and bells chase away evil.
ro|The bear dance|New Year|Dancers in bear skins chase the old year away.
pg|The Mudmen||Asaro men dance in clay masks.
vu|Rom dance||On Ambrym, dancers wear tall cone masks.
teo|Yingge dance||Dancers paint their faces and strike short sticks together.
sch|Bian lian||Opera performers change masks in the blink of an eye.`],["circledance","Custom","shoe","Dancing in a circle","Hold hands, or follow the person in front.",12,`lb,sy,jo,ps|Dabke||Stomp the ground in one line.
il|Hora||At Jewish weddings, guests lift the bride and groom up on chairs and dance in a circle around them.
iq|Chobi||Shoulders touch, and the leader spins beads.
tr|Halay, horon||Pinkies linked, handkerchief in front.
am|Kochari||Locked arms and a steady bounce.
az|Yallı||One of the oldest dances in the region.
ge|Perkhuli||Some circles stack a second row on their shoulders.
cy|||Circles at weddings and village squares.
kr|Ganggangsullae||Women hold hands under the full moon.
jp|Bon odori||Circle the drum tower in yukata (a light cotton kimono).
th|Ramwong||Hands curl as you step around.
la|Lamvong||Partners circle, slowly and politely.
kh|Romvong||Every wedding ends with it.
tw|||Amis harvest circles grow as the songs do.
cn|Guozhuang||Tibetan and Qiang circles, and square dancing in the park.
in|Garba||Nine nights of clapping circles.
af|Attan||Faster and faster until hair flies.
ph|Cañao||Highland families circle to gongs.
tl|Tebe||Feet stamp and arms link.
ba|Ring shout, cypher||Enslaved people prayed in a moving circle. Today breakers and other street dancers form a cypher, a ring where they take turns dancing in the middle.
us|||Square dance, and the hokey pokey.
sa,ae,kw,qa,om|Sword dances||Men stand in rows, chant poetry and move with swords or canes.
ye|Bara’||Men dance in step with curved daggers.
mv|Bandiya jehun||Women dance with metal water pots, tapping them with rings.
tm|Kushtdepdi||People step, turn and sing in a ring at weddings.
bt|Tashi Lebey||Everyone joins the closing dance so good luck will last.
bo|Gorshey||People join hands in a ring, often on Wednesdays or at festivals.
jm|Kumina, dinki mini||Dances that comfort the bereaved and call the ancestors.
ht|Yanvalou||The wave of the spirits moves down the spine.
cu|Rumba||A ring of people, three drums and a pair of sticks.
pr|Bomba||Dancers step into the ring one at a time.
gar|Punta||Fast hips, still shoulders.
sr|Kawina||Call, drums and circling feet.
tt,gd|Big Drum, bélé||Carriacou dances each African nation in turn.
mq,gp,dm,lc|Bèlè, gwoka||Drummer and dancer answer each other.
cw,aw|Tambú||Once banned, now the sound of the new year.
kon,mbu|||Couples step into the ring and bump bellies, an ancestor of samba.
ewe,aka,gaa,yor,ibo,wol,ser,mdk,bam,men,tem,kro,fon|||The ring moves together, and one dancer steps in to shine.
vi,ag|Quadrille, bamboula||Old set dances with a drum’s heart.
sd|||Men jump and women dance the bridal dance.
et|Eskista||The shoulders do the dancing.
er|Guayla||A slow circle that speeds up with the drum.
rw|Intore||Warriors leap in grass manes.
bw|||San healers dance until dawn around the fire.
na|||San healing dances last the night.
za|Indlamu||High kicks that shake the ground.
mu|Sega||Sand, skirts and a goatskin drum. It was born among the enslaved.
sc|Moutya||Once banned, danced beside fire-warmed drums.
cv|Batuku||Women beat rhythm on cloth and sing back.
es|Sardana||Catalans hold hands in a ring in the square.
hn|Punta||Garifuna rhythm, now everyone’s.
ni|Palo de Mayo|May|Bluefields dances around the maypole.
co|Cumbia||Women carry candles and the circle turns.
cl|Cueca||A couple circles, handkerchiefs in the air.
ar|Chacarera, tango||One in a ring, the other in an embrace.
ie|Céilí||Group dances in lines and circles at a céilí (a social dance night).
se|Midsommar|June|Dancing like frogs around the maypole.
rs,bih|Kolo||Everyone joins hands and dances in a line.
me|Oro||Dancers stand on each other’s shoulders in a circle.
mk|Oro||Dancers link arms to odd rhythms like 7/8.
gr|Syrtos, kalamatianos||Hands joined, the leader waves a handkerchief.
tv|Fatele||A group dance that speeds up until the end.
ki|Te mwaie||Dancers move like frigatebirds, arms stretched wide.
xk|Valle||Line dances at weddings.
al|Valle||Line dances led by someone waving a handkerchief.
ad|Sardana||Dancers join hands in a circle.
md|Hora||Everyone joins hands in a circle.
ke,ug,bi,tz,mw,zm,zw,ls,sz,ss,km,st,ga,cg,cf,td,ne,bf,ci,gq|||A ring, a drum and one dancer at a time.`],["lineup","Custom","note","The dance everyone knows","Nobody taught you. You just know.",12,`ba|||Electric Slide, Cupid Shuffle, Wobble, and whatever came out this summer.
us|||Cotton-Eyed Joe and Cha Cha Slide.
ph|||Budots, Otso-Otso and line dancing in the gym.
kr|||K-pop point moves that the whole room knows.
la,th,kh|||Line dances at every wedding.
tt,gd|||Every soca hit comes with instructions.
jm|||A new dance is born every week, and the whole street knows it.
pr,dr,cu|||Rueda, merengue and salsa steps are called out loud.
ht|Kompa||Two steps, close and slow, all night.
aka,gaa,yor,ibo|Azonto, shaku shaku, azuma||Everyone drops the same step.
cg|Rumba||A Congo River dance on the world heritage list.
ok|Kachāshī||At the end of a party, everyone gets up and dances with their hands waving over their heads.
at|The waltz||Vienna’s ball season runs from January to Lent.
nz|Haka||A posture dance done at games, weddings and funerals.
si|Polka||Folk polka plays at every party.`],["drum","Custom","drum","Drums at the center of everything","It calls people, spirits and rain.",12,`ba|||Drums were banned under slavery, so people used hands, feet and spoons. It lives on in drumlines.
jp|Taiko||Big enough to feel in your ribs.
kr|Samulnori||Four instruments for storm, rain, cloud and wind.
in|Tabla, dhol||Fingers talk, and shoulders answer.
pk|Dhol||Spinning drummers at shrines and weddings.
bd|Dhak||Feathers shake on festival drums.
lk|||Drums once announced royal news.
cn|||Waist drums kick up the dust.
af|Zerbaghali||A clay or wood goblet drum.
ir|Daf||A frame drum with rings inside.
id|Bedug, kendang||It calls to prayer and leads the gamelan.
my|Rebana ubi||Giant drums with painted faces.
th,la|||Long drums lead every parade.
mm|Hsaing waing||A player sits in a circle of tuned drums.
ph|Kulintang||A row of gongs leads the south.
tl|Babadok||Women play while welcoming guests.
mn,bo|||The shaman or monk rides the beat.
ye,om,sa,ae|||Drums lead the sword and stick dances.
us|||Powwow drums, and garage bands.
qa,bh,kw|Pearl divers’ songs||Deep singing, clapping and clay jars recall months at sea.
mv|Bodu beru||Big drums start slow and end in wild dancing.
cy|Tamboutsia||A frame drum, once a farm sieve, goes with violin and lute.
bn|Hadrah||Frame drums and chanting lead the groom in.
bt|||Monks drum for masked dances at each valley’s festival.
il|||Darbukas (goblet drums) come out on the beach on Fridays.
ps,lb,jo|Tableh||A hand drum turns any gathering into a party.
ge|Doli||A hand drum pushes the dancers faster.
yor|Dùndún||The talking drum copies the tones of speech.
aka|Atumpan||Royal drums speak names and proverbs.
ewe|Agbadza, atsiagbekor||A lead drum directs every step.
gaa|Kpanlogo||Born in Accra in the 1960s, now taught worldwide.
wol,ser|Sabar||Played with one hand and one stick.
mdk,bam|Djembe, dundun||Each ceremony has its own rhythm.
ibo|Ekwe, udu||A slit log and a clay pot talk to each other.
fon|||Each spirit has its own beat.
efi|Ekpe drums||The sound of the society’s unseen leopard.
kon|Ngoma||The drum and the dance share one name.
mbu|Ngoma, hungu||Drums and a musical bow, a relative of Brazil’s berimbau (a one-string musical bow).
til,tik|||Royal drums call people to the palace.
men,tem|Sangbai||For society dances and weddings.
hau,ful|Kalangu||The hourglass talking drum praises guests.
sd|||Sufi drummers circle at sunset on Fridays in Omdurman.
tz|Ngoma||The word means drum, dance and party.
ug|||Royal Buganda drums announced the king.
bi|Ingoma||Royal drummers leap and carry drums on their heads.
ss|||Drums drive dances where young men leap straight up.
bf|Balafon, djembe||Music families pass it down.
es|||Towns in Aragon drum all night in Holy Week.
pa|||Congo drummers tell the story of escaped Africans.
ve|San Juan|June 24|Drums on the coast play all night.
pe|Cajón||A wooden box became an instrument in Afro-Peruvian hands.
uy|Candombe||Three drums and an African heart.
ok|Eisa|Obon, late summer|Young people dance through the streets with drums to send the ancestors back.
vu|Slit drums||Tall carved drums stand in the village.
ke,rw,mw,zm,zw,bw,na,za,ls,sz,km,mu,sc,cv,st,ga,cg,cf,td,ne,ci,gq|||Drums open every celebration.
eg,ly,tn,dz,ma,mr,eh|||Hand drums and clapping carry every wedding.
kro,bal,mak,mlg|||Nothing begins until the drum does.`],["epic","Custom","book","Long stories that are sung from memory","Some take days, and a few singers know them all.",12,`kg|Manas||Longer than most books ever written.
mn|||Sung with a horse-head fiddle, and throat singing for two notes at once.
kz|Aitys||Poets duel with a dombra (a two-string lute).
tj,uz,tm|Gorogly||Heroes ride through the night.
ir|Shahnameh||Told in teahouses with painted cloths.
am|Daredevils of Sassoun||Farm families passed it on by heart.
ge|||Three voices sing in harmony, with toasts.
in|Ramayana, Mahabharata||Every grandmother has a version.
id|Wayang||The puppeteer sits all night.
kr|Pansori||One singer, one drummer, up to eight hours.
bo|Gesar||Some singers say they learned it in a dream.
ph|Hudhud, Darangen||Women of Ifugao sing at harvest and wakes.
jp|Heike, rakugo||One person sits and plays every role.
cn|||Storytellers stop right at the good part.
ba|||Griots (hereditary praise singers and historians), preachers, spoken word and rap.
mdk|Sunjata||Griots (hereditary praise singers and historians) have sung the founding of Mali for over seven hundred years.
bam,wol,ful,ser|||Families of griots (hereditary praise singers and historians) keep the names of kings.
yor|Ìjálá||Hunters chant the praises of animals and Ogun.
kon,mbu|||Queen Nzinga and the old kingdoms live on in stories.
cu,pr,dr|Décima||Ten-line verses are made up on the spot.
tt|Calypso||The newspaper you can dance to.
mr|||Griots (hereditary praise singers and historians) play the tidinit (a small lute) and the ardin (a harp played by women).
eh|||Hassaniya poets recite about rain, camels and home.
so|Gabay||A nation of poets, where verses can start or stop a feud.
dj|||Afar and Somali poets praise and tease.
ss|||Songs tell of oxen, courage and love.
ga|Mvett||A harp-zither and a storyteller last until dawn.
gq|Mvet||Fang storytellers sing with a harp-zither.
mx|Corridos||Ballads tell of heroes, loves and outlaws.
ni|||A country that memorizes the poems of Rubén Darío.
co|Vallenato||An accordion carries the news.
ve|Joropo||Harp, maracas and improvised verses.
ec|||Marimba and verses keep Afro-Ecuadorian history in Esmeraldas.
uy|Payada||Two guitar poets duel in verse.
lv|Dainas||Short folk songs, more than a million written down.
bih|Sevdalinka||Old love songs full of longing.
al|Songs of the Frontier Warriors||Epic songs sung with a one-string lahuta (a bowed lute).
gr|Homer||The Iliad and the Odyssey were sung from memory long before they were written down.
rs|Gusle||Epic songs about Kosovo, sung to a one-string fiddle.
me|Gusle||Heroic songs sung to a one-string fiddle.
ru|Byliny||Old songs about heroes like Ilya Muromets.
ee|Kalevipoeg||The story of a giant hero, Estonia’s national epic.
ie|The Táin||The cattle raid of Cooley, with the hero Cú Chulainn.
de|Nibelungenlied||Siegfried, the dragon and the cursed gold.
fr|Song of Roland||A knight’s last stand, once sung across France.
is|Sagas and Eddas||Family sagas and old poems of the Norse gods.
ua|Dumy||Sung by blind kobzars (minstrels) with a bandura (a many-string lute).
xk|Lahuta songs||Epic songs sung to a one-string fiddle.
no|Sagas||Old stories of kings and families.
yue|Cantonese opera||Troupes sing old stories in painted faces and silk robes.`],["trickster","Custom","hat","Stories where a small, clever animal wins","Wit beats muscle.",12,`ba|Br’er Rabbit, Anansi||Enslaved people told these stories to teach survival.
tr,az,ir,af,uz,tj,tm,kz,kg|Nasreddin Hodja||The wise fool on a backward donkey.
iq,sy,lb,jo,ps,sa|Juha||A foolish but wise joker, the same one Turkey calls Nasreddin.
id,my|Sang Kancil||A tiny mouse deer counts crocodiles.
kh|Judge Rabbit||He argues his way out.
la,th|Xieng Mieng||He tricks the king every time.
ph|Pilandok, Juan Tamad||One is clever, and one waits for fruit to fall.
vn|Trạng Quỳnh||A scholar who shames the powerful.
cn|Sun Wukong||The Monkey King fights heaven.
jp|Tanuki, kitsune||Raccoon dogs and foxes change shape.
kr|||The rabbit tells the dragon king he left his liver at home.
in|Tenali Rama, Birbal||Court jesters who always win.
bd|Gopal Bhar||The village clown with the last word.
us|||Coyote in Native stories, and Bugs Bunny on TV.
aka|Ananse||The spider won all the world’s stories from the sky god.
ewe|Ayiyi||A spider who is too clever for his own good.
yor|Ìjàpá||The tortoise cheats everyone and gets caught.
ibo|Mbe||The tortoise cracked his shell falling from a feast in the sky.
efi|||Tortoise stories are told after supper.
hau|Gizo||The spider and his wife Koki.
wol,ser|Leuk||The hare beats the hyena every time.
mdk,bam|||Hare and hyena, round after round.
men,tem|||Spider stories for moonlit nights.
mak|||A small hare fools the big animals.
mbu|Kandimba||The clever hare of Angola.
kro|||Spider wants the food and not the work.
jm|Anansi||“Jack Mandora, me no choose none” ends the story.
ht|Bouki and Ti Malis||Greedy Bouki loses to clever Ti Malis.
tt,gd,bb,ag,lc,vc,kn,bz,gy,dm,vi|Anansi, Compère Lapin||The spider or the rabbit always has a plan.
bs|B’Rabby and B’Bouki||Old-story time began with a rhyme.
sr|Anansi tori||Told at wakes, with songs in between.
cw,aw|Kompa Nanzi||The spider fools the king and the tiger.
mq,gp|Compère Lapin||Rabbit outwits Tiger and the master.
pr|Juan Bobo||A fool who somehow comes out ahead.
cu|||The little turtle jicotea tricks everyone.
dr|||Juan Bobo and Pedro Animal.
ke|Sungura||The hare tricks the lion, the elephant and the king.
tz|Sungura||Told in Swahili at bedtime.
mw|Kalulu||The hare always has a plan.
zm|Kalulu||The hare outruns them all by thinking.
zw|Tsuro||Hare and Baboon never learn.
bw|Mmutla||Hare stories around the fire.
sc|Soungoula||A clever trickster from Creole tales.
mx|Tío Coyote||Rabbit fools Coyote again and again.
gt,hn,sv,ni,cr,pa,co,ve,py,uy,ar|Tío Conejo, Juan el Zorro||The small clever one beats the big one.
fr|Renart||The fox who fools the wolf, Isengrim, again and again.
de|Reineke Fuchs||The same sly fox, in German.
nl|Reynaert||The Dutch version of the clever fox.
ru|Kolobok||A runaway bun outsmarts everyone, until the fox.
gb|Jack||Jack climbs the beanstalk and fools the giant.
ro|Păcală||A clever fool who tricks priests and landlords.
bg|Hitar Petar||Clever Peter outwits the rich and the powerful.
br|Pedro Malasartes||A sly peasant who tricks the rich.
nz|Māui||The demigod who fished up the North Island and slowed the sun.
ws|Tiʻitiʻi||The Samoan Māui, who stole fire for people.
ca|Nanabozho, Raven||The Ojibwe trickster hare, and Raven on the West Coast.
be|Tijl Uilenspiegel||A prankster who tricks the powerful in Flemish tales.`],["dozens","Custom","hello","A game of trading insults","Nobody’s mad. If you get mad, you lose.",12,`ba|The dozens||“Your mama’s so...” Quick wit, with a crowd judging.
cn|Xiangsheng||Two comics trade barbs.
az|Meykhana||Rhymed insults to a beat.
us|||Celebrity roasts and best man speeches.
mdk|Sanankuya||Certain families must tease each other, and nobody may be offended.
bam,wol,ser,ful|Joking cousins||Last names decide who can insult whom, and it keeps the peace.
jm|Tracing||A match of curses with an audience.
tt|Picong||Sharp teasing, often in song.
bb,gy,ag,gd|||Ragging somebody is a sign of love.
bf|Rakiré||Mossi and Samo people tease each other without mercy.
ci|Toukpè||Allied peoples joke and must forgive.`],["stepping","Custom","shoe","Stepping, making rhythm with the body","Stomp, clap, shout, repeat.",12,`ba|Stepping||Black fraternities and sororities compete with precise steps. Strolling takes over the party.
id|Saman||Rows of seated dancers clap faster and faster.
ph|Tinikling, maglalatik||Bamboo poles and coconut shells.
in|Kathak, bhangra||Ankle bells speak in rhythm.
us|||Tap, clogging and drumlines.
kh,vn,la,mm,th|||Bamboo pole dances test your ankles.
bd|||Ankle bells and bamboo sticks keep the beat.
za|Gumboot dance||Miners turned boots into drums.
inu|Bhangra teams||College teams compete across the country.
khu|Classical dance||Survivors rebuilt the art by teaching children here.`],["spirituals","Custom","note","Songs carried hidden messages","Faith, sorrow and sometimes directions.",12,`ba|Spirituals||They gave birth to gospel, blues, jazz and soul.
kr|Arirang||Sung in protest and in exile.
us|||Folk and labor songs traveled by memory.
am|||Songs kept a lost homeland alive.
ps|||Women sang coded songs to prisoners.`],["puppets","Custom","mask","Shadow puppets and puppet shows","One light, one screen and many voices.",12,`id|Wayang kulit||Leather puppets and all-night music.
my|Wayang kulit||Kelantan masters learn from their elders.
kh|Sbek thom||Giant panels are danced, not held still.
th|Nang talung||Jokes about today slip into old plots.
tr|Karagöz||Two neighbors who never agree.
sy|||Karakoz was once a favorite in Damascus cafes.
cn|Piying||Thin leather, bright colors.
in|Tholu bommalata, kathputli||Shadows in the south, strings in Rajasthan.
vn|Múa rối nước||Puppets dance on water.
mm|Yoke the||Marionettes with dozens of strings.
jp|Bunraku||Three people move one puppet.
tw|Budaixi||Glove puppets with lasers and smoke.
lk|Rukada||String puppets from one town’s families.
cz|Marionettes||Puppet theater helped keep the Czech language alive.`],["nationaldress","Custom","dress","Traditional clothes for special days","You know it’s a big day when it comes out of the closet.",12,`jp|Kimono, yukata||Left side over right. The other way is for funerals.
kr|Hanbok||Soft curves and bright ribbons.
cn|Qipao, hanfu||Young people wear hanfu (traditional Han Chinese clothing) to the park.
tw|||Indigenous dress shines at harvest festivals.
vn|Áo dài||Worn for school, weddings and Tết (the Lunar New Year).
th|Chut Thai||Silk for weddings and temple days.
la|Sinh||A woven skirt with a patterned hem.
kh|Sampot||A color for each day of the week.
mm|Longyi||Worn every day, tied in front.
id,my,bn,sg|Kebaya, baju||Lace, songket (silk woven with gold thread) and batik.
ph|Barong, terno||Pineapple cloth and butterfly sleeves.
in|Sari, kurta||More than a hundred ways to drape.
pk|Shalwar kameez||Everyday comfort with grand versions.
bd|Jamdani||So fine it was called woven air.
np|Daura suruwal, gunyo||With a Dhaka cloth cap.
lk|Osari||The Kandyan drape has a frill at the waist.
bt|Gho, kira||Worn to school and offices.
bo|Chuba||One sleeve off when it’s warm.
mn|Deel||The sash holds everything.
af|||Mirrors and beads flash as you spin.
uz,tj,tm|||Ikat (cloth dyed in patterns before weaving) silk and embroidered robes.
kz,kg|||Velvet, silver and tall white headdresses.
ir,az|||Many peoples, many skirts.
ge|Chokha||With cartridge holders on the chest.
am|Taraz||Red wool, silver belts.
tr|||Each village had its own colors.
ps|Thobe||Stitches once told which town you came from.
il|||No single outfit, but embroidered Yemenite and Ethiopian clothes shine at henna (a plant dye that stains the skin) nights.
sa,ae,qa,kw,bh,om|Thobe, dishdasha, abaya||Collars and tassels show the country.
ye|||A curved dagger in the belt.
hm|Paj ntaub||Coins sing when you walk.
tl|Tais||Cloth for birth, marriage and burial.
mv|Libaas||Gold and silver thread at the neck.
ba|||Dashikis (loose printed shirts), kente (Ghana’s woven strip cloth) stoles and African prints.
us|||Cowboy boots, and regalia at powwows.
cy|Vraka||Baggy black trousers for men on festival days.
jm,tt,ht,cu,pr,dr,bb,gy|||Bandana, karabela (a Haitian dress), guayabera (a pleated shirt) or madras on heritage days.
lc,dm,gd,mq,gp,ag|Wob dwiyet, madras||Madras cloth, white lace and gold.
sr|Koto||A layered dress made wide on purpose.
gar|||Yellow, white and black.
mr|Melhfa, daraa||Bright wraps for women and wide blue robes for men.
eh|Melhfa, daraa||Made for wind and sun.
ug|Gomesi||Pointed shoulders and a wide sash.
na|||Herero women wear wide Victorian-style dresses with a horned hat.
ls|Basotho blanket||Worn at births, weddings and on horseback.
sz|Emahiya||Red, black and white cloth with the shield.
cg|La Sape||Elegant men treat dressing as an art.
es|||Flamenco dresses at the fair, regional dress at fiestas.
mx|||China poblana (a traditional embroidered dress), charro (horseman) suits and embroidered blouses.
gt|Traje||Worn daily by many Maya women.
hn|||Full skirts trimmed with ribbon or corn husks.
sv|||White cotton with bright embroidery.
ni|Huipil||White blouses and wide skirts spin on stage.
cr|||Ruffled skirts and white shirts.
pa|Pollera||Hand-stitched, with gold chains and beaded hair combs.
co|Sombrero vueltiao||A woven hat with symbols of the Zenú.
ve|Liqui liqui, joropo dress||For the plains and for weddings.
ec|||Embroidered blouses, gold beads and felt hats.
pe|||Layered skirts and hats that show the village.
bol|Pollera, bowler hat||Worn with pride by cholitas (Indigenous Bolivian women in traditional dress).
py|Ao po’i||Fine embroidered cotton.
cl|Huaso||Short poncho, flat hat and spurs.
ar|Gaucho||Poncho, wide trousers and a silver knife.
uy|Gaucho||Beret, scarf and boots.
no|Bunad||Each region has its own embroidered outfit.
sk|Kroj||Bright embroidered folk dress for festivals.
to|Taʻovala||A woven mat worn around the waist as a sign of respect.
ki|Dance costume||Grass skirts and woven mats for dancing.
nr|||Grass skirts and flower crowns for dancing.
xk|Plis||The white felt cap Albanian men wear.
al|Plis and xhubleta||A white felt cap, and a bell-shaped wool skirt.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Families order matching cloth for big days.
et,er,so,dj|||White cotton with bright woven borders.`],["headwrap","Custom","hat","Headwraps and hats with meaning","Faith, pride, status or Sunday.",12,`ba|Church hats, headwraps||Hats are called crowns. Laws once forced Black women to cover their hair, so they made it beautiful.
in|Turban, dastaar||Sikhs wear it as a promise of service and equality.
af|Lungee, pakol||Fabric and wrap show your roots.
sa,ae,qa,kw,bh|Ghutra||Held with a black cord.
om|Mussar, kuma||Each cap pattern is different.
ye,iq,sy,jo,ps|Keffiyeh||Checks and weaves carry meaning.
il|Kippah||The skullcap’s style, knit, velvet or suede, can hint at a person’s community.
uz,tj|Doppa||The black and white skullcap is stitched with pepper shapes to keep away bad luck.
kg|Ak-kalpak||Never put it on the ground.
kz|Saukele||The bride’s tall, jeweled crown.
tm|Telpek||A shaggy sheepskin hat, even in summer.
az|Papakh||Knocking one off was a grave insult.
vn|Nón lá||Shade, rain cover and fan.
ph|Salakot||Gourd or woven, for farm and stage.
id|Udeng, blangkon||Folds show mood and rank.
ir,pk,bd,my,bn,mv,tr|||Scarves and caps for prayer and pride.
us|||Baseball caps off for the anthem.
tl|Kaibauk||A crescent crown is worn with feathers for ceremonies.
ge|Svan hat||A grey felt cap from the mountains.
yor|Gèlè||Tied high and sharp for parties.
aka,gaa,ewe|Duku||A headwrap for church and market.
ibo,efi|||Two wrappers, coral beads and a tall headtie (a head wrap).
hau|||Caps with fine embroidery, and turbans for title holders.
wol,ser,mdk|Moussor||Folded to match the gown.
til,tik|||Beaded and feathered hats show rank.
ful|Tengaade||A cone hat of grass and leather for herders.
jm|Bandana||Red plaid for heritage days, and a wrap for church mothers.
ht|Mouchwa||Each color may honor a different spirit.
sr|Angisa||The fold carries a message, such as “let them talk”.
mq,gp,dm,lc|Tèt anlè||The number of points tells whether the heart is taken.
tt,gd,bb,ag,bs,vi,kn,vc,bz|||Worn at Spiritual Baptist services, or for heritage days.
cu|||White headwraps for new Santería (an Afro-Cuban religion) initiates.
ls|Mokorotlo||A cone hat that is also on the flag.
ne|Tagelmust||Tuareg men veil the face with indigo cloth.`],["textiles","Custom","knot","Handmade cloth with meaning","Read the pattern, and you’ll know the family.",12,`ba|Quilting||Gee’s Bend quilts turned old clothes into modern art.
us|||Quilts mark births, weddings and moves.
hm|Story cloth||War, rivers and camps in thread.
id|Batik||Some patterns were once only for royalty.
my|Batik, songket||Flowers, never people.
la|||Silk woven with river serpents.
kh|Krama||One checkered scarf, fifty uses.
th|||Each region has its silk.
vn|||Hill peoples use indigo and wax.
jp|Sashiko, shibori||Mending becomes decoration.
kr|Bojagi||Scraps join into wrapping cloths.
cn|||Four schools of silk embroidery.
tw|||Atayal weaving earned women their tattoos.
ph|T’nalak||Patterns come to weavers in dreams.
in|Ikat, kantha, bandhani||Dyed, stitched, knotted.
pk|Ajrak, phulkari||Block prints and flower work.
bd|Nakshi kantha||Old saris become stitched stories.
bt|Kushuthara||One dress can take a year.
np|Dhaka, pashmina||Patterns for caps and shawls.
lk|Beeralu||Lace made on pillows in the south.
uz|Suzani||A corner was left unfinished so life would go on.
tj,tm,af,ir,az,am,tr|||Carpets hold tribal signs and prayers.
kz,kg|Shyrdak||Felt rugs last for generations.
ps|Tatreez||Cypress trees, roses and village names.
sy|||Damask takes its name from Damascus.
sa,kw,ae,qa,bh|Sadu||Bedouin women weave tents and bags.
tl|Tais||Each district has its own colors.
mv|Thundu kunaa||Fine reed mats are woven by women in the southern atolls.
cy|Lefkara lace||Women of one village made it famous.
bn|Jongsarat||Gold-thread cloth is woven for weddings and state events.
bo|||Rugs, and the striped apron many married women wear.
ge|Blue tablecloth||Printed blue cloths dress the feast table.
mn|Felt||Wool is beaten, rolled and pulled behind a horse.
mm|Acheik||Wavy silk patterns are woven with many shuttles.
aka|Kente||Each pattern has a name and a message. Adinkra (Akan symbols with meanings) cloth is stamped with symbols.
ewe|Kete||Woven with animals, hands and proverbs.
yor|Adìrẹ, aṣọ òkè||Indigo resist cloth, and woven strips for weddings.
bam|Bogolan||Mud-dyed cloth, painted with signs of protection.
kon|Raffia velvet||Cut-pile cloth once used as money.
til,tik|Ndop||Blue and white royal cloth.
fon|Appliqué||Cloth pictures tell the story of the kings.
tem,men|Gara, country cloth||Dyed with indigo and kola, or woven thick for gifts.
hau|||Kano’s dye pits are more than five hundred years old.
efi|Ukara||Indigo cloth with nsibidi (an old Igbo sign script) signs for Ekpe (a society known for its masked dancers) members.
ibo|Akwete, isiagu||Woven by women, and the lion’s-head top for titled men.
mlg|Lamba||A cloth for life, marriage and burial.
wol,mdk,ful,ser|||Indigo, starch and a shine beaten in with wooden clubs.
mak|Capulana||A printed cloth that does everything.
dz|||Kabyle women weave symbols their grandmothers painted on walls.
ke,tz,ug|Kanga||A printed cloth with a proverb along the hem.
rw|Imigongo, peace baskets||Spiral art and tightly woven lids.
bi|||Coiled baskets with sharp patterns.
mw|Chitenje||A wrap, a baby carrier and a gift.
zm|Chitenge||For work, weddings and funerals.
bw|||Baskets called “forehead of the zebra” and “tears of the giraffe”.
za|Ndebele painting, shweshwe||Bold house walls and printed cotton.
ls|Litema||Patterns are scratched into mud walls by women.
km|Shiromani||A printed wrap for women.
bf|Faso dan fani||Handwoven cotton, worn with pride.
ci|Kita, Korhogo||Woven strips and painted cloth.
mx|Huipil, rebozo||Each town’s weaving has its own designs.
gt|Huipil||Maya women’s blouses show town and family.
hn|||Lenca women shape black and white clay.
sv|Añil||Indigo dye has come back as an art.
cr|Carretas||Painted oxcarts, each with its own song.
pa|Mola||Guna women layer and cut cloth into pictures.
co|Mochila||Wayuu and Arhuaco bags tell clan stories.
ec|||Otavalo weavers sell ponchos and tapestries on Saturdays.
pe|||Andean cloth carries mountains, rivers and stars.
bol|||Weavers of Jalq’a and Tarabuco tell stories in thread.
py|Ñandutí||Lace like a spider’s web.
cl|||Mapuche silver and woven ponchos.
hw|Kapa||Cloth beaten from the inner bark of the wauke (paper mulberry), then stamped with patterns.
ok|Bingata, bashōfu||Bright stencil-dyed cloth, and cloth woven from banana fiber.
ee|Woven belts and skirts||Patterns show which parish you come from.
lv|Lielvārde belt||Woven symbols said to hold the nation’s story.
hu|Matyó embroidery||Bright roses stitched on black cloth.
ua|Vyshyvanka||Embroidered shirts, worn proudly on Vyshyvanka Day.
by|Rushnyk||Embroidered towels for weddings and icons.
to|Ngatu||Bark cloth made by groups of women.
mh|Jaki-ed||Woven mats from pandanus leaves.
ki|Pandanus mats||Woven mats are given at weddings and funerals.
vu|Pandanus mats||Woven mats are wealth and gifts.
tv|Pandanus mats||Woven mats are given at big events.
lt|Sashes||Woven sashes with old symbols.
xia|Xiang embroidery||Known for lifelike tigers and fine silk thread.
syu|Peddling||Many first arrivals sold lace and cloth door to door.`],["hair","Custom","comb","What hair and braids mean","Who touches it, braids it or cuts it matters.",12,`ba|||Cornrows, locs, wash day, hot combs, bonnets and edge control. Never touch without asking.
in|||Oil it on Sunday, and braid it with jasmine.
lk,pk,bd,np|||Mothers rub in warm oil.
bo|||108 braids for special days.
mn|||Wing-shaped hair inspired movie costumes.
kr|||Married women once wore a jeweled pin.
jp|||Shimada styles for brides.
cn|||Haircuts wait until after the new year.
hm|||Turbans and buns shown off at New Year.
am,ge|||Two long braids mark a traditional dancer.
kz,kg,uz|||Forty braids for girls, two for wives.
us|||Homecoming updos and “new hair, new me”.
sa,ye,om,ae,kw,qa,bh|||Henna (a plant dye that stains the skin), oils and sidr (jujube) leaves are old ways to care for hair.
tm|||Braids once showed whether a woman was married.
mm|||Some days are said to be wrong for washing it.
td|Chébé||Powder and oil keep long braids strong.
co|||In Palenque, braids are said to have held maps and seeds.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Braiding takes all day, and the pattern can say who you are.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Plaits, locks, cornrows and opinions.
et,er,so,dj|||Fine braids change with age and marriage.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,ne,bf,ci,gq|||Braids take an afternoon and a lot of gossip.
mx,gt,hn,sv,ni,cr,pa,ve,ec,pe,bol,py,cl,ar,uy|||Long braids, Sunday curls and opinions from your aunts.`],["barber","Custom","comb","The barbershop is where everyone talks","Advice, arguments and a fresh cut.",12,`ba|||Barbershops and salons are where news, politics and jokes are settled.
tr|||Hot towel, flame on the ears, cologne.
in,pk,bd|||A head massage comes free.
iq,sy,lb,jo,ps|||Grooms get the full treatment.
vn|||Street chairs, a mirror on the wall and ear cleaning.
us|||The striped pole still spins.
jm,tt,ht,cu,pr,dr,gy|||Politics, football, cricket and a fresh cut.
yor,ibo,aka,wol|||Hand-painted signs show every style.
za,bw,zw,ls,sz,ke,ug,tz|||Painted signs, clippers and politics.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Soccer on the screen, and a fresh cut before every party.`],["tattoo","Custom","hand","Tattoos and marks with meaning","Earned, blessed or inherited.",12,`ph|Batok||Kalinga tattoos once honored warriors and women.
th|Sak yant||Monks and masters add a blessing.
kh,la|||Sacred script for protection.
tw|Ptasan||Atayal and Seediq earned face tattoos.
jp|||Ainu women and Okinawan women had their own.
id|||Mentawai and Dayak tattoos guide the soul.
my|||Iban bungai terung (eggplant flower) marks a journey.
mm|||Chin women once tattooed their faces.
tl|||Tattoos showed family and place.
in|Godna||Dots and lines, for life and after.
iq,sy,jo|||Grandmothers’ chin dots.
ba|||Names of loved ones and ancestors.
us|||Mom, a heart and an anchor.
hau,ful,mdk,wol,bam|Henna, lip marks||Patterns on hands, feet and gums.
yor,ibo,aka,fon,ewe,til|||Face marks once showed family and town.
ss|||Forehead lines once marked manhood and people.
hw|Kākau||Traditional Hawaiian tattoo is being brought back.
ok|Hajichi||Women once tattooed the backs of their hands. Japan banned it in 1899.
nz|Tā moko||Māori face and body tattoos tell your ancestry.
ws|Tatau||The word “tattoo” comes from here. Men’s tatau runs from waist to knee.
pg|Face tattoos||Women in Oro Province are tattooed with curving patterns.`],["facepaint","Custom","flower","Painting the face","Sun, spirits and beauty in one step.",12,`mm|Thanaka||Ground bark keeps skin cool.
in|Bindi, kajal, tilak||The mark sits between the brows.
np|Tika||Rice, yogurt and red powder.
pk,bd,af|Surma||Kohl for eyes, even babies’.
sa,ye,om|Kohl||Against sun and sickness.
jp|||White faces and red lips on stage.
cn|||Opera colors show who to trust.
id|Boreh||Spice paste warms the body.
th|||White powder on a hot day.
lk|||Sandalwood for weddings.
ful|||Young Wodaabe men paint their faces for the Gerewol dance.
ibo|Uli||Women drew curving designs with plant dye.
mak|Mussiro||A white bark paste smooths the skin.
mlg|Masonjoany||A yellow paste against the sun.
na|Otjize||Himba women cover skin and hair with red ochre and butterfat.
km|Msindanu||A yellow sandalwood paste for skin.
td|Gerewol||Wodaabe men paint up for a beauty contest judged by women.
ne|Gerewol|September|Wodaabe men dance in a line with painted faces.
mx|Calaveras||Sugar-skull faces for Day of the Dead.
pg|Sing-sing||Clans paint their faces and wear feathers to dance.`],["rangoli","Custom","flower","Art drawn on the ground for guests","Made at dawn, gone by night.",12,`in|Rangoli, kolam||Rice flour also feeds the ants.
np|Mandala||Newar homes draw them for Mha Puja.
lk|Kolam||Drawn at the door each morning.
bd|Alpona||White designs cover the street for language day.
sg,my|||Colored rice fills mall floors at Deepavali (the festival of lights, also called Diwali).
bo,bt|Sand mandala||Weeks of work are swept away in minutes.
jp|||Raked gravel in temple gardens.
uz,tj|||Petals and ribbons line the wedding path.`],["calligraphy","Custom","book","Beautiful handwriting as an art","The brush or reed shows the heart.",12,`cn|||Red couplets frame the door.
tw|||Teachers write free couplets before New Year.
jp|Kakizome|January 2|The first writing of the year.
kr|Seoye||Ink is ground slowly to clear the mind.
vn|Ông đồ|Tết|Scholars sell a word for the year.
ir|Nastaliq||Poetry on tiles and paper.
tr|Hat, ebru||Letters and marbled paper.
iq,sy,sa,ae|||Quran verses are written across mosque walls and domes.
pk,af|||Trucks and mosques both get fine writing.
mn|||Letters run top to bottom like rain.
am|||The alphabet has its own monument.
ge|||Three alphabets, still in use.
th,kh,mm,la|||Palm leaves held the old texts.
bo|||Chants are carved in stone.
il|||Torah scrolls are written by hand.
ps,lb,jo|||Verses and poems hang on the wall.
qa,bh,kw,om,ye|||Verses hang framed near the door or in the sitting room.
mv|Thaana||The script runs right to left, and old mosques are carved in coral stone.
kz,kg|||Ram’s-horn patterns are drawn on felt, wood and silver.
bn|Jawi||Malay in Arabic letters is used on signs across the country.
bt|||Sacred texts are still copied and printed by hand.
aka|Adinkra||Symbols such as sankofa, “go back and get it”, now seen across the diaspora.
efi,ibo|Nsibidi||An old system of signs, carried to Cuba by Ekpe (a society known for its masked dancers) members.
kon|||Drawn signs on the ground open a ceremony.
ht|Vèvè||Cornmeal drawings call each spirit.
mdk,wol,hau,ful|Ajami||Local languages written in Arabic letters.
et|Ge’ez||An ancient script still used in church books.
eg,ly,tn,dz,ma,mr,eh,sd|||Verses on walls, buses and shop doors.`],["falcon","Custom","bird","Hunting with falcons and eagles","Trust between a person and a wild thing.",12,`ae,sa,qa,bh,kw,om|||Falcons have passports and hospitals.
mn|||Kazakh riders hunt with golden eagles.
kz|Berkutchi||Eagles are raised, then set free.
kg|Salburun||Eagles, dogs and bows.
kr|Maesanyang||Kept alive in a few mountain towns.
jp|Takagari||Once a lord’s sport.
pk,sy,iq|||Desert hunters train saker falcons.
cn|||Naxi hunters in Yunnan keep hawks.
nr|Frigatebird catching||Men once tamed frigatebirds and held contests to catch wild ones.`],["gospel","Custom","note","Gospel choirs raise the roof","Church choirs sing the good news with full voices, clapping and swaying.",12,`ba|Gospel||Thomas Dorsey shaped it in 1930s Chicago, and Sunday choirs still carry it.
za|Gospel||Mass choirs like Joyous Celebration fill stadiums, and gospel is one of the country’s best-selling sounds.
yor,ibo|Praise and worship||Church bands and choirs play for hours, and gospel stars fill concert halls.
aka|Gospel||Choirs and gospel singers are as popular as any pop star.
jm|Gospel||Church choirs sing at Sunday service, and gospel concerts fill halls at Easter.
ke|Gospel||Gospel songs are some of the biggest hits on the radio.`],["blues","Custom","note","The blues, singing about hard times","Songs that turn trouble into music.",12,`ba|The blues||Born in the Mississippi Delta, then plugged in on Chicago’s South Side.
ne|Desert blues||Tuareg guitar bands like Bombino play long, rolling songs about the desert and exile.`],["jazz","Custom","note","Jazz","Music built on swing and making it up as you go.",12,`ba|Jazz|Early 1900s|Born in New Orleans, from brass bands, blues and ragtime.
us|Jazz||Often called America’s own classical music.
cu|Afro-Cuban jazz||Cuban drummers like Chano Pozo brought their rhythms into jazz in the 1940s.
jp|Jazz kissa||Quiet cafés where people come to listen to jazz records on big speakers.
za|Township jazz||Players like Hugh Masekela mixed jazz with local rhythms.
et|Ethio-jazz|1960s and 70s|Mulatu Astatke mixed jazz with Ethiopian scales.`],["hiphop","Custom","note","Hip hop","Rapping, DJing, breaking and graffiti.",12,`ba|Hip hop|1973|Born at block parties in the South Bronx, where Black, Puerto Rican and Caribbean kids grew up on the same blocks. Now it’s heard all over the world.
pr|Hip hop|1970s|Puerto Ricans in New York were in it from the first parties. B-boy Crazy Legs of the Rock Steady Crew took breaking around the world, DJ Charlie Chase spun for the Cold Crush Brothers, and later Big Pun and Fat Joe went platinum.
jm|Toasting||Talking over records at sound systems, the style that came before rapping. DJ Kool Herc, born in Jamaica, threw the August 1973 Bronx party often called hip hop’s birthday.
aka|Hiplife||Rapping in Twi over highlife beats.
kr|Hip hop||Rap contest shows on TV made rappers into stars.
wol,ser|Rap||Senegal’s rappers rap in Wolof, and a rap movement helped get young people voting in 2011.
ke|Genge||Rappers mix Swahili, English and Sheng street slang.
za|Hip hop||Rappers switch between English, Zulu and township slang.`],["drill","Custom","note","Drill","Dark, hard-hitting rap about street life.",12,`ba|Drill|2010s|It started on Chicago’s South Side.
aka|Asakaa||Kumasi’s own drill, rapped in Twi.`],["rnb","Custom","note","R&B and soul","Love songs and church-trained voices.",12,`ba|R&B and soul||Motown in Detroit and Stax in Memphis, and singers like Aretha Franklin.
jm|Rocksteady||It grew out of American soul and led to reggae.`],["rocknroll","Custom","note","Rock and roll","Loud guitars and a fast beat.",12,`ba|Rock and roll|1950s|Sister Rosetta Tharpe, Chuck Berry and Little Richard set the sound.
us|Rock and roll||It became the sound of American teenagers.`],["house","Custom","note","House and techno","Dance music made with drum machines.",12,`ba|House and techno|1980s|Chicago house and Detroit techno were born in Black clubs.
za|House and amapiano||House music rules the parties, and amapiano (a South African house music style) was born in the townships.`],["gogo","Custom","drum","Go-go","Nonstop funk with a pounding beat.",12,"ba|Go-go||Washington, DC’s own sound, from Chuck Brown. Bands play songs back to back without stopping."],["bounce","Custom","note","Bounce","Fast, chant-along party music.",12,"ba|Bounce||New Orleans call-and-response rap for dancing."],["zydeco","Custom","note","Zydeco","Accordion and washboard dance music.",12,"ba|Zydeco||Louisiana Creole music with accordion and a metal rubboard."],["doowop","Custom","note","Doo-wop","Singing in close harmony.",12,"ba|Doo-wop|1950s|Groups harmonized on street corners and in stairwells."],["karaoke","Custom","note","Karaoke","Everyone takes a turn at the microphone.",12,`jp|Karaoke|1970s|It was invented in Japan. Friends rent a private room for hours.
kr|Noraebang||Song rooms open late, for coworkers and friends.
ph|Videoke||Many homes have a machine, and parties run late.
vn|Karaoke||A speaker comes out at every party.
cn,tw|KTV||Private rooms with snacks for birthdays and work nights.
th|Karaoke||A favorite at restaurants and parties.
us|Karaoke night||Bars hold karaoke nights with a sign-up sheet.
id|Karaoke||Families and friends rent rooms by the hour.
my,sg|KTV||Private rooms for birthdays and work nights.`],["soundsystem","Custom","note","Sound systems","Giant speaker stacks bring the party to the street.",12,`jm|Sound system||Crews play records outdoors, with a selector and a toaster.
ba|Block parties||DJ Kool Herc brought the sound system to the Bronx.
co|Picó||Hand-painted speaker towers play champeta (an Afro-Colombian dance music) on the Caribbean coast.`],["salsa","Custom","note","Salsa","Dance music with Cuban roots and big horn sections.",12,`cu|Son||Salsa grew from son and other Cuban styles.
pr|Salsa||Puerto Rican musicians in New York turned Cuban son into salsa.
co|Salsa||Cali calls itself the salsa capital of the world.
ve|Salsa||A favorite at parties and on the radio.
pa|Salsa||Panama’s Rubén Blades is one of salsa’s great singers.`],["cumbia","Custom","note","Cumbia","A dance rhythm that spread across Latin America.",12,`co|Cumbia||It was born on the Caribbean coast.
mx|Cumbia sonidera||Sound crews play it at neighborhood dances.
pe|Chicha||Cumbia played on electric guitars.
ar|Cumbia villera||A tougher cumbia from Buenos Aires neighborhoods.
sv,gt,hn|Cumbia||It plays at every party and dance.
pa|Cumbia panameña||Accordion and drums, with its own steps.`],["reggae","Custom","note","Reggae and dancehall","Music from Jamaica that went around the world.",12,`jm|Reggae and dancehall||Bob Marley took reggae worldwide, and dancehall rules the parties.
ci|Reggae||Alpha Blondy made Ivorian reggae famous.
za|Reggae||Lucky Dube became one of Africa’s biggest reggae stars.
et|||Rastafarians honor Ethiopia, and some settled in Shashamane.`],["reggaeton","Custom","note","Reggaeton","A dance beat with Caribbean roots.",12,`pr|Reggaeton||San Juan made it a worldwide hit.
pa|Reggae en español||Panama’s Spanish reggae came before reggaeton.`],["afrobeat","Custom","note","Afrobeat and Afrobeats","West African music that took over dance floors.",12,`yor|Afrobeat||Fela Kuti created Afrobeat in Lagos. Today’s Afrobeats stars fill stadiums.
aka|Afrobeats||Ghanaian singers share the stage with Nigerian stars.`],["highlife","Custom","note","Highlife","Guitar and horn dance music.",12,`aka|Highlife||Born in Ghana, and played at weddings and funerals.
ibo|Highlife||Eastern Nigeria has its own highlife bands.`],["rumba","Custom","note","Congolese rumba","Sweet guitars that made Africa dance.",12,`cg,kon|Rumba||It is shared by both Congos and is on UNESCO’s heritage list.
ke,tz|Rumba||Congolese bands played in Nairobi and Dar es Salaam, and the sound shaped local music.`],["kompa","Custom","note","Kompa","Haiti’s dance music.",12,"ht|Kompa||Couples dance close to it at every party."],["merengue","Custom","note","Merengue and bachata","The Dominican Republic’s two big dances.",12,"dr|Merengue and bachata||Merengue is fast. Bachata started as guitar songs of heartbreak."],["steelpan","Custom","note","Steel pan","Drums made from oil barrels.",12,`tt|Steel pan||Trinidad turned oil drums into an instrument, and steel bands compete at carnival.
gd,lc,ag,vc|Steel band||Steel bands play at carnival and Christmas.`],["mariachi","Custom","note","Mariachi","Strolling bands in matching suits.",12,"mx|Mariachi||Bands play for birthdays, weddings and serenatas (serenades)."],["tango","Custom","note","Tango","A close dance born by the river.",12,`ar,uy|Tango||It grew up in the ports of Buenos Aires and Montevideo.
fi|Finnish tango||Finland has its own slower, sadder tango, with a yearly festival in Seinäjoki.`],["filmsongs","Custom","note","Film songs everyone sings","Songs from movies become everyone’s songs.",12,`in|Bollywood songs||Film songs play at every wedding and party.
pk,bd,np,af|Bollywood songs||Hindi film songs are loved here too, and sung at weddings.`],["zouk","Custom","note","Zouk","A smooth dance music from the French Caribbean.",12,`mq,gp|Zouk|1980s|Born in Martinique and Guadeloupe, and made famous by the band Kassav’.
cv|Cabo love||Cape Verde’s own slow zouk fills the dance floors.`],["kizomba","Custom","note","Kizomba","A slow, close partner dance.",12,"mbu|Kizomba|1980s|It was born in Angola from semba."],["accordion","Custom","note","Accordion music","The accordion leads the dance.",12,`co|Vallenato||Accordion, a drum and a scraper tell stories from the coast.
mx|Norteño||Accordion and twelve-string bajo sexto (a bass guitar) from the north.
dr|Merengue típico||Old-style merengue is played on the accordion.
us|Cajun music||Louisiana dance halls play accordion and fiddle.
fi|Humppa||Fast accordion dance music for summer dance pavilions.`],["boogaloo","Custom","note","Boogaloo","Latin rhythms meet Black soul.",12,"ba,pr|Boogaloo|1960s|In New York, Puerto Rican bands mixed Latin rhythms with soul and sang in English and Spanish. “I Like It Like That” was a hit."],["cupping","Custom","cup","Cupping to heal the body","Warm cups leave round marks on the skin, and people say they pull out what’s wrong.",13,`cn|Ba guan||Glass cups and a flame.
tw|||Offered at night markets.
kr|Buhang||Plastic pumps at home.
vn|Giác hơi||For colds and sore backs.
id|Bekam||Often with massage.
sa,ae,ye,iq,my,pk|Hijama||Linked to the Prophet’s teachings.
ir|Hejamat||Done in spring.
tr|Hacamat||Both old and newly popular.
az,uz|||Grandma’s glass jars.
hm,la|||Used with herbs and massage.
qa,bh,kw,om|Hijama||Seen as a healing practice with roots in Islamic tradition.
bn|Bekam||Offered by traditional clinics.
gr|Vendouses||Heated glass cups draw out a cold.`],["coining","Custom","coin","Scraping the skin with a coin to heal","A coin and some oil leave red lines, and are said to let out the “bad wind” that made you sick.",13,`vn|Cạo gió||The first fix for any cold.
kh|Kos khyol||The marks fade in days.
cn,tw|Gua sha||Jade, horn or a spoon.
id|Kerokan||It treats “masuk angin” (catching wind), the Indonesian name for a chill or cold.
la,hm|||Silver and an egg may be used.
my,sg|||Done by aunties and clinics.
th|||Ya dom inhalers help as well.`],["wethair","Belief","water","Wet hair will make you sick","Doctors disagree. Grandmothers don’t care.",13,`ph|||Sleeping with wet hair is said to harm your eyes or mind.
kr,cn,tw,vn|||Dry it before you step outside.
us|||“You’ll catch your death of cold.”
ba|||Cover your head, and don’t go out after a press.
ir,tr,iq,sy,lb,il,am,ge,az|||A draft is the enemy.
th|||Sleeping on wet hair brings headaches.
in,bd,pk|||No head baths when you have a cold.
uz,tj,kz,kg|||Sitting on cold ground is even worse.
aa|||Don’t go to bed with wet hair, or you’ll wake up with a headache.
cy|||Grandma will blame any cold on it.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Night dew and rain on your head will give you a cold.
eg,ly,tn,dz,ma,mr,eh,sd|||Cold air on wet hair will make you ill.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Keep the baby covered, because cold wind brings illness.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Don’t go out with wet hair or bare feet.`],["warmwater","Custom","water","Drink warm water, not cold","Ice water shocks the stomach.",13,`cn,tw|||Hot water fixes most problems.
vn|||Warm water with honey or lemon.
kr|||Warm barley tea is given to anyone feeling unwell.
hm|||Warm water only after birth.
in|||Warm water in the morning, from clay or copper pots.
ir,uz,tj|||Hot tea cools you down.
mn|||Milk tea, all day.
tm|||Green tea, hot, even in desert heat.
bo|||Hot water first thing in the morning.`],["cureall","Custom","bowl","A home remedy for everything","Rub it on, drink it or both.",13,`ba|||Vicks, castor oil, ginger ale and prayer.
ph|||Vicks, efficascent oil (a menthol rub) and lambanog (coconut liquor).
vn|||Green eagle oil.
th|||Ya dom inhalers and tiger balm.
sg,my|||Axe oil and Tiger Balm.
id|Jamu||Turmeric, tamarind and ginger in a bottle.
in|Haldi doodh||Warm milk with turmeric for colds and coughs, used long before cafés sold “turmeric lattes.”
pk,bd|||Honey, black seed and ghee.
sa,ae,om,ye|||Black seed, honey and frankincense water.
kr|||Ginseng for dad, kimchi for all.
jp|||Salt plums.
cn|||Goji, ginger and red dates.
ir|Nabat||Rock sugar in hot tea.
tr|||Lemon cologne and mint tea.
am,ge|||Thyme tea and strong spirits.
il|||Chicken soup, and more chicken soup.
ps,jo,lb,sy|||Sage, thyme or mint tea for any stomach.
mn,kz,kg|||Fermented mare’s milk.
lk|Samahan, paspanguwa||Five herbs boiled down.
bt,bo,np|||Pills blessed by monks.
us|||Honey and lemon tea, and plenty of rest.
aa|||Tiger Balm, White Flower oil and Salonpas patches fix almost everything.
qa,bh,kw|||Black seed, honey and warm milk.
mv|Dhivehi beys||Herbs and oils from island healers.
tl|||Leaves, roots and massage from a village healer.
cy|Zivania||The strong spirit is rubbed on sore backs and chests.
tm|Chal||Fermented camel’s milk is drunk for strength.
uz|||Hot broth, herbs and melted sheep’s tail fat.
bn|||Herbs, oils and roots from the forest.
az|||Honey, quince seed tea and broth.
mm|||Ginger, tamarind and balm.
py|Pohã ro’yrã||Fresh herbs pounded for tereré (iced mate tea).
ru|||Mustard plasters, hot tea with honey, and garlic for every cold.
it|||Grandma’s remedies: chamomile tea, and never go out with wet hair.
pl|||Garlic, honey and raspberry syrup for a cold.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Leaves, bark and bitter drinks come before the clinic.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|Bush tea||There’s a leaf for everything, boiled first thing in the morning.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Roots, bark and leaves from someone who knows.
eg,ly,tn,dz,ma,mr,eh,sd|||Cumin, sage, black seed, honey and olive oil.
et,er,so,dj|||Garlic, ginger, black seed and holy water or verses.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,cl,ar,uy|||Chamomile, oregano, lime, honey and vapor rub.`],["massage","Custom","hand","Traditional massage","It hurts, then it helps.",13,`th|Nuad Thai||Like yoga someone else does for you.
la,kh|||Temple-taught pressure and stretch.
cn|Tui na||Pressing along the body’s energy lines.
jp|Shiatsu||Fingers instead of needles.
ph|Hilot||Reads the body for cold spots.
id,my|Urut||Passed down in families.
in|Abhyanga||Warm oil for babies, brides and all.
lk|||Herbal oil and steam.
tr|||Foam, scrub and slap.
tw|||Foot reflexology, with yelling.
kr|||Scrubbed pink at the bathhouse.`],["morningmove","Custom","sun","Exercise together at sunrise","Parks belong to grandparents.",13,`cn|Tai chi, guangchang wu||Slow forms, then speakers and fans.
tw|||Walk backward and clap.
vn|||Lakeside aerobics at 5 a.m.
jp|Radio taiso||The same piano tune since 1928.
kr|||Full hiking gear for a small hill.
in|Yoga||And laughing clubs.
sg,my|||Void deck and park groups.
th|||Aerobics at dusk.
ir|Zurkhaneh||Men swing heavy wooden clubs while a drummer recites poetry.
ph|||Zumba in the plaza.
us|||Mall walkers.
ba|||Line dance class and walking groups.`],["mancala","Custom","game","Mancala, the game of seeds and holes","One of the oldest games people still play.",14,`ba|Oware, mancala||Carried from Africa and now taught in schools.
ph|Sungka||Played with cowrie shells.
id|Congklak, dakon||Shells or seeds on carved boards.
my,bn,sg|Congkak||Sing as you drop them.
in|Pallanguzhi||Tamarind seeds, in the south.
lk|Chanka, olinda||A New Year favorite.
mv|Ohvalhu||Eight holes on each side.
kz|Togyzkumalak||Nine balls in each hollow.
kg|Toguz korgool||A national mind sport.
vn|Ô ăn quan||Children draw the board in dirt.
th|Mak khum||Played at home and festivals.
sy,ye,sa|||Scooped in sand or wood.
yor|Ayò||Elders play fast under a tree.
aka|Oware||A gold-dust king’s game and a child’s game.
ibo|Okwe||Played in holes in the ground.
wol,mdk,men,tem|Wure, wori, warri||Same seeds, same arguments.
ewe,fon|Adi||Carved boards are passed down.
hau,ful|Dara||Often scooped out of sand.
mbu|Kiela||Four rows and long thinking.
mak|Ntxuva||Played by men in the shade.
mlg|Katra||Beside fanorona (a Malagasy board game), the island’s own board game.
bb,ag|Warri||It came with the enslaved, and Antigua has produced champions.
tt,gd,lc,vc,dm,sr,jm|Warri, awari||Once played at wakes.
tz|Bao||Coffeehouse masters plan many moves ahead.
ug|Omweso||Once played at royal courts.
mw|Bawo||Played under mango trees.`],["tugofwar","Custom","rope","The whole village pulls the rope","Who wins may decide the harvest.",14,`kr|Juldarigi||Giant straw ropes as thick as a car.
kh|Teanh prot||Men against women at New Year.
vn|Kéo co||Some pull a rattan vine.
ph|Punnuk||Ifugao teams pull in the river.
jp|||Okinawa’s rope weighs tons.
us|||Field day and company picnics.
cn,tw|||School sports day glory.
id|Tarik tambang|August 17|Independence Day fun.
af,in,pk|||Played at fairs and schools.`],["stones","Custom","game","Jacks and tossing stones","Toss one up, grab the others, and catch it before it falls. All with one hand.",14,`kr|Gonggi||Played with five small plastic stones. You catch them on the back of your hand to score.
jp|Otedama||Small beanbags, often sewn by grandmothers, are tossed and caught.
in|Gitti, pachka||Girls play it with five smooth pebbles.
np|Gatta||Children play it with pebbles at school.
ph|Sintak||Played with small stones, seeds or shells.
th|Mak keb||Children toss and catch five pebbles.
vn|Chơi chuyền||Toss a ball, and pick up chopsticks before you catch it.
id|Bekel||Bounce a rubber ball, and pick up shells before you catch it.
my,sg|Batu seremban||Five little cloth bags filled with seeds or rice.
mn|Shagai||Played with sheep ankle bones, which are also used to tell fortunes.
kz,kg,uz,tj|Asyk, oshiq||Players throw a sheep bone to knock others out of a line or circle.
tr,ir|||Children toss and catch five stones or small bones.
il|Hamesh avanim||The name means “five stones”. Kids play it with small metal cubes.
us|Jacks||Bounce a small ball, and grab the metal jacks before you catch it.
ba|||Jacks, marbles and hopscotch on the block.
jm,tt,bb,gy|Jacks||Bounce the ball, and grab the jacks before it drops.`],["doubledutch","Custom","rope","Jump rope","Sing the rhyme and don’t trip.",14,`ba|Double Dutch||Black girls in city streets turned it into art and sport.
us|||Playground rhymes and jump rope for charity.
kr|Gomujul||Elastic bands and songs.
cn,tw|||Jump over a chain of rubber bands.
vn|Nhảy dây||Ankles, knees, waist, head.
id|Lompat karet||A rope of rubber bands.
ph|Luksong tinik, Chinese garter||Leap higher each round.
my,sg|Zero point||Rubber bands, again.
in,lk,np|||Skipping songs at school.
jm,tt,bb|||Skipping with a long rope and rhymes.`],["handgames","Custom","hand","Clapping games","Songs you learned from older girls.",14,`ba|||Miss Mary Mack, Rockin’ Robin and Down Down Baby.
us|||Patty-cake and Miss Susie.
jp|Janken||Rock, paper, scissors decides it all.
kr|||Ssei ssei ssei, and gawi bawi bo (rock, paper, scissors).
cn|||“You clap one, I clap one.”
ph|||Kids clap to songs like “Nanay, Tatay” (“Mother, Father”) and “Bahay Kubo.” (“Nipa Hut”)
id|Hompimpa||Palms up or palms down.
in|||“Aao Milo Shilo Shalo” is a clapping rhyme every schoolgirl knows.
aka,ewe,yor,ibo,gaa|Ampe||Girls jump, clap and land a foot.
za|||Girls clap, stamp and sing ibeshu (a clapping game) steps.
mx|||Clapping games like “Chocolate” fill recess.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi|||Ring games under the moon, such as Brown Girl in the Ring.`],["playcards","Custom","game","Playing cards together","Talk trash, keep score, and never renege.",14,`ba|Spades, bid whist, tonk||You don’t just sit at the table. You have to know how to play.
us|||Poker, rummy, euchre and Uno fights.
kr|Hwatu||Flower cards slap the blanket.
jp|Karuta, hanafuda||Grab the poem before it’s read.
vn|Tiến lên||Winner goes first.
ph|Tong-its, pusoy||At parties, and at wakes.
cn|Doudizhu||Two farmers against a landlord.
in|Teen patti|Diwali|Luck for the new year.
np||Tihar and Dashain|“Marriage” is a popular card game.
pk,bd|||Rung and Twenty-Nine.
ir|Hokm||Partners read each other’s eyes.
sa,kw,ae,bh,qa|Baloot||The Gulf’s favorite.
iq,sy,lb,jo,ps|Tarneeb, trix||Plays until dawn in Ramadan.
il|Taki||A card game many children know.
th,la,kh|||Card games pass the night at family gatherings.
hm|||New Year ball toss is better for flirting.
mv|Digu and thaasbai||Card games run late on the porch.
tl|||Cards help pass the long nights of a wake.
cy|Pilotta||The coffeehouse card game.
mn|||Cards and ankle-bone games on long winter nights.
tt|All fours||Signals across the table are an art.
jm,gy,bb,ht|||Cards go on until somebody quits.
cu,pr,dr|Brisca||Spanish cards and loud partners.
es|Mus||Partners cheat with their faces, legally.
ar|Truco||Half the game is lying.
uy|Truco||Best played with a partner who reads your eyebrows.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl|||Spanish cards and a lot of signals.`],["tiles","Custom","game","Dominoes and tile games","Slam them. That’s part of it.",14,`ba|Bones||Dominoes, with talk as sharp as the play.
cn|Mahjong||Four people and a whole night.
tw|||Taiwanese mahjong uses sixteen tiles a hand, not thirteen.
jp|||Mahjong parlors and late nights.
sg,my|||Animals and flowers add points.
ph|||Often at wakes, to help the family.
vn,th|||Dominoes and mahjong at New Year.
iq,tr|Okey, domino||Cafes rattle with it.
az,am,ge|||Loto (bingo) and dominoes in the yard.
us|||Dominoes in Texas, and mahjong clubs.
bh,ye,sa|||Dominoes slap the table at the coffeehouse.
il|Rummikub||The tile game was created by an Israeli family.
ps|||Friends play dominoes for hours at the café.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|Dominoes||Slammed, never placed.
eg,ly,tn,dz,ma,mr,eh,sd|||Dominoes clack in the café until late.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Dominó||Four friends, a small table and big claims.`],["backgammon","Custom","game","Backgammon","A board, tea and two people who won’t stop talking.",14,`tr|Tavla||Numbers are called in Persian.
ir|Takhteh nard||Played for two thousand years or more.
am,az,ge|Nardi||Every courtyard has a master.
sy,lb,jo,ps,iq|Tawleh||Cafe tables and sidewalks.
il|Shesh besh||Played everywhere, from beach cafés to army bases.
cy|Tavli||Men play for hours at the village coffee shop.
af,uz,tm|||Carved boxes and fast hands.`],["chess","Custom","game","Chess and other board games","Quiet games that start loud arguments.",14,`cn|Weiqi, xiangqi||Crowds give free advice in the park.
kr|Baduk, janggi||Grandfathers own the park benches.
jp|Go, shogi||Captured pieces switch sides.
tw|||Xiangqi (Chinese chess) is played on temple steps and park tables.
vn|Cờ tướng||Human chess at festivals.
in|Chaturanga, carrom||Chess began here.
ir|Shatranj||“Checkmate” comes from Persian.
am|||Chess is a school subject.
mm,th,kh|||Their own chess, with older rules.
mn|Shatar||Camels stand in for bishops.
bo|Mig mang||Go on a bigger board.
pk,bd,np,lk|Ludo, carrom||Played on every porch.
il|||Parks and clubs are full of players.
ps|Tawla||Backgammon games clatter in cafés and on doorsteps.
mlg|Fanorona||A board game found across the island.`],["yut","Custom","game","Holiday games","Sticks, dice and a lot of shouting.",14,`kr|Yunnori||Four sticks decide pig, dog, sheep, cow or horse.
jp|Sugoroku, hanetsuki||Lose a point, get ink on your face.
vn|Bầu cua||Bet on the gourd, crab, shrimp or fish.
cn|||Dice for mooncakes (sweet festival pastries) in Xiamen.
hm|Pov pob||Toss a ball to someone you like.
kh|Chol chhoung, angkunh||Teams throw scarves and knock seeds.
lk|Pancha||Shells and dice at April New Year.
tl|||Cards and dice on holidays.
la|Petanque||At New Year and any weekend.
np|Langur burja||Dice with a crown, flag and spades (a card game).
mn|Dembee||Finger games and songs.`],["takraw","Custom","shoe","Kicking games where the ball can’t touch the ground","Feet, knees and heads. No hands.",14,`kr|Jegichagi||Kick a coin wrapped in paper and keep it in the air.
cn|Jianzi||Feathers on a weighted disk.
vn|Đá cầu||Office workers kick a feathered shuttlecock on lunch break.
my,th|Sepak takraw||Volleyball played upside down.
id,sg,bn,la|Sepak takraw||Rattan ball, flying kicks.
ph|Sipa||The old national sport.
mm|Chinlone||A team sport with no opponent.
jp|Kemari||Court nobles in tall hats.
us|||Hacky sack.`],["kabaddi","Custom","shoe","Tag games","Run in, touch someone, and get out.",14,`in,bd|Kabaddi||Raiders say “kabaddi” over and over in one breath while tagging players.
pk,np,lk,ir|Kabaddi||Villages have star players.
id|Gobak sodor||Cross the lines without being tagged.
ph|Patintero||Kids guard chalk lines, and it’s best played on moonlit nights.
my,sg|Galah panjang||Chalk lines on any road.
th|Ti chap||Raiders hum in one breath instead of saying a word.
kr|||Squid game started as a schoolyard drawing.
us,ba|||Red Rover, freeze tag and hide-and-go-seek until the streetlights come on.`],["wrestle","Custom","rope","Traditional wrestling","Skill, prayer and respect before the push.",14,`jp|Sumo||Salt first, then thunder.
kr|Ssireum||Hold the sash and lift.
mn|Bökh||Winners dance like eagles.
tr|Yağlı güreş||Olive oil makes it harder.
ir|Koshti||Started in houses of strength.
in,pk|Kushti||In earth mixed with oil and turmeric.
kz,kg,uz,tj,tm|Kurash, kures||No leg grabs in some styles.
ge,az,am|||Music plays while they grapple.
th,kh,la,mm|||Kickboxing begins with a dance to honor teachers.
id,my,bn,sg|Silat||A dance that can hurt.
ph|Arnis, dumog||Sticks, then hands.
cn|Shuai jiao||One of the oldest martial arts.
vn|Vật||Spring festival matches.
us|||Friday night in the gym, or on TV.
wol,ser|Làmb||The national sport, with drums and charms.
hau|Dambe, kokawa||Boxing with one wrapped fist, and wrestling.
ibo|Mgba||Village heroes are made in the ring.
mdk,bam,bal|||Held after harvest, with drums.
mlg|Moraingy||Bare-fisted fights to music.
mbu|Engolo||A kicking game some link to capoeira.
mq|Danmyé||A fight and a dance with drums.
cu|Maní||A fighting game the enslaved played in a ring.
ss|||Matches between villages draw huge crowds.
ne|Kokowa||The national championship gives a sword to the winner.
ch|Schwingen||Wrestlers in burlap shorts throw each other in sawdust.
br|Capoeira||A martial art hidden in a dance, started by enslaved Africans.`],["streetlights","Custom","hello","Be home before dark","Outside until somebody’s mother yells your whole name.",14,`ba|||Be on the porch when the lights come on.
us|||Bikes in the yard show where everyone is.
ph|||“Uwi na!” echoes down the street.
in,pk,bd,lk|||Cricket in the lane until the ball is lost.
id,my,vn,th|||Home before dusk, when spirits walk.
iq,sy,lb,jo,ps,tr|||Football until the call to prayer.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Be inside before dark, or before your mother calls twice.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Home before dark, or a switch is waiting.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Night is for stories, and children stay near the fire.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|||Play outside until someone yells your full name.`],["tipping","Custom","coin","Tipping at restaurants","Servers count on it.",15,`us|||Fifteen to twenty-five percent is common at a sit-down meal.
ba|||Tip your barber, braider and the church musicians.`],["potluck","Custom","pot","Everybody brings a dish","The table looks strange and tastes great.",15,`us|Potluck||Casseroles, salads and three kinds of pie.
ba|||Who made the potato salad?
ph|Ambagan, KKB||Everyone chips in.
in|||Community picnics with a sign-up sheet.`],["fridaynight","Custom","star","High school football on Friday nights","The whole town watches teenagers play.",15,`us|||High school football, marching bands and chili at the stand.
ba|||The band battles at halftime matter more than the score.
jp|Koshien|Summer|The nation stops for high school baseball.
in|||School cricket and kabaddi (a South Asian tag game) finals.
ph|||Barangay basketball leagues, in slippers.`],["superbowl","Custom","pot","The big game is like a holiday","Nobody works well the next day.",15,`us|Super Bowl Sunday|February|Wings, dip, ads and a halftime show.
ba|||Spades (a card game) in the kitchen, the game in the den.
pk,in,bd,lk|||Cricket finals empty the streets.
ph|||Boxing nights stop traffic.
ca|Hockey night||Hockey games are a national ritual.
mc|The Grand Prix|May|The whole country turns into a race track.
au|The Melbourne Cup|First Tuesday of November|The horse race that stops the nation.`],["prom","Custom","dress","Prom, the last dance of high school","Corsages, photos and a curfew.",15,`us|Prom|Spring|Limos, or a parent’s minivan.
ba|Prom send-off|Spring|The whole block comes out to see the outfit, the car and the red carpet.
ph|JS Prom|February|The cotillion (a formal debut dance) needs weeks of practice.`],["graduation","Custom","hat","The whole family celebrates a graduation","One person walks. Everyone did the work.",15,`ba|||Air horns, stoles and yard signs. The whole row stands up and cheers.
us|||Caps in the air and an open house.
kr|||Flowers, then jjajangmyeon (black bean noodles) with the family.
ph|||Medals are pinned on by parents.
jp|||The second button goes to someone you like.
in|||Garlands, sweets and a photo in the paper.
vn|||Sunflowers and teddy bears.
id|Wisuda||Families rent whole buses.
th|||Photos start at dawn.
hw|||Graduates wear so many lei that they’re stacked up to their eyes.
nl|||Graduates hang a flag and their school bag outside the house.
dk|The student cap||Graduates wear sailor-style caps and ride open trucks from house to house.`],["groundhog","Belief","tree","Animals that predict the weather","Look at the shadow, ants or sheep.",15,`us|Groundhog Day|February 2|See a shadow, get six more weeks of winter.
ba|||Grandma’s knee is better than the news.
jp|||Cats washing their faces mean rain.
in|||Peacocks dance before the monsoon.
vn|||Low dragonflies mean rain.
kr|||Swallows flying low mean rain.
ph|||Ants marching mean a storm.
mn,kz,kg|||Elders read the winter in livestock and stars.
bd|||Frogs call the rain.
ca|Wiarton Willie|February 2|Ontario’s groundhog predicts spring.
de|Candlemas badger|February 2|German farmers watched the badger, and immigrants brought the idea to Pennsylvania.`],["kwanzaa","Custom","candle","Seven days for seven principles","Unity, self-determination, shared work, cooperative economics, purpose, creativity and faith.",16,"ba|Kwanzaa|December 26 to January 1|Maulana Karenga created it in 1966. Families light the kinara (a seven-candle holder), pour libation (a drink poured out for the ancestors) and share the karamu feast."],["thetalk","Custom","hello","Parents give “the talk”","Families prepare children for how others may treat them.",16,"ba|||Children learn how to stay calm and safe if police stop them."],["divinenine","Custom","hand","Fraternities and sororities","Letters, colors, calls and service.",16,`ba|The Divine Nine||Nine historically Black fraternities and sororities, founded from 1906 on.
us|||Greek life, reunions and secret handshakes.
aa|||Asian American fraternities and sororities date to the 1910s and 1920s.|Rho Psi Society`],["secondline","Custom","note","Dancing behind a brass band in the street","If you follow the band, you’re the second line.",16,`ba|Second line||New Orleans clubs parade on Sundays. Jazz funerals begin slow and end in dance.
us|||Wedding parties across the country borrow it.
tt|||Steel bands pull a crowd behind them.
ht|Rara|Lent|Bamboo trumpets lead a walking crowd.
cu|Comparsa||The conga line picks up everyone.
pr|Parranda|December|Singers wake friends at midnight, and each house joins the next.
bs|||People rush behind the Junkanoo (a Bahamian street parade) band.`],["geechee","Custom","basket","Gullah Geechee ways live on the coast","Islands from North Carolina to Florida kept language, food and craft close to West Africa.",16,"ba|||Sweetgrass baskets, red rice, praise houses, ring shouts and a creole language."],["reddrink","Custom","cake","Red drinks with meaning","Red stands for blood, strength and joy.",16,`ba|Red drink|Juneteenth|Hibiscus tea, strawberry soda and red velvet cake. The drinks may recall the hibiscus and kola nut teas of West Africa.|Smithsonian magazine
wol,ser|Bissap||Cold hibiscus for guests.
hau,yor|Zobo||Hibiscus with ginger and cloves.
bam,mdk|Dabileni, wonjo||Sold in bags at every corner.
aka,gaa|Sobolo||Hibiscus with ginger and pineapple.
jm,tt,bb,gd,lc,vc,ag,kn,dm,gy,bs,bz,vi|Sorrel|Christmas|Hibiscus, ginger, clove and rum.
ht|||Hibiscus and cherry drinks at the holidays.
ibo|Kola||Red or white kola nut opens any serious talk.`],["oralhistory","Custom","book","Family history is carried by word of mouth","Records were lost or never kept, so elders are the library.",16,`ba|||Family Bibles, reunions, oral history and DNA tests help fill gaps left by slavery.
am|||Survivors’ stories are kept by grandchildren.
hm|||Clans and songs remember who came from where.
vn,kh,la|||Families piece together who was lost.
mv|Raivaru||Long sung poems were passed down by ear.
tl|Lia-na’in||“Owners of the word” keep the family’s history and speak at ceremonies.
cy|Tsiattista||Rhymed verse duels are made up on the spot.
tm|||Children learn the names of seven forefathers.
kz,kg,mn|||Children learn the names of seven generations of fathers.
bo|Gesar||Bards sing one of the longest epics there is.
il|Passover|Spring|The story of leaving Egypt is told to children at the table.
ge|||Toasts retell the stories of those who died.
hw|Moʻokūʻauhau, hula||Chanted family trees and hula keep history alive. The Kumulipo chant traces the chiefs’ line back to the creation of the world.
ie|Seanchaí||Storytellers carried old tales and family histories by heart.
au|Songlines||Aboriginal songs map the land and its stories.
pw|Storyboards||Carved boards tell legends and history.
mh|Stick charts||Navigators mapped ocean swells with sticks and shells.
fm|Navigation||Master navigators read the stars and swells, and pass it on by memory.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Family lines are kept by memory and song.
eg,ly,tn,dz,ma,mr,eh,sd|||Grandmothers hold the old tales, told only after dark.
et,er,so,dj|||Children learn their fathers’ names for many generations.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Clan names and praise names carry the history.`],["bigmama","Custom","house","Grandmother runs the family","She holds the recipes, the rules and the good candy.",16,`ba|Big Mama, Madea, Nana||She raised the children, and half the neighborhood.
ph|Lola||Spoils you, then tells your mom.
kr|Halmeoni||Her cooking has “son-mat,” a hand taste nobody else can copy.
cn|||Four names for grandma, by side and region.
in|||Dad’s mom (dadi) and mom’s mom (nani) each have their own say.
il|Savta||Eat first, talk later.
am,ge|Tatik, bebia||She keeps the recipes and the family stories.
hm|Pog, niam tais||The one who knows the herbs.
us|||Nana, Mimi, Grammy and Memaw.
mv|Maama||Grandmother’s house is where everyone eats.
tl|Avo||Grandparents are honored, and the crocodile is called avo too.
cy|Yiayia||She feeds first and asks questions later.
es|||Croquettes from the abuela can’t be copied.
nr|||Belonging passes through the mother’s line.
pw|||In Palau’s mother-line clans, senior women choose the chiefs.
mh|||Land and clan pass down through the mother’s line.
fm|||Clans pass through the mother’s line.
it|La nonna||Grandma’s kitchen is the center of the family.
gr|Yiayia||Grandma cooks, advises and keeps everyone in line.
pl|Babcia||Grandma helps raise the kids and cooks Sunday dinner.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Grandmothers raise, teach and settle things.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||Granny’s house is the center of everything.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Grandmothers raise the children and tell the stories.
mx,gt,hn,sv,ni,cr,pa,co,ve,ec,pe,bol,py,cl,ar,uy|Abuela||Sunday, advice and the recipe nobody wrote down.`],["funeralfan","Custom","flower","Paper fans keep the church cool","A funeral home’s ad on one side, Dr. King on the other.",16,`ba|||Ushers hand them out, and they move with the choir.
jp|Uchiwa||Summer festivals and pop concerts.
kr|Buchae||Given at Dano (a Korean spring festival) for the hot months.
cn|||Folding fans hold poems.
vn|||Fan sellers show up with the heat.
in|||Hand fans of palm leaf and cloth.
ph|Abaniko||A folding fan every lola (grandmother) keeps in her purse.`],["peoplehood","Custom","hello","Asking “Who are your people?”","Two questions in and you’re probably cousins.",16,`ba|||It means which town, church and family.
ph|||Which province, and do you know my tita?
kr|||Which hometown, clan and school?
cn|||A shared hometown makes people feel close right away.
lb,ps,sy,jo|||Which village, and which family?
in|||Your last name starts the conversation.
hm|||Same clan? Then you can’t date.
am|||Last names ending in -ian or -yan start the talk, then which city your family came from.
nz|Pepeha||Māori introduce themselves by their mountain, river, canoe and tribe.
sb|Wantok||Anyone who speaks your language is family you can call on.
nr|Twelve tribes||Everyone belongs to one of twelve tribes, shown by the twelve points of the star on the flag.
pg|Wantok||Everyone who speaks your language is family you can count on.
yor,ibo,hau,efi,aka,ewe,gaa,fon,mdk,wol,ser,ful,bam,men,tem,kro,bal,kon,mbu,til,tik,mak,mlg|||Your family name tells people your town and your story.
jm,tt,bb,bs,gy,gd,lc,vc,ag,kn,dm,bz,vi,cu,dr,pr,ht,sr,mq,gp,cw,aw,gar|||“Who you belong to?” places you in seconds.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Your clan name tells people who you may marry.
jpu|“What generation are you?”||Issei, Nisei, Sansei and Yonsei count from the first to arrive. Elders also asked which camp your family was in.`],["culturenight","Custom","mask","Culture nights on campus","Once a year, a college student club puts on a big show of dances, songs, skits and fashion from their heritage. Friends and families fill the auditorium.",17,`aa|||Asian American student clubs at many colleges each put on their own culture night.
cnu|Chinese Culture Night||Chinese student clubs put on lion dances, ribbon dances and skits.
kru|Korean Culture Night|Spring|Korean student clubs put on drumming, fan dances, K-pop covers and skits.
vnu|Vietnamese Culture Night|Spring|Vietnamese student associations stage a play, fan dances and an áo dài (a long Vietnamese tunic dress) fashion show.
phu|Pilipino Culture Night (PCN)|Spring|Students spend months rehearsing folk dances like tinikling (dancing between clapping bamboo poles) and a play about growing up Filipino American.
inu|Culture shows||South Asian student groups put on shows with Bollywood, bhangra and classical dance.`],["saturday","Custom","book","Language school on weekends","While friends watch cartoons, you copy characters.",17,`aa|||Nearly every community runs weekend language schools, though plenty of kids never go.
am,lb|||Community schools teach the alphabet and dance.
ba|||Saturday freedom schools taught history and reading.
cnu|Chinese school|Weekends|Reading, writing and a lot of copied characters.
twu|||Traditional characters, bopomofo (a phonetic alphabet) and sometimes Taiwanese Hokkien.
jpu|Japanese school|Saturdays|Some schools are over a hundred years old.
kru|Hangul school|Saturdays|Often held in church classrooms.
vnu|Việt ngữ|Weekends|Classes at temples and churches.
inu|Sunday school|Weekends|Language, scripture and classical dance at the temple.
pku|||Quran class and Urdu on weekends.
bdu|||Bangla songs, dance and letters.
mnu|||Some weekend schools teach language, dance and the horsehead fiddle (a two-string fiddle).
bou|Sunday school|Weekends|Tibetan letters, songs and dance.
ilu|Hebrew school|Afternoons and weekends|Hebrew clubs and scouts keep the language going.
cyu|Greek school|Afternoons and Saturdays|Language, dance and poems for national days.
btu|Nepali class|Weekends|Elders teach reading and songs at community centers.
mmu|||Monasteries hold Burmese class.
npu|||Language and Sherpa or Newar dance classes.
lku|Dhamma school|Sundays|Temples teach language and meditation.
thu|||Temples run Thai classes and summer camp.`],["translate","Custom","hello","The kids translate for the parents","Bank, doctor and phone company by age nine.",17,`aa|||Common for the kids of recent immigrants.
hm,vn,kh,la|||Refugee families leaned on the oldest child.
btu|||Children help grandparents with mail and doctors.
afu|||Children handle the phone calls.`],["twonames","Custom","book","One name at school, another at home","One for school, one for grandma.",17,`aa|||Some use an English name at school and another with family.
cn,tw,sg|||English names are picked in school.
kr|||Cafes ask for a name, and you make one up.
th|||Foreigners learn the nickname.
ba|||A government name and a street, family or church name.
cnu|||Some families carry a “paper name” taken to get past the exclusion laws, and a real one kept at home.
jpu|||Some have an American first name and a Japanese middle name.
vnu|||Last name first at home, last name last at school.`],["removeshoesparty","Custom","house","Everyone’s shoes pile up at the door at parties","Find your pair by feel.",17,`aa|||In many homes, shoes come off at the door.
in|||Shoes pile up at the door, and dinner comes late in the night.
hw|Slippers at the door||Everyone leaves their slippers (flip-flops) outside, at home and at parties.`],["fusion","Custom","pot","Dishes that mix two cultures","Homesick cooks used what they could find.",17,`aa|||California rolls, Korean tacos and Spam musubi (rice wrapped with seaweed).
ba|||Yakamein (beef noodle soup) in New Orleans mixes noodles, beef broth and Creole spice.
us|||Tex-Mex, Cajun and New York pizza.
ph|||Spaghetti with hot dogs.
jp|||Curry, tonkatsu (breaded pork cutlet) and omurice (an omelet over rice).
in|||Gobi Manchurian (an Indian-Chinese dish of fried cauliflower in soy-chili sauce).
kr|||Corn cheese and bulgogi (marinated beef) burgers.
mu|Dholl puri||Indian, Creole, Chinese and French on one plate.
sc|||Creole curries with breadfruit and grilled fish.
pe|Chifa, Nikkei||Chinese and Japanese Peruvians shaped the national menu.
ar|||Italian, Spanish and Jewish kitchens share one street.
tsn|Chop suey||The dish is often traced to Taishanese home cooking.
mo|Minchi||Ground meat, potatoes and soy sauce, a Macanese home dish.
hai|Hainanese chicken rice||Cooks from Hainan made it famous in Singapore and Malaysia.
cnu|||Chop suey, egg foo young and orange chicken were built for American kitchens.
twu|Bubble tea||Taiwanese shops in California helped make it an American habit.
jpu|||Spam musubi (rice wrapped with seaweed), California rolls and teriyaki plates.
kru|||Korean tacos, kimchi fries and budae jjigae (army base stew).
vnu|Viet-Cajun crawfish||Gulf Coast families added garlic butter and citrus to the boil.
phu|||Sisig (sizzling chopped pork) tacos, ube everything and spaghetti with hot dogs.
inu|||Masala fries, curry pizza and paneer tacos.
pku|||Halal smash burgers and tandoori wings.
lku|||Lamprais (rice baked in banana leaf) and hoppers at weekend pop-ups.
afu|||Bolani (stuffed flatbread) at the farmers market.
hmu|||Hmong egg rolls are a favorite at fundraisers and parties.
khu|The pink box||California donut shops made it famous, many of them Cambodian-run.
thu|||Pad thai became many Americans’ first Thai dish.
mmu|||Tea leaf salad found fans in San Francisco.
lbu|Delta kibbe||Lebanese families in Mississippi made it a local dish.
yeu|||Saltah (meat stew) and mandi in strip malls, and bodega chopped cheese.
bou|||Momo (Himalayan dumplings) trucks and beef noodle shops in Queens.
mnu|||Buuz (steamed dumplings) sold at festivals and from home kitchens.`],["towns","Custom","lantern","Neighborhoods that feel like home","Signs change, smells change, and grandma can bargain.",17,`aa|||Chinatown, Koreatown, Little Saigon, Little Tokyo, Filipinotown and Little India.
ba|||Harlem, Bronzeville, Sweet Auburn, Tulsa’s Greenwood and Leimert Park.
us|||Little Italy, Greektown, Little Havana and Pilsen.
fzh|Little Fuzhou||East Broadway in Manhattan and Sunset Park in Brooklyn have large Fuzhounese communities.
cnu|Chinatown||San Francisco’s is the oldest in the country. New York, Boston, Chicago, Philadelphia and many others have one too.
twu|||San Gabriel Valley and Flushing have whole blocks of Taiwanese food.
jpu|Japantowns||Little Tokyo in Los Angeles, and the Japantowns of San Francisco and San Jose, are the last three left.
kru|Koreatown||Los Angeles has the largest. Others are in New York, New Jersey, Georgia and Texas.
vnu|Little Saigon||The one in Orange County, California, is the largest. Houston and San Jose have big ones.
phu|Little Manila||Stockton had an early one. Los Angeles has Historic Filipinotown, and Daly City has a large community.
inu|Little India||Edison and Jersey City, New Jersey, Devon Avenue in Chicago and Jackson Heights in Queens.
pku|||Devon Avenue in Chicago and Hillcroft in Houston.
bdu|Banglatown||Hamtramck, Michigan, and Jackson Heights, Queens.
npu|||Jackson Heights, Queens, and the Dallas area.
btu|||Columbus, Akron, Pittsburgh and Harrisburg have large communities.
lku|||Staten Island, New York, has a cluster of restaurants and a temple.
afu|Little Kabul||Fremont, California. Northern Virginia and Sacramento have big communities too.
hmu|Hmongtown||Markets in St. Paul sell herbs, papaya salad and stuffed chicken wings.
lau|||Temples anchor communities in California, Texas, Minnesota, Illinois and Tennessee.
khu|Cambodia Town||Long Beach, California. Lowell, Massachusetts, is another center.
thu|Thai Town||Los Angeles named one in 1999.
mmu|||Fort Wayne and Indianapolis, and the Bay Area in California.
idu|||South Philadelphia and Southern California have large communities.
mnu|||Denver and Arlington, Virginia. Kalmyk families settled in New Jersey in the 1950s.
bou|||Jackson Heights, Queens, and Minneapolis and St. Paul.
iru|Tehrangeles||Westwood, Los Angeles, has Persian bookstores and ice cream.
iqu|||Metro Detroit, and El Cajon, California.
syu|Little Syria||A neighborhood in lower Manhattan from the 1880s.
lbu|||Dearborn, Michigan, and older communities in Ohio, Massachusetts and the South.
psu|||Paterson, New Jersey, has a street named Palestine Way. Bridgeview, Illinois, is another center.
yeu|||Dearborn, Michigan, where many came to work in auto plants.
tru|||Paterson, New Jersey, and Sunnyside, Queens.
geu|||Brooklyn has Georgian bakeries with a round clay oven.
amu|Little Armenia||Glendale and Hollywood. Fresno and Watertown, Massachusetts, are older centers.
cyu|||Astoria, Queens, has Cypriot clubs.
uzu|||Brooklyn, and Rego Park in Queens, home to many Bukharian Jews.
kgu|||Chicago and New York have Kyrgyz community centers.
ilu|||Los Angeles, New York, New Jersey and South Florida.`],["newroots","Custom","lantern","Old festivals in a new country","Same songs, new parking lots.",17,`hm||November and December|Ball tossing, pageants and papaya salad.
ba|||Juneteenth (the day marking the end of slavery in the US) began in Texas and is now a national holiday.
jpu|Obon festivals||Temple Obon (a summer festival for ancestors) festivals add American touches, like chili and bingo.
hmu|Hmong New Year|Late fall|Fresno and St. Paul hold some of the biggest Hmong New Year festivals anywhere.
thu|Songkran|April|Thai Town in Los Angeles holds a Songkran street festival.`],["careers","Custom","book","The whole family helps you do well in school","One student sits the exam. Everyone prays, cooks and waits.",17,`in|||Students seek blessings from elders, teachers and Saraswati before exams.
kr|||Planes are held back during the college entrance exam’s listening test.
cn|Gaokao|June|Roads near schools go quiet, and moms wear qipao (a fitted dress) for luck.
ba|||“You have to be twice as good.” HBCUs opened doors others kept shut.
phu|Nursing||Generations of nurses, many trained for American hospitals.
inu|||Indian American kids have won many national spelling bees.`],["lei","Custom","flower","Giving flowers to wear around the neck","Love you can wear.",17,`us|||A Native Hawaiian tradition of welcome and honor.
in,np|||Marigold garlands for guests, gods and grooms.
ph|Sampaguita||Jasmine strings for visitors and altars.
th|Phuang malai||Jasmine and rose for elders and spirits.
lk,bd|||Garlands at airports and weddings.
id|||Jasmine ropes for brides.
mn,bo,bt|||Silk scarves take the place of flowers.
hw|Lei|Lei Day, May 1|Given for arrivals, birthdays, graduations and goodbyes.`],["carnival","Custom","mask","Carnival","Costumes, steel and sweat before the quiet days, or right after the cane was cut.",18,`tt|Carnival|Monday and Tuesday before Lent|J’ouvert (the dawn start of carnival) mud before dawn, then costumed bands, calypso (Trinidad’s storytelling songs) and steelpan.
jm|Carnival|After Easter|Soca, feathers and road marches in Kingston.
ht|Kanaval|Before Lent|Giant papier-mâché masks in Jacmel and bands on trucks in Port-au-Prince.
bb|Crop Over|June to August|It began as the end of the sugar harvest and closes with Grand Kadooment (the carnival’s final parade).
bs|Junkanoo|December 26 and January 1|Groups rush down Bay Street in crepe-paper costumes before sunrise.
cu|Carnaval de Santiago|July|Conga lines, drums and a Chinese horn.
dr|Carnaval|February|Horned diablos cojuelos (limping devils) chase the crowd with whips and bladders.
pr|Carnaval de Ponce|Before Lent|Vejigantes (masked devil figures) wear horned papier-mâché masks.
gd|Spicemas|August|Jab Jab players cover themselves in oil and carry chains, turning the devil image back on slaveholders.
lc|Carnival|July|Calypso (Trinidad’s storytelling songs), soca and J’ouvert (the dawn start of carnival).
vc|Vincy Mas|June and July|Blocos, calypso (Trinidad’s storytelling songs) tents and Mardi Gras Tuesday.
ag|Carnival|Late July to early August|Timed with emancipation.
kn|Sugar Mas|December and January|Masquerades, clowns and moko jumbies (masked spirit dancers) at Christmas.
dm|Mas Domnik|Before Lent|Sensay costumes of shredded cloth recall West African masks.
mq|Vaval|Before Lent|A giant puppet king is burned on Ash Wednesday.
gp|Carnaval|January to Ash Wednesday|Groups march with skin drums and whips.
cw|Carnival|January to Ash Wednesday|Tumba songs compete to be the year’s road march.
aw|Carnival|January to Ash Wednesday|Lighting parades and brass bands.
vi|Carnival|April or May on St. Thomas|Moko jumbies (masked spirit dancers) on stilts lead the parade.
gy|Mashramani|February 23|Floats and steel bands mark the republic.
bz|September celebrations|September|Carnival road march for independence.
ba|Mardi Gras and Caribbean parades||New Orleans in February or March, and Brooklyn’s Eastern Parkway on Labor Day.
za|Kaapse Klopse|January 2|Minstrel troupes march through Cape Town.
cv|Mindelo Carnival|Before Lent|Costumed groups and street drummers.
ci|Popo Carnaval|April or May|Bonoua celebrates with costumes and bands.
es|Carnaval|Before Lent|Cádiz sings jokes, and Tenerife crowns a queen in a giant costume.
hn|La Ceiba|May|A street fair and parade for San Isidro.
pa|Carnaval|Before Lent|Two streets of Las Tablas compete for four days.
co|Carnaval de Barranquilla|Before Lent|Cumbia (a Colombian dance), marimondas (masked carnival dancers) and the funeral of Joselito.
bol|Carnaval de Oruro|Before Lent|Devils, Morenada and thousands of dancers for the Virgin of the Mine.
uy|Carnaval, Las Llamadas|January to March|One of the longest carnivals anywhere.
de|Karneval, Fasching|February|Costumes and parades, mostly in the Rhineland and the south.
be|Carnival of Binche|February|The Gilles throw oranges, wearing wax masks and tall feathered hats.
ch|Basel Fasnacht|February or March|It starts at 4 a.m. with the lights off and fifes playing.
hr|Rijeka Carnival|February|Bell ringers in sheepskin chase away winter.
mt|Carnival|February|Floats and costumes in Valletta.
br|Carnaval|February or March|Samba schools parade in Rio for days.`],["jonkonnu","Custom","drum","Jonkonnu, masked dancing at Christmas","Masked dancers, goatskin drums and a holiday the enslaved made their own.",18,`jm|Jonkonnu|Christmas|Cowhead, Horsehead, Pitchy Patchy and the King and Queen dance from yard to yard.
bs|Junkanoo|Boxing Day and New Year’s Day|Goatskin drums, cowbells and brass.
bz|Jankunu|Christmas|Garifuna dancers wear masks, shells at the knee and tall headdresses.
gar|Wanaragua|Christmas to January 6|Masked men mock soldiers and slaveholders while the drummer follows their feet.
ba|Jonkonnu, John Kuner|Christmas|Recorded in North Carolina in the 1800s and performed again today.|North Carolina Historic Sites
kn|Masquerade|Christmas|Peacock feathers, mirrors and a fife and drum.
aka|John Canoe, Jan Kwaw||Many link the name to an Ahanta leader on the Gold Coast in the early 1700s.|Smithsonian magazine`],["rootwork","Belief","tree","Healing and protection with roots and herbs","Medicine, prayer and protection, kept alive in secret when it was outlawed.",18,`ba|Hoodoo, rootwork||Roots, Psalms and mojo bags for healing, luck and protection.
jm|Obeah, Myal||Feared, respected and once banned by colonial law.
ht|Vodou||A religion of spirits, ancestors and healing, with roots among the Fon, Ewe and Kongo.
cu|Santería, Palo||Yoruba and Kongo traditions kept beside Catholic saints.
tt|Orisha, Spiritual Baptist||Spiritual Baptists were banned from 1917 to 1951. Now March 30 is a holiday.
sr|Winti||Spirits of earth, water, forest and sky.
pr|Santería, espiritismo||Candles, herbs and house altars.
dr|21 Divisiones||Spirits are honored with drums, candles and perfume.
gy|Obeah, Komfa||Drums call the spirits of ancestors.
mq|Quimbois||Herbs and secrets, whispered about.
gp|Gadèdzafè||A seer is asked what went wrong.
gd|Shango||Yoruba worship that came with Africans freed after slavery.
gar|Buyei||A spiritual leader heals by speaking with the ancestors.
bb,bs,ag|Obeah||Old people warn you not to play with it.
fon|Vodun|January 10|A national holiday in Benin, with dances for the spirits.
ewe|Vodu||Shrines, drums and priestesses protect the community.
yor|Ifá, òrìṣà||Diviners read sacred palm nuts. The tradition lives on across the Americas.
kon|Nkisi||Sacred bundles and figures hold medicines and promises.
ibo|Dibia||A healer and diviner who knows herbs and spirits.
aka|Okomfo||Priests and priestesses speak for the deities.
men|Sande and Poro||Societies that teach herbs, duty and silence.
mbu|Kimbanda||Healers work with plants and ancestors.
mlg|Ombiasy||Healers choose herbs, charms and lucky days.
mak|Mukhulukano||A healer is consulted about illness and luck.
sc|Gris-gris||Herbalists were feared and visited quietly.
st|Djambi||Drums call spirits to heal.
ga|Bwiti||Night ceremonies use music, fire and a sacred root.`],["flyhome","Belief","bird","Stories of people who flew home to Africa","A story told from Georgia to Cuba: they remembered the words, rose up and flew back to Africa.",18,`ba|Flying Africans, Igbo Landing||In 1803, captive Igbo people walked into the water at St. Simons Island, Georgia. The story says they flew home.
jm|||People who ate no salt could fly back to Africa.
cu|||Old stories tell of captives who flew away at night.
gd,tt,gy|||Salt makes you too heavy to fly home.
gar|||Songs remember exile from St. Vincent and the wish to return.
ht|Ginen||The soul returns to Ginen, an Africa beneath the water.
ibo|Igbo Landing||Visitors from Nigeria have held rites (ceremonies) at the Georgia site.`],["maroons","Custom","house","Towns built by people who escaped slavery","People who escaped slavery built their own towns, and some signed treaties with empires.",18,`jm|Maroons|January 6 in Accompong|Descendants celebrate Cudjoe (an Akan day name) and the 1739 treaty.
sr|Saamaka, Ndyuka and others||Six Maroon peoples still live along the rivers, with their own languages.
ht|Mawon||The Unknown Maroon statue blows a conch to call for freedom.
cu|Palenques||Hidden settlements in the mountains.
dr|Maniel||Runaways held the southern mountains for generations.
gy|Cuffy’s uprising|February 23|The 1763 revolt is remembered on Republic Day.
dm|Neg mawon||Jacko and other chiefs held camps in the peaks.
gar|||Their ancestors, African and Indigenous, stayed free on St. Vincent until the British exiled them in 1797.
vc|Joseph Chatoyer|March 14|The Garifuna chief is the first national hero.
ba|Great Dismal Swamp, Fort Mose, Black Seminoles||Free communities grew in swamps and in Spanish Florida.
pr|San Mateo de Cangrejos||A town founded by free Black people, now Santurce.
mq,gp|Nèg mawon||Statues honor those who fled to the hills.
aka|||Many Jamaican Maroon leaders had Akan names.
mu|Le Morne|February 1|A mountain where runaways hid is now a world heritage site.
pa|Cimarrones, Congos||Towns on the Caribbean coast act out their ancestors’ freedom.
co|San Basilio de Palenque||A town freed in the 1600s still speaks its own language.`],["afrolatino","Custom","hand","Black and Latino at once","Millions of Latin Americans have African ancestors, and many call themselves Afro-Latino.",18,`pr|Bomba||It came from enslaved Africans on the sugar plantations, and Loíza is its heart. Many families are Black, white and Taíno (the island’s first people) all at once.
ba|Arturo Schomburg||Born in Puerto Rico, he called himself Afro-Puerto Rican. His books became the Schomburg Center for Research in Black Culture in Harlem.
dr|Palos||Long drums play at saints’ festivals, kept by Congo brotherhoods like the one in Villa Mella.
cu|||Santería (an Afro-Cuban religion) and rumba carry Yoruba and Kongo roots.
pa|Congos||Coastal towns act out how their ancestors won their freedom.
co|Palenque||San Basilio de Palenque, a town freed in the 1600s, still speaks its own language.
pe|Cajón||A wooden box became a drum in Afro-Peruvian hands.
hn|Garifuna||Garifuna towns line the Caribbean coast.
mx|Costa Chica||Afro-Mexican towns sit on the Pacific coast of Guerrero and Oaxaca. The 2020 census was the first full count of Afro-Mexicans.`],["redrice","Custom","pot","Rice cooked in one pot","Tomato, stock and whatever you have. Everyone is sure theirs is the best.",18,`wol|Ceebu jën||Fish, vegetables and rice in one pot, the parent of jollof (spiced tomato rice).
aka,gaa,ewe|Jollof||Ghana and Nigeria never stop arguing about it.
yor,ibo,efi|Party jollof||Best with a little smoke from the bottom of the pot.
hau|Dafaduka||Rice cooked in seasoned stock.
mdk|Benachin||The name means “one pot”.
men,tem|Jollof||A Sunday and wedding dish.
kro|Jollof||Liberian cooks add several meats.
bam|Riz au gras||Served at every celebration.
ser|Ceebu jën||Cooked with fish from the delta.
til|||Served with grilled fish or chicken.
ba|Red rice, jambalaya||Gullah red rice and Louisiana jambalaya come from the same family.
jm|Rice and peas||Coconut milk, thyme and kidney beans on Sunday.
ht|Diri ak djon djon, diri kole||Black mushroom rice, or rice with beans.
cu|Moros y cristianos, congrí||Black or red beans cooked with the rice.
pr|Arroz con gandules||Rice with pigeon peas for every holiday.
dr|Locrio, moro||The crust at the bottom, concón, is fought over.
tt|Pelau||Meat browned in burnt sugar, then rice and pigeon peas.
gy|Cook-up rice||New Year’s Eve and Saturday food.
bb,ag,gd,lc,vc,kn,dm,vi|Rice and peas, cook-up||Pigeon peas or beans, coconut and salted meat.
bs|Peas and rice||Pigeon peas, thyme and tomato.
bz|Rice and beans||With coconut milk and stew chicken on Sunday.
sr|Moksi meti, brown beans and rice||Every household cooks both.
mq,gp|Riz et pois||With stewed chicken.
gu|Red rice||Rice colored with achote seeds, at every party.`],["okra","Custom","bowl","Cooking with okra","The plant and the word for it crossed the ocean together.",18,`ba|Gumbo||The word comes from West Central African names for okra.
mbu,kon|Quingombo||The word behind “gumbo”.
ibo|Okwuru||The word “okra” comes from Igbo.
yor|Obe ila||Draw soup for swallowing.
wol,ser,mdk|Soupou kandia||Okra, palm oil and seafood over rice.
aka,ewe,gaa|Okro soup||With banku (fermented corn and cassava dough) or fufu (pounded dough).
fon|Fevi||A sticky sauce for corn dough.
hau|Miyan kubewa||Fresh or dried okra soup.
efi|Okro soup||With seafood and leafy greens.
men,tem,kro|||Over rice, with palm oil.
bam|||Dried okra thickens sauces all year.
til,tik|||Eaten with fufu (pounded dough eaten with soup).
jm|Pepperpot, steamed fish||Okra goes in both.
ht|Kalalou||Okra stewed with meat or crab.
tt,gd,lc,dm,vc|Callaloo||Greens, okra and coconut milk.
bb|Cou-cou||Cornmeal and okra, turned with a wooden stick.
ag,vi|Fungi||Cornmeal and okra.
bs|Okra soup||With conch or salt beef.
cu,pr,dr|Quimbombó, molondrón||Stewed with plantain dumplings or rice.
gy|||Fried, or in cook-up rice.
cw,aw|Guiambo||Thick okra soup with fish.
sr|Okersoep||With peanuts or salt meat.
st|Calulu||Smoked fish, okra and greens.
ci|Sauce gombo||Beside rice, foutou (pounded plantain or yam) or placali.`],["pounding","Custom","pot","Pounded or mashed food, like fufu","A mortar, a pestle and two people who trust each other’s timing.",18,`aka|Fufu||Cassava and plantain, pounded and turned by hand.
yor|Iyán||Pounded yam, with egusi (melon seed soup) or efo (spinach stew).
ibo|Ụtara ji||Pounded yam for the new yam feast.
ewe,gaa|Fufu, banku||Eaten with the right hand and soup.
fon|Agoun||Pounded yam with peanut sauce.
kon|Fufu, chikwanga||Cassava, smooth and filling.
mbu|Funje||Cassava or corn dough, stirred hard.
efi|||Pounded yam with edikang ikong (vegetable soup).
til,tik|Fufu, achu||Corn fufu (pounded dough) or taro pounded smooth.
men,tem,kro|Fufu||Sour cassava with pepper soup.
wol,ser,mdk,bam,hau,ful|||Millet is pounded at dawn, and the beat carries over the village.
mak|Xima||Stiff corn or cassava.
pr|Mofongo||Fried plantain mashed in a pilón (a wooden mortar).
dr|Mangú||Mashed plantain for breakfast.
cu|Fufú de plátano||Plantain with garlic and pork.
jm|Turned cornmeal, dukunu||Dukunu (a sweet corn pudding) keeps an Akan name.
ht|Tonmtonm||Pounded breadfruit with okra sauce.
ag,vi,bb|Fungi, cou-cou||Cornmeal turned until it stands.
tt|Pong plantain||Pounded plantain with callaloo (a stew of greens).
gy|Foo-foo||Pounded plantain balls in soup.
sr|Tom tom||Pounded plantain in peanut soup.
gar|Hudut||Mashed plantain with coconut fish stew.
cw,aw|Funchi||Cornmeal beside every stew.
ba|Grits and cornbread||Corn stood in for yam and millet.
mw|Nsima||Maize porridge, at every meal.
zm|Nshima||No meal counts without it.
zw|Sadza||Stiff maize and greens.
ga|||Cassava sticks and plantain.
cg|Fufu||Cassava with smoked fish.
cf|Gozo||Cassava with peanut and greens.
bf|Tô||Millet dough with okra sauce.
ci|Foutou, attiéké||Plantain and cassava in every form.
gq|||Cassava and malanga (a root vegetable).`],["twins","Belief","baby","Twins are special","Two at once is a sign, and families treat it that way.",18,`yor|Ibeji, Taiwo and Kehinde||The first twin is sent to taste the world. The Yoruba have one of the highest twin rates anywhere.
fon|Hohovi||Twins are honored with small figures and shared food.
ewe|Venavi||Figures are cared for if a twin dies.
aka|Nta||Twins receive eto, mashed yam with eggs, on a special day.
gaa|||A yearly twins festival is part of Homowo (a Ga harvest festival).
ibo|||Once feared, twins are now welcomed with joy.
kon|Nsimba and Nzuzi||Set names for the first and second twin.
til|||Parents of twins earn a title.
ht|Marasa||Twins are powerful spirits, fed before others.
cu|Jimaguas||The Ibeji (sacred twins) are honored with sweets and toys.
ba|||Some families say the child born after twins has a gift.
ke,ug,tz,rw,bi,zm,mw,zw|||Twins get special names, songs or rites (ceremonies).
ci,bf,ga,cg,gq,cf|||Twins are thought to have special power.`],["dayname","Custom","star","You’re named for the day you were born","Kofi came on a Friday, and everyone knows it.",18,`aka|Kwasi, Adwoa, Kofi||The day gives you a soul name.
ewe|Kosi, Adzo, Kofi||Close cousins of the Akan names.
gaa|||Names also show which clan and which child you are.
fon|Kossi, Kofi||Day names and order-of-birth names.
hau|Danladi, Laraba||Sunday’s son and Wednesday’s daughter.
jm|Quashie, Cudjoe, Cuffee||Akan day names filled plantation records.
sr|Kwasi, Yaw, Afi||Still used, above all among Maroons (people who escaped slavery and built their own towns).
gy|Cuffy||The national hero was named for Friday.
ba|Cudjo, Cuffee, Phoebe||Day names appear in records from the Carolinas to Massachusetts, and as Gullah basket names.`],["basketname","Custom","hello","There’s a name only family uses","The paper says one thing. The yard says another.",18,`ba|Basket name, nickname||Gullah families keep a basket name. Everybody else has a Junebug.
jm|Yard name, pet name||You may learn someone’s real name at the funeral.
tt,bb,gd,lc,vc,ag,kn,dm,gy,bs,vi,bz|Home name, pet name||Some people only meet their official name at school.
ht|Non jwèt||A play name that sticks for life.
cu,pr,dr|Apodo||Based on looks, habits or one bad day.
yor|Oríkì||Praise names make a child stand taller.
aka|||Chiefs and elders have praise names that drummers call out at gatherings.
ibo|||Title names are earned and called out loud.
mq,gp|Non savann||A childhood nickname that everyone uses instead of the real name.
cw,aw|||Nicknames go on the obituary too.
sr|Bakra nen and oso nen||An official name and a house name.`],["crossroads","Belief","door","Spirits live at the crossroads","Where paths meet, the spirits do business. Ask before you cross.",18,`yor|Èṣù||The messenger who opens the way is greeted first.
fon|Legba||He stands at gates and junctions.
ewe|Legba||Clay figures guard the village entrance.
kon|Dikenga||A cross in a circle marks the meeting of the living and the dead.
ht|Papa Legba||He opens the gate before any ceremony.
cu|Eleguá||A shell-eyed stone sits behind the door.
tt|Eshu||Saluted first at an Orisha (Yoruba spirits) feast.
ba|The crossroads||Hoodoo (African American folk healing and magic) says a skill can be learned there, and blues legend says a guitar can be tuned.
jm|||Offerings at a crossroads are left alone.`],["marketwomen","Custom","basket","Women who run the market","They set the prices, carry the news and pay the school fees.",18,`aka|Market queens||Each crop has its own queen.
yor|Ìyálọ́jà||The “mother of the market” settles disputes.
ibo|||Market women led the 1929 protest against colonial tax.
ewe|Nana Benz||Cloth traders in Lomé grew rich on wax prints.
gaa|||Women run Accra’s fish trade.
fon|||The floating market at Ganvié is paddled by women.
wol,mdk|||Women sell fish, cloth and peanuts in every market.
hau|||Many women trade from home through children and messengers.
men,tem,kro|Market women||They fed cities through war.
ht|Madan Sara||They carry food from farm to city, up before dawn.
jm|Higglers||Sunday markets go back to slavery days.
gd,lc,dm,vc,tt|Hucksters||Produce travels between islands by boat.
bb|Hawkers||Baskets of fruit and quick talk.
ba|||Charleston’s basket makers and vendors kept the trade going.
cu,dr|Marchantas||A song for every fruit.
mq,gp|Marchandes||Spices, madras and a nickname for every customer.
gar|||Women carry cassava bread and sell it warm.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Women sell food, cloth and news.
efi,ser,ful,bam,bal,kon,mbu,til,tik,mak,mlg|||Women sell food, cloth and news, and run the stalls.`],["fieldsong","Custom","note","Work songs","One voice calls the line, and the hoe falls with the answer.",18,`ba|Field hollers, work songs||The road to blues and gospel.
jm|Digging songs||A bomma (lead singer) leads and the bobbin answers.
ht|Konbit songs||Drums and conch call neighbors to the field.
tt,gd,vc|||Sea shanties for hauling boats and nets.
cu,pr,dr|||Songs for cane, oxen and coffee.
bs|Launching songs||For sloops and sponge boats.
gar|||Women sing while grating cassava.
aka,ewe,gaa|||Fishermen haul nets to a chant.
yor,ibo|||Songs keep time for hoeing and building.
mdk,wol,bam,ser|||Drummers play for farmers at planting.
kon,mbu|||Paddling and pounding songs.
men,tem,kro|||Kru sailors were famous for their songs, and rice farmers hoe to drums.
hak|Mountain songs||Singers answer each other across the hills.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Songs keep time for digging, pounding and rowing.
hau,efi,fon,ful,bal,til,tik,mak,mlg|||Songs keep time for planting, pounding and rowing.`],["headload","Custom","basket","Carrying things on the head","A rolled cloth, a straight neck and both hands free.",18,`aka,ewe,gaa,yor,ibo,fon,efi,til,tik,men,tem,kro,kon,mbu,mak,wol,mdk,ser,bam,hau,ful,bal|||Water, wood, trays and even sewing machines.
mlg|||Baskets are balanced on the way to market.
jm|Cotta||The head pad keeps an Akan or Kongo name.
ht|||Madan Sara (Haitian women traders) carry whole stalls.
tt,bb,gd,lc,vc,ag,kn,dm,gy,bs,bz,vi|||Grandmothers still can, hands-free.
ba|||Seen in old Gullah and Charleston photographs.
gar,sr|||Cassava and laundry from the river.
ke,ug,rw,bi,tz,mw,zm,zw,bw,na,za,ls,sz,ss,km,mu,sc,cv,st,ga,cg,cf,td,ne,bf,ci,gq|||Water, wood and shopping, hands free.`],["ubuntu","Belief","hand","You are who you are because of others","One person’s trouble belongs to everyone, and so does the good news.",18,`za|Ubuntu||“A person is a person through other people.”
zw|Unhu||Good character shows in how you treat others.
ls|Botho||A national principle: respect given is respect returned.
bw|Botho||Children are taught it at home and at school.
sz|Buntfu||Helping is expected, not praised.
ke|Harambee||“Let us all pull together” has built schools and paid hospital bills.
tz|Ujamaa||“Familyhood” became a national idea in the 1960s.
rw|Umuganda|Last Saturday of the month|The whole country stops to clean and build.
bi|Ubushingantahe||Trusted elders settle disputes with fairness.
mw|Umunthu||Being human means sharing.
zm|||Neighbors arrive at a funeral before they are asked.
ug|Obuntubulamu||Kindness and manners are one word.
et|Iddir||Neighbors pay in each month so no one buries family alone.
ba|“It takes a village”||Ujima, collective work, is one of the principles of Kwanzaa.`],["cattle","Custom","bowl","Cattle are treated like family","They have names, songs and a say in every wedding.",18,`ke|Maasai, Samburu||Wealth, milk and blessings all come from the herd.
tz|Maasai||Herders know each animal by color and horn.
ss|Dinka, Nuer||Boys take the name of an ox and sing about it.
et|Hamar||A young man runs across the backs of bulls to become an adult.
na|Himba, Herero||Horn-shaped hats honor the herd.
za|Zulu, Xhosa||There are dozens of names for hide patterns.
sz|||The family kraal (cattle enclosure) is the center of the home.
ls|||Boys herd in the mountains, wrapped in blankets.
bw|Kgotla||A cow may be given to settle a wrong.
zw|||A beast is given to the bride’s mother.
ug|Ankole||Long-horned cows are named in poems.
rw|Inyambo||Royal cows with huge horns are sung to and dressed in beads.
bi|||Giving a cow makes a friend for life.
ful|||A herder’s code puts the cattle first.
td,ne|||Herders travel with the rains.
so,dj|||Camels hold the same place, with their own poems.
mlg|Zebu||Horns mark the tombs of respected people.`],["beads","Custom","knot","Beads with meaning","Color, order and place tell who you are and what you want said.",18,`za|Zulu love letters||A girl’s beadwork could send yes, no or “I miss you”.
ke,tz|Maasai collars||Women string wide collars, and each color has a meaning.
ss|Dinka corsets||Colors once showed age and family wealth.
sz,ls|||Beaded strings mark courtship and healers.
na|||Himba women wear metal, shell and leather.
et|||Beads, shells and metal rings mark age in the Omo valley.
yor|||Waist beads are private, and crown beads belong to kings.
aka,gaa,ewe|Krobo beads||Glass powder beads mark birth, adulthood and mourning.
til|||Beaded stools and gourds belong to royalty.
bam,wol,mdk,ful|||Amber, glass and gold are worn in the hair.
eg|||Blue beads keep off the eye, as they did in ancient times.
ma,dz,tn|||Amber, coral and silver belong to Amazigh brides.
ba|||Beads click at the ends of braids, and waist beads have come back.`],["threekings","Custom","star","The Three Kings bring gifts","Children leave out shoes, and something for the camels.",19,`es|Reyes Magos|January 5 and 6|Parades throw candy, and the ring cake hides a bean and a figure.
mx|Día de Reyes|January 6|Whoever finds the baby in the rosca (a ring-shaped king cake) buys tamales in February.
pr|Día de Reyes|January 6|Children put grass in a box for the camels.
dr,cu|Día de Reyes|January 6|Shoes or grass are left out the night before.
ar,uy,py|Reyes Magos|January 6|Water and grass wait by the shoes.
ve,co,ec,pe,bol,cl,gt,hn,sv,ni,cr,pa|Día de Reyes|January 6|Mass, sweet bread and the end of the Christmas season.
ph|Three Kings|Early January|It closes one of the longest Christmas seasons in the world.
gq|Reyes|January 6|A Spanish custom kept with street dancing.
fr|Galette des rois|January 6|Whoever finds the charm in the cake is king or queen for the day.
it|La Befana|January 6|A kind witch fills stockings with candy, or coal.
ad|Reis|January 6|The Three Kings bring gifts.
mc|Galette des rois|January 6|A charm is hidden in the cake.
sm|La Befana|January 6|A kind witch fills stockings with candy.`],["posadas","Custom","door","Acting out Mary and Joseph’s search for a room","Neighbors sing Mary and Joseph’s search for a room, and one door finally opens.",19,`mx|Las Posadas|December 16 to 24|Songs at the door, then a piñata (a candy-filled figure to break), punch and tamales.
gt|Posadas|December 15 to 24|Turtle-shell drums and candles lead the figures from house to house.
sv,hn|Posadas|December 16 to 24|A different home hosts each night.
ni|La Gritería|December 7|“What causes such joy?” people shout, and homes hand out sweets.
cr,pa|Posadas|December|Parish and school groups go singing.
co,ec,ve|Novena de Aguinaldos|December 16 to 24|Nine nights of prayers, carols and fried treats.
ph|Panunuluyan|December 24|The search for an inn is acted out in the streets.
us|Las Posadas|December|Held across the Southwest, with San Antonio’s on the River Walk.`],["pinata","Custom","star","Breaking a piñata","Blindfold, stick, song and a pile of children.",19,`mx|Piñata||Seven points stand for the seven deadly sins.
gt,hn,sv,ni,cr,pa|Piñata||No birthday without one.
co,ve,ec,pe,bol,pr,dr,cu|Piñata||Often pulled open with ribbons.
es|Piñata|First Sunday of Lent|Once broken at a masked ball.
ph|Pabitin, pukpok palayok||Children grab treats from a lowered frame, or break a clay pot.
us|Piñata||Now at birthday parties everywhere.
ar,uy,cl|Piñata||A giant balloon full of candy is popped.
dk|Fastelavn|Before Lent|Kids in costume hit a barrel until the candy falls out.`],["serenata","Custom","note","Singing under someone’s window","Love, birthdays and Mother’s Day all begin with someone else’s guitar at midnight.",19,`mx|Serenata, Las Mañanitas||Mariachis wake Mom at dawn on May 10.
co,ec,ve|Serenata||Trios sing for birthdays, apologies and new love.
gt,hn,sv,ni,cr|Serenata||Friends bring guitars or a marimba.
pe,bol|Serenata||The city’s birthday also gets a midnight song.
cl|Esquinazo||Music surprises a guest at the door.
es|La Tuna||University musicians in capes sing beneath balconies.
py|Serenata||Harp and guitar, in Guaraní.
ph|Harana||A young man sings with friends while the family listens.
pr,dr,cu|Serenata||Boleros (slow romantic songs) after dark.
ar,uy|Serenata||Folk songs at midnight for a friend.
pt|Coimbra serenade||Students in black capes sing fado, songs of saudade (deep longing), under windows at night.`],["oldyear","Custom","fire","Burning a dummy of the old year","Stuff it with rags, put a face on it, and let it go at midnight.",19,`ec|Año Viejo|December 31|Painted dummies burn in every street, while “widows” beg for coins.
co|Año Viejo|December 31|A rag man is stuffed with what you want to leave behind.
pe|Muñecos|December 31|Dolls of politicians burn best.
ve,pa,hn,gt,ni,cr|Año viejo|December 31|A dummy full of fireworks says goodbye.
mx|El Viejo|December 31|In Veracruz, people dance with the old man, then burn him.
uy|Judas|December 24|Children ask for coins “for Judas” before he burns.
cl|Monos|December 31|Cloth figures burn in the northern towns.
ar|Momos|December 31|La Plata’s neighborhoods build huge figures.
cu|Muñeco|December 31|Burned, or a bucket of water is thrown out the door.
py|Judas kái|June and Easter|Straw figures burn at feasts.
ch|Sechseläuten|April|Zurich burns the Böögg, a snowman. The faster its head blows, the better the summer.
li|Funken|First Sunday of Lent|A tall bonfire with a witch figure on top burns winter away.
lu|Buergbrennen|First Sunday of Lent|Bonfires burn away winter.
cz|Pálení čarodějnic|April 30|Bonfires burn witch dummies.`],["corn","Custom","bowl","Corn at the heart of every meal","Ground, pressed, wrapped, grilled. Everyone claims theirs is the original.",19,`mx|Tortillas, tamales||Many Indigenous stories say people were made of corn.
gt|Tortillas, tamales||The Maya book Popol Vuh says the first people were shaped from corn dough.
sv|Pupusas||They even have their own national day in November.
hn|Baleadas, tortillas||Corn and wheat, always with beans.
ni|Nacatamal||Sunday breakfast with coffee.
cr|Tamales|December|The whole family wraps them at Christmas.
pa|Tortilla, carimañola||Fried for breakfast.
co|Arepa||Every region has one, and every region is right.
ve|Arepa||Split, stuffed and eaten at any hour.
ec|Humitas, mote||Fresh corn steamed in its own husk.
pe|Choclo, chicha morada||Giant kernels with cheese, and a purple drink.
bol|Api||Hot purple corn on cold mornings.
py|Sopa paraguaya, chipa||The “soup” is a corn and cheese bread.
cl|Pastel de choclo||Corn crust over meat and olives.
ar|Locro, humita|May 25|Thick corn stew for the national day.
ba|Cornbread, grits||From Native American cooks to every Sunday table.
us|Corn on the cob, cornbread||Summer, and Thanksgiving.`],["mate","Custom","tea","Sharing mate, a tea, from one cup","You drink it all, hand it back and don’t touch the straw.",19,`ar|Mate||The server is the cebador. “Thank you” means you’ve had enough.
uy|Mate||The thermos lives under your arm.
py|Tereré||Ice-cold, with herbs pounded in a mortar.
cl|Mate||Kept in the south and in the countryside.
bol|Mate||Shared in the lowlands near Argentina and Paraguay.
sy,lb|Yerba mate||Families who returned from Argentina brought it home.`],["pachamama","Belief","flower","Feeding Mother Earth","Before you drink, pour a little out. Before you plant, ask.",19,`pe|Pago a la tierra|August|Coca leaves, sweets and corn beer are buried for Pachamama (Mother Earth).
bol|Challa|August, and Carnival Tuesday|Homes, cars and shops are sprinkled and decorated.
ec|Pachamama||Nature has rights in the national constitution.
ar,cl|Pachamama|August 1|In the north, food and drink go into a hole in the ground.
co|Madre Tierra||Peoples of the Sierra Nevada make payments to keep the world in balance.
gt|Madre Tierra||Maya ceremonies offer candles, resin and flowers before planting.
mx|Tonantzin||Farmers bless seeds and ask rain for the fields.`],["sobremesa","Custom","tea","Staying at the table to talk after a meal","The plates are empty, and the real conversation begins.",19,`es|Sobremesa||Coffee, then one more hour, then dinner is close.
mx|Sobremesa||Coffee, pan dulce and family stories.
ar,uy|Sobremesa||Politics, soccer and more coffee.
co,ve,ec,pe,cl,py,bol|Sobremesa||Leaving early needs an excuse.
gt,hn,sv,ni,cr,pa|Sobremesa||Coffee and sweet bread keep people seated.
cu,dr,pr|Sobremesa||Coffee, dominoes and louder voices.
gq|Sobremesa||Talk goes on in Spanish, Fang and Bubi.
ba|||The kitchen table is where the family really talks.
fr|||Lunch can last two hours, and nobody rushes the cheese.
it|||Coffee and a digestivo (an after-dinner drink) keep everyone at the table.`],["compadres","Custom","hand","Godparents become family","Once you baptize someone’s child, you’re compadres (co-parents) for life.",19,`mx|Compadrazgo||There are godparents for baptisms, weddings, cakes and even the sound system.
gt,hn,sv,ni,cr,pa|Compadres||You can ask them for anything.
co,ve,ec|Compadres||Padrinos (godparents) stand up at every milestone.
pe,bol|Compadrazgo||Godparents sponsor the first haircut, roof and graduation.
ar,uy,py,cl|Padrinos||In Argentina, the president can be godparent to a seventh son or daughter.
es|Padrinos||They bring the cake and the gifts at Easter.
cu,dr,pr|Compadres||The word is also a way to say “friend”.
ph|Ninong and ninang||Wedding couples may have a dozen, and they owe Christmas gifts.
ba|Godmama, godfather||Chosen early and never off duty.`]],LK:{clean:{Korean:[["Seollal","lny"]],Kazakh:[["Nauryz","nowruz"]],Kyrgyz:[["Nauryz","nowruz"]],Turkmen:[["Nowruz","nowruz"]]},newclothes:{Korean:[["hanbok","nationaldress"]],Iranian:[["Nowruz","nowruz"]],Afghan:[["Nowruz","nowruz"]],Tajik:[["Nowruz","nowruz"]],Uzbek:[["Nowruz","nowruz"]],Bangladeshi:[["Pohela Boishakh","april"]],Mongolian:[["Tsagaan Sar","lny"]]},debts:{Mongolian:[["Tsagaan Sar","lny"]],Iranian:[["Nowruz","nowruz"]]},picnic:{Chinese:[["Qingming","gravevisit"]],Azerbaijani:[["Novruz","nowruz"]]},reddress:{Turkish:[["henna","henna"]]},moneydance:{Lebanese:[["zaffe","procession"]]},procession:{"Indian American":[["dhol","drum"]]},rest:{Indonesian:[["Jamu","cureall"]]},birthdaysoup:{Filipino:[["Pancit","longnoodles"],["lechon","cookout"]]},comingofage:{Japanese:[["kimono","nationaldress"]]},days:{Garifuna:[["punta","circledance"],["Garifuna","afrolatino"]]},homegoing:{Jamaican:[["sound system","soundsystem"]],Garifuna:[["Punta","circledance"],["Garifuna","afrolatino"]],Colombian:[["Palenque","afrolatino"]]},repast:{Jamaican:[["dominoes","tiles"]],"Trinidadian and Tobagonian":[["dominoes","tiles"]],Barbadian:[["dominoes","tiles"]],Bahamian:[["dominoes","tiles"]],Guyanese:[["dominoes","tiles"]],Grenadian:[["dominoes","tiles"]],"Saint Lucian":[["dominoes","tiles"]],Vincentian:[["dominoes","tiles"]],"Antiguan and Barbudan":[["dominoes","tiles"]],"Kittitian and Nevisian":[["dominoes","tiles"]],"Dominican (Dominica)":[["dominoes","tiles"]],Belizean:[["dominoes","tiles"]],"Virgin Islander":[["dominoes","tiles"]]},gravevisit:{Afghan:[["Nowruz","nowruz"]],Tajik:[["Nowruz","nowruz"]],Uzbek:[["Nowruz","nowruz"]],Azerbaijani:[["Nowruz","nowruz"]],Bruneian:[["Hari Raya","eidfitr"]]},opening:{Nepali:[["Dashain","dashain"],["Tihar","lights"]],Israeli:[["mezuzah","doorguard"]]},organizations:{"Azerbaijani American":[["Novruz","nowruz"]]},coffee:{"Yemeni American":[["chai","guesttea"]]},doublefold:{Mongolian:[["Tsagaan Sar","lny"]]},sweetnews:{Turkish:[["Ashura","ashura"]]},soulfood:{American:[["gumbo","okra"]],Surinamese:[["Keti Koti","freedom"]],Garifuna:[["Cassava bread","harvest"]]},cookout:{"African American":[["spades","playcards"]],Jamaican:[["Maroons","maroons"]]},holidaytable:{Korean:[["Songpyeon","doublefold"]]},bow:{Tibetan:[["khata","gifts"]]},handkiss:{Israeli:[["mezuzah","doorguard"]]},whistle:{Saudi:[["jinn","jinn"]],Yemeni:[["jinn","jinn"]],Omani:[["jinn","jinn"]],Qatari:[["jinn","jinn"]],Bahraini:[["jinn","jinn"]],Kuwaiti:[["jinn","jinn"]]},wish:{Iranian:[["Nowruz","nowruz"]]},doorguard:{Cuban:[["Eleguá","crossroads"]],"Puerto Rican":[["Eleguá","crossroads"]]},newhome:{Israeli:[["mezuzah","doorguard"]]},excuseme:{Yemeni:[["jinn","jinn"]],Omani:[["jinn","jinn"]],Iraqi:[["jinn","jinn"]],Saudi:[["jinn","jinn"]]},water:{Japanese:[["sumo","wrestle"]]},harvest:{Korean:[["Songpyeon","doublefold"]],Nepali:[["Dashain","dashain"]]},eidfitr:{Saudi:[["majlis","floorlife"]],Emirati:[["majlis","floorlife"]],Qatari:[["majlis","floorlife"]],Kuwaiti:[["majlis","floorlife"]],Bahraini:[["majlis","floorlife"]],Omani:[["majlis","floorlife"]],Yemeni:[["majlis","floorlife"]],Pakistani:[["henna","henna"]]},eidadha:{Saudi:[["Hajj","pilgrimage"]]},christmas:{Yoruba:[["Jollof","redrice"]]},easter:{Iranian:[["Nowruz","nowruz"]],Azerbaijani:[["Nowruz","nowruz"]],Afghan:[["Nowruz","nowruz"]],Tajik:[["Nowruz","nowruz"]],Kyrgyz:[["Nowruz","nowruz"]]},dashain:{Nepali:[["tika","facepaint"]]},freedom:{Chilean:[["cueca","circledance"]],Argentine:[["Locro","corn"]]},reunion:{Korean:[["Seollal","lny"],["Chuseok","harvest"]],Nepali:[["Dashain","dashain"]]},horses:{Uzbek:[["Navruz","nowruz"]],Uruguayan:[["Gaucho","nationaldress"]]},call:{Korean:[["pansori","epic"]]},fiesta:{"Lebanese American":[["dabke","circledance"]]},maskdance:{Cambodian:[["Ramayana","epic"]],Lao:[["Ramayana","epic"]]},circledance:{Japanese:[["yukata","nationaldress"]],Honduran:[["Garifuna","afrolatino"]]},lineup:{"Puerto Rican":[["merengue","merengue"]],Dominican:[["merengue","merengue"]],Cuban:[["merengue","merengue"]]},epic:{Iranian:[["teahouses","guesttea"]]},nationaldress:{Indonesian:[["songket","textiles"]],Malaysian:[["songket","textiles"]],Bruneian:[["songket","textiles"]],Singaporean:[["songket","textiles"]],Uzbek:[["Ikat","textiles"]],Tajik:[["Ikat","textiles"]],Turkmen:[["Ikat","textiles"]],Israeli:[["henna","henna"]],"African American":[["kente","textiles"]],Jamaican:[["Bandana","headwrap"]],"Trinidadian and Tobagonian":[["Bandana","headwrap"]],Haitian:[["Bandana","headwrap"]],Cuban:[["Bandana","headwrap"]],"Puerto Rican":[["Bandana","headwrap"]],Dominican:[["Bandana","headwrap"]],Barbadian:[["Bandana","headwrap"]],Guyanese:[["Bandana","headwrap"]]},headwrap:{Cuban:[["Santería","rootwork"]]},textiles:{Akan:[["Adinkra","calligraphy"]],"Efik and Ibibio":[["nsibidi","calligraphy"],["Ekpe","maskdance"]]},hair:{Saudi:[["Henna","henna"]],Yemeni:[["Henna","henna"]],Omani:[["Henna","henna"]],Emirati:[["Henna","henna"]],Kuwaiti:[["Henna","henna"]],Qatari:[["Henna","henna"]],Bahraini:[["Henna","henna"]],Colombian:[["Palenque","afrolatino"]]},rangoli:{Singaporean:[["Deepavali","lights"]],Malaysian:[["Deepavali","lights"]]},calligraphy:{"Efik and Ibibio":[["Ekpe","maskdance"]],Igbo:[["Ekpe","maskdance"]]},hiphop:{Jamaican:[["sound systems","soundsystem"]],Akan:[["highlife","highlife"]],"South African":[["Zulu","cattle"]]},rumba:{Kenyan:[["Salaam","handkiss"]],Tanzanian:[["Salaam","handkiss"]]},accordion:{Dominican:[["merengue","merengue"]]},cureall:{Paraguayan:[["tereré","mate"]]},mancala:{Malagasy:[["fanorona","chess"]]},yut:{Nepali:[["spades","playcards"]]},fridaynight:{Indian:[["kabaddi","kabaddi"]]},superbowl:{"African American":[["Spades","playcards"]]},prom:{Filipino:[["cotillion","comingofage"]]},kwanzaa:{"African American":[["libation","firstsip"]]},funeralfan:{Korean:[["Dano","dragonboat"]]},culturenight:{"Filipino American":[["tinikling","stepping"]],"Indian American":[["bhangra","stepping"]]},fusion:{"Korean American":[["budae jjigae","soulfood"]],"Filipino American":[["Sisig","soulfood"]],"Cambodian American":[["donut shops","organizations"]],"Tibetan American":[["Momo","doublefold"]]},newroots:{"African American":[["Juneteenth","freedom"]]},carnival:{"Trinidadian and Tobagonian":[["calypso","epic"]],"Saint Lucian":[["Calypso","epic"]],Vincentian:[["calypso","epic"]]},jonkonnu:{Belizean:[["Garifuna","afrolatino"]]},maroons:{Jamaican:[["Cudjoe","dayname"]],Vincentian:[["Garifuna","afrolatino"]]},afrolatino:{Cuban:[["Santería","rootwork"]],Colombian:[["San Basilio de Palenque","maroons"]]},okra:{Akan:[["banku","pounding"]],Ewe:[["banku","pounding"]],Ga:[["banku","pounding"]],Bamileke:[["fufu","pounding"]],Tikar:[["fufu","pounding"]],Ivorian:[["foutou","pounding"]]},pounding:{"Trinidadian and Tobagonian":[["callaloo","okra"]]},twins:{Ga:[["Homowo","harvest"]]},dayname:{Surinamese:[["Maroons","maroons"]]},crossroads:{"Trinidadian and Tobagonian":[["Orisha","rootwork"]],"African American":[["Hoodoo","rootwork"]]},marketwomen:{Garifuna:[["cassava bread","harvest"]]},headload:{Haitian:[["Madan Sara","marketwomen"]]},posadas:{Mexican:[["piñata","pinata"]]},sobremesa:{Cuban:[["dominoes","tiles"]],Dominican:[["dominoes","tiles"]],"Puerto Rican":[["dominoes","tiles"]]},compadres:{Mexican:[["sound system","soundsystem"]]}},CODE:{jp:"JPN",cn:"CHN",kr:"KRN",tw:"TWN",mn:"MNG",bo:"TIB",vn:"VNM",th:"THA",la:"LAO",kh:"KHM",mm:"MMR",my:"MYS",sg:"SGP",id:"IDN",ph:"PHL",bn:"BRN",tl:"TLS",hm:"HMG",in:"IND",pk:"PAK",bd:"BGD",np:"NPL",lk:"LKA",bt:"BTN",mv:"MDV",af:"AFG",kz:"KAZ",uz:"UZB",tm:"TKM",kg:"KGZ",tj:"TJK",ir:"IRN",iq:"IRQ",sy:"SYR",lb:"LBN",jo:"JOR",ps:"PSE",il:"ISR",sa:"SAU",ye:"YEM",om:"OMN",ae:"ARE",qa:"QAT",bh:"BHR",kw:"KWT",tr:"TUR",ge:"GEO",am:"ARM",az:"AZE",cy:"CYP",us:"USA",aa:"AZN-AM",ba:"AFR-AM",mx:"MEX",fi:"FIN",yor:"YOR",ibo:"IGB",hau:"HAU",efi:"EFI",aka:"AKN",ewe:"EWE",gaa:"GAA",fon:"FON",mdk:"MDK",wol:"WOL",ser:"SRR",ful:"FUL",bam:"BAM",men:"MND",tem:"TEM",kro:"KRU",bal:"BAL",kon:"KNG",mbu:"MBU",til:"BML",tik:"TIK",mak:"MAK",mlg:"MDG",jm:"JAM",ht:"HTI",tt:"TTO",bb:"BRB",bs:"BHS",cu:"CUB",dr:"DOM",pr:"PRI",ok:"OKI",hw:"HAW",gy:"GUY",sr:"SUR",gd:"GRD",lc:"LCA",vc:"VCT",ag:"ATG",kn:"KNA",dm:"DMA",bz:"BLZ",mq:"MTQ",gp:"GLP",cw:"CUW",vi:"VIR",aw:"ABW",gar:"GRF",eg:"EGY",ly:"LBY",tn:"TUN",dz:"DZA",ma:"MAR",mr:"MRT",eh:"ESH",sd:"SDN",et:"ETH",er:"ERI",so:"SOM",dj:"DJI",ke:"KEN",ug:"UGA",rw:"RWA",bi:"BDI",tz:"TZA",mw:"MWI",zm:"ZMB",zw:"ZWE",bw:"BWA",na:"NAM",za:"ZAF",ls:"LSO",sz:"SWZ",ss:"SSD",km:"COM",mu:"MUS",sc:"SYC",cv:"CPV",st:"STP",ga:"GAB",cg:"COG",cf:"CAF",td:"TCD",ne:"NER",bf:"BFA",ci:"CIV",gq:"GNQ",es:"ESP",gt:"GTM",hn:"HND",sv:"SLV",ni:"NIC",cr:"CRI",pa:"PAN",co:"COL",ve:"VEN",ec:"ECU",pe:"PER",bol:"BOL",py:"PRY",cl:"CHL",ar:"ARG",uy:"URY",gb:"GBR",ie:"IRL",fr:"FRA",de:"DEU",it:"ITA",pt:"PRT",nl:"NLD",be:"BEL",lu:"LUX",ch:"CHE",at:"AUT",li:"LIE",dk:"DNK",no:"NOR",se:"SWE",is:"ISL",ee:"EST",lv:"LVA",lt:"LTU",pl:"POL",cz:"CZE",sk:"SVK",hu:"HUN",si:"SVN",hr:"HRV",bih:"BIH",rs:"SRB",me:"MNE",xk:"XKX",mk:"MKD",al:"ALB",gr:"GRC",bg:"BGR",ro:"ROU",md:"MDA",ua:"UKR",by:"BLR",ru:"RUS",mt:"MLT",ad:"AND",mc:"MCO",sm:"SMR",ca:"CAN",br:"BRA",au:"AUS",nz:"NZL",fj:"FJI",pg:"PNG",ws:"WSM",to:"TON",vu:"VUT",sb:"SLB",ki:"KIR",tv:"TUV",nr:"NRU",pw:"PLW",mh:"MHL",fm:"FSM",gu:"GUM",yue:"YUE",tsn:"TSN",hk:"HKG",mo:"MAC",hok:"HOK",fzh:"FZH",teo:"TEO",hak:"HAK",sha:"SHA",sch:"SCH",xia:"XNG",dbe:"DBE",bjg:"BJG",hai:"HAI",cnu:"CHN-AM",twu:"TWN-AM",jpu:"JPN-AM",kru:"KRN-AM",mnu:"MNG-AM",bou:"TIB-AM",hmu:"HMG-AM",vnu:"VNM-AM",thu:"THA-AM",lau:"LAO-AM",khu:"KHM-AM",mmu:"MMR-AM",myu:"MYS-AM",sgu:"SGP-AM",idu:"IDN-AM",phu:"PHL-AM",bnu:"BRN-AM",tlu:"TLS-AM",inu:"IND-AM",pku:"PAK-AM",bdu:"BGD-AM",npu:"NPL-AM",lku:"LKA-AM",btu:"BTN-AM",mvu:"MDV-AM",afu:"AFG-AM",kzu:"KAZ-AM",uzu:"UZB-AM",tmu:"TKM-AM",kgu:"KGZ-AM",tju:"TJK-AM",iru:"IRN-AM",iqu:"IRQ-AM",syu:"SYR-AM",lbu:"LBN-AM",jou:"JOR-AM",psu:"PSE-AM",ilu:"ISR-AM",sau:"SAU-AM",yeu:"YEM-AM",omu:"OMN-AM",aeu:"ARE-AM",qau:"QAT-AM",bhu:"BHR-AM",kwu:"KWT-AM",tru:"TUR-AM",geu:"GEO-AM",amu:"ARM-AM",azu:"AZE-AM",cyu:"CYP-AM"}},FN=["Japanese","Mexican","Indian","Chinese","Turkish","Finnish","Korean","Taiwanese","Mongolian","Vietnamese","Thai","Lao","Cambodian","Burmese","Malaysian","Singaporean","Indonesian","Filipino","Bruneian","Timorese","Pakistani","Bangladeshi","Nepali","Sri Lankan","Bhutanese","Maldivian","Afghan","Kazakh","Uzbek","Turkmen","Kyrgyz","Tajik","Iranian","Iraqi","Syrian","Lebanese","Jordanian","Palestinian","Israeli","Saudi","Yemeni","Omani","Emirati","Qatari","Bahraini","Kuwaiti","Georgian","Armenian","Azerbaijani","Cypriot","American","African American","Hmong","Tibetan","Asian American","Yoruba","Igbo","Hausa","Efik and Ibibio","Akan","Ewe","Ga","Fon","Mandinka","Wolof","Serer","Fulani","Bambara","Mende","Temne","Kru","Balanta","Kongo","Mbundu","Bamileke","Tikar","Makua","Malagasy","Jamaican","Haitian","Trinidadian and Tobagonian","Barbadian","Bahamian","Cuban","Dominican","Puerto Rican","Guyanese","Surinamese","Grenadian","Saint Lucian","Vincentian","Antiguan and Barbudan","Kittitian and Nevisian","Dominican (Dominica)","Belizean","Martinican","Guadeloupean","Curaçaoan","Virgin Islander","Aruban","Garifuna","Egyptian","Libyan","Tunisian","Algerian","Moroccan","Mauritanian","Sahrawi","Sudanese","Ethiopian","Eritrean","Somali","Djiboutian","Kenyan","Ugandan","Rwandan","Burundian","Tanzanian","Malawian","Zambian","Zimbabwean","Botswanan","Namibian","South African","Basotho","Swazi","South Sudanese","Comorian","Mauritian","Seychellois","Cape Verdean","São Toméan","Gabonese","Congolese (Brazzaville)","Central African","Chadian","Nigerien","Burkinabe","Ivorian","Equatorial Guinean","Spanish","Guatemalan","Honduran","Salvadoran","Nicaraguan","Costa Rican","Panamanian","Colombian","Venezuelan","Ecuadorian","Peruvian","Bolivian","Paraguayan","Chilean","Argentine","Uruguayan","Cantonese","Taishanese","Hong Kong","Macanese","Hokkien","Fuzhounese","Teochew","Hakka","Shanghainese","Sichuanese","Hunanese","Northeastern Chinese","Beijing","Hainanese","Hawaiian","Okinawan","British","Irish","French","German","Italian","Portuguese","Dutch","Belgian","Luxembourger","Swiss","Austrian","Liechtensteiner","Danish","Norwegian","Swedish","Icelandic","Estonian","Latvian","Lithuanian","Polish","Czech","Slovak","Hungarian","Slovenian","Croatian","Bosnian","Serbian","Montenegrin","Kosovar","Macedonian","Albanian","Greek","Bulgarian","Romanian","Moldovan","Ukrainian","Belarusian","Russian","Maltese","Andorran","Monégasque","Sammarinese","Canadian","Brazilian","Australian","New Zealander","Fijian","Papua New Guinean","Samoan","Tongan","Ni-Vanuatu","Solomon Islander","I-Kiribati","Tuvaluan","Nauruan","Palauan","Marshallese","Micronesian","Guamanian"],unacc=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").toLowerCase(),CODE={};for(const c in DATA.N){const[a,p,k]=DATA.N[c],old=C0.find(x=>x.a===a),cd=CODE[DATA.N[c][0]]=DATA.CODE[c],ks=[cd.toLowerCase(),p.toLowerCase().replace(/ \(.*/,""),...k?k.split(","):[]];old?(old.p=a,old.pl=p,old.k=[...new Set([...old.k,...ks])]):C0.push({a,p:a,pl:p,k:ks})}const unpack=(t,e)=>t.split(`
`).forEach(l=>{const f=l.split("|"),v=[f[1]||"",f[2]||"",f[3]||"",f[4]||""];f[0].split(",").forEach(c=>{const n=DATA.N[c][0];e[n]||(e[n]=v)})});base.forEach(c=>{c.t=DATA.T[DATA.O[c.id]],DATA.X[c.id]&&unpack(DATA.X[c.id],c.e)}),DATA.P.forEach(([id,kind,pic,name,intro,t,x])=>{const e={};unpack(x,e),base.push({id,kind,pic,name,intro,t:DATA.T[t],e})});const CAR=(c,n)=>!!(c.e[n]&&c.e[n][4]),CNCORE=["lny","env","gravevisit","moon","dragonboat","zodiac","paper","four","chop","luckynumbers"];DATA.SUBCN.filter(m=>m!=="Macanese").forEach(m=>base.forEach(c=>{c.e.Chinese&&!c.e[m]&&CNCORE.includes(c.id)&&(c.e[m]=["","","CHN tradition: "+c.e.Chinese[2],"","Chinese"])}));const ownN=c=>Object.keys(c.e).filter(n=>!CAR(c,n));base.forEach(c=>{c.h=unacc([c.name,c.kind,c.intro,c.t,...new Set(Object.values(c.e).map(v=>v[0]||""))].join(" "))}),base.sort((x,y)=>ownN(y).length-ownN(x).length);const slug=t=>unacc(t).replace(/[^\p{L}\p{N}]+/gu,"-"),LEFT=["American","Spanish","Chilean","Panamanian","Uruguayan","South African","Sudanese","South Sudanese","Sahrawi","Djiboutian","Eritrean","Zimbabwean","Comorian","Equatorial Guinean","São Toméan","Seychellois","Rwandan","Cape Verdean","Central African","Cuban","Puerto Rican","Bahamian","Ewe","Balanta","Kru","Guyanese","Curaçaoan","Aruban","Malagasy","Makua","Fon","Kongo","Martinican","African American","Taiwanese","Malaysian","Chinese","Singaporean","Uzbek","Jordanian","Palestinian","Emirati","Kuwaiti","Bahraini","Qatari","Omani","Timorese","Filipino","Nepali","Turkmen","Asian American","Turkish"],RECENT="minwa-featured",recent=()=>{try{const x=JSON.parse(localStorage.getItem(RECENT));return Array.isArray(x)?x:[]}catch{return[]}},FOODP=["billfight","birthdaysoup","bread","chopsticks","cookout","corn","cutfruit","doublefold","eidadha","eidfitr","eldersfirst","fasting","firstrice","fusion","guesttea","harvest","holidaytable","iftar","kimchi","kitchengod","luckyfood","mate","okra","onedish","potluck","pounding","pour","pourown","reddrink","redrice","ricewaste","righthand","sharedcup","sobremesa","soulfood","soup","sweetnews","takeplate","teaceremony","tipping","walkeat","warmwater","weeklymeal"],LIVE=id=>(window.__minwaLive||[]).find(a=>(a.pages||[]).includes(id));class App extends Base{renderVals(){const s={...this.state,sug:this.sug()},up=o=>this.setState(o),opn=more2=>()=>this.visit("page",more2),go=(route,more2)=>()=>this.go(route,more2),C=[...C0],all=base.map(c=>({...c})),words=t=>t.toLowerCase().split(/[^\p{L}]+/u).filter(w=>w.length>3),guess=g=>{const w=words(g.name+" "+g.how);let best=null,n=1;return all.filter(c=>c.id!=="s"+g.id).forEach(c=>{const k=words(c.name).filter(x=>w.includes(x)).length;k>n&&(n=k,best=c)}),best},linkOf=g=>g.st==="Approved"?g.link:s.link[g.id]||(guess(g)?guess(g).id:"new"),scopeT=g=>g.scope==="part"?g.part:/ American$/.test(g.who)?"whole community":"whole country";s.sug.filter(g=>g.st==="Approved").sort((x,y)=>(x.link!=="new")-(y.link!=="new")||x.okAt-y.okAt).forEach(g=>{const t=g.link==="new"?null:all.find(c=>c.id===g.link),en=[g.scope==="part"?g.part:"","",g.how,g.src];t?t.e[g.who]&&!CAR(t,g.who)?(t.x=t.x||[]).push([g.who,en]):t.e={...t.e,[g.who]:en}:all.push({id:"s"+g.id,kind:g.kind,pic:g.pic,name:g.name,intro:"",e:{[g.who]:en}}),C.some(c=>c.a===g.who)||C.push({a:g.who,p:g.who,k:[]})});const fi=n=>FN.indexOf(n),LAYB={"Puerto Rican":"American","Virgin Islander":"American",Guamanian:"American",Hawaiian:"American",Okinawan:"Japanese"},VB="0 0 60 40",tag=n=>{const c=C.find(x=>x.a===n)||{a:n,p:n},h=n.replace(/ American$/,""),d=h!==n&&n!=="Asian American"&&fi(n)<0&&fi(h)>=0,r2=["Puerto Rican","Virgin Islander","Guamanian","Hawaiian","Okinawan"].includes(n),hi=!1;return{a:c.a,p:c.p,c:CODE[c.a]||c.p,code:CODE[c.a]||"",vb:d||r2||hi?"0 0 88 56":VB,ol:d||r2||hi?"none":"1px solid #C7CBD1",flag:"#mw"+(r2?"r"+fi(n):hi?"d"+fi(n):d?"d"+fi(h):fi(n)<0?"blank":"f"+fi(n)),ini:d||fi(n)>=0?"":n.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase(),prof:()=>this.visit("culture",{cul:slug(n)}),profT:c.p+" profile"}},ico=k=>"#mwi"+k,clean=x=>x.trim().toLowerCase().replace(/ (culture|cultures|people)$/,""),find=x=>{const w=clean(x),q2=unacc(w);return C.find(c=>unacc(c.a)===q2||unacc(c.pl||c.p)===q2)||(m=>m.length===1?m[0]:void 0)(C.filter(c=>c.k.includes(w)))},starts=(t,q2)=>unacc(t).split(" ").some((w,i,r2)=>r2.slice(i).join(" ").startsWith(q2)),MAX={name:80,how:400,part:60,src:200,cq:40,rep:400},type=(k,e)=>ev=>up({[k]:ev.target.value.slice(0,MAX[k]||80),[e||"err"]:""}),chip=on=>({on,bg:on?"#1D2024":"#FFFFFF",fg:on?"#FFFFFF":"#1D2024",line:on?"#1D2024":"#858A92"}),raw=(t,c,n)=>G[t]?G[t].includes(n):FA[t]?FA[t].includes(c.id+" "+n):t===n,inTag=(t,c,n)=>raw(t,c,n)&&!(s.off[t]||[]).includes(n),people=t=>[...new Set(all.flatMap(c=>Object.keys(c.e).filter(n=>raw(t,c,n))))],many=t=>!!(G[t]||FA[t])&&people(t).length>1,six=w0=>{let w=s.tags.length||s.q.trim()?w0:w0.filter(n=>!DATA.SUBCN.includes(typeof n=="string"?n:n.a));const k=6;if(!s.tags.length&&!s.q.trim()&&w.length>k){const EU=(G["European cultures"]||[]).filter(x=>!["Turkish","Georgian","Armenian","Cypriot","Spanish"].includes(x)),nm=n=>typeof n=="string"?n:n.a;if(!w.slice(0,k).some(n=>EU.includes(nm(n)))){const eu=w.map((n,j)=>EU.includes(nm(n))?j:-1).filter(j=>j>=k),i=eu.length?eu[w.length%eu.length]:-1;i>=k&&(w=[...w.slice(0,k-1),w[i],...w.slice(k-1,i),...w.slice(i+1)])}}return{who:w.slice(0,k).map(n=>typeof n=="string"?tag(n):n),moreW:w.length>k?"+"+(w.length-k)+" more":""}},q=unacc(s.q.trim()),opts=[...Object.keys(G),...Object.keys(FA),...C.map(c=>c.a)].filter(t=>!s.tags.includes(t)),usOnly=q.length>1&&["american cultures","usa","united states"].some(w=>w.startsWith(q)),IN_US=G["American cultures"],hits=q.length<2?[]:opts.filter(t=>{if(usOnly&&t==="American cultures")return!0;if(usOnly&&(IN_US.includes(t)||t==="Asian American cultures"))return!1;const c=C.find(x=>x.a===t);return starts(t,q)||c&&c.k.some(k=>k.startsWith(q))}).sort((a2,b2)=>(b2==="American cultures")*usOnly-(a2==="American cultures")*usOnly).slice(0,6),usSort=(t,w)=>t==="American cultures"?[...w].sort((a2,b2)=>IN_US.indexOf(a2)-IN_US.indexOf(b2)):w,mem=t=>usSort(t,[...new Set(all.flatMap(c=>Object.keys(c.e).filter(n=>inTag(t,c,n)).map(n=>tag(n).p)))]),list=all.map(c=>{let who=Object.keys(c.e);!s.tags.length&&!q&&(who=ownN(c)),s.tags.length&&(who=who.filter(n=>s.tags.some(t=>inTag(t,c,n))));const nameHit=!q||(c.h||unacc(c.name+" "+c.kind+" "+c.intro)).includes(q),m=who.filter(n=>starts(n,q)||starts(tag(n).p,q)||hits.some(t=>inTag(t,c,n)));return{...c,ok:(!s.tp||c.t===s.tp)&&(s.f==="All"||s.f===c.kind+"s")&&s.tags.every(t=>Object.keys(c.e).some(n=>inTag(t,c,n)))&&(nameHit||m.length>0),...six(nameHit?who:m),...s.tags.length&&new Set([...ownN(c),...who]).size>who.length?{moreW:"and "+(new Set([...ownN(c),...who]).size-Math.min(6,(nameHit?who:m).length))+" more"}:{},ref:ico(c.pic),open:opn({id:c.id})}}).filter(c=>c.ok),turn=this.deal(),feat=q?null:list.filter(c=>turn.has(c.id)).sort((x,y)=>turn.get(x.id)-turn.get(y.id))[0]||null;this.shown=feat?feat.id:"",feat&&(feat.sub=(feat.intro.match(/^.*?[.!?](?=\s|$)/)||[feat.intro])[0]);const cur=all.find(c=>c.id===s.id)||all[0],mine=ownN(cur),us=n=>n+" American",fav=n=>s.pair?s.pair.includes(n)?0:1:s.tags.length&&s.tags.some(t=>inTag(t,cur,n)||CAR(cur,us(n))&&inTag(t,cur,us(n)))?0:1,page={name:cur.name,intro:cur.intro,hasIntro:!!cur.intro,ref:ico(cur.pic),rows:[...mine.filter(n=>!/ American$/.test(n)||!mine.includes(n.replace(/ American$/,""))).flatMap(n=>mine.includes(us(n))?[n,us(n)]:[n]).map(n=>[n,cur.e[n]]),...(s.pair||[]).filter(n=>cur.e[n]&&!mine.includes(n)).map(n=>[n,cur.e[n]]),...cur.x||[]].sort((x,y)=>fav(x[0])-fav(y[0])).map(([n,v])=>({...tag(n),title:tag(n).p+(v[0]?": "+v[0]:""),when:v[1],hasWhen:!!v[1],how:v[2],src:v[3]||"",hasSrc:!!v[3],kept:(CAR(cur,us(n)),""),hasKept:!1})).map(x=>x.vb===VB?x:{...x,vb:"0 0 88 56",flag:x.flag.replace(/d(\d+)$/,"v$1")}).map(x=>({...x,parts:this.linkParts(cur.id,x.a,x.how)})).map((x,i,a2)=>({...x,adM:FOODP.includes(cur.id)&&!LIVE(cur.id)&&a2.length>5&&i===Math.max(Math.floor(a2.length/2),5),adLastM:FOODP.includes(cur.id)&&!LIVE(cur.id)&&a2.length<=5&&i===a2.length-1,adW:FOODP.includes(cur.id)&&!LIVE(cur.id)&&a2.length>7&&i===Math.max(Math.floor(a2.length/2),7),adLastW:FOODP.includes(cur.id)&&!LIVE(cur.id)&&a2.length<=7&&i===a2.length-1,cfM:!FOODP.includes(cur.id)&&a2.length>5&&i===Math.max(Math.floor(a2.length/2),5),cfLastM:!FOODP.includes(cur.id)&&a2.length<=5&&i===a2.length-1,cfW:!FOODP.includes(cur.id)&&a2.length>7&&i===Math.max(Math.floor(a2.length/2),7),cfLastW:!FOODP.includes(cur.id)&&a2.length<=7&&i===a2.length-1,toCoffee:()=>location.assign("/give?back="+encodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,""))),toAds:()=>location.assign("/business"),adPot:ico("bowl"),adFlag:tag("American").flag,lvM:!!LIVE(cur.id)&&a2.length>5&&i===Math.max(Math.floor(a2.length/2),5),lvLastM:!!LIVE(cur.id)&&a2.length<=5&&i===a2.length-1,lvW:!!LIVE(cur.id)&&a2.length>7&&i===Math.max(Math.floor(a2.length/2),7),lvLastW:!!LIVE(cur.id)&&a2.length<=7&&i===a2.length-1,lv:LIVE(cur.id)||{},lvHasCode:!!(LIVE(cur.id)||{}).code,lvHasUntil:!!(LIVE(cur.id)||{}).until,lvFlag:LIVE(cur.id)?tag(LIVE(cur.id).culture).flag:"",pid:cur.id}))},two=s.pair&&cur.e[s.pair[0]]&&cur.e[s.pair[1]]?s.pair:null,both=two?all.filter(c=>c.id!==cur.id&&c.e[two[0]]&&c.e[two[1]]).sort((x,y)=>(y.t===cur.t)-(x.t===cur.t)||ownN(x).length-ownN(y).length):[],moreT=two?"What else "+tag(two[0]).p+" and "+tag(two[1]).p+" cultures share":"",moreN="See all "+(both.length+1),moreAll=two?go("compare",{a:tag(two[0]).p,b:tag(two[1]).p,done:!0,msg:""}):null,more=both.slice(0,5).map(c=>({name:c.name,ref:ico(c.pic),top:c.t||"",open:opn({id:c.id,pair:two})})),field=k=>{const v=s[k],c=find(v),w=clean(v),oc=find(s[k==="a"?"b":"a"]),other=oc?oc.a:"",h=c||!w?[]:C.filter(x=>(starts(x.a,w)||x.k.some(n=>n.startsWith(w)))&&(!other||x.a!==other&&all.some(p=>p.e[x.a]&&p.e[other]))).slice(0,6);return{text:v,known:!!c,filled:!!v,a:c?c.a:"",...c?tag(c.a):{flag:"#mwblank",ini:"",vb:VB,prof:null,profT:"",c:""},line:c?"#1D2024":"#858A92",type:type(k,"msg"),clear:()=>up({[k]:"",msg:""}),open:h.length>0,hits:h.map((x,i)=>({...tag(x.a),rule:i?"1px solid #D8DBE0":"0",pick:()=>up({[k]:x.p,msg:""})}))}},a=field("a"),b=field("b"),done=s.done&&a.known&&b.known,who1=C.find(c=>slug(c.a)===s.cul)||{a:"Not in the app yet",p:"Not in the app yet"},cn=who1.a,hn=cn.replace(/ American$/,""),dbl=hn!==cn&&cn!=="Asian American"&&fi(cn)<0&&fi(hn)>=0,kn=dbl?hn:DATA.SUBCN.includes(cn)?"Chinese":C.some(c=>c.a===cn+" American")?cn+" American":"",FAM="Family and community",home=t=>t==="Latin American and Spanish traditions"&&!G["Spanish-speaking cultures"].includes(cn)||t==="Black American traditions"&&cn!=="African American"||t==="Asian American life"&&(!/ American$/.test(cn)||cn==="African American")||t==="American life"&&!/(^| )American$/.test(cn)?FAM:t,has=s.route==="culture"?all.filter(c=>c.e[cn]||(c.x||[]).some(x=>x[0]===cn)).map(c=>{const v=c.e[cn]||c.x.find(x=>x[0]===cn)[1];return{t:home(c.t)||"Added by people",name:c.name,ref:ico(c.pic),term:[v[0],v[1]].filter(Boolean).join(", "),hasT:!!(v[0]||v[1]),how:v[2],open:opn({id:c.id})}}):[],gs0=[...DATA.T,FAM,"Added by people"].map(t=>({name:t,items:has.filter(x=>x.t===t)})).filter(g=>g.items.length),ctp=gs0.some(g=>g.name===s.ctp)?s.ctp:"",cul={...tag(cn),hasNote:dbl||cn==="Asian American",note:"Daily life is mostly like any other American’s. Some families also keep older customs, mostly for holidays and big events.",home:"#mw"+(dbl?"f"+fi(hn):fi(cn)<0?"blank":"f"+fi(cn)),avb:(fi(dbl?hn:cn)<0||LEFT.includes(dbl?hn:cn)?"0":"10")+" 0 40 40",us2:dbl||!!LAYB[cn],usf:"#mwf"+fi(LAYB[cn]||"American"),usb:LAYB[cn]==="Japanese"?"10 0 40 40":"0 0 40 40",ush:LAYB[cn]==="Japanese"?", inset 0 0 0 1px #C7CBD1":"",hasC:!!CODE[cn],count:has.length===1?"1 custom or belief":has.length+" customs and beliefs",hasKin:!!kn,kin:tag(kn||cn),none:!has.length,compare:go("compare",{a:who1.p||cn,b:"",done:!1}),hasAnc:cn==="African American"||cn==="American"||cn==="Chinese",ancT:cn==="American"?"See all American cultures":cn==="Chinese"?"See Chinese regions":"See Black American ancestors",anc:go("explore",{tags:[cn==="American"?"American cultures":cn==="Chinese"?"Chinese cultures":"Black American ancestors"],open:"",q:"",f:"All",tp:"",n:40,off:{}}),topics:["All",...gs0.map(g=>g.name)].map((l,i)=>({label:i?l+" "+gs0[i-1].items.length:l,pick:()=>up({ctp:i?l:""}),...chip(i?ctp===l:!ctp)})),groups:ctp?gs0.filter(g=>g.name===ctp):gs0},top=this.trail[this.trail.length-1],backT=top?top.route==="page"?(all.find(c=>c.id===top.id)||{name:"Back"}).name:top.route==="culture"?(C.find(c=>slug(c.a)===top.cul)||{a:"Back"}).a:{compare:"Compare",add:"Add yours",mine:"My suggestions",review:"Review",sent:"Add yours"}[top.route]||"Explore":"Explore",bad=[a,b].find(x=>x.filled&&!x.known),compare=ev=>{if(ev&&ev.preventDefault&&ev.preventDefault(),!a.filled||!b.filled){const ka=a.filled?a.a:b.a==="Chinese"?"Japanese":"Chinese",kb=b.filled?b.a:ka==="Japanese"?"Chinese":"Japanese",xa=a.filled?a.text:ka,xb=b.filled?b.text:kb,m=!ka||!kb?"We don’t have “"+(a.filled?a.text:b.text).trim()+"” yet. You can suggest it in Add yours.":ka===kb?"Pick two different cultures.":all.some(p=>p.e[ka]&&p.e[kb])?"":ka+" and "+kb+" don’t share anything in Minwa yet. Try another culture.";up({a:xa,b:xb,msg:m,done:!m});return}const msg=!a.filled||!b.filled?"Type a culture in both boxes first.":bad?"We don’t have “"+bad.text.trim()+"” yet. You can suggest it in Add yours.":a.a===b.a?"Pick two different cultures.":all.some(p=>p.e[a.a]&&p.e[b.a])?"":a.a+" and "+b.a+" don’t share anything in Minwa yet. Try another culture.";if(msg)return up({msg,done:!1});s.done||this.mark(),up({done:!0,msg:""}),this.box&&(this.box.scrollTop=0)},duo=(s.route==="page"&&two?two:s.route==="compare"&&done?[a.a,b.a]:[]).map(tag),shared=all.filter(c=>c.e[a.a]&&c.e[b.a]).map(c=>({name:c.name,ref:ico(c.pic),at:c.e[a.a][2],bt:c.e[b.a][2],open:opn({id:c.id,pair:[a.a,b.a]})})),dr=[["candle","Candle"],["bowl","Bowl"],["shoe","Shoe"],["eye","Eye"],["tree","Tree"],["moon","Moon"],["fire","Fire"],["env","Envelope"],["tooth","Tooth"],["chop","Chopsticks"],["bath","Bath"],["hello","Speech bubble"]],cq=s.cq.trim(),cl=cq.toLowerCase(),cap=cq.charAt(0).toUpperCase()+cq.slice(1),ch=cq?C.filter(c=>starts(c.a,cl)||c.k.some(k=>k.startsWith(cl))).slice(0,3).map(c=>({...tag(c.a),label:c.p,add:()=>up({who:c.a,cq:"",err:""})})):[];cq.length>2&&!ch.length&&ch.push({...tag(cap),label:"Suggest “"+cap+"” as a new culture",add:()=>up({who:cap,cq:"",err:""})});const blank={name:"",how:"",who:"",cq:"",scope:"",part:"",src:"",kind:"Custom",pic:"candle",err:""},whoNow=s.who||(find(cq)?find(cq).a:cq.length>2?cap:""),send=()=>{if(s.busy)return;const err=s.name.trim()?s.how.trim()?whoNow?s.scope?s.scope==="part"&&!s.part.trim()?"Say which tribe or region.":"":"Choose the whole country, or a tribe or region.":"Add the culture that does it.":"Add a line on what happens.":"Say what it is first.";if(err)return up({err});this.submit({kind:s.kind,pic:s.pic,name:s.name.trim(),how:s.how.trim(),who:whoNow,scope:s.scope,part:s.scope==="part"?s.part.trim():"",src:s.src.trim()})},prev={name:s.name.trim()||"Don’t whistle at night",how:s.how.trim()||"Whistling after dark is said to call snakes or spirits.",ref:ico(s.pic),...tag(s.who||"Korean"),meta:s.kind+", "+(s.scope==="part"?s.part.trim()||"a tribe or region":scopeT({who:s.who,scope:"all"})),src:s.src.trim(),hasSrc:!!s.src.trim()},queue=s.sug.map(g=>{const l=linkOf(g),gs=guess(g),fq=(s.find[g.id]||"").trim().toLowerCase(),chosen=all.find(c=>c.id===l),cand=[...new Set([gs&&gs.id,chosen&&chosen.id].filter(Boolean))].map(id=>all.find(c=>c.id===id)),dup=chosen&&g.st==="Waiting"&&!!chosen.e[g.who]&&!CAR(chosen,g.who),set=v=>()=>up({link:{...s.link,[g.id]:v},find:{...s.find,[g.id]:""}}),isNew=!C.some(c=>c.a===g.who)||g.st==="Approved"&&!C0.some(c=>c.a===g.who);return{...tag(g.who),st:g.st,isMine:!!g.mine,name:g.name,how:g.how,ref:ico(g.pic),meta:g.kind+", "+scopeT(g),src:g.src||(g.st==="Waiting"?"None given. Check it yourself before you approve.":"None given."),isDup:dup,dupT:dup?chosen.name+" already has "+tag(g.who).p+". Approving adds a second entry.":"",canDrop:g.st!=="Approved",dropIt:()=>this.dropItem(g.id),isNew,newT:g.who+" isn’t in the app yet. Approving adds it.",waiting:g.st==="Waiting",decided:g.st!=="Waiting",ready:s.ask!==g.id,asking:s.ask===g.id,places:[...cand.map(c=>({label:c.name,sub:"Add "+g.who+" to this page",ref:ico(c.pic),pick:set(c.id),...chip(l===c.id)})),{label:"A new page",sub:"Nobody else does it yet",ref:ico("plus"),pick:set("new"),...chip(l==="new")}],fq:s.find[g.id]||"",onFind:ev=>up({find:{...s.find,[g.id]:ev.target.value}}),hits:fq.length<2?[]:all.filter(c=>c.name.toLowerCase().includes(fq)).slice(0,3).map((c,i)=>({name:c.name,rule:i?"1px solid #D8DBE0":"0",pick:set(c.id)})),hasHits:fq.length>1&&all.some(c=>c.name.toLowerCase().includes(fq)),askIt:()=>up({ask:g.id}),cancel:()=>up({ask:0}),approve:()=>this.approve(g,l),undo:()=>this.undo(g),result:g.st==="Approved"?"On “"+(chosen?chosen.name:g.name)+"”":g.why||"",reasons:["We couldn’t confirm it","It’s already in the app","It’s a stereotype or an insult"].map(w=>({label:w,pick:()=>this.decline(g,w)})),status:g.st==="Waiting"?"In review":g.st==="Approved"?"In the app":"Declined",why:g.why||"",declined:g.st==="Declined",live:g.st==="Approved",view:opn({id:chosen?chosen.id:"s"+g.id}),redo:()=>{up({kind:g.kind,pic:g.pic,name:g.name,how:g.how,who:g.who,scope:g.scope,part:g.part,src:g.src,redo:g.id}),go("add")()}}}),shown=queue.filter(g=>g.st===s.tab),r=s.route==="review"&&!this.admin?"explore":s.route,waits=queue.filter(g=>g.waiting).length,reports=this.admin?this.reports():[],nv=r==="explore"&&s.tp==="Don’t"?2:r==="page"&&s.pair?1:r==="explore"||r==="page"||r==="culture"||r==="advertise"||r==="adsent"?0:r==="compare"?1:r==="review"?9:3,my=queue.filter(g=>g.isMine),pt=s.tags.includes(s.open)&&many(s.open)?s.open:"",po=s.off[pt]||[],setOff=v=>up({off:{...s.off,[pt]:v}}),allOff=s.tags.some(t=>many(t)&&people(t).every(n=>(s.off[t]||[]).includes(n)));return{box:el=>{this.box=el},nav:[["Explore","explore"],["Compare","compare"],["Don’t","dont"],["Add yours","add"]].map((n,i)=>({label:n[0],go:n[1]==="dont"?()=>{this.go("explore",{tp:"Don’t",tags:[],q:"",n:40}),PATHS&&history.replaceState(null,"","/dont")}:n[1]==="explore"&&s.tp==="Don’t"?()=>this.go("explore",{tp:""}):go(n[1]),cur:nv===i?"page":void 0,fg:nv===i?"#1D2024":"#5B6068",bar:nv===i?4:0})),isExplore:r==="explore",isPage:r==="page",isCulture:r==="culture",cul,back:()=>this.back(),backT,hasBack:this.trail.length>0||!["explore","compare","add"].includes(r),isCompare:r==="compare",isAdd:r==="add",isSent:r==="sent",isAdvertise:r==="advertise",adReqs:(this.ads||[]).slice().sort((x,y)=>y.at-x.at).map(q2=>({...q2,hasTel:!!q2.tel,hasPages:!!q2.pages,when:new Date(q2.at).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),remove:()=>this.act(()=>this.db.doc("ads/"+q2.id).delete())})),hasAds:!!(this.ads||[]).length,adCount:(this.ads||[]).length,isAdsent:r==="adsent",adBiz:s.adBiz||"",adWho:s.adWho||"",adMail:s.adMail||"",adTel:s.adTel||"",adWhat:s.adWhat||"",adPages:s.adPages||"",onAdBiz:type("adBiz","adErr"),onAdWho:type("adWho","adErr"),onAdMail:type("adMail","adErr"),onAdTel:type("adTel","adErr"),onAdWhat:type("adWhat","adErr"),onAdPages:type("adPages","adErr"),adErr:s.adErr||"",hasAdErr:!!s.adErr,adBtn:s.busy?"Sending…":"Send",sendAd:()=>this.sendAd(),adSentTo:s.adSentTo||"",toLanding:()=>{window.__landing&&window.__landing()},isDont:r==="explore"&&s.tp==="Don’t",exT:r==="explore"&&s.tp==="Don’t"?"Don’t":"Compare cultures",isGot:r==="got",gotNote:s.gotNote||"",myReps:this.myReports().map(x=>({note:x.note,when:(x.name==="Quick fix"?"Quick fix":"About “"+x.name+"”")+", "+new Date(x.at).toLocaleDateString(void 0,{month:"short",day:"numeric"}),status:x.done?"Looked at":"In review"})),hasMyReps:this.myReports().length>0,isMine:r==="mine",isReview:r==="review",isRules:r==="rules",toExplore:go("explore"),toCompare:go("compare",{done:!1}),toAdd:go("add"),toMine:go("mine"),toReview:go("review"),toRules:go("rules"),q:s.q,onQ:type("q"),hits:hits.map((t,i)=>({...G[t]||FA[t]?{isC:!1}:{...tag(t),isC:!0},label:G[t]||FA[t]?t:tag(t).p,note:G[t]||FA[t]?mem(t).slice(0,3).join(", ")+(mem(t).length>3?" and more":""):"Culture",rule:i?"1px solid #D8DBE0":"0",add:()=>up({tags:[...s.tags,t],q:"",open:many(t)?t:""})})),hasHits:hits.length>0,tags:s.tags.map(t=>({...tag(t),label:G[t]||FA[t]?t:tag(t).p,multi:many(t),single:!many(t),open:s.open===t,turn:s.open===t?"rotate(180deg)":"none",toggle:()=>up({open:s.open===t?"":t}),aria:"Remove filter: "+(G[t]||FA[t]?t:tag(t).p),drop:()=>up({tags:s.tags.filter(x=>x!==t),open:s.open===t?"":s.open,off:{...s.off,[t]:[]}})})),hasPanel:!!pt,panel:{label:pt,cols:pt&&people(pt).filter(n=>/ American$/.test(n)).length>4?"repeat(auto-fill, minmax(min(100%, 210px), 1fr))":"repeat(2, minmax(0, 1fr))",items:pt?usSort(pt,people(pt)).map(n=>{const on=!po.includes(n);return{...tag(n),on,bg:on?"#1D2024":"#FFFFFF",line:on?"#1D2024":"#858A92",pick:()=>setOff(on?[...po,n]:po.filter(x=>x!==n))}}):[],flipT:po.length?"Check all":"Uncheck all",flip:()=>setOff(po.length?[]:people(pt)),done:()=>up({open:""})},hasTags:s.tags.length>0,filters:["All","Customs","Beliefs"].map(l=>({label:l,pick:()=>{up({f:l}),this.toChips()},...chip(s.f===l)})),feat:feat||{name:"",sub:"",ref:ico("candle"),who:[]},hasFeat:!!feat,rows:list.filter(c=>c!==feat).slice(0,s.n),always:!0,hasNext:list.length-(feat?1:0)>s.n,nextRows:()=>up({n:s.n+40}),countT:list.length===1?"1 custom or belief":list.length+" customs and beliefs",topics:["All topics",...DATA.T].map((l,i)=>({label:l,pick:()=>{up({tp:i?l:"",n:40}),this.toChips()},...chip(i?s.tp===l:!s.tp)})),allOff,noneYet:!list.length&&!allOff,page,more,moreT,moreN,moreAll,hasMore:more.length>0,duo,hasDuo:duo.length>0,duoT:"Comparing "+duo.map(x=>x.p).join(" and "),a,b,compare,done,entry:!done,msg:s.msg,hasMsg:!!s.msg,change:()=>up({done:!1}),shared,noShared:!shared.length,pairs:[["African American","Asian American"],["African American","Korean American"],["Chinese American","Vietnamese American"],["African American","Yoruba"],["Jamaican","Akan"],["Filipino American","Mexican"]].map(x=>({fa:tag(x[0]),fb:tag(x[1]),label:tag(x[0]).p+" and "+tag(x[1]).p,pick:()=>{this.mark(),up({a:tag(x[0]).p,b:tag(x[1]).p,msg:"",done:!0}),scrollTo(0,0),this.box&&(this.box.scrollTop=0)}})),kinds:["Custom","Belief"].map(l=>({label:l,pick:()=>up({kind:l}),...chip(s.kind===l)})),name:s.name,onName:type("name"),how:s.how,onHow:type("how"),src:s.src,onSrc:type("src"),draws:dr.map(d=>({label:d[1],ref:ico(d[0]),on:s.pic===d[0],bg:s.pic===d[0]?"#1D2024":"#F1F2F4",fg:s.pic===d[0]?"#FFFFFF":"#1D2024",pick:()=>up({pic:d[0]})})),cq:s.cq,onCq:type("cq"),cHits:ch.map((h,i)=>({...h,rule:i?"1px solid #D8DBE0":"0"})),hasC:ch.length>0,noWho:!s.who,hasWho:!!s.who,who:tag(s.who||"Korean"),dropWho:()=>up({who:""}),scopes:[["all",/ American$/.test(s.who)?"Whole community":"Whole country"],["part","A tribe or region"]].map(o=>({label:o[1],pick:()=>up({scope:o[0],err:""}),...chip(s.scope===o[0])})),isPart:s.scope==="part",part:s.part,onPart:type("part"),err:s.err,hasErr:!!s.err,send,sendT:s.busy?"Sending…":this.me?"Send it for review":"Sign in with Google and send",signedOut:!this.me,signedIn:!!this.me,signedAs:"Signed in as "+(this.email||"you")+".",signIn:()=>this.signIn(),signOut:()=>this.signOut(),prev:s.route==="sent"&&s.last?{...prev,...tag(s.last.who),name:s.last.name,how:s.last.how,ref:ico(s.last.pic),src:s.last.src,hasSrc:!!s.last.src,meta:s.last.kind+", "+scopeT(s.last)}:prev,another:()=>{up(blank),go("add")()},isAdmin:this.admin,reviewT:waits?"Review suggestions ("+waits+")":"Review suggestions",note:s.note,hasNote:!!s.note,hasMyData:this.hasMine(),wipeOff:!s.wipe,wipeOn:s.wipe,wipeAsk:()=>up({wipe:!0}),wipeNo:()=>up({wipe:!1}),wipeYes:()=>this.wipe(),rep:s.rep,onRep:type("rep","repErr"),repOff:!s.repOpen&&s.repFor!==cur.id,repOn:s.repOpen,repDone:!s.repOpen&&s.repFor===cur.id,repAsk:()=>up({repOpen:!0,rep:"",repErr:""}),repNo:()=>up({repOpen:!1}),repErr:s.repErr,hasRepErr:!!s.repErr,repSend:()=>this.report(cur),fixOff:!s.fixOpen&&s.repFor!=="add",fixOn:!!s.fixOpen,fixDone:!s.fixOpen&&s.repFor==="add",fixAsk:()=>up({fixOpen:!0,rep:"",repErr:""}),fixNo:()=>up({fixOpen:!1}),fixSend:()=>this.report({id:"add",name:"Quick fix"}),fixT:s.busy?"Sending…":"Send",reports:reports.map(x=>({name:x.name,note:x.note,open:x.page==="add"?go("explore"):go("page",{id:x.page}),done:()=>this.reportDone(x)})),hasReports:reports.length>0,my,noMy:!my.length,shown,empty:!shown.length,emptyT:s.tab==="Waiting"?"All caught up.":"Nothing "+s.tab.toLowerCase()+" yet.",tabs:["Waiting","Approved","Declined"].map(l=>({label:l+" "+queue.filter(g=>g.st===l).length,on:s.tab===l,pick:()=>up({tab:l,ask:0}),line:s.tab===l?"#1D2024":"transparent",fg:s.tab===l?"#1D2024":"#5B6068"}))}}}const VENN=[{a:"African American",b:"Filipino",fa:["mwf51","0 0 60 40",60,40],fb:["mwf17","0 0 60 40",60,40],ca:"#E8303A",cb:"#2F6BFF",n:103,top:["Lucky foods for the new year","How a baby gets its name","A special food for birthdays"]},{a:"Indian",b:"Mexican",fa:["mwf2","0 0 60 40",60,40],fb:["mwf1","0 0 60 40",60,40],ca:"#FF9933",cb:"#1F9E5A",n:56,top:["Neighbors feed the grieving","Say no before you say yes","People bargain at the market"]},{a:"Cuban",b:"Haitian",fa:["mwf83","0 0 60 40",60,40],fb:["mwf79","0 0 60 40",60,40],ca:"#3D6BFF",cb:"#2F5BFF",n:57,top:["Nobody eats before the elders","Guests take food home","The dish every holiday needs"]},{a:"Jamaican",b:"Korean",fa:["mwf78","0 0 60 40",60,40],fb:["mwf6","0 0 60 40",60,40],ca:"#00B140",cb:"#3D7BFF",n:51,top:["White is the color of mourning","Greet the elders first","Gifts you should never give"]},{a:"Chinese",b:"Colombian",fa:["mwf3","0 0 60 40",60,40],fb:["mwf147","0 0 60 40",60,40],ca:"#FF3B30",cb:"#FFD21F",n:39,top:["A funeral can be a celebration","Families clean the graves","Never open an umbrella indoors"]},{a:"Peruvian",b:"Ethiopian",fa:["mwf150","0 0 60 40",60,40],fb:["mwf109","0 0 60 40",60,40],ca:"#E8303A",cb:"#2BB24C",n:20,top:["Dreams tell you what’s coming","Charms that protect you","Smoke clears out bad energy"]},{a:"Vietnamese",b:"Salvadoran",fa:["mwf9","0 0 60 40",60,40],fb:["mwf143","0 0 60 40",60,40],ca:"#FF3B30",cb:"#2F6BFF",n:35,top:["Keep your purse off the floor","The ghost of a woman in white","Festivals of light"]}],welcome=(app,force)=>{if(!force&&loc()||!VENN.length||document.getElementById("welcome"))return;const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]),fl=f=>'<svg class="wf" viewBox="'+f[1]+'" aria-hidden="true"><use href="#'+f[0]+'" width="'+f[2]+'" height="'+f[3]+'"></use></svg>',w=document.createElement("div");w.id="welcome",w.setAttribute("role","dialog"),w.setAttribute("aria-modal","true"),w.setAttribute("aria-labelledby","wh"),w.innerHTML='<style>#welcome{position:fixed;inset:0;z-index:50;background:radial-gradient(120% 80% at 50% 0%,#2A2F36 0%,#14171A 60%);overflow:auto;display:flex;justify-content:center;font-family:inherit;color:#FFFFFF}#welcome .wb{width:100%;max-width:820px;padding:24px 20px 32px;display:flex;flex-direction:column;gap:18px}#welcome .lg{display:flex;align-items:center;gap:10px;font-size:22px;font-weight:700}#welcome h1{margin:0;font-size:clamp(34px,7vw,56px);line-height:1.05;letter-spacing:-.035em}#welcome h1 em{font-style:normal;color:#9FB4FF}#welcome p{margin:0;font-size:17px;line-height:25px;color:#C7CBD1;max-width:640px}#welcome .st{position:relative;width:100%;max-width:660px;margin:0 auto;aspect-ratio:16/10.5}#welcome .v{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .6s ease,visibility 0s .6s}#welcome .v.on{opacity:1;visibility:visible;transition:opacity .6s ease}#welcome .c{position:absolute;top:3%;width:58%;aspect-ratio:1/1;border:2px solid rgba(255,255,255,.85);border-radius:50%;mix-blend-mode:screen;transition:transform .9s cubic-bezier(.2,.8,.2,1)}#welcome .c.l{left:9%;transform:translateX(-14%)}#welcome .c.r{right:9%;transform:translateX(14%)}#welcome .v.on .c{transform:none}#welcome .sd{position:absolute;top:47%;transform:translateY(-50%);width:23%;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-weight:700;font-size:clamp(13px,2.4vw,17px);line-height:1.2;text-shadow:0 1px 6px rgba(0,0,0,.5)}#welcome .sd.l{left:9%}#welcome .sd.r{right:9%}#welcome .wf{height:clamp(26px,6vw,44px);width:auto;display:block;border-radius:4px;box-shadow:0 4px 14px rgba(0,0,0,.45)}#welcome .md{position:absolute;left:34.5%;width:31%;top:47%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:clamp(5px,1.3vw,10px);text-align:center;font-size:clamp(12px,2vw,14px);line-height:1.25;color:#FFFFFF;text-shadow:0 1px 6px rgba(0,0,0,.6)}#welcome .num{font-size:clamp(30px,6.5vw,54px);font-weight:800;line-height:1;letter-spacing:-.03em}#welcome .lab{font-size:clamp(10px,1.7vw,13px);text-transform:uppercase;letter-spacing:.12em;color:#E3E5E9;margin-bottom:4px}#welcome .md .it{opacity:0;transform:translateY(6px);transition:opacity .5s ease,transform .5s ease}#welcome .v.on .md .it{opacity:1;transform:none}#welcome .v.on .md .it:nth-of-type(4){transition-delay:.35s}#welcome .v.on .md .it:nth-of-type(5){transition-delay:.5s}#welcome .v.on .md .it:nth-of-type(6){transition-delay:.65s}#welcome .ft{display:flex;align-items:center;justify-content:space-between;gap:10px}#welcome .dt{display:flex;gap:6px}#welcome .dt i{width:18px;height:4px;border-radius:2px;background:rgba(255,255,255,.25);overflow:hidden;position:relative}#welcome .dt i.on::after{content:"";position:absolute;inset:0;background:#FFFFFF;transform-origin:left;animation:wfill 5s linear forwards}#welcome.paused .dt i.on::after{animation:none;transform:none}@keyframes wfill{from{transform:scaleX(0)}to{transform:scaleX(1)}}#welcome .ps{background:none;border:1px solid rgba(255,255,255,.5);color:#FFFFFF;border-radius:999px;font-family:inherit;font-size:14px;font-weight:600;line-height:20px;padding:6px 14px;cursor:pointer}#welcome .bt{display:flex;flex-direction:column;gap:10px}#welcome .bt button{min-height:54px;border-radius:999px;font-family:inherit;font-size:17px;font-weight:700;cursor:pointer}#welcome .p1{background:#FFFFFF;color:#14171A;border:1px solid #FFFFFF}#welcome .p2{background:transparent;color:#FFFFFF;border:1px solid rgba(255,255,255,.6)}#welcome button:focus-visible{outline:3px solid #9FB4FF;outline-offset:3px}@media (min-width:640px){#welcome .bt{flex-direction:row}#welcome .bt button{flex:1}}@media (max-width:639px){#welcome .st{aspect-ratio:1/0.82}#welcome .c{width:68%;top:2%}#welcome .c.l{left:0}#welcome .c.r{right:0}#welcome .sd{width:30%;top:44%;font-size:14px}#welcome .sd.l{left:1%}#welcome .sd.r{right:1%}#welcome .md{left:35%;width:30%;top:44%;font-size:12px;gap:5px}#welcome .md .it:nth-of-type(6){display:none}#welcome.out .v.on .c.l{transform:translateX(24%) scale(1.06)}#welcome.out .v.on .c.r{transform:translateX(-24%) scale(1.06)}}#welcome.out .v.on .c.l{transform:translateX(20.7%) scale(1.06)}#welcome.out .v.on .c.r{transform:translateX(-20.7%) scale(1.06)}#welcome.out .v.on .sd,#welcome.out .v.on .md,#welcome.out .ft,#welcome.out h1,#welcome.out p,#welcome.out .bt{opacity:0;transition:opacity .25s ease}#welcome.out .c{transition:transform .45s cubic-bezier(.5,0,.2,1)}#welcome.gone{opacity:0;transform:translateY(-6%) scale(1.04);transition:opacity .4s ease,transform .45s cubic-bezier(.5,0,.2,1)}#app.in{animation:appin .5s ease both}@keyframes appin{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){#welcome.out .c,#welcome.gone{transition:none !important;transform:none !important}#app.in{animation:none}}@media (prefers-reduced-motion:reduce){#welcome .v,#welcome .c,#welcome .md .it{transition:none !important}#welcome .c.l,#welcome .c.r,#welcome .md .it{transform:none}#welcome .md .it{opacity:1}#welcome .dt i.on::after{animation:none;transform:none}}</style><div class="wb"><div class="lg"><svg width="30" viewBox="5 14 86 77" aria-hidden="true"><path d="M18 32a11 11 0 0 1 22 0M56 32a11 11 0 0 1 22 0" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"></path><path d="M8 46h80c0 20-11 32-26 35v7H34v-7C19 78 8 66 8 46z" fill="#FFFFFF"></path></svg>Minwa</div><h1 id="wh" tabindex="-1">See what cultures <em>have in common</em></h1><p>Cultures that seem worlds apart sometimes share the same customs and beliefs. Minwa shows you what 150+ cultures already have in common.</p><div class="st" aria-live="polite">'+VENN.map((p,i)=>'<div class="v'+(i?"":" on")+'"'+(i?' aria-hidden="true"':"")+'><div class="c l" style="background:'+p.ca+'55"></div><div class="c r" style="background:'+p.cb+'55"></div><div class="sd l">'+fl(p.fa)+"<span>"+esc(p.a)+'</span></div><div class="sd r">'+fl(p.fb)+"<span>"+esc(p.b)+'</span></div><div class="md"><span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">'+esc(p.a)+" and "+esc(p.b)+" share "+p.n+" customs, including "+p.top.map(esc).join(", ")+'</span><span aria-hidden="true" class="num">'+p.n+'</span><span aria-hidden="true" class="lab">in common</span>'+p.top.map(t2=>'<span aria-hidden="true" class="it">'+esc(t2)+"</span>").join("")+"</div></div>").join("")+'</div><div class="ft"><div class="dt" aria-hidden="true">'+VENN.map((p,i)=>"<i"+(i?"":' class="on"')+"></i>").join("")+'</div><button type="button" class="ps">Pause</button></div><div class="bt"><button type="button" class="p1">Compare two cultures</button><button type="button" class="p2">Explore customs</button></div></div>',document.body.appendChild(w);const was=document.body.style.overflow;document.body.style.overflow="hidden";const V=w.querySelectorAll(".v"),D=w.querySelectorAll(".dt i"),pb=w.querySelector(".ps");let k=0,t=null;const step=()=>{V[k].classList.remove("on"),V[k].setAttribute("aria-hidden","true"),D[k].classList.remove("on"),k=(k+1)%V.length,V[k].classList.add("on"),V[k].removeAttribute("aria-hidden"),D[k].classList.add("on")},play=()=>{t=setInterval(step,5e3),pb.textContent="Pause",w.classList.remove("paused")},stop=()=>{clearInterval(t),t=null,pb.textContent="Play",w.classList.add("paused")};pb.onclick=()=>t?stop():play(),play();const close=then=>{if(w.dataset.leaving)return;w.dataset.leaving="1",clearInterval(t),t=null,removeEventListener("keydown",key);const calm=matchMedia("(prefers-reduced-motion: reduce)").matches,app0=document.getElementById("app"),done=()=>{document.body.style.overflow=was,w.remove(),app0&&(app0.classList.add("in"),setTimeout(()=>app0.classList.remove("in"),600))};if(then&&then(),calm)return done();w.classList.add("out"),setTimeout(()=>{w.classList.add("gone"),setTimeout(done,420)},430)},key=e=>{e.key==="Escape"&&close()};addEventListener("keydown",key),w.querySelector(".p1").onclick=()=>close(()=>app.go("compare")),w.querySelector(".p2").onclick=()=>close(),w.querySelector("#wh").focus()};(saved=>{const app=window.__app=new App(saved&&typeof saved=="object"?saved:{});for(const k of["click","input","submit"])document.getElementById("app").addEventListener(k,ev=>{for(let n=ev.target;n&&n.id!=="app";n=n.parentNode){const f=n.__h&&n.__h[k==="input"?"change":k];if(typeof f=="function"){k==="submit"&&ev.preventDefault(),f(ev);return}}});addEventListener("hashchange",()=>{PATHS&&location.hash.length>1&&history.replaceState(null,"",toPath(location.hash.slice(1))),app.hash()}),addEventListener("popstate",()=>app.hash());let w=innerWidth>=820;addEventListener("resize",()=>{w!==innerWidth>=820?(w=!w,app.draw()):app.fold()}),app.draw(),app.connect(),welcome(app),window.__landing=()=>welcome(app,!0)})(null)}
