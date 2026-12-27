var ig=Object.create;var El=Object.defineProperty;var ng=Object.getOwnPropertyDescriptor;var rg=Object.getOwnPropertyNames;var ag=Object.getPrototypeOf,sg=Object.prototype.hasOwnProperty;var og=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var dg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},co=(n,e)=>{for(var t in e)El(n,t,{get:e[t],enumerable:!0})},cg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of rg(e))!sg.call(n,r)&&r!==t&&El(n,r,{get:()=>e[r],enumerable:!(i=ng(e,r))||i.enumerable});return n};var Xf=(n,e,t)=>(t=n!=null?ig(ag(n)):{},cg(e||!n||!n.__esModule?El(t,"default",{value:n,enumerable:!0}):t,n));var zn,Xr,Rl,ve,ne=og(()=>{"use strict";zn=globalThis.localStorage,Xr="whint:",Rl="pixel-wilds:";if(zn.getItem(Xr+"token")===null)for(let n of Object.keys(zn))n.startsWith(Rl)&&zn.getItem(Xr+n.slice(Rl.length))===null&&zn.setItem(Xr+n.slice(Rl.length),zn.getItem(n));ve={getItem:n=>zn.getItem(Xr+n),setItem:(n,e)=>zn.setItem(Xr+n,e),removeItem:n=>zn.removeItem(Xr+n)}});var gf=dg((LI,mf)=>{"use strict";ne();var re={};re.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};re.localCName=re.generateIdentifier();re.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};re.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};re.getDescription=function(n){let e=re.splitSections(n);return e&&e[0]};re.getMediaSections=function(n){let e=re.splitSections(n);return e.shift(),e};re.matchPrefix=function(n,e){return re.splitLines(n).filter(t=>t.indexOf(e)===0)};re.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};re.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};re.parseIceOptions=function(n){return n.substring(14).split(" ")};re.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};re.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};re.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};re.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};re.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...a]=t[i].trim().split("=");e[r.trim()]=a.length?a.join("="):void 0}return e};re.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};re.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};re.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};re.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};re.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};re.getMid=function(n){let e=re.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};re.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};re.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:re.matchPrefix(n+e,"a=fingerprint:").map(re.parseFingerprint)}};re.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};re.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};re.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?re.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};re.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};re.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};re.getCryptoParameters=function(n,e){return re.matchPrefix(n+e,"a=crypto:").map(re.parseCryptoLine)};re.getIceParameters=function(n,e){let t=re.matchPrefix(n+e,"a=ice-ufrag:")[0],i=re.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};re.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};re.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=re.splitLines(n)[0].split(" ");e.profile=i[2];for(let a=3;a<i.length;a++){let s=i[a],o=re.matchPrefix(n,"a=rtpmap:"+s+" ")[0];if(o){let d=re.parseRtpMap(o),c=re.matchPrefix(n,"a=fmtp:"+s+" ");switch(d.parameters=c.length?re.parseFmtp(c[0]):{},d.rtcpFeedback=re.matchPrefix(n,"a=rtcp-fb:"+s+" ").map(re.parseRtcpFb),e.codecs.push(d),d.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(d.name.toUpperCase());break;default:break}}}re.matchPrefix(n,"a=extmap:").forEach(a=>{e.headerExtensions.push(re.parseExtmap(a))});let r=re.matchPrefix(n,"a=rtcp-fb:* ").map(re.parseRtcpFb);return e.codecs.forEach(a=>{r.forEach(s=>{a.rtcpFeedback.find(d=>d.type===s.type&&d.parameter===s.parameter)||a.rtcpFeedback.push(s)})}),e};re.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=re.writeRtpMap(r),t+=re.writeFmtp(r),t+=re.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=re.writeExtmap(r)}),t};re.parseRtpEncodingParameters=function(n){let e=[],t=re.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,a=re.matchPrefix(n,"a=ssrc:").map(l=>re.parseSsrcMedia(l)).filter(l=>l.attribute==="cname"),s=a.length>0&&a[0].ssrc,o,d=re.matchPrefix(n,"a=ssrc-group:FID").map(l=>l.substring(17).split(" ").map(u=>parseInt(u,10)));d.length>0&&d[0].length>1&&d[0][0]===s&&(o=d[0][1]),t.codecs.forEach(l=>{if(l.name.toUpperCase()==="RTX"&&l.parameters.apt){let h={ssrc:s,codecPayloadType:parseInt(l.parameters.apt,10)};s&&o&&(h.rtx={ssrc:o}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:s,mechanism:r?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&s&&e.push({ssrc:s});let c=re.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(l=>{l.maxBitrate=c})),e};re.parseRtcpParameters=function(n){let e={},t=re.matchPrefix(n,"a=ssrc:").map(a=>re.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=re.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=re.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};re.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};re.parseMsid=function(n){let e,t=re.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=re.matchPrefix(n,"a=ssrc:").map(r=>re.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};re.parseSctpDescription=function(n){let e=re.parseMLine(n),t=re.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=re.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let a=re.matchPrefix(n,"a=sctpmap:");if(a.length>0){let s=a[0].substring(10).split(" ");return{port:parseInt(s[0],10),protocol:s[1],maxMessageSize:i}}};re.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};re.generateSessionId=function(){return Math.random().toString().substr(2,22)};re.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=re.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};re.getDirection=function(n,e){let t=re.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?re.getDirection(e):"sendrecv"};re.getKind=function(n){return re.splitLines(n)[0].split(" ")[0].substring(2)};re.isRejected=function(n){return n.split(" ",2)[1]==="0"};re.parseMLine=function(n){let t=re.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};re.parseOLine=function(n){let t=re.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};re.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=re.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof mf=="object"&&(mf.exports=re)});ne();ne();var ei=.03333333333333333;var ti=48,Qf=1.55,Kf=30;var lo=2.9,vl=14,Qr=1200,uS=3*Qr,On=8;var xl=["head","body","off"],Kr=n=>n/Qr%1,jf=n=>{let e=Kr(n);return e>.91||e<.09};function jr(n){let e=-Math.cos(Kr(n)*Math.PI*2),t=Math.min(1,Math.max(0,(.12-e)/.4));return t*t*(3-2*t)}ne();ne();var Zf={foundation:["foundation","slab",0,6],floor:["floor","slab",0,4],wall:["wall","edge",2.5,5],window:["window","edge",2.5,5],doorway:["door","edge",2.5,6],fence:["parapet","edge",1,2],stairs:["stairs","vol",2.5,6],roof:["roof","vol",1.25,4],pillar:["pillar","post",2.5,3]},br=Object.keys(Zf),uo=["campfire","workbench","furnace","blast_furnace","anvil","chest","bed","lamp","crystal_lamp","trophy"],Dt={campfire:{name:"Campfire",cost:[["wood",5],["stone",3]],grid:!1,cls:"free",h:.4,station:"campfire",light:!0,radius:.45},workbench:{name:"Workbench",cost:[["wood",10],["stone",2]],grid:!1,cls:"free",h:.9,station:"workbench",radius:.6},furnace:{name:"Furnace",cost:[["stone",20],["wood",4]],grid:!1,cls:"free",h:1.5,station:"furnace",light:!0,radius:.65},blast_furnace:{name:"Blast furnace",cost:[["stone",30],["iron",6]],grid:!1,cls:"free",h:2.3,station:"blast_furnace",light:!0,radius:.75},anvil:{name:"Anvil",cost:[["iron",5],["wood",6]],grid:!1,cls:"free",h:.85,station:"anvil",radius:.5},chest:{name:"Chest",cost:[["wood",10]],grid:!1,cls:"free",h:.7,slots:24,radius:.45},bed:{name:"Bedroll",cost:[["fibre",10],["hide",2]],grid:!1,cls:"free",h:.25,radius:0},lamp:{name:"Standing torch",cost:[["wood",2],["fibre",2]],grid:!1,cls:"free",h:1.7,light:!0,radius:.12},crystal_lamp:{name:"Crystal lamp",cost:[["crystal",3],["iron",1]],grid:!1,cls:"free",h:1.1,light:!0,radius:.2},trophy:{name:"Broodmother trophy",cost:[["fang",1],["silk",2],["wood",4]],grid:!1,cls:"free",h:1.5,radius:.45},soil:{name:"Soil",cost:[],grid:!1,cls:"free",h:.1,radius:0,hidden:!0},loot:{name:"Loot bag",cost:[],grid:!1,cls:"free",h:.6,slots:12,radius:0,hidden:!0},satchel:{name:"Satchel",cost:[],grid:!1,cls:"free",h:.4,slots:45,radius:0,hidden:!0}};for(let n of br)for(let e of["wood","stone"]){let[t,i,r,a]=Zf[n];Dt[`${n}_${e}`]={name:(e==="wood"?"Timber ":"Stone ")+t,cost:n==="doorway"&&e==="stone"?[["stone",a],["wood",2]]:[[e,a]],grid:!0,cls:i,h:r}}var mi=n=>n.replace(/_(wood|stone)$/,""),yl=n=>n.endsWith("_stone");function Gf(n){let e=Dt[n.t];return e.grid&&(n.x=Math.floor(n.x/2)*2+1,n.z=Math.floor(n.z/2)*2+1,n.r=(Math.round(n.r)%4+4)%4,e.cls==="edge"?n.r===2?(n.r=0,n.z+=2):n.r===1&&(n.r=3,n.x+=2):(e.cls==="slab"||e.cls==="post")&&(n.r=0)),n.y=Math.round(n.y*4)/4,n}var ho=.12;function mn(n){let e=Dt[n.t],{x:t,y:i,z:r}=n,a=mi(n.t);if(e.cls==="slab")return[[t-1,i-(a==="foundation"?4:.2),r-1,t+1,i,r+1]];if(e.cls==="post")return[[t-.2,i,r-.2,t+.2,i+e.h,r+.2]];if(e.cls==="edge"){let s=(o,d,c,l)=>n.r===0?[t+o,c,r-1-ho,t+d,l,r-1+ho]:[t-1-ho,c,r+o,t-1+ho,l,r+d];if(a==="doorway"){let o=[s(-1,-.55,i,i+e.h),s(.55,1,i,i+e.h)];return n.open||o.push(s(-.55,.55,i,i+e.h)),o}return[s(-1,1,i,i+e.h)]}if(e.cls==="free"&&e.radius){let s=e.radius*.8;return[[t-s,i,r-s,t+s,i+e.h,r+s]]}return[]}function Il(n,e,t){if(Dt[n.t].cls!=="vol")return null;let i=e-n.x,r=t-n.z;if(Math.abs(i)>1||Math.abs(r)>1)return null;let a=((n.r===0?-r:n.r===1?i:n.r===2?r:-i)+1)/2;return n.y+a*Dt[n.t].h}ne();var Et={oak:{name:"Oak",hp:10,tool:"axe",drops:[["wood",5,7]],radius:.38,occH:5.5,occR:.5,respawn:1800},birch:{name:"Birch",hp:7,tool:"axe",drops:[["wood",3,5]],radius:.28,occH:5.5,occR:.36,respawn:1500},pine:{name:"Pine",hp:11,tool:"axe",drops:[["wood",6,8]],radius:.36,occH:7,occR:.75,respawn:1800},berry:{name:"Berry bush",hp:0,drops:[["berries",2,4],["fibre",0,1]],radius:0,occH:0,respawn:420},mushroom:{name:"Mushroom",hp:0,drops:[["mushroom",1,2]],radius:0,occH:0,respawn:600},rock:{name:"Boulder",hp:10,tool:"pick",drops:[["stone",5,7]],radius:.75,occH:1.2,occR:.7,respawn:2400},copper:{name:"Copper vein",hp:10,tool:"pick",hardness:2,drops:[["copper_ore",5,8],["stone",2,4]],radius:.75,occH:1.2,occR:.7,respawn:1800},tin:{name:"Tin vein",hp:12,tool:"pick",hardness:3,drops:[["tin_ore",5,8],["stone",2,4]],radius:.75,occH:1.2,occR:.7,respawn:1800},iron:{name:"Iron vein",hp:14,tool:"pick",hardness:3.5,drops:[["iron_ore",4,7],["stone",2,4]],radius:.75,occH:1.3,occR:.7,respawn:2400},coal:{name:"Coal seam",hp:10,tool:"pick",drops:[["coal",3,5],["stone",1,2]],radius:.75,occH:1.2,occR:.7,respawn:3e3},branch:{name:"Fallen branch",hp:0,drops:[["wood",1,2]],radius:0,occH:0,respawn:300},pebble:{name:"Loose stones",hp:0,drops:[["stone",1,2]],radius:0,occH:0,respawn:300},reed:{name:"Tall fibre",hp:0,drops:[["fibre",2,3],["wheat_seed",-2,1],["carrot_seed",-2,1]],radius:0,occH:0,respawn:300},pillar:{name:"Weathered pillar",hp:0,drops:[],radius:.45,occH:2.6,occR:.45,respawn:0,fixed:!0},monolith:{name:"Silent monolith",hp:0,drops:[],radius:.8,occH:4,occR:.7,respawn:0,fixed:!0},cache:{name:"Forgotten cache",hp:0,drops:[["copper_ore",3,5],["tin_ore",1,3],["arrow",6,10],["coal",2,4],["bandage",1,2]],radius:0,occH:0,respawn:5400},cave_mouth:{name:"Cave mouth",hp:0,drops:[],radius:1.15,occH:1.7,occR:1,respawn:0,fixed:!0,way:"down"},ladder:{name:"Ladder",hp:0,drops:[],radius:.3,occH:0,respawn:0,fixed:!0,way:"up"},crystal:{name:"Crystal",hp:14,tool:"pick",hardness:4,drops:[["crystal",2,3]],radius:.6,occH:1,occR:.5,respawn:3600},spire:{name:"Stone spire",hp:8,tool:"pick",drops:[["stone",3,5]],radius:.4,occH:1.8,occR:.35,respawn:3e3},glowcap:{name:"Glowcaps",hp:0,drops:[["glowcap",1,2]],radius:0,occH:0,respawn:900},cobweb:{name:"Cobweb",hp:0,drops:[],radius:0,occH:0,respawn:0,fixed:!0},cocoon:{name:"Cocoon",hp:0,drops:[["fibre",2,4],["silk",-1,1]],radius:0,occH:0,respawn:3600},hoard:{name:"Lost strongbox",hp:0,drops:[["iron",2,4],["steel",-1,2],["crystal",1,3],["arrow",6,12],["bandage",1,2]],radius:0,occH:0,respawn:7200}};ne();ne();ne();function Ze(n,e,t){let i=n^Math.imul(e|0,374761393)^Math.imul(t|0,668265263);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,i=Math.imul(i,2246822519),i^=i>>>13,(i>>>0)/4294967296}var en=(n,e,t)=>n+(e-n)*t,fo=(n,e,t)=>n<e?e:n>t?t:n,ai=(n,e,t)=>{let i=fo((t-n)/(e-n),0,1);return i*i*(3-2*i)},Wf=n=>n*n*n*(n*(n*6-15)+10);function xt(n,e,t){let i=Math.floor(e),r=Math.floor(t),a=e-i,s=t-r,o=(l,h,u,f)=>{let p=Ze(n,l,h)*Math.PI*2;return Math.cos(p)*u+Math.sin(p)*f},d=Wf(a),c=Wf(s);return 1.5*en(en(o(i,r,a,s),o(i+1,r,a-1,s),d),en(o(i,r+1,a,s-1),o(i+1,r+1,a-1,s-1),d),c)}function Zr(n,e,t,i){let r=.5,a=0,s=0;for(let o=0;o<i;o++)a+=r*xt(n+o*101,e,t),s+=r,r*=.5,e=e*2.03+11.7,t=t*2.03-7.3;return a/s}function Al(n){let e=n|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var qn=8,Gr=48,lg=64,hg=12,po=class{constructor(e){this.up=e;this.dx=e.size*4,this.n=Math.max(2,Math.floor(e.size/Gr)),this.o=-this.n*Gr/2,this.s=e.seed+200}up;dx;n;o;s;nodes=new Map;around=new Map;first=null;den=null;holds(e){return e>this.dx-this.up.size/2-lg}flat(e){return this.holds(e)?e-this.dx:e}open(e,t){let i=e>=this.n-1,r=t>=this.n-1,a=Ze(this.s,e,t)<.5,s=Ze(this.s+1,e,t)<.4;return[!i&&(r||a||s),!r&&(i||!a||s)]}place(e,t){return{x:Math.round(this.o+(e+.5+.4*(Ze(this.s+2,e,t)-.5))*Gr)+.5,z:Math.round(this.o+(t+.5+.4*(Ze(this.s+3,e,t)-.5))*Gr)+.5}}suits(e,t){let{x:i,z:r}=this.place(e,t),a=(o,d)=>this.up.height(Math.floor(i+o),Math.floor(r+d)),s=a(0,0);if(s<.75||Math.hypot(i,r)<20||this.up.ruinNear(i,r,11))return!1;for(let o=0;o<8;o++)if(Math.abs(a(Math.cos(o*.785)*3,Math.sin(o*.785)*3)-s)>.5)return!1;return!0}get nearest(){if(this.first!==null)return this.first;let e=Math.floor(this.n/2),t=[];for(let i=Math.max(0,e-3);i<Math.min(this.n,e+3);i++)for(let r=Math.max(0,e-3);r<Math.min(this.n,e+3);r++){let a=this.place(i,r);t.push([i*4096+r,Math.hypot(a.x,a.z)])}return this.first=t.sort((i,r)=>i[1]-r[1]).find(([i])=>this.suits(Math.floor(i/4096),i%4096))?.[0]??-1}linksOf(e,t){let[i,r]=this.open(e,t);return+i+ +r+ +(e>0&&this.open(e-1,t)[0])+ +(t>0&&this.open(e,t-1)[1])}get denKey(){if(this.den!==null)return this.den;let e=-1,t=90;for(let i=0;i<this.n;i++)for(let r=0;r<this.n;r++){let a=this.place(i,r),s=Math.hypot(a.x,a.z),o=i*4096+r;s>t&&s<220&&this.linksOf(i,r)===1&&o!==this.nearest&&!(Ze(this.s+4,i,r)<.45&&this.suits(i,r))&&(t=s,e=o)}return this.den=e}get lair(){return this.denKey<0?null:this.chamber(Math.floor(this.denKey/4096),this.denKey%4096)}inLair(e,t,i=0){let r=this.lair;return!!r&&this.holds(e)&&Math.hypot(this.flat(e)-r.x,t-r.z)<r.r+i}chamber(e,t){if(e<0||t<0||e>=this.n||t>=this.n)return null;let i=e*4096+t,r=this.nodes.get(i);if(r)return r;let a=this.linksOf(e,t),s=i===this.nearest||Ze(this.s+4,e,t)<.45&&this.suits(e,t),o=!s&&a>1&&Ze(this.s+5,e,t)<.3;return this.nodes.set(i,r={a:e,b:t,...this.place(e,t),r:i===this.denKey?hg:(o?8.5:5.5)+3*Ze(this.s+6,e,t),lake:o,links:a,mouth:s}),r}*mouths(){for(let e=0;e<this.n;e++)for(let t=0;t<this.n;t++){let i=this.chamber(e,t);i.mouth&&(yield i)}}mouthsNear(e,t,i){return this.region(e,t).rooms.filter(r=>r.mouth&&Math.hypot(r.x-e,r.z-t)<i)}region(e,t){let i=Math.floor((e-this.o)/Gr),r=Math.floor((t-this.o)/Gr),a=(i+8)*4096+r+8,s=this.around.get(a);if(s)return s;s={rooms:[],segs:[]};for(let o=i-1;o<=i+1;o++)for(let d=r-1;d<=r+1;d++){let c=this.chamber(o,d);if(!c)continue;s.rooms.push(c);let[l,h]=this.open(o,d),u=1.7+.9*Ze(this.s+7,o,d);for(let f of[l&&this.chamber(o+1,d),h&&this.chamber(o,d+1)])f&&s.segs.push({x0:c.x,z0:c.z,x1:f.x,z1:f.z,w:u})}return this.around.set(a,s),s}field(e,t){let i=this.s,r=this.region(e,t),a=e+3.4*xt(i+10,e/17,t/17)+.5*xt(i+12,e/4,t/4),s=t+3.4*xt(i+11,e/17,t/17)+.5*xt(i+13,e/4,t/4),o=1+.24*xt(i+14,e/5,t/5),d=99,c=99,l=null;for(let h of r.rooms){let u=Math.hypot(h.x-e,h.z-t)-h.r*o;u<d&&(d=u,l=h)}for(let h of r.segs){let u=h.x1-h.x0,f=h.z1-h.z0,p=fo(((a-h.x0)*u+(s-h.z0)*f)/(u*u+f*f),0,1);c=Math.min(c,Math.hypot(a-h.x0-u*p,s-h.z0-f*p)-h.w)}return{d:Math.min(c,d),room:d,at:l}}side(e,t){let r=this.field(e+.4,t).d-this.field(e-.4,t).d,a=this.field(e,t+.4).d-this.field(e,t-.4).d,s=Math.hypot(r,a);if(s<.2||r+a>-.3*s)return null;let o=0;for(;o<3&&this.field(e+r/s*o,t+a/s*o).d<-.45;)o+=.15;return[e+r/s*o,t+a/s*o]}floor(e,t,i){let r=1.3+.8*xt(this.s+15,e/26,t/26);return i?.lake&&(r=en(-2,r,fo((Math.hypot(i.x-e,i.z-t)/i.r-.2)/1.05,0,1))),r}height(e,t){let i=e+.5-this.dx,r=t+.5,a=this.field(i,r);return a.d>=0?qn:Math.round(this.floor(i,r,a.at)/.5)*.5}shown(e,t){let i=e+.5-this.dx,r=t+.5,a=this.field(i,r);return Math.round((Math.max(.5,this.floor(i,r,a.at))+Math.min(3.5,1.5+.6*Math.max(0,a.d)))/.5)*.5}props(e,t,i){let r=[],a=this.s,s=e*32,o=t*32,d=(f,p,b,g,m=1,M=!1,v)=>{if(b<s||g<o||b>=s+32||g>=o+32)return;let S=i(Math.floor(b),Math.floor(g));if(S>=qn||S<.25&&!M)return;let I=f+e*7919+t*104729;r.push({i:f,cx:e,cz:t,k:p,x:b,y:S,z:g,s:M?1:m*(.85+.35*Ze(a+41,I,f)),r:v??(M?0:Ze(a+42,I,f)*6.283),v:Ze(a+43,I,f)})},c=this.region(s+32/2-this.dx,o+32/2).rooms,l=this.lair;for(let f of c)if(f===l){let[p]=[[1,0],[-1,0],[0,1],[0,-1]].filter(([M,v])=>M>0?this.open(f.a,f.b)[0]:v>0?this.open(f.a,f.b)[1]:M<0?f.a>0&&this.open(f.a-1,f.b)[0]:f.b>0&&this.open(f.a,f.b-1)[1]),b=this.chamber(f.a+p[0],f.b+p[1]),g=Math.atan2(b.x-f.x,b.z-f.z),m=(M,v)=>{let S=3;for(;S<18&&this.field(f.x+Math.sin(M)*(S+v),f.z+Math.cos(M)*(S+v)).d<0;)S+=.25;return S};for(let M=0;M<14;M++){let v=g+.55+M/13*5.183,S=m(v,.5);d(230+M,M%3===1?"cocoon":"cobweb",f.x+this.dx+Math.sin(v)*S,f.z+Math.cos(v)*S,1,!1,v+Math.PI)}for(let M=0;M<6;M++){let v=g+.8+M*.93,S=m(v,1.4)-.6;d(245+M,M%2?"glowcap":"cocoon",f.x+this.dx+Math.sin(v)*S,f.z+Math.cos(v)*S)}d(221,"hoard",f.x+this.dx-Math.sin(g)*6.5,f.z-Math.cos(g)*6.5)}else f.mouth?d(220,"ladder",f.x+this.dx,f.z,1,!0):!f.lake&&f.links===1&&d(221,"hoard",f.x+this.dx,f.z);let h=11,u=32/h;for(let f=0;f<h;f++)for(let p=0;p<h;p++){let b=e*h+f,g=t*h+p,m=s+(f+.15+.7*Ze(a+50,b,g))*u,M=o+(p+.15+.7*Ze(a+51,b,g))*u,v=this.field(m-this.dx,M);if(v.d>-.7||l&&Math.hypot(l.x+this.dx-m,l.z-M)<l.r*1.3)continue;let S=Ze(a+52,b,g),I=v.at?Math.hypot(v.at.x+this.dx-m,v.at.z-M):9;if(v.room<-.9&&I>3.6){let T=S<.1?"iron":S<.135?"tin":S<.165?"copper":S<.23?"coal":S<.33?"crystal":S<.36?"tin":S<.385?"copper":S<.4?"iron":S<.42?"rock":S<.45?"tin":S<.48?"copper":S<.56?"spire":S<.64?"glowcap":S<.73?"iron":S<.8?"copper":S<.87?"tin":S<.92?"coal":S<.95?"crystal":null;T&&d(f*h+p,T,m,M,T==="spire"?.7+.6*Ze(a+53,b,g):1)}else if(I>2.5){let T=S>.42&&v.room>1.5&&this.side(m-this.dx,M);T?d(f*h+p,S<.58?"iron":S<.71?"copper":S<.84?"tin":S<.95?"coal":"crystal",T[0]+this.dx,T[1],.72):S<.09?d(f*h+p,"glowcap",m,M):S<.15&&d(f*h+p,"pebble",m,M)}}return r}};var Wr=34,bt=(n,e)=>(n+32768)*65536+(e+32768),Pt=n=>Math.floor(n/32),Ri=n=>Math.floor(n/2),Ga=class{constructor(e,t,i){this.cx=t;this.cz=i;let r=t*32,a=i*32;for(let o=0;o<Wr;o++)for(let d=0;d<Wr;d++)this.heights[o*Wr+d]=e.height(r+d-1,a+o-1);let s=(o,d)=>this.h(o-r,d-a);for(let o=0;o<32;o++)for(let d=0;d<32;d++)this.ground[o*32+d]=e.ground(r+d,a+o,s);this.props=e.props(t,i,s)}cx;cz;heights=new Float32Array(Wr*Wr);ground=new Uint8Array(1024);props;gone=new Set;pieces=new Map;occ=null;h(e,t){return this.heights[(t+1)*Wr+e+1]}},zr=class{constructor(e){this.gen=e}gen;chunks=new Map;cells=new Map;last=null;chunk(e,t){return this.chunks.get(bt(e,t))}chunkAt(e,t){return this.chunk(Pt(e),Pt(t))}load(e,t){let i=new Ga(this.gen,e,t);this.chunks.set(bt(e,t),i);for(let r of i.props)this.cellAt(Ri(r.x),Ri(r.z)).props.push(r);return i}unload(e,t){if(!this.chunks.delete(bt(e,t)))return;this.last=null;let i=32/2;for(let r=0;r<i;r++)for(let a=0;a<i;a++)this.cells.delete(bt(e*i+r,t*i+a))}cellAt(e,t){let i=bt(e,t),r=this.cells.get(i);return r||this.cells.set(i,r={props:[],pieces:[]}),r}h(e,t){let i=Pt(e),r=Pt(t),a=this.last;if(!a||a.cx!==i||a.cz!==r){if(a=this.chunk(i,r)??null,!a)return this.gen.height(e,t);this.last=a}return a.h(e-i*32,t-r*32)}solid(e,t){return this.gen.caves.holds(e)&&this.heightAt(e,t)>=qn}heightAt(e,t){return this.h(Math.floor(e),Math.floor(t))}setGone(e,t,i){i?e.gone.add(t):e.gone.delete(t),e.occ=null}addPiece(e){let t=this.chunkAt(e.x,e.z);return t?(t.pieces.set(e.id,e),t.occ=null,this.cellAt(Ri(e.x),Ri(e.z)).pieces.push(e),t):null}removePiece(e){let t=this.chunkAt(e.x,e.z);if(!t)return;t.pieces.delete(e.id),t.occ=null;let i=this.cellAt(Ri(e.x),Ri(e.z)).pieces,r=i.findIndex(a=>a.id===e.id);r>=0&&i.splice(r,1)}findPiece(e,t,i,r=6){for(let a of this.piecesNear(t,i,r))if(a.id===e)return a;return null}*piecesNear(e,t,i){for(let r=Ri(e-i);r<=Ri(e+i);r++)for(let a=Ri(t-i);a<=Ri(t+i);a++){let s=this.cells.get(bt(r,a));s&&(yield*s.pieces)}}*propsNear(e,t,i){for(let r=Ri(e-i);r<=Ri(e+i);r++)for(let a=Ri(t-i);a<=Ri(t+i);a++){let s=this.cells.get(bt(r,a));if(s)for(let o of s.props)this.chunk(o.cx,o.cz)?.gone.has(o.i)||(yield o)}}occluders(e){if(e.occ)return e.occ;let t={circles:[],segs:[]};for(let i of e.props){let r=Et[i.k];r.occH&&!e.gone.has(i.i)&&t.circles.push([i.x,i.z,(r.occR??r.radius)*i.s,i.y+r.occH*i.s])}for(let i of e.pieces.values())for(let[r,a,s,o,d,c]of ug(i))t.segs.push([r,a,s,o,d,c]);return e.occ=t}isUnderCover(e,t,i){let r=null;for(let a of this.piecesNear(e,i,.1)){let s=mi(a.t);(s==="floor"||s==="foundation"||s==="roof")&&a.y>t+1.2&&Math.abs(a.x-e)<=1&&Math.abs(a.z-i)<=1&&(r===null||a.y<r)&&(r=a.y)}return r}whyNotPlace(e){let t=Dt[e.t],i=mi(e.t);if(!t||t.hidden)return"Unknown piece";if(!this.chunkAt(e.x,e.z))return"Too far away";if(t.grid&&this.gen.caves.holds(e.x))return"There is no room to build down here";let r=1/0,a=-1/0,s=t.grid?.99:.3;for(let d of[-s,0,s])for(let c of[-s,0,s]){let l=this.heightAt(e.x+d,e.z+c);r=Math.min(r,l),a=Math.max(a,l)}if(e.y<a-(t.cls==="edge"||t.cls==="free"?.6:0))return"The ground is in the way";for(let d of this.propsNear(e.x,e.z,2.5)){let c=Et[d.k].radius;if(!c||e.y>d.y+Et[d.k].occH)continue;let l=t.grid?1:t.radius??0,h=Math.max(0,Math.abs(d.x-e.x)-l),u=Math.max(0,Math.abs(d.z-e.z)-l);if(t.cls!=="edge"?Math.hypot(h,u)<c:mn(e).some(f=>d.x>f[0]-c&&d.x<f[3]+c&&d.z>f[2]-c&&d.z<f[5]+c))return Et[d.k].name+" in the way"}let o=e.y<=a+(i==="foundation"?3:.3)&&(i==="foundation"||e.y>=-.25);for(let d of this.piecesNear(e.x,e.z,3)){let c=Dt[d.t],l=Math.abs(d.y-e.y)<.01;if(t.grid&&c.cls===t.cls&&l&&d.x===e.x&&d.z===e.z&&d.r===e.r||t.cls==="vol"&&c.cls==="vol"&&l&&d.x===e.x&&d.z===e.z||!t.grid&&!c.grid&&Math.abs(d.y-e.y)<1&&Math.hypot(d.x-e.x,d.z-e.z)<(t.radius||.3)+(c.radius||.3)||!t.grid&&c.cls!=="free"&&c.cls!=="slab"&&mn(d).some(h=>e.x>h[0]-.2&&e.x<h[3]+.2&&e.z>h[2]-.2&&e.z<h[5]+.2&&e.y<h[4]-.1&&e.y>h[1]-.1))return"Something is already there";c.grid&&(l||Math.abs(d.y+c.h-e.y)<.01)&&(t.grid?Math.abs(d.x-e.x)<=2&&Math.abs(d.z-e.z)<=2:c.cls==="slab"&&Math.abs(d.x-e.x)<=1&&Math.abs(d.z-e.z)<=1)&&(o=!0)}return o?null:"Needs support"}baseY(e,t){let i=Math.floor(e/2)*2+1,r=Math.floor(t/2)*2+1,a=null,s=1/0;for(let d of this.piecesNear(i,r,2.5))if(mi(d.t)==="foundation"){let c=Math.abs(d.x-i)+Math.abs(d.z-r);c<s&&(s=c,a=d)}if(a&&s<=4)return a.y;let o=-1/0;for(let d of[-.99,.99])for(let c of[-.99,.99])o=Math.max(o,this.heightAt(i+d,r+c));return Math.max(o,-.25)+.25}};function ug(n){let e=mi(n.t);if(Dt[n.t].cls!=="edge")return[];let t=(i,r,a)=>n.r===0?[n.x+i,n.z-1,n.x+r,n.z-1,n.y,n.y+a]:[n.x-1,n.z+i,n.x-1,n.z+r,n.y,n.y+a];return e==="window"?[t(-1,-.45,2.5),t(-.45,.45,1.1),t(.45,1,2.5)]:e==="doorway"?n.open?[t(-1,-.55,2.5),t(.55,1,2.5)]:[t(-1,1,2.5)]:[t(-1,1,Dt[n.t].h)]}var wt=720,$l=.5,tn=ti/$l,Bn=Math.PI*2,zf=Float32Array.from({length:wt},(n,e)=>Math.cos((e+.5)/wt*Bn)),Of=Float32Array.from({length:wt},(n,e)=>Math.sin((e+.5)/wt*Bn)),Tr=ti*2+4,qf=new Float32Array(Tr*Tr),e0="",t0=null;function i0(n,e,t,i,r){let a=Math.floor(e)-Tr/2,s=Math.floor(i)-Tr/2,o=a+","+s;if(o!==e0||t0!==n){e0=o,t0=n;for(let h=0,u=0;h<Tr;h++)for(let f=0;f<Tr;f++)qf[u++]=n.h(a+f,s+h)}let d=e-a,c=i-s;for(let h=0;h<wt;h++){let u=zf[h],f=Of[h],p=h*tn;for(let b=0;b<tn;b++){let g=(b+.5)*$l;r[p+b]=(qf[(c+f*g|0)*Tr+(d+u*g|0)]-t)/g}}let l=(h,u,f)=>{let p=Math.floor(u/$l);if(p<0||p>=tn)return;let b=(h%wt+wt)%wt*tn+p,g=(f-t)/Math.max(u,.2);g>r[b]&&(r[b]=g)};for(let h=Pt(e-ti);h<=Pt(e+ti);h++)for(let u=Pt(i-ti);u<=Pt(i+ti);u++){let f=n.chunk(h,u);if(!f)continue;let p=n.occluders(f);for(let[b,g,m,M]of p.circles){let v=b-e,S=g-i,I=Math.hypot(v,S);if(I>ti||I<m+.05)continue;let T=Math.atan2(S,v),D=Math.asin(m/I),R=Math.ceil((T-D)/Bn*wt-.5),E=Math.floor((T+D)/Bn*wt-.5);for(let A=R;A<=E;A++){let P=(A+.5)/wt*Bn-T,H=I*Math.sin(P);l(A,I*Math.cos(P)-Math.sqrt(Math.max(0,m*m-H*H)),M)}}for(let[b,g,m,M,v,S]of p.segs){if(v>t+.3)continue;let I=b-e,T=g-i,D=m-e,R=M-i;if(Math.min(Math.hypot(I,T),Math.hypot(D,R))>ti)continue;let E=Math.atan2(T,I),A=Math.atan2(R,D);A-E>Math.PI?E+=Bn:E-A>Math.PI&&(A+=Bn),E>A&&([E,A]=[A,E]);let P=m-b,H=M-g;for(let C=Math.floor(E/Bn*wt-.5);C<=Math.ceil(A/Bn*wt-.5);C++){let L=(C%wt+wt)%wt,Y=zf[L]*H-Of[L]*P;if(Math.abs(Y)<1e-6)continue;let K=(I*H-T*P)/Y;K>0&&K<ti&&l(C,K,S)}}}for(let h=0;h<wt;h++){let u=-1e3;for(let f=0,p=h*tn;f<tn;f++,p++){let b=r[p];r[p]=u,b>u&&(u=b)}}}function mo(n,e,t,i,r,a,s){let o=r-e,d=a-t,c=s-i,l=Math.hypot(o,c);if(l>ti)return!1;let h=Math.ceil(l/.2);for(let u=1;u<h;u++){let f=u/h,p=e+o*f,b=t+d*f,g=i+c*f;if(n.h(Math.floor(p),Math.floor(g))>b)return!1;if(u%2===0)for(let m of n.propsNear(p,g,1.1)){let M=Et[m.k];if(M.occH&&b<m.y+M.occH*m.s&&Math.hypot(m.x-p,m.z-g)<(M.occR??M.radius)*m.s)return!1}for(let m of n.piecesNear(p,g,.2))if(!(m.t.startsWith("window")&&b>m.y+1.1&&b<m.y+2&&Math.abs(m.r===0?p-m.x:g-m.z)<.5)&&fg(m.t)&&mn(m).some(M=>p>M[0]&&p<M[3]&&b>M[1]&&b<M[4]&&g>M[2]&&g<M[5]))return!1}return!0}var fg=n=>/^(wall|window|doorway|fence|floor|foundation)/.test(n);ne();var n0="./weaver-of-dread-V63XZKK3.mp3";var Wa=class{ctx=new AudioContext({sampleRate:48e3});master=this.ctx.createGain();sfx=this.ctx.createGain();music=this.ctx.createGain();amb=this.ctx.createGain();noise;wind;rainG;fireG;waterG;lx=0;lz=0;rx=1;rz=0;nextBird=3;nextDrip=1;nextCricket=1;nextNote=12;nextCrackle=0;phrase=0;constructor(){let e=this.ctx;this.master.connect(e.destination);for(let r of[this.sfx,this.music,this.amb])r.connect(this.master);this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let t=this.noise.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;let i=(r,a,s)=>{let o=e.createBufferSource(),d=e.createBiquadFilter(),c=e.createGain();return o.buffer=this.noise,o.loop=!0,d.type=r,d.frequency.value=a,d.Q.value=s,c.gain.value=0,o.connect(d).connect(c).connect(this.amb),o.start(0,Math.random()*2),c};this.wind=i("lowpass",320,.4),this.rainG=i("highpass",2400,.3),this.fireG=i("lowpass",500,.7),this.waterG=i("bandpass",700,.5),this.volumes({sfx:.8,music:.6,amb:.7})}track=null;trackG=null;asked=!1;fighting=!1;quietAt=0;prepare(){this.asked||(this.asked=!0,fetch(n0).then(e=>{if(!e.ok)throw new Error(String(e.status));return e.blob()}).then(e=>{let t=new Audio(URL.createObjectURL(e));t.loop=!0;let i=this.ctx.createGain();i.gain.value=0,this.ctx.createMediaElementSource(t).connect(i).connect(this.music),this.track=t,this.trackG=i}).catch(e=>{this.asked=!1,console.warn("no boss music:",e)}))}battle(e){let t=this.track,i=this.trackG;if(!t||!i)return;let r=this.ctx.currentTime;e?(this.quietAt=r+3,this.fighting||(this.fighting=!0,t.paused&&(t.currentTime=0),t.play().catch(()=>{this.fighting=!1}),i.gain.setTargetAtTime(2.4,r,.15))):this.fighting&&r>this.quietAt?(this.fighting=!1,this.quietAt=r+5,i.gain.setTargetAtTime(0,r,1.1)):!this.fighting&&!t.paused&&r>this.quietAt&&t.pause()}get tune(){return{ready:!!this.track,playing:!!this.track&&!this.track.paused,at:this.track?.currentTime??0,length:this.track?.duration??0,gain:this.trackG?.gain.value??0}}volumes(e){this.sfx.gain.value=e.sfx,this.music.gain.value=e.music*.5,this.amb.gain.value=e.amb}listener(e,t,i,r){this.lx=e,this.lz=t,this.rx=i,this.rz=r}out(e,t,i){let r=this.ctx.createGain();if(e===null)return r.gain.value=i,r.connect(this.sfx),r;let a=e-this.lx,s=t-this.lz,o=Math.hypot(a,s),d=i*Math.max(0,1-o/32)**1.6;if(d<.004)return null;let c=this.ctx.createStereoPanner();return c.pan.value=Math.max(-.8,Math.min(.8,(a*this.rx+s*this.rz)/12)),r.gain.value=d,r.connect(c).connect(this.sfx),r}hiss(e,t,i,r,a,s,o=0){let d=this.ctx,c=d.currentTime+o,l=d.createBufferSource(),h=d.createBiquadFilter(),u=d.createGain();l.buffer=this.noise,h.type=t,h.frequency.value=i,h.Q.value=r,u.gain.setValueAtTime(s,c),u.gain.exponentialRampToValueAtTime(8e-4,c+a),l.connect(h).connect(u).connect(e),l.start(c,Math.random()*2,a+.05)}tone(e,t,i,r,a,s,o=0,d=.004){let c=this.ctx,l=c.currentTime+o,h=c.createOscillator(),u=c.createGain();h.type=t,h.frequency.setValueAtTime(i,l),h.frequency.exponentialRampToValueAtTime(Math.max(20,r),l+a),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+d),u.gain.exponentialRampToValueAtTime(8e-4,l+a),h.connect(u).connect(e),h.start(l),h.stop(l+a+.05)}play(e,t=null,i=0){let r=this.out(t,i,1);if(!r)return;let a=.92+Math.random()*.16;switch(e){case"chop":this.hiss(r,"bandpass",900*a,1.2,.09,.9),this.tone(r,"triangle",190*a,90,.12,.5);break;case"mine":this.tone(r,"square",1750*a,1300,.05,.12),this.tone(r,"triangle",2600*a,2400,.16,.12),this.hiss(r,"highpass",2500,.7,.06,.5);break;case"fell":this.hiss(r,"bandpass",420,.6,1.1,.7),this.tone(r,"sawtooth",130,45,.7,.16),this.hiss(r,"lowpass",260,.7,.5,1.4,.55),this.tone(r,"sine",85,38,.4,.9,.55);break;case"pick":this.hiss(r,"bandpass",2600*a,.8,.1,.4),this.tone(r,"sine",520*a,760,.07,.12,.03);break;case"hit":this.hiss(r,"lowpass",700,.8,.12,1.1),this.tone(r,"sine",150*a,55,.14,.7);break;case"build":for(let s of[0,.11])this.hiss(r,"bandpass",1200*a,1.6,.06,.7,s),this.tone(r,"triangle",300*a,170,.08,.4,s);break;case"raze":this.hiss(r,"bandpass",500,.7,.35,.8),this.tone(r,"triangle",160,60,.2,.4);break;case"craft":[392,494,587].forEach((s,o)=>this.tone(r,"triangle",s,s,.22,.17,o*.07)),this.hiss(r,"bandpass",1500,1,.06,.4);break;case"forge":for(let[s,o]of[[0,1],[.28,.8],[.5,1]])this.tone(r,"triangle",1480*a,1460*a,.5,.2*o,s),this.tone(r,"sine",2790*a,2770*a,.7,.13*o,s),this.tone(r,"square",620,300,.05,.12*o,s),this.hiss(r,"highpass",3e3,.7,.05,.5*o,s);break;case"eat":for(let s of[0,.16,.33])this.hiss(r,"bandpass",1100*a,1.4,.07,.45,s);break;case"shoot":this.tone(r,"triangle",420,120,.16,.4),this.hiss(r,"highpass",1800,.6,.18,.3);break;case"block":this.tone(r,"triangle",230*a,95,.16,.8),this.hiss(r,"bandpass",700*a,1.4,.09,.9),this.tone(r,"square",980*a,760,.05,.08);break;case"thud":this.hiss(r,"lowpass",600,.9,.1,.7),this.tone(r,"triangle",170,80,.09,.3);break;case"growl":this.tone(r,"sawtooth",92,62,.9,.3,0,.15),this.tone(r,"square",47,40,.9,.16,0,.15);break;case"cackle":[430,560,380,520,340].forEach((s,o)=>this.tone(r,"sawtooth",s*a,s*.72*a,.09,.12,o*.1));break;case"whisper":for(let[s,o]of[[1900,0],[2600,.35],[1500,.7],[2300,1.1]])this.hiss(r,"bandpass",s*a,5,.42,.55,o);this.tone(r,"sine",78,58,1.9,.4,0,.6),this.tone(r,"sine",82.5,60,1.9,.3,0,.6);break;case"vanish":this.hiss(r,"bandpass",700*a,.8,.9,.5),this.tone(r,"sine",330*a,60,.9,.22,0,.05);break;case"climb":for(let s of[0,.17,.34,.5])this.tone(r,"triangle",240*a,150,.07,.3,s),this.hiss(r,"bandpass",900*a,1.2,.05,.3,s);break;case"screech":this.tone(r,"sawtooth",1150*a,260,1.1,.22,0,.05),this.tone(r,"square",1420*a,340,.9,.07,.05,.05),this.hiss(r,"bandpass",2300,1.4,1.1,.8),this.tone(r,"sine",70,40,1,.6);break;case"slam":this.tone(r,"sine",80,26,.55,1.3),this.hiss(r,"lowpass",340,.7,.5,1.4);break;case"spit":this.hiss(r,"bandpass",1300*a,1.2,.22,.9),this.tone(r,"triangle",380,140,.15,.3);break;case"snare":this.hiss(r,"highpass",2100*a,.8,.3,.5),this.hiss(r,"lowpass",500,.9,.16,.8);break;case"venom":this.hiss(r,"highpass",3400*a,.8,.22,.16),this.tone(r,"sine",240*a,420,.09,.07);break;case"mark":this.hiss(r,"bandpass",760,2,.7,.35);break;case"skitter":for(let s=0;s<9;s++)this.hiss(r,"bandpass",(2400+s%3*700)*a,4,.03,.7,s*.055);this.hiss(r,"highpass",3200,.8,.45,.22,.2);break;case"plop":this.tone(r,"sine",420*a,130,.13,.35),this.hiss(r,"bandpass",1100*a,.7,.16,.25);break;case"dodge":this.hiss(r,"bandpass",520*a,.6,.2,.55),this.hiss(r,"lowpass",380,.8,.12,.5,.2);break;case"dig":this.hiss(r,"lowpass",900*a,.8,.16,.9),this.tone(r,"triangle",140*a,70,.1,.35);break;case"plant":this.hiss(r,"bandpass",1500*a,.8,.1,.3),this.tone(r,"sine",440*a,560,.09,.12,.04);break;case"nibble":this.tone(r,"sine",620*a,380,.07,.16);break;case"bite":this.tone(r,"sine",300,90,.2,.6),this.hiss(r,"bandpass",800*a,.6,.35,.6),this.tone(r,"triangle",880,900,.09,.14,.05);break;case"catch":this.hiss(r,"bandpass",1e3*a,.6,.4,.55),[523,659,784].forEach((s,o)=>this.tone(r,"triangle",s,s,.2,.15,.1+o*.08));break;case"door":this.tone(r,"sawtooth",150,210,.22,.05,0,.05),this.hiss(r,"lowpass",500,.9,.12,.8,.2);break;case"step":this.hiss(r,"bandpass",640*a,.7,.07,.13);break;case"stepHard":this.hiss(r,"bandpass",1300*a,1.4,.04,.13);break;case"splash":this.hiss(r,"bandpass",900*a,.6,.18,.16);break;case"ui":this.tone(r,"triangle",660,700,.05,.08);break;case"bad":this.tone(r,"triangle",190,150,.14,.18);break}}update(e,t){if(this.ctx.state!=="running")return;let i=this.ctx.currentTime,r=(a,s)=>a.gain.setTargetAtTime(s,i,.6);if(t.cave&&(this.nextDrip-=e)<0){this.nextDrip=.8+Math.random()*4;let a=this.ctx.createStereoPanner(),s=900+Math.random()*900;a.pan.value=Math.random()*1.6-.8,a.connect(this.amb);for(let o=0;o<4;o++)this.tone(a,"sine",s,s*1.5,.07,.11*.42**o,o*.23)}if(r(this.wind,t.cave?.045+.02*Math.sin(i*.17):.1+.07*Math.sin(i*.23)+.05*Math.sin(i*.61)+t.rain*.08),r(this.rainG,t.rain*.09),r(this.fireG,t.fire*.16),r(this.waterG,t.water*.06),(this.nextBird-=e)<0&&(this.nextBird=2.5+Math.random()*7,t.night<.3&&t.rain<.4&&t.forest>.05)){let a=this.ctx.createGain(),s=this.ctx.createStereoPanner();a.gain.value=.045+Math.random()*.05,s.pan.value=Math.random()*1.6-.8,a.connect(s).connect(this.amb);let o=2100+Math.random()*1700,d=2+Math.floor(Math.random()*4);for(let c=0;c<d;c++)this.tone(a,"sine",o*(1+Math.random()*.25),o*(.8+Math.random()*.35),.09+Math.random()*.08,.8,c*.14,.02)}if((this.nextCricket-=e)<0&&(this.nextCricket=.7+Math.random()*1.3,!t.cave&&t.night>.5&&t.rain<.5)){let a=this.ctx.createGain();a.gain.value=.014,a.connect(this.amb);for(let s=0;s<4;s++)this.tone(a,"square",4300,4280,.03,.8,s*.055)}if(t.fire>.05&&(this.nextCrackle-=e)<0){this.nextCrackle=.06+Math.random()*.4;let a=this.ctx.createGain();a.gain.value=t.fire*.35,a.connect(this.amb),this.hiss(a,"highpass",1500+Math.random()*2500,1,.025,.8)}if(this.fighting)this.nextNote=8;else if((this.nextNote-=e)<0){let a=t.cave?[45,48,52,55,57,60]:t.night>.5?[57,60,62,64,67,69,72]:[60,62,64,67,69,72,74,76],s=this.ctx.createGain();s.gain.value=1,s.connect(this.music);let o=(l,h,u)=>{let f=440*2**((l-69)/12);this.tone(s,"sine",f,f,2.8,u,h,.008),this.tone(s,"sine",f*2.003,f*2,1.3,u*.28,h,.006),this.tone(s,"sine",f*3.01,f*3,.5,u*.1,h,.004)},d=Math.floor(Math.random()*a.length),c=0;for(let l=0,h=2+Math.floor(Math.random()*4);l<h;l++)o(a[d],c,.16+Math.random()*.08),d=Math.max(0,Math.min(a.length-1,d+Math.floor(Math.random()*5)-2)),c+=[.35,.55,.9][Math.floor(Math.random()*3)];Math.random()<.6&&o(a[0]-12,0,.16),this.nextNote=++this.phrase%5===0?35+Math.random()*40:c+3+Math.random()*7}}};ne();ne();var Xe={none:0,swing:1,aim:2,eat:3,hurt:4,dead:5,fish:6,dodge:7,guard:8,rear:9,crouch:10,leap:11,spit:12},nn={jump:1,sprint:2,aim:4,dodge:8,guard:16},Or={opus:1,mulaw:2,upHeader:3,downHeader:19,maxPayload:1e3};var mg=`registerProcessor('mic', class extends AudioWorkletProcessor {
  constructor(){ super(); this.b=new Float32Array(960); this.n=0; }
  process(i){ const c=i[0][0]; if(c) for(let k=0;k<c.length;k++){ this.b[this.n++]=c[k]; if(this.n===960){ this.port.postMessage(this.b.slice()); this.n=0; } } return true; }
});`,go=class{constructor(e,t){this.ctx=e;this.send=t;this.out=e.createGain();let i=e.createDynamicsCompressor();this.out.connect(i).connect(e.destination)}ctx;send;mode="push";pressed=!1;on=!1;error="";away=!1;level=0;sent=0;encoder=null;seq=0;stream=null;hang=0;ts=0;speakers=new Map;out;opus=typeof AudioEncoder<"u"&&typeof AudioDecoder<"u";set volume(e){this.out.gain.value=e}get transmitting(){return this.on&&performance.now()<this.hang}async enable(){if(this.on)return!0;if(this.error="",!navigator.mediaDevices?.getUserMedia)return this.error="The microphone needs https (or localhost).",!1;try{this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}})}catch(r){return this.error=r.name==="NotAllowedError"?"Microphone permission was refused.":"No microphone was found.",!1}let e=URL.createObjectURL(new Blob([mg],{type:"text/javascript"}));await this.ctx.audioWorklet.addModule(e),URL.revokeObjectURL(e);let t={codec:"opus",sampleRate:48e3,numberOfChannels:1,bitrate:24e3,opus:{frameDuration:2e4}};this.opus&&(await AudioEncoder.isConfigSupported(t).catch(()=>null))?.supported&&(this.encoder=new AudioEncoder({output:r=>{let a=new Uint8Array(r.byteLength);r.copyTo(a),this.frame(Or.opus,a)},error:r=>{this.error="Voice encoder failed: "+r.message,this.disable()}}),this.encoder.configure(t));let i=new AudioWorkletNode(this.ctx,"mic",{numberOfOutputs:0});return i.port.onmessage=r=>this.block(r.data),this.ctx.createMediaStreamSource(this.stream).connect(i),this.on=!0,!0}disable(){this.on=!1,this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null,this.encoder?.state==="configured"&&this.encoder.close(),this.encoder=null}block(e){if(!this.on)return;let t=0;for(let r of e)t+=r*r;this.level=Math.sqrt(t/e.length);let i=performance.now();if((this.mode==="push"?this.pressed:this.level>.012)&&(this.hang=i+(this.mode==="push"?120:450)),!(i>this.hang))if(this.encoder){let r=new AudioData({format:"f32",sampleRate:48e3,numberOfFrames:960,numberOfChannels:1,timestamp:this.ts,data:e});this.ts+=2e4,this.encoder.encode(r),r.close()}else{let r=new Uint8Array(320);for(let a=0;a<320;a++)r[a]=gg((e[a*3]+e[a*3+1]+e[a*3+2])/3);this.frame(Or.mulaw,r)}}frame(e,t){if(t.length>Or.maxPayload)return;let i=new Uint8Array(3+t.length);i[0]=e,i[1]=this.seq&255,i[2]=this.seq>>8&255,this.seq=this.seq+1&65535,i.set(t,3),this.sent++,this.send(i)}speaker(e){let t=this.speakers.get(e);if(t)return t;let i=this.ctx,r=new PannerNode(i,{panningModel:"HRTF",distanceModel:"linear",refDistance:2,maxDistance:Kf,rolloffFactor:1}),a=new BiquadFilterNode(i,{type:"lowpass",frequency:2e4,Q:.3}),s=i.createAnalyser();return s.fftSize=1024,a.connect(r).connect(s).connect(this.out),t={decoder:null,panner:r,muffle:a,meter:s,next:0,last:0,frames:0,pos:[0,0,0]},this.speakers.set(e,t),t}receive(e){let t=new DataView(e),i=t.getUint8(0),r=t.getUint32(3,!0),a=this.speaker(r),s=new Uint8Array(e,Or.downHeader);if(a.pos=[t.getFloat32(7,!0),t.getFloat32(11,!0),t.getFloat32(15,!0)],a.last=performance.now(),a.frames++,i===Or.mulaw){let o=new Float32Array(s.length);for(let d=0;d<o.length;d++)o[d]=Dg(s[d]);this.schedule(a,o,16e3)}else this.opus&&((!a.decoder||a.decoder.state==="closed")&&(a.decoder=new AudioDecoder({output:o=>{let d=new Float32Array(o.numberOfFrames);o.copyTo(d,{planeIndex:0,format:"f32-planar"}),this.schedule(a,d,o.sampleRate),o.close()},error:()=>{a.decoder=null}}),a.decoder.configure({codec:"opus",sampleRate:48e3,numberOfChannels:1})),a.decoder.decode(new EncodedAudioChunk({type:"key",timestamp:a.frames*2e4,data:s})));return r}schedule(e,t,i){let r=this.ctx.currentTime;if(e.next<r+.01&&(e.next=r+.07),e.next>r+.4)return;let a=this.ctx.createBuffer(1,t.length,i);a.copyToChannel(t,0);let s=this.ctx.createBufferSource();s.buffer=a,s.connect(e.muffle),s.start(e.next),e.next+=t.length/i}update(e,t,i,r,a,s){let o=this.ctx.listener,d=this.ctx.currentTime,c=(l,h)=>l.setTargetAtTime(h,d,.04);o.positionX?(c(o.positionX,e),c(o.positionY,t),c(o.positionZ,i),c(o.forwardX,r),c(o.forwardY,0),c(o.forwardZ,a)):(o.setPosition(e,t,i),o.setOrientation(r,0,a,0,1,0));for(let[l,h]of this.speakers){if(performance.now()-h.last>2e4){h.decoder?.state==="configured"&&h.decoder.close(),h.meter.disconnect(),this.speakers.delete(l);continue}c(h.panner.positionX,h.pos[0]),c(h.panner.positionY,h.pos[1]),c(h.panner.positionZ,h.pos[2]),h.muffle.frequency.setTargetAtTime(s(l,h.pos)?2e4:1100,d,.12)}}speaking(e){let t=this.speakers.get(e);return!!t&&performance.now()-t.last<260}rms(e){let t=this.speakers.get(e);if(!t)return 0;let i=new Float32Array(1024);return t.meter.getFloatTimeDomainData(i),Math.sqrt(i.reduce((r,a)=>r+a*a,0)/1024)}},gg=n=>{let e=n<0?128:0,t=Math.log1p(255*Math.min(1,Math.abs(n)))/Math.log(256);return e|Math.round(t*127)},Dg=n=>{let e=(256**((n&127)/127)-1)/255;return n&128?-e:e};ne();ne();ne();var w0=0,lh=1,J0=2;var _r=1,F0=2,Aa=3,xn=0,Mi=1,ji=2,Cr=0,$a=1,hh=2,uh=3,fh=4,Y0=5;var Pr=100,N0=101,V0=102,X0=103,Q0=104,K0=200,j0=201,Z0=202,G0=203,ph=204,mh=205,W0=206,z0=207,O0=208,q0=209,ep=210,tp=211,ip=212,np=213,rp=214,qo=0,ed=1,td=2,pa=3,id=4,nd=5,rd=6,ad=7,Pd=0,ap=1,sp=2,Zi=0,gh=1,Dh=2,bh=3,Mh=4,Th=5,Sh=6,Eh=7;var Rh=300,Nn=301,cr=302,ys=303,Is=304,ma=1e3,bn=1001,sd=1002,mt=1003,kd=1004;var vh=1005;var Yt=1006,op=1007;var kr=1008;var yi=1009,xh=1010,yh=1011,_a=1012,Bd=1013,Hi=1014,Ti=1015,li=1016,Hd=1017,Ud=1018,Br=1020,Ih=35902,Ah=35899,$h=1021,_h=1022,ln=1023,Tn=1026,yn=1027,Ca=1028,Ld=1029,lr=1030,wd=1031;var Jd=1033,As=33776,$s=33777,_s=33778,Cs=33779,Fd=35840,Yd=35841,Nd=35842,Vd=35843,Xd=36196,Qd=37492,Kd=37496,jd=37488,Zd=37489,Ps=37490,Gd=37491,Wd=37808,zd=37809,Od=37810,qd=37811,ec=37812,tc=37813,ic=37814,nc=37815,rc=37816,ac=37817,sc=37818,oc=37819,dc=37820,cc=37821,lc=36492,hc=36494,uc=36495,fc=36283,pc=36284,ks=36285,mc=36286;var rs=2300,od=2301,Wo=2302,th=2303,ih=2400,nh=2401,rh=2402;var dp=3200;var gc=0,cp=1,Vn="",gi="srgb",as="srgb-linear",ss="linear",ft="srgb";var zo=7680;var lp=519,hp=512,up=513,fp=514,Ch=515,pp=516,mp=517,Ph=518,kh=519,gp=35044,Bs=35048;var Bh="300 es",Xi=2e3,ga=2001;function bg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Mg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mg.Float16Array=Float16Array);function Tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dp(){let n=os("canvas");return n.style.display="block",n}var r0={},Da=null;function Hh(...n){let e="THREE."+n.shift();Da?Da("log",e,...n):console.log(e,...n)}function bp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=bp(n);let e="THREE."+n.shift();if(Da)Da("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=bp(n);let e="THREE."+n.shift();if(Da)Da("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Mn(...n){let e=n.join(" ");e in r0||(r0[e]=!0,Je(...n))}function Mp(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var Tp={[qo]:qo,[td]:rd,[id]:id,[pa]:nd,[ed]:ed,[rd]:td,[ad]:ad,[nd]:pa},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oo=Math.PI/180,dd=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[e&255]+si[e>>8&255]+"-"+si[e>>16&15|64]+si[e>>24&255]+"-"+si[t&63|128]+si[t>>8&255]+"-"+si[t>>16&255]+si[t>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Sg(n,e){return(n%e+e)%e}function _l(n,e,t){return(1-t)*n+t*e}function Dc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Uh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Rg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let d=i[r+0],c=i[r+1],l=i[r+2],h=i[r+3],u=a[s+0],f=a[s+1],p=a[s+2],b=a[s+3];if(h!==b||d!==u||c!==f||l!==p){let g=d*u+c*f+l*p+h*b;g<0&&(u=-u,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),v=Math.sin(M);m=Math.sin(m*M)/v,o=Math.sin(o*M)/v,d=d*m+u*o,c=c*m+f*o,l=l*m+p*o,h=h*m+b*o}else{d=d*m+u*o,c=c*m+f*o,l=l*m+p*o,h=h*m+b*o;let M=1/Math.sqrt(d*d+c*c+l*l+h*h);d*=M,c*=M,l*=M,h*=M}}e[t]=d,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],d=i[r+1],c=i[r+2],l=i[r+3],h=a[s],u=a[s+1],f=a[s+2],p=a[s+3];return e[t]=o*p+l*h+d*f-c*u,e[t+1]=d*p+l*u+c*h-o*f,e[t+2]=c*p+l*f+o*u-d*h,e[t+3]=l*p-o*h-d*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,d=Math.sin,c=o(i/2),l=o(r/2),h=o(a/2),u=d(i/2),f=d(r/2),p=d(a/2);switch(s){case"XYZ":this._x=u*l*h+c*f*p,this._y=c*f*h-u*l*p,this._z=c*l*p+u*f*h,this._w=c*l*h-u*f*p;break;case"YXZ":this._x=u*l*h+c*f*p,this._y=c*f*h-u*l*p,this._z=c*l*p-u*f*h,this._w=c*l*h+u*f*p;break;case"ZXY":this._x=u*l*h-c*f*p,this._y=c*f*h+u*l*p,this._z=c*l*p+u*f*h,this._w=c*l*h-u*f*p;break;case"ZYX":this._x=u*l*h-c*f*p,this._y=c*f*h+u*l*p,this._z=c*l*p-u*f*h,this._w=c*l*h+u*f*p;break;case"YZX":this._x=u*l*h+c*f*p,this._y=c*f*h+u*l*p,this._z=c*l*p-u*f*h,this._w=c*l*h-u*f*p;break;case"XZY":this._x=u*l*h-c*f*p,this._y=c*f*h-u*l*p,this._z=c*l*p+u*f*h,this._w=c*l*h+u*f*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],d=t[9],c=t[2],l=t[6],h=t[10],u=i+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-d)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(l-d)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(d+l)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(d+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,d=t._y,c=t._z,l=t._w;return this._x=i*l+s*o+r*c-a*d,this._y=r*l+s*d+a*o-i*c,this._z=a*l+s*c+i*d-r*o,this._w=s*l-i*o-r*d-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let d=1-t;if(o<.9995){let c=Math.acos(o),l=Math.sin(c);d=Math.sin(d*c)/l,t=Math.sin(t*c)/l,this._x=this._x*d+i*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this._onChangeCallback()}else this._x=this._x*d+i*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(a0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(a0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,d=e.w,c=2*(s*r-o*i),l=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+d*c+s*h-o*l,this.y=i+d*l+o*c-a*h,this.z=r+d*h+a*l-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,d=t.z;return this.x=r*d-a*o,this.y=a*s-i*d,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new k,a0=new xi,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,d,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,d,c)}set(e,t,i,r,a,s,o,d,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=a,l[5]=d,l[6]=i,l[7]=s,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],d=i[6],c=i[1],l=i[4],h=i[7],u=i[2],f=i[5],p=i[8],b=r[0],g=r[3],m=r[6],M=r[1],v=r[4],S=r[7],I=r[2],T=r[5],D=r[8];return a[0]=s*b+o*M+d*I,a[3]=s*g+o*v+d*T,a[6]=s*m+o*S+d*D,a[1]=c*b+l*M+h*I,a[4]=c*g+l*v+h*T,a[7]=c*m+l*S+h*D,a[2]=u*b+f*M+p*I,a[5]=u*g+f*v+p*T,a[8]=u*m+f*S+p*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],l=e[8];return t*s*l-t*o*c-i*a*l+i*o*d+r*a*c-r*s*d}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],l=e[8],h=l*s-o*c,u=o*d-l*a,f=c*a-s*d,p=t*h+i*u+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(r*c-l*i)*b,e[2]=(o*i-r*s)*b,e[3]=u*b,e[4]=(l*t-r*d)*b,e[5]=(r*a-o*t)*b,e[6]=f*b,e[7]=(i*d-c*t)*b,e[8]=(s*t-i*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let d=Math.cos(a),c=Math.sin(a);return this.set(i*d,i*c,-i*(d*s+c*o)+s+e,-r*c,r*d,-r*(-c*s+d*o)+o+t,0,0,1),this}scale(e,t){return Mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return Mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return Mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new Qe,s0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ft&&(r.r=Fn(r.r),r.g=Fn(r.g),r.b=Fn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ft&&(r.r=fa(r.r),r.g=fa(r.g),r.b=fa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vn?ss:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:e,whitePoint:i,transfer:ss,toXYZ:s0,fromXYZ:o0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:s0,fromXYZ:o0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),n}var at=vg();function Fn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qr,cd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=os("canvas")),qr.width=e.width,qr.height=e.height;let r=qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=os("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Fn(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fn(t[i]/255)*255):t[i]=Fn(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xg=0,ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(kl(r[s].image)):a.push(kl(r[s]))}else a=kl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var yg=0,Bl=new k,Di=class n extends Sn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bn,r=bn,a=Yt,s=kr,o=ln,d=yi,c=n.DEFAULT_ANISOTROPY,l=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Hs(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=d,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ma:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ma:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Di.DEFAULT_IMAGE=null;Di.DEFAULT_MAPPING=Rh;Di.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,d=e.elements,c=d[0],l=d[4],h=d[8],u=d[1],f=d[5],p=d[9],b=d[2],g=d[6],m=d[10];if(Math.abs(l-u)<.01&&Math.abs(h-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,S=(f+1)/2,I=(m+1)/2,T=(l+u)/4,D=(h+b)/4,R=(p+g)/4;return v>S&&v>I?v<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(v),r=T/i,a=D/i):S>I?S<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(S),i=T/r,a=R/r):I<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(I),i=D/a,r=R/a),this.set(i,r,a,t),this}let M=Math.sqrt((g-p)*(g-p)+(h-b)*(h-b)+(u-l)*(u-l));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(h-b)/M,this.z=(u-l)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ld=class extends Sn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Di({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],d=o.images?o.images[0]:o.image;d.width=e,d.height=t,d.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=d.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ba(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends ld{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ds=class extends Di{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hd=class extends Di{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,d,c,l,h,u,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,d,c,l,h,u,f,p,b,g)}set(e,t,i,r,a,s,o,d,c,l,h,u,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=d,m[2]=c,m[6]=l,m[10]=h,m[14]=u,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ea.setFromMatrixColumn(e,0).length(),a=1/ea.setFromMatrixColumn(e,1).length(),s=1/ea.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),d=Math.cos(r),c=Math.sin(r),l=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let u=s*l,f=s*h,p=o*l,b=o*h;t[0]=d*l,t[4]=-d*h,t[8]=c,t[1]=f+p*c,t[5]=u-b*c,t[9]=-o*d,t[2]=b-u*c,t[6]=p+f*c,t[10]=s*d}else if(e.order==="YXZ"){let u=d*l,f=d*h,p=c*l,b=c*h;t[0]=u+b*o,t[4]=p*o-f,t[8]=s*c,t[1]=s*h,t[5]=s*l,t[9]=-o,t[2]=f*o-p,t[6]=b+u*o,t[10]=s*d}else if(e.order==="ZXY"){let u=d*l,f=d*h,p=c*l,b=c*h;t[0]=u-b*o,t[4]=-s*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=s*l,t[9]=b-u*o,t[2]=-s*c,t[6]=o,t[10]=s*d}else if(e.order==="ZYX"){let u=s*l,f=s*h,p=o*l,b=o*h;t[0]=d*l,t[4]=p*c-f,t[8]=u*c+b,t[1]=d*h,t[5]=b*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*d,t[10]=s*d}else if(e.order==="YZX"){let u=s*d,f=s*c,p=o*d,b=o*c;t[0]=d*l,t[4]=b-u*h,t[8]=p*h+f,t[1]=h,t[5]=s*l,t[9]=-o*l,t[2]=-c*l,t[6]=f*h+p,t[10]=u-b*h}else if(e.order==="XZY"){let u=s*d,f=s*c,p=o*d,b=o*c;t[0]=d*l,t[4]=-h,t[8]=c*l,t[1]=u*h+b,t[5]=s*l,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*l,t[10]=b*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Ag)}lookAt(e,t,i){let r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),er.crossVectors(i,Ci),er.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),er.crossVectors(i,Ci)),er.normalize(),Do.crossVectors(Ci,er),r[0]=er.x,r[4]=Do.x,r[8]=Ci.x,r[1]=er.y,r[5]=Do.y,r[9]=Ci.y,r[2]=er.z,r[6]=Do.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],d=i[8],c=i[12],l=i[1],h=i[5],u=i[9],f=i[13],p=i[2],b=i[6],g=i[10],m=i[14],M=i[3],v=i[7],S=i[11],I=i[15],T=r[0],D=r[4],R=r[8],E=r[12],A=r[1],P=r[5],H=r[9],C=r[13],L=r[2],Y=r[6],K=r[10],N=r[14],z=r[3],X=r[7],Q=r[11],de=r[15];return a[0]=s*T+o*A+d*L+c*z,a[4]=s*D+o*P+d*Y+c*X,a[8]=s*R+o*H+d*K+c*Q,a[12]=s*E+o*C+d*N+c*de,a[1]=l*T+h*A+u*L+f*z,a[5]=l*D+h*P+u*Y+f*X,a[9]=l*R+h*H+u*K+f*Q,a[13]=l*E+h*C+u*N+f*de,a[2]=p*T+b*A+g*L+m*z,a[6]=p*D+b*P+g*Y+m*X,a[10]=p*R+b*H+g*K+m*Q,a[14]=p*E+b*C+g*N+m*de,a[3]=M*T+v*A+S*L+I*z,a[7]=M*D+v*P+S*Y+I*X,a[11]=M*R+v*H+S*K+I*Q,a[15]=M*E+v*C+S*N+I*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],d=e[9],c=e[13],l=e[2],h=e[6],u=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],M=d*f-c*u,v=o*f-c*h,S=o*u-d*h,I=s*f-c*l,T=s*u-d*l,D=s*h-o*l;return t*(b*M-g*v+m*S)-i*(p*M-g*I+m*T)+r*(p*v-b*I+m*D)-a*(p*S-b*T+g*D)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],d=e[2],c=e[6],l=e[10];return t*(s*l-o*c)-i*(a*l-o*d)+r*(a*c-s*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],l=e[8],h=e[9],u=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],M=t*o-i*s,v=t*d-r*s,S=t*c-a*s,I=i*d-r*o,T=i*c-a*o,D=r*c-a*d,R=l*b-h*p,E=l*g-u*p,A=l*m-f*p,P=h*g-u*b,H=h*m-f*b,C=u*m-f*g,L=M*C-v*H+S*P+I*A-T*E+D*R;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/L;return e[0]=(o*C-d*H+c*P)*Y,e[1]=(r*H-i*C-a*P)*Y,e[2]=(b*D-g*T+m*I)*Y,e[3]=(u*T-h*D-f*I)*Y,e[4]=(d*A-s*C-c*E)*Y,e[5]=(t*C-r*A+a*E)*Y,e[6]=(g*S-p*D-m*v)*Y,e[7]=(l*D-u*S+f*v)*Y,e[8]=(s*H-o*A+c*R)*Y,e[9]=(i*A-t*H-a*R)*Y,e[10]=(p*T-b*S+m*M)*Y,e[11]=(h*S-l*T-f*M)*Y,e[12]=(o*E-s*P-d*R)*Y,e[13]=(t*P-i*E+r*R)*Y,e[14]=(b*v-p*I-g*M)*Y,e[15]=(l*I-h*v+u*M)*Y,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,d=e.z,c=a*s,l=a*o;return this.set(c*s+i,c*o-r*d,c*d+r*o,0,c*o+r*d,l*o+i,l*d-r*s,0,c*d-r*o,l*d+r*s,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,d=t._w,c=a+a,l=s+s,h=o+o,u=a*c,f=a*l,p=a*h,b=s*l,g=s*h,m=o*h,M=d*c,v=d*l,S=d*h,I=i.x,T=i.y,D=i.z;return r[0]=(1-(b+m))*I,r[1]=(f+S)*I,r[2]=(p-v)*I,r[3]=0,r[4]=(f-S)*T,r[5]=(1-(u+m))*T,r[6]=(g+M)*T,r[7]=0,r[8]=(p+v)*D,r[9]=(g-M)*D,r[10]=(1-(u+b))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=ea.set(r[0],r[1],r[2]).length(),o=ea.set(r[4],r[5],r[6]).length(),d=ea.set(r[8],r[9],r[10]).length();a<0&&(s=-s),rn.copy(this);let c=1/s,l=1/o,h=1/d;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=l,rn.elements[5]*=l,rn.elements[6]*=l,rn.elements[8]*=h,rn.elements[9]*=h,rn.elements[10]*=h,t.setFromRotationMatrix(rn),i.x=s,i.y=o,i.z=d,this}makePerspective(e,t,i,r,a,s,o=Xi,d=!1){let c=this.elements,l=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),p,b;if(d)p=a/(s-a),b=s*a/(s-a);else if(o===Xi)p=-(s+a)/(s-a),b=-2*s*a/(s-a);else if(o===ga)p=-s/(s-a),b=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Xi,d=!1){let c=this.elements,l=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r),p,b;if(d)p=1/(s-a),b=s/(s-a);else if(o===Xi)p=-2/(s-a),b=-(s+a)/(s-a);else if(o===ga)p=-1/(s-a),b=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ea=new k,rn=new ot,Ig=new k(0,0,0),Ag=new k(1,1,1),er=new k,Do=new k,Ci=new k,d0=new ot,c0=new xi,ki=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],d=r[1],c=r[5],l=r[9],h=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(d,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return d0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(d0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return c0.setFromEuler(this),this.setFromQuaternion(c0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$g=0,l0=new k,ta=new xi,Hn=new ot,bo=new k,za=new k,_g=new k,Cg=new xi,h0=new k(1,0,0),u0=new k(0,1,0),f0=new k(0,0,1),p0={type:"added"},Pg={type:"removed"},ia={type:"childadded",child:null},Hl={type:"childremoved",child:null},Ul=!0,Ll=!0,ci=class n extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new ki,i=new xi,r=new k(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Qe}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Ul,this.matrixWorldAutoUpdate=Ll,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(h0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(f0,e)}translateOnAxis(e,t){return l0.copy(e).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(h0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(f0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bo.copy(e):bo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(za,bo,this.up):Hn.lookAt(bo,za,this.up),this.quaternion.setFromRotationMatrix(Hn),r&&(Hn.extractRotation(r.matrixWorld),ta.setFromRotationMatrix(Hn),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(p0),ia.child=e,this.dispatchEvent(ia),ia.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pg),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(p0),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,_g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,Cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let d=o.shapes;if(Array.isArray(d))for(let c=0,l=d.length;c<l;c++){let h=d[c];a(e.shapes,h)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let d=0,c=this.material.length;d<c;d++)o.push(a(e.materials,this.material[d]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let d=this.animations[o];r.animations.push(a(e.animations,d))}}if(t){let o=s(e.geometries),d=s(e.materials),c=s(e.textures),l=s(e.images),h=s(e.shapes),u=s(e.skeletons),f=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),d.length>0&&(i.materials=d),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(o){let d=[];for(let c in o){let l=o[c];delete l.metadata,d.push(l)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll=e}};ci.DEFAULT_UP=new k(0,1,0);var ct=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,d=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=r!==null),d!==null&&(d.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=Sg(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=wl(s,a,e+1/3),this.g=wl(s,a,e),this.b=wl(s,a,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=gi){function i(a){a!==void 0&&parseFloat(a)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gi){let i=Sp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return at.workingToColorSpace(oi.copy(this),e),Math.round(st(oi.r*255,0,255))*65536+Math.round(st(oi.g*255,0,255))*256+Math.round(st(oi.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(oi.copy(this),t);let i=oi.r,r=oi.g,a=oi.b,s=Math.max(i,r,a),o=Math.min(i,r,a),d,c,l=(o+s)/2;if(o===s)d=0,c=0;else{let h=s-o;switch(c=l<=.5?h/(s+o):h/(2-s-o),s){case i:d=(r-a)/h+(r<a?6:0);break;case r:d=(a-i)/h+2;break;case a:d=(i-r)/h+4;break}d/=6}return e.h=d,e.s=c,e.l=l,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=gi){at.workingToColorSpace(oi.copy(this),e);let t=oi.r,i=oi.g,r=oi.b;return e!==gi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(an),this.setHSL(an.h+e,an.s+t,an.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(an),e.getHSL(Sr),an.s===0&&(an.h=Sr.h),Sr.s===0&&(Sr.h=an.h);let i=_l(an.h,Sr.h,t),r=_l(an.s,Sr.s,t),a=_l(an.l,Sr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Ce;Ce.NAMES=Sp;var Yn=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sn=new k,Un=new k,Jl=new k,Ln=new k,na=new k,ra=new k,m0=new k,Fl=new k,Yl=new k,Nl=new k,Vl=new Mt,Xl=new Mt,Ql=new Mt,Ta=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),sn.subVectors(e,t),r.cross(sn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){sn.subVectors(r,t),Un.subVectors(i,t),Jl.subVectors(e,t);let s=sn.dot(sn),o=sn.dot(Un),d=sn.dot(Jl),c=Un.dot(Un),l=Un.dot(Jl),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let u=1/h,f=(c*d-o*l)*u,p=(s*l-o*d)*u;return a.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,i,r,a,s,o,d){return this.getBarycoord(e,t,i,r,Ln)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,Ln.x),d.addScaledVector(s,Ln.y),d.addScaledVector(o,Ln.z),d)}static getInterpolatedAttribute(e,t,i,r,a,s){return Vl.setScalar(0),Xl.setScalar(0),Ql.setScalar(0),Vl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,i),Ql.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Vl,a.x),s.addScaledVector(Xl,a.y),s.addScaledVector(Ql,a.z),s}static isFrontFacing(e,t,i,r){return sn.subVectors(i,t),Un.subVectors(e,t),sn.cross(Un).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),sn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;na.subVectors(r,i),ra.subVectors(a,i),Fl.subVectors(e,i);let d=na.dot(Fl),c=ra.dot(Fl);if(d<=0&&c<=0)return t.copy(i);Yl.subVectors(e,r);let l=na.dot(Yl),h=ra.dot(Yl);if(l>=0&&h<=l)return t.copy(r);let u=d*h-l*c;if(u<=0&&d>=0&&l<=0&&d-l>0)return s=d/(d-l),t.copy(i).addScaledVector(na,s);Nl.subVectors(e,a);let f=na.dot(Nl),p=ra.dot(Nl);if(p>=0&&f<=p)return t.copy(a);let b=f*c-d*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ra,o);let g=l*p-f*h;if(g<=0&&h-l>=0&&f-p>=0)return m0.subVectors(a,r),o=(h-l)/(h-l+(f-p)),t.copy(r).addScaledVector(m0,o);let m=1/(g+b+u);return s=b*m,o=u*m,t.copy(i).addScaledVector(na,s).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,on):on.fromBufferAttribute(a,s),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Oa),To.subVectors(this.max,Oa),aa.subVectors(e.a,Oa),sa.subVectors(e.b,Oa),oa.subVectors(e.c,Oa),!Kl(Bg,aa,sa,oa,To)))return!1;tr.subVectors(sa,aa),ir.subVectors(oa,sa),Er.subVectors(aa,oa);let t=[0,-tr.z,tr.y,0,-ir.z,ir.y,0,-Er.z,Er.y,tr.z,0,-tr.x,ir.z,0,-ir.x,Er.z,0,-Er.x,-tr.y,tr.x,0,-ir.y,ir.x,0,-Er.y,Er.x,0];return Kl(t,aa,sa,oa,To)?(So.crossVectors(tr,ir),t=[So.x,So.y,So.z],Kl(t,aa,sa,oa,To)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wn=[new k,new k,new k,new k,new k,new k,new k,new k],on=new k,Mo=new En,aa=new k,sa=new k,oa=new k,tr=new k,ir=new k,Er=new k,Oa=new k,To=new k,So=new k,Rr=new k,Bg=[1,0,0,0,1,0,0,0,1];function Kl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Rr.fromArray(n,a);let o=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),d=e.dot(Rr),c=t.dot(Rr),l=i.dot(Rr);if(Math.max(-Math.max(d,c,l),Math.min(d,c,l))>o)return!1}return!0}var Ft=new k,Eo=new ke,Hg=0,Kt=class extends Sn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gp,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rg(e,this.array)}};var Sa=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ea=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ug=new En,qa=new k,jl=new k,Qi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ug.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);let t=qa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(jl)),this.expandByPoint(qa.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lg=0,Vi=new ot,Zl=new ci,da=new k,Pi=new En,es=new En,gn=new k,Ro=new k,vo=new k,Tt=class n extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bg(e)?Ea:Sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,i){return Vi.makeTranslation(e,t,i),this.applyMatrix4(Vi),this}scale(e,t,i){return Vi.makeScale(e,t,i),this.applyMatrix4(Vi),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Pi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ro.addVectors(this.boundingBox.min,Pi.min),vo.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Ro),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ro.addVectors(Pi.min,es.min),vo.addVectors(Pi.max,es.max),Pi.expandByPoint(Ro),Pi.expandByPoint(vo)):(Pi.expandByPoint(es.min),Pi.expandByPoint(es.max))}Pi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)gn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(gn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],d=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)gn.fromBufferAttribute(o,c),d&&(da.fromBufferAttribute(e,c),gn.add(da)),r=Math.max(r,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],d=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new k,d[E]=new k;let l=new k,h=new k,u=new k,f=new ke,p=new ke,b=new ke,g=new k,m=new k;function M(E,A,P){c[E]=c[A]=c[P]=1,l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),f.fromBufferAttribute(a,E),p.fromBufferAttribute(a,A),b.fromBufferAttribute(a,P),h.sub(l),u.sub(l),p.sub(f),b.sub(f);let H=1/(p.x*b.y-b.x*p.y);isFinite(H)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(H),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(H),o[E].add(g),o[A].add(g),o[P].add(g),d[E].add(m),d[A].add(m),d[P].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,A=v.length;E<A;++E){let P=v[E],H=P.start,C=P.count;for(let L=H,Y=Math.min(e.count,H+C);L<Y;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let S=new k,I=new k,T=new k,D=new k;function R(E){T.fromBufferAttribute(r,E),D.copy(T);let A=o[E];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(D.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(D,S).normalize()),I.crossVectors(D,A);let H=I.dot(d[E])<0?-1:1;s.setXYZW(E,S.x,S.y,S.z,H)}for(let E=0,A=i.count;E<A;++E)c[E]&&R(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new k,a=new k,s=new k,o=new k,d=new k,c=new k,l=new k,h=new k;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,g),l.subVectors(s,a),h.subVectors(r,a),l.cross(h),o.fromBufferAttribute(i,p),d.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(l),d.add(l),c.add(l),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(b,d.x,d.y,d.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),l.subVectors(s,a),h.subVectors(r,a),l.cross(h),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,d){let c=o.array,l=o.itemSize,h=o.normalized,u=new c.constructor(d.length*l),f=0,p=0;for(let b=0,g=d.length;b<g;b++){o.isInterleavedBufferAttribute?f=d[b]*o.data.stride+o.offset:f=d[b]*l;for(let m=0;m<l;m++)u[p++]=c[f++]}return new Kt(u,l,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let d=r[o],c=e(d,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let d=[],c=a[o];for(let l=0,h=c.length;l<h;l++){let u=c[l],f=e(u,i);d.push(f)}t.morphAttributes[o]=d}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,d=s.length;o<d;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let c in d)d[c]!==void 0&&(e[c]=d[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let d in i){let c=i[d];e.data.attributes[d]=c.toJSON(e.data)}let r={},a=!1;for(let d in this.morphAttributes){let c=this.morphAttributes[d],l=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];l.push(f.toJSON(e.data))}l.length>0&&(r[d]=l,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let l=r[c];this.setAttribute(c,l.clone(t))}let a=e.morphAttributes;for(let c in a){let l=[],h=a[c];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,l=s.length;c<l;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new k,wg=new k,Jg=new Qe,dn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Gl.subVectors(i,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Gl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jg.getNormalMatrix(e),r=this.coplanarPoint(Gl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fg=0,Rn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=$a,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let d=a[o];delete d.metadata,s.push(d)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new dn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jn=new k,Wl=new k,xo=new k,yo=new k,Ra=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wl.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(Wl);let a=e.distanceTo(t)*.5,s=-this.direction.dot(xo),o=yo.dot(this.direction),d=-yo.dot(xo),c=yo.lengthSq(),l=Math.abs(1-s*s),h,u,f,p;if(l>0)if(h=s*d-o,u=s*o-d,p=a*l,h>=0)if(u>=-p)if(u<=p){let b=1/l;h*=b,u*=b,f=h*(h+s*u+2*o)+u*(s*h+u+2*d)+c}else u=a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*d)+c;else u=-a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*d)+c;else u<=-p?(h=Math.max(0,-(-s*a+o)),u=h>0?-a:Math.min(Math.max(-a,-d),a),f=-h*h+u*(u+2*d)+c):u<=p?(h=0,u=Math.min(Math.max(-a,-d),a),f=u*(u+2*d)+c):(h=Math.max(0,-(s*a+o)),u=h>0?a:Math.min(Math.max(-a,-d),a),f=-h*h+u*(u+2*d)+c);else u=s>0?-a:a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*d)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Wl).addScaledVector(xo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);let i=Jn.dot(this.direction),r=Jn.dot(Jn)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,d=i+s;return d<0?null:o<0?this.at(d,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,d,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),l>=0?(a=(e.min.y-u.y)*l,s=(e.max.y-u.y)*l):(a=(e.max.y-u.y)*l,s=(e.min.y-u.y)*l),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-u.z)*h,d=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,d=(e.min.z-u.z)*h),i>d||o>r)||((o>i||i!==i)&&(i=o),(d<r||r!==r)&&(r=d),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,d=o.x,c=o.y,l=o.z,h=e.x-s.x,u=e.y-s.y,f=e.z-s.z,p=t.x-s.x,b=t.y-s.y,g=t.z-s.z,m=i.x-s.x,M=i.y-s.y,v=i.z-s.z,S=Math.abs(d),I=Math.abs(c),T=Math.abs(l),D,R,E,A,P,H,C,L,Y,K,N,z;if(S>=I&&S>=T?(E=d,H=h,Y=p,z=m,d>=0?(D=c,R=l,A=u,P=f,C=b,L=g,K=M,N=v):(D=l,R=c,A=f,P=u,C=g,L=b,K=v,N=M)):I>=T?(E=c,H=u,Y=b,z=M,c>=0?(D=l,R=d,A=f,P=h,C=g,L=p,K=v,N=m):(D=d,R=l,A=h,P=f,C=p,L=g,K=m,N=v)):(E=l,H=f,Y=g,z=v,l>=0?(D=d,R=c,A=h,P=u,C=p,L=b,K=m,N=M):(D=c,R=d,A=u,P=h,C=b,L=p,K=M,N=m)),E===0)return null;let X=D/E,Q=R/E,de=1/E,ae=A-X*H,Ge=P-Q*H,W=C-X*Y,me=L-Q*Y,Re=K-X*z,Ue=N-Q*z,De=Re*me-Ue*W,Ke=ae*Ue-Ge*Re,Ct=W*Ge-me*ae;if(r){if(De<0||Ke<0||Ct<0)return null}else if((De<0||Ke<0||Ct<0)&&(De>0||Ke>0||Ct>0))return null;let Le=De+Ke+Ct;if(Le===0)return null;let pt=de*(De*H+Ke*Y+Ct*z);return(Le>0?pt<0:pt>0)?null:this.at(pt/Le,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ud=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},g0=new ot,vr=new Ra,Io=new Qi,D0=new k,Ao=new k,$o=new k,_o=new k,b0=new k,M0=new k,T0=new k,Co=new ke,Po=new ke,ko=new ke,zl=new Mt,Bo=new Mt,S0=new k,Ho=new k,lt=class extends ci{constructor(e=new Tt,t=new ud){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let d=this.morphTargetInfluences;if(s&&d){Bo.setScalar(0);for(let c=0,l=s.length;c<l;c++){let h=d[c];h!==0&&(zl.fromBufferAttribute(s[c],t),o?Bo.addScaledVector(zl,h):Bo.addScaledVector(zl.sub(i),h))}i.add(Bo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(a),vr.copy(e.ray).recast(e.near),!(Io.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Io,D0)===null||vr.origin.distanceToSquared(D0)>(e.far-e.near)**2))&&(g0.copy(a).invert(),vr.copy(e.ray).applyMatrix4(g0),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,d=a.attributes.position,c=a.attributes.uv,l=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,b=u.length;p<b;p++){let g=u[p],m=s[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=M,I=v;S<I;S+=3){let T=o.getX(S),D=o.getX(S+1),R=o.getX(S+2);r=Uo(this,m,e,i,c,l,h,T,D,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let M=o.getX(g),v=o.getX(g+1),S=o.getX(g+2);r=Uo(this,s,e,i,c,l,h,M,v,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(s))for(let p=0,b=u.length;p<b;p++){let g=u[p],m=s[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(d.count,Math.min(g.start+g.count,f.start+f.count));for(let S=M,I=v;S<I;S+=3){let T=S,D=S+1,R=S+2;r=Uo(this,m,e,i,c,l,h,T,D,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(d.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let M=g,v=g+1,S=g+2;r=Uo(this,s,e,i,c,l,h,M,v,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Yg(n,e,t,i,r,a,s,o){let d;if(e.side===Mi?d=i.intersectTriangle(s,a,r,!0,o):d=i.intersectTriangle(r,a,s,e.side===xn,o),d===null)return null;Ho.copy(o),Ho.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:n}}function Uo(n,e,t,i,r,a,s,o,d,c){n.getVertexAttribute("position",o,Ao),n.getVertexAttribute("position",d,$o),n.getVertexAttribute("position",c,_o);let l=Yg(n,e,t,i,Ao,$o,_o,S0);if(l){let h=new k;Ta.getBarycoord(S0,Ao,$o,_o,h),r&&(n.getVertexAttribute("uv",o,Co),n.getVertexAttribute("uv",d,Po),n.getVertexAttribute("uv",c,ko),l.uv=new ke().addScaledVector(Co,h.x).addScaledVector(Po,h.y).addScaledVector(ko,h.z)),a&&(n.getVertexAttribute("uv1",o,Co),n.getVertexAttribute("uv1",d,Po),n.getVertexAttribute("uv1",c,ko),l.uv1=new ke().addScaledVector(Co,h.x).addScaledVector(Po,h.y).addScaledVector(ko,h.z)),s&&(n.getVertexAttribute("normal",o,b0),n.getVertexAttribute("normal",d,M0),n.getVertexAttribute("normal",c,T0),l.normal=new k().addScaledVector(b0,h.x).addScaledVector(M0,h.y).addScaledVector(T0,h.z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a:o,b:d,c,normal:new k,materialIndex:0};Ta.getNormal(Ao,$o,_o,u.normal),l.face=u,l.barycoord=h}return l}var yr=class extends Di{constructor(e=null,t=1,i=1,r,a,s,o,d,c=mt,l=mt,h,u){super(null,s,o,d,c,l,r,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends Kt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ca=new ot,E0=new ot,Lo=[],R0=new En,Ng=new ot,ts=new lt,is=new Qi,ls=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ng)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ca),R0.copy(e.boundingBox).applyMatrix4(ca),this.boundingBox.union(R0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ca),is.copy(e.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ts.geometry=this.geometry,ts.material=this.material,ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(i),e.ray.intersectsSphere(is)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ca),E0.multiplyMatrices(i,ca),ts.matrixWorld=E0,ts.raycast(e,Lo);for(let s=0,o=Lo.length;s<o;s++){let d=Lo[s];d.instanceId=a,d.object=this,t.push(d)}Lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(r*this.count),r,this.count,Ca,Ti));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,d=r*e;return a[d]=o,a.set(i,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xr=new Qi,Vg=new ke(.5,.5),wo=new k,rr=class{constructor(e=new dn,t=new dn,i=new dn,r=new dn,a=new dn,s=new dn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],d=a[2],c=a[3],l=a[4],h=a[5],u=a[6],f=a[7],p=a[8],b=a[9],g=a[10],m=a[11],M=a[12],v=a[13],S=a[14],I=a[15];if(r[0].setComponents(c-s,f-l,m-p,I-M).normalize(),r[1].setComponents(c+s,f+l,m+p,I+M).normalize(),r[2].setComponents(c+o,f+h,m+b,I+v).normalize(),r[3].setComponents(c-o,f-h,m-b,I-v).normalize(),i)r[4].setComponents(d,u,g,S).normalize(),r[5].setComponents(c-d,f-u,m-g,I-S).normalize();else if(r[4].setComponents(c-d,f-u,m-g,I-S).normalize(),t===Xi)r[5].setComponents(c+d,f+u,m+g,I+S).normalize();else if(t===ga)r[5].setComponents(d,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=Vg.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(wo.x=r.normal.x>0?e.max.x:e.min.x,wo.y=r.normal.y>0?e.max.y:e.min.y,wo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},v0=new ot,fd=class n{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];v0.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new rr),i[r].setFromProjectionMatrix(v0,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var va=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pd=new k,md=new k,x0=new ot,ns=new Ra,Jo=new Qi,Ol=new k,y0=new k,gd=class extends ci{constructor(e=new Tt,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)pd.fromBufferAttribute(t,r-1),md.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=pd.distanceTo(md);e.setAttribute("lineDistance",new ze(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),Jo.radius+=a,e.ray.intersectsSphere(Jo)===!1)return;x0.copy(r).invert(),ns.copy(e.ray).applyMatrix4(x0);let o=a/r.getMaxScaleOnAxis(),d=o*o,c=this.isLineSegments?2:1,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,s.start),p=Math.min(l.count,s.start+s.count);for(let b=f,g=p-1;b<g;b+=c){let m=l.getX(b),M=l.getX(b+1),v=Fo(this,e,ns,d,m,M,b);v&&t.push(v)}if(this.isLineLoop){let b=l.getX(p-1),g=l.getX(f),m=Fo(this,e,ns,d,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let b=f,g=p-1;b<g;b+=c){let m=Fo(this,e,ns,d,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Fo(this,e,ns,d,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Fo(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(pd.fromBufferAttribute(o,r),md.fromBufferAttribute(o,a),t.distanceSqToSegment(pd,md,Ol,y0)>i)return;Ol.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ol);if(!(c<e.near||c>e.far))return{distance:c,point:y0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var I0=new k,A0=new k,Ir=class extends gd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)I0.fromBufferAttribute(t,r),A0.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+I0.distanceTo(A0);e.setAttribute("lineDistance",new ze(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Dd=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$0=new ot,ah=new Ra,Yo=new Qi,No=new k,hs=class extends ci{constructor(e=new Tt,t=new Dd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),Yo.radius+=a,e.ray.intersectsSphere(Yo)===!1)return;$0.copy(r).invert(),ah.copy(e.ray).applyMatrix4($0);let o=a/r.getMaxScaleOnAxis(),d=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let p=u,b=f;p<b;p++){let g=c.getX(p);No.fromBufferAttribute(h,g),_0(No,g,d,r,e,t,this)}}else{let u=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let p=u,b=f;p<b;p++)No.fromBufferAttribute(h,p),_0(No,p,d,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function _0(n,e,t,i,r,a,s){let o=ah.distanceSqToPoint(n);if(o<t){let d=new k;ah.closestPointToPoint(n,d),d.applyMatrix4(i);let c=r.ray.origin.distanceTo(d);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var us=class extends Di{constructor(e=[],t=Nn,i,r,a,s,o,d,c,l){super(e,t,i,r,a,s,o,d,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fs=class extends Di{constructor(e,t,i,r,a,s,o,d,c){super(e,t,i,r,a,s,o,d,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cn=class extends Di{constructor(e,t,i=Hi,r,a,s,o=mt,d=mt,c,l=Tn,h=1){if(l!==Tn&&l!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,a,s,o,d,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ps=class extends cn{constructor(e,t=Hi,i=Nn,r,a,s=mt,o=mt,d,c=Tn){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,i,r,a,s,o,d,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ms=class extends Di{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class n extends Tt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let d=[],c=[],l=[],h=[],u=0,f=0;p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,r,s,2),p("x","z","y",1,-1,e,i,-t,r,s,3),p("x","y","z",1,-1,e,t,i,r,a,4),p("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(d),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(h,2));function p(b,g,m,M,v,S,I,T,D,R,E){let A=S/D,P=I/R,H=S/2,C=I/2,L=T/2,Y=D+1,K=R+1,N=0,z=0,X=new k;for(let Q=0;Q<K;Q++){let de=Q*P-C;for(let ae=0;ae<Y;ae++){let Ge=ae*A-H;X[b]=Ge*M,X[g]=de*v,X[m]=L,c.push(X.x,X.y,X.z),X[b]=0,X[g]=0,X[m]=T>0?1:-1,l.push(X.x,X.y,X.z),h.push(ae/D),h.push(1-Q/R),N+=1}}for(let Q=0;Q<R;Q++)for(let de=0;de<D;de++){let ae=u+de+Y*Q,Ge=u+de+Y*(Q+1),W=u+(de+1)+Y*(Q+1),me=u+(de+1)+Y*Q;d.push(ae,Ge,me),d.push(Ge,W,me),z+=6}o.addGroup(f,z,E),f+=z,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ar=class n extends Tt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:d};let c=this;r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],p=0,b=[],g=i/2,m=0;M(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(f,2));function M(){let S=new k,I=new k,T=0,D=(t-e)/i;for(let R=0;R<=a;R++){let E=[],A=R/a,P=A*(t-e)+e;for(let H=0;H<=r;H++){let C=H/r,L=C*d+o,Y=Math.sin(L),K=Math.cos(L);I.x=P*Y,I.y=-A*i+g,I.z=P*K,h.push(I.x,I.y,I.z),S.set(Y,D,K).normalize(),u.push(S.x,S.y,S.z),f.push(C,1-A),E.push(p++)}b.push(E)}for(let R=0;R<r;R++)for(let E=0;E<a;E++){let A=b[E][R],P=b[E+1][R],H=b[E+1][R+1],C=b[E][R+1];(e>0||E!==0)&&(l.push(A,P,C),T+=3),(t>0||E!==a-1)&&(l.push(P,H,C),T+=3)}c.addGroup(m,T,0),m+=T}function v(S){let I=p,T=new ke,D=new k,R=0,E=S===!0?e:t,A=S===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let H=0;H<=r;H++){let L=H/r*d+o,Y=Math.cos(L),K=Math.sin(L);D.x=E*K,D.y=g*A,D.z=E*Y,h.push(D.x,D.y,D.z),u.push(0,A,0),T.x=Y*.5+.5,T.y=K*.5*A+.5,f.push(T.x,T.y),p++}for(let H=0;H<r;H++){let C=I+H,L=P+H;S===!0?l.push(L,L+1,C):l.push(L+1,L,C),R+=3}c.addGroup(m,R,S===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bd=class n extends Tt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),c(i),l(),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(a.slice(),3)),this.setAttribute("uv",new ze(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new k,S=new k,I=new k;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],S),f(t[T+2],I),d(v,S,I,M)}function d(M,v,S,I){let T=I+1,D=[];for(let R=0;R<=T;R++){D[R]=[];let E=M.clone().lerp(S,R/T),A=v.clone().lerp(S,R/T),P=T-R;for(let H=0;H<=P;H++)H===0&&R===T?D[R][H]=E:D[R][H]=E.clone().lerp(A,H/P)}for(let R=0;R<T;R++)for(let E=0;E<2*(T-R)-1;E++){let A=Math.floor(E/2);E%2===0?(u(D[R][A+1]),u(D[R+1][A]),u(D[R][A])):(u(D[R][A+1]),u(D[R+1][A+1]),u(D[R+1][A]))}}function c(M){let v=new k;for(let S=0;S<a.length;S+=3)v.x=a[S+0],v.y=a[S+1],v.z=a[S+2],v.normalize().multiplyScalar(M),a[S+0]=v.x,a[S+1]=v.y,a[S+2]=v.z}function l(){let M=new k;for(let v=0;v<a.length;v+=3){M.x=a[v+0],M.y=a[v+1],M.z=a[v+2];let S=g(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;s.push(S,1-I)}p(),h()}function h(){for(let M=0;M<s.length;M+=6){let v=s[M+0],S=s[M+2],I=s[M+4],T=Math.max(v,S,I),D=Math.min(v,S,I);T>.9&&D<.1&&(v<.2&&(s[M+0]+=1),S<.2&&(s[M+2]+=1),I<.2&&(s[M+4]+=1))}}function u(M){a.push(M.x,M.y,M.z)}function f(M,v){let S=M*3;v.x=e[S+0],v.y=e[S+1],v.z=e[S+2]}function p(){let M=new k,v=new k,S=new k,I=new k,T=new ke,D=new ke,R=new ke;for(let E=0,A=0;E<a.length;E+=9,A+=6){M.set(a[E+0],a[E+1],a[E+2]),v.set(a[E+3],a[E+4],a[E+5]),S.set(a[E+6],a[E+7],a[E+8]),T.set(s[A+0],s[A+1]),D.set(s[A+2],s[A+3]),R.set(s[A+4],s[A+5]),I.copy(M).add(v).add(S).divideScalar(3);let P=g(I);b(T,A+0,M,P),b(D,A+2,v,P),b(R,A+4,S,P)}}function b(M,v,S,I){I<0&&M.x===1&&(s[v]=M.x-1),S.x===0&&S.z===0&&(s[v]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Vo=new k,Xo=new k,ql=new k,Qo=new Ta,gs=class extends Tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Oo*t),s=e.getIndex(),o=e.getAttribute("position"),d=s?s.count:o.count,c=[0,0,0],l=["a","b","c"],h=new Array(3),u=new Map,f=[];for(let p=0;p<d;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:b,b:g,c:m}=Qo;if(b.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Qo.getNormal(ql),h[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let v=(M+1)%3,S=h[M],I=h[v],T=Qo[l[M]],D=Qo[l[v]],R=`${S}_${I}`,E=`${I}_${S}`,A=u.get(E);A?(ql.dot(A.normal)<=a&&(f.push(T.x,T.y,T.z),f.push(D.x,D.y,D.z)),u.set(E,null)):u.has(R)||u.set(R,{index0:c[M],index1:c[v],normal:ql.clone()})}}for(let p of u.values())if(p){let{index0:b,index1:g}=p;Vo.fromBufferAttribute(o,b),Xo.fromBufferAttribute(o,g),f.push(Vo.x,Vo.y,Vo.z),f.push(Xo.x,Xo.y,Xo.z)}this.setAttribute("position",new ze(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ds=class n extends bd{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var bs=class n extends Tt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),d=Math.floor(r),c=o+1,l=d+1,h=e/o,u=t/d,f=[],p=[],b=[],g=[];for(let m=0;m<l;m++){let M=m*u-s;for(let v=0;v<c;v++){let S=v*h-a;p.push(S,-M,0),b.push(0,0,1),g.push(v/o),g.push(1-m/d)}}for(let m=0;m<d;m++)for(let M=0;M<o;M++){let v=M+c*m,S=M+c*(m+1),I=M+1+c*(m+1),T=M+1+c*m;f.push(v,S,T),f.push(S,I,T)}this.setIndex(f),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(C0(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(C0(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function hi(n){let e={};for(let t=0;t<n.length;t++){let i=Hr(n[t]);for(let r in i)e[r]=i[r]}return e}function C0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ep={clone:Hr,merge:hi},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=Xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(r.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Md=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ms=class extends Rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Pd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xa=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Td=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var sr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let d=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sd=class extends sr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],d=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case nh:a=e,o=2*t-i;break;case rh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(d===void 0)switch(this.getSettings_().endingEnd){case nh:s=e,d=2*i-t;break;case rh:s=1,d=i+r[1]-r[0];break;default:s=e-1,d=t}let c=(i-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(d-i),this._offsetPrev=a*l,this._offsetNext=s*l}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,d=e*o,c=d-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),b=p*p,g=b*p,m=-u*g+2*u*b-u*p,M=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*p+1,v=(-1-f)*g+(1.5+f)*b+.5*p,S=f*g-f*b;for(let I=0;I!==o;++I)a[I]=m*s[l+I]+M*s[c+I]+v*s[d+I]+S*s[h+I];return a}},Ed=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,d=e*o,c=d-o,l=(i-t)/(r-t),h=1-l;for(let u=0;u!==o;++u)a[u]=s[c+u]*h+s[d+u]*l;return a}},Rd=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vd=class extends sr{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,d=e*o,c=d-o,l=this.inTangents,h=this.outTangents;if(!l||!h){let p=(i-t)/(r-t),b=1-p;for(let g=0;g!==o;++g)a[g]=s[c+g]*b+s[d+g]*p;return a}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let b=s[c+p],g=s[d+p],m=f*u+p*2,M=h[m],v=h[m+1],S=e*u+p*2,I=l[S],T=l[S+1],D=Zg(i,t,M,I,r);a[p]=Rp(D,b,v,T,g)}return a}};function Rp(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function jg(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function Zg(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=Rp(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let d=jg(a,e,t,i,r);if(Math.abs(d)<1e-10)break;a=Math.max(0,Math.min(1,a-o/d))}return a}var Bi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ko(e.settings)&&(i.settings={inTangents:la(e.settings.inTangents,Array),outTangents:la(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rs:t=this.InterpolantFactoryMethodDiscrete;break;case od:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return od;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ko(this.settings)&&(P0(this.settings.inTangents,e),P0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ko(this.settings)&&(k0(this.settings.inTangents,e),k0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let d=i[o];if(typeof d=="number"&&isNaN(d)){Ne("KeyframeTrack: Time is not a valid number.",this,o,d),e=!1;break}if(s!==null&&s>d){Ne("KeyframeTrack: Out of order keys.",this,o,d,s),e=!1;break}s=d}if(r!==void 0&&Tg(r))for(let o=0,d=r.length;o!==d;++o){let c=r[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Wo,a=e.length-1,s=1;for(let o=1;o<a;++o){let d=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(r)d=!0;else{let h=o*i,u=h-i,f=h+i;for(let p=0;p!==i;++p){let b=t[h+p];if(b!==t[u+p]||b!==t[f+p]){d=!0;break}}}if(d){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let f=0;f!==i;++f)t[u+f]=t[h+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,d=s*i,c=0;c!==i;++c)t[d+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ko(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function P0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function k0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=od;var or=class extends Bi{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=rs;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var xd=class extends Bi{constructor(e,t,i,r){super(e,t,i,r)}};xd.prototype.ValueTypeName="color";var yd=class extends Bi{constructor(e,t,i,r){super(e,t,i,r)}};yd.prototype.ValueTypeName="number";var Id=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,d=(i-t)/(r-t),c=e*o;for(let l=c+o;c!==l;c+=4)xi.slerpFlat(a,0,s,c-o,s,c,d);return a}},Ts=class extends Bi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Id(this.times,this.values,this.getValueSize(),e)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Bi{constructor(e,t,i){super(e,t,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=rs;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ad=class extends Bi{constructor(e,t,i,r){super(e,t,i,r)}};Ad.prototype.ValueTypeName="vector";var $d=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,d,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,a===!1&&r.onStart!==void 0&&r.onStart(l,s,o),a=!0},this.itemEnd=function(l){s++,r.onProgress!==void 0&&r.onProgress(l,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),d?d(l):l},this.setURLModifier=function(l){return d=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new $d,_d=class{constructor(e){this.manager=e!==void 0?e:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_d.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ss=class extends ya{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eh=new ot,B0=new k,H0=new k,Es=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;B0.setFromMatrixPosition(e.matrixWorld),t.position.copy(B0),H0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(H0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,d=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===ga||e.reversedDepth?t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new k,Zo=new xi,Dn=new k,Ar=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,Zo,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Zo,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(jo,Zo,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Zo,Dn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},nr=new k,U0=new ke,L0=new ke,vi=class extends Ar{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dd*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,U0,L0),t.subVectors(L0,U0)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let d=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/d,t-=s.offsetY*i/c,r*=s.width/d,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sh=class extends Es{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0}},Rs=class extends ya{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends Ar{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,d=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=l*this.view.offsetY,d=o-l*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends Es{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ha=-90,ua=1,Ia=class extends ci{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vi(ha,ua,e,t);r.layers=this.layers,this.add(r);let a=new vi(ha,ua,e,t);a.layers=this.layers,this.add(a);let s=new vi(ha,ua,e,t);s.layers=this.layers,this.add(s);let o=new vi(ha,ua,e,t);o.layers=this.layers,this.add(o);let d=new vi(ha,ua,e,t);d.layers=this.layers,this.add(d);let c=new vi(ha,ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,d]=t;for(let c of t)this.remove(c);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,d,c,l]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Cd=class extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wh="\\[\\]\\.:\\/",Gg=new RegExp("["+wh+"]","g"),Jh="[^"+wh+"]",Wg="[^"+wh.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Jh),Og=/(WCOD+)?/.source.replace("WCOD",Wg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),eD=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),tD=new RegExp("^"+zg+Og+qg+eD+"$"),iD=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],dh=class{constructor(e,t,i){let r=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(e){let t=tD.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);iD.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let d=i(o.children);if(d)return d}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(i)||Go.includes(t.objectIndex)||Go.includes(r)||Go.includes(a)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(s[a]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}d=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(d=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=dh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GS=new Float32Array(1);var ch=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};function Fh(n,e,t,i){let r=nD(i);switch(t){case $h:return n*e;case Ca:return n*e/r.components*r.byteLength;case Ld:return n*e/r.components*r.byteLength;case lr:return n*e*2/r.components*r.byteLength;case wd:return n*e*2/r.components*r.byteLength;case _h:return n*e*3/r.components*r.byteLength;case ln:return n*e*4/r.components*r.byteLength;case Jd:return n*e*4/r.components*r.byteLength;case As:case $s:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _s:case Cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yd:case Vd:return Math.max(n,16)*Math.max(e,8)/4;case Fd:case Nd:return Math.max(n,8)*Math.max(e,8)/2;case Xd:case Qd:case jd:case Zd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kd:case Ps:case Gd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Od:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lc:case hc:case uc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fc:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ks:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nD(n){switch(n){case yi:case xh:return{byteLength:1,components:1};case _a:case yh:case li:return{byteLength:2,components:1};case Hd:case Ud:return{byteLength:2,components:4};case Hi:case Bd:case Ti:return{byteLength:4,components:1};case Ih:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kp(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function hD(n){let e=new WeakMap;function t(d,c){let l=d.array,h=d.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),d.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:d.version,size:u}}function i(d,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,d),u.length===0)n.bufferSubData(l,0,h);else{u.sort(r);let f=0;for(let p=1;p<u.length;p++){let b=u[f],g=u[p];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,b=u.length;p<b;p++){let g=u[p];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(d,c){return d.start-c.start}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function s(d){d.isInterleavedBufferAttribute&&(d=d.data);let c=e.get(d);c&&(n.deleteBuffer(c.buffer),e.delete(d))}function o(d,c){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let h=e.get(d);(!h||h.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let l=e.get(d);if(l===void 0)e.set(d,t(d,c));else if(l.version<d.version){if(l.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,d,c),l.version=d.version}}return{get:a,remove:s,update:o}}var uD=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fD=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pD=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mD=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gD=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DD=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bD=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,MD=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TD=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,SD=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ED=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RD=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vD=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xD=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,yD=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ID=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,AD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$D=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_D=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,PD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,HD=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,UD=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,LD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YD="gl_FragColor = linearToOutputTexel( gl_FragColor );",ND=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VD=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,XD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,QD=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,KD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jD=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ZD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,GD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,WD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zD=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OD=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ib=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,nb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ab=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ob=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,db=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ub=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ab=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_b=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ub=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ob=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,aM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,MM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,TM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$M=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_M=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,PM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,UM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,FM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,YM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,VM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:uD,alphahash_pars_fragment:fD,alphamap_fragment:pD,alphamap_pars_fragment:mD,alphatest_fragment:gD,alphatest_pars_fragment:DD,aomap_fragment:bD,aomap_pars_fragment:MD,batching_pars_vertex:TD,batching_vertex:SD,begin_vertex:ED,beginnormal_vertex:RD,bsdfs:vD,iridescence_fragment:xD,bumpmap_pars_fragment:yD,clipping_planes_fragment:ID,clipping_planes_pars_fragment:AD,clipping_planes_pars_vertex:$D,clipping_planes_vertex:_D,color_fragment:CD,color_pars_fragment:PD,color_pars_vertex:kD,color_vertex:BD,common:HD,defaultnormal_vertex:UD,displacementmap_pars_vertex:LD,displacementmap_vertex:wD,emissivemap_fragment:JD,emissivemap_pars_fragment:FD,colorspace_fragment:YD,colorspace_pars_fragment:ND,envmap_fragment:VD,envmap_common_pars_fragment:XD,envmap_pars_fragment:QD,envmap_pars_vertex:KD,envmap_physical_pars_fragment:nb,envmap_vertex:jD,fog_vertex:ZD,fog_pars_vertex:GD,fog_fragment:WD,fog_pars_fragment:zD,gradientmap_pars_fragment:OD,lightmap_pars_fragment:qD,lights_lambert_fragment:eb,lights_lambert_pars_fragment:tb,lights_pars_begin:ib,lights_toon_fragment:rb,lights_toon_pars_fragment:ab,lights_phong_fragment:sb,lights_phong_pars_fragment:ob,lights_physical_fragment:db,lights_physical_pars_fragment:cb,lights_fragment_begin:lb,lights_fragment_maps:hb,lights_fragment_end:ub,lightprobes_pars_fragment:fb,logdepthbuf_fragment:pb,logdepthbuf_pars_fragment:mb,logdepthbuf_pars_vertex:gb,logdepthbuf_vertex:Db,map_fragment:bb,map_pars_fragment:Mb,map_particle_fragment:Tb,map_particle_pars_fragment:Sb,metalnessmap_fragment:Eb,metalnessmap_pars_fragment:Rb,morphinstance_vertex:vb,morphcolor_vertex:xb,morphnormal_vertex:yb,morphtarget_pars_vertex:Ib,morphtarget_vertex:Ab,normal_fragment_begin:$b,normal_fragment_maps:_b,normal_pars_fragment:Cb,normal_pars_vertex:Pb,normal_vertex:kb,normalmap_pars_fragment:Bb,clearcoat_normal_fragment_begin:Hb,clearcoat_normal_fragment_maps:Ub,clearcoat_pars_fragment:Lb,iridescence_pars_fragment:wb,opaque_fragment:Jb,packing:Fb,premultiplied_alpha_fragment:Yb,project_vertex:Nb,dithering_fragment:Vb,dithering_pars_fragment:Xb,roughnessmap_fragment:Qb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:jb,shadowmap_pars_vertex:Zb,shadowmap_vertex:Gb,shadowmask_pars_fragment:Wb,skinbase_vertex:zb,skinning_pars_vertex:Ob,skinning_vertex:qb,skinnormal_vertex:eM,specularmap_fragment:tM,specularmap_pars_fragment:iM,tonemapping_fragment:nM,tonemapping_pars_fragment:rM,transmission_fragment:aM,transmission_pars_fragment:sM,uv_pars_fragment:oM,uv_pars_vertex:dM,uv_vertex:cM,worldpos_vertex:lM,background_vert:hM,background_frag:uM,backgroundCube_vert:fM,backgroundCube_frag:pM,cube_vert:mM,cube_frag:gM,depth_vert:DM,depth_frag:bM,distance_vert:MM,distance_frag:TM,equirect_vert:SM,equirect_frag:EM,linedashed_vert:RM,linedashed_frag:vM,meshbasic_vert:xM,meshbasic_frag:yM,meshlambert_vert:IM,meshlambert_frag:AM,meshmatcap_vert:$M,meshmatcap_frag:_M,meshnormal_vert:CM,meshnormal_frag:PM,meshphong_vert:kM,meshphong_frag:BM,meshphysical_vert:HM,meshphysical_frag:UM,meshtoon_vert:LM,meshtoon_frag:wM,points_vert:JM,points_frag:FM,shadow_vert:YM,shadow_frag:NM,sprite_vert:VM,sprite_frag:XM},ws=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new us(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ki(5,5,5),a=new bi({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Cr});a.uniforms.tEquirect.value=t;let s=new lt(r,a),o=t.minFilter;return t.minFilter===kr&&(t.minFilter=Yt),new Ia(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ia(1,10,null),this._boxMesh=new lt(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Nn||e.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sc(n,e,t){return new ws(n,{minFilter:kr,generateMipmaps:e,type:li,colorSpace:as,depthBuffer:t})}function ka(n,e,t){return new bi({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Mi,blending:Cr,depthTest:!1,depthWrite:!1})}function xp(n){return ka(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yp(n){return ka(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var QM=256,Ip=256,KM=512,Vh=class{constructor(e){this._cubeMapGenerator=new Tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(Dc(6/a),16),QM),o=Math.min(2*s,Ip),d=2/o,c=2/s,l=Math.max(Math.sqrt(Math.max(a*a-c*c/3-d*d/6,0)),.25*c);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=Sc(s,!1,!1),i.texture.minFilter=Yt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jM());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(l*l),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=s>16?Math.ceil(4*l/d):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Nn||e.mapping===cr?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Dc(r),Ip),KM);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jM(){return ka("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Te={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},An={basic:{uniforms:hi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:hi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:hi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:hi([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:hi([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:hi([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:hi([Te.points,Te.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:hi([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:hi([Te.common,Te.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:hi([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:hi([Te.sprite,Te.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:hi([Te.common,Te.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:hi([Te.lights,Te.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};An.physical={uniforms:hi([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var bc={r:0,b:0,g:0},ZM=new ot,jp=new Qe;jp.set(-1,0,0,0,1,0,0,0,1);function GM(n,e,t,i,r,a){let s=new Ce(0),o=r===!0?0:1,d,c,l=null,h=0,u=null,f=new WeakMap,p=null;function b(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let D=T.mapping;(D===Nn||D===cr||D===ys||D===Is)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(I):T=e.get(T)}return T}function g(I){let T=I.background,D=f.get(I);D===void 0&&(D={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){D.texture.removeEventListener("dispose",D.onTextureDispose),D.texture=null,D.renderTarget.dispose(),D.renderTarget=null}},f.set(I,D));let R=I.backgroundBlurriness;if(D.texture!==T||D.version!==T.pmremVersion||D.blurriness!==R){let E=T.image;if(!(E&&(T.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Vh(n)),D.renderTarget=p.fromTexture(T,R,D.renderTarget),D.texture!==T&&(D.texture!==null&&D.texture.removeEventListener("dispose",D.onTextureDispose),T.addEventListener("dispose",D.onTextureDispose),D.texture=T),D.version=T.pmremVersion,D.blurriness=R}return D.renderTarget.texture}function m(I){let T=!1,D=b(I);D===null?v(s,o):D&&D.isColor&&(v(D,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(I,T){let D=b(T);D&&D.isCubeTexture?(c===void 0&&(c=new lt(new Ki(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Hr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=D,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(T.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jp),c.material.toneMapped=at.getTransfer(D.colorSpace)!==ft,(l!==D||h!==D.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,l=D,h=D.version,u=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):D&&D.isTexture&&(d===void 0&&(d=new lt(new bs(2,2),new bi({name:"BackgroundMaterial",uniforms:Hr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=D,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=at.getTransfer(D.colorSpace)!==ft,D.matrixAutoUpdate===!0&&D.updateMatrix(),d.material.uniforms.uvTransform.value.copy(D.matrix),(l!==D||h!==D.version||u!==n.toneMapping)&&(d.material.needsUpdate=!0,l=D,h=D.version,u=n.toneMapping),d.layers.enableAll(),I.unshift(d,d.geometry,d.material,0,0,null))}function v(I,T){I.getRGB(bc,Lh(n)),t.buffers.color.setClear(bc.r,bc.g,bc.b,T,a)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return s},setClearColor:function(I,T=1){s.set(I),o=T,v(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,v(s,o)},render:m,addToRenderList:M,dispose:S}}function WM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),a=r,s=!1;function o(P,H,C,L,Y){let K=!1,N=h(P,L,C,H);a!==N&&(a=N,c(a.object)),K=f(P,L,C,Y),K&&p(P,L,C,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,S(P,H,C,L),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function d(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function l(P){return n.deleteVertexArray(P)}function h(P,H,C,L){let Y=L.wireframe===!0,K=i[H.id];K===void 0&&(K={},i[H.id]=K);let N=P.isInstancedMesh===!0?P.id:0,z=K[N];z===void 0&&(z={},K[N]=z);let X=z[C.id];X===void 0&&(X={},z[C.id]=X);let Q=X[Y];return Q===void 0&&(Q=u(d()),X[Y]=Q),Q}function u(P){let H=[],C=[],L=[];for(let Y=0;Y<t;Y++)H[Y]=0,C[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:C,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,H,C,L){let Y=a.attributes,K=H.attributes,N=0,z=C.getAttributes();for(let X in z)if(z[X].location>=0){let de=Y[X],ae=K[X];if(ae===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor)),de===void 0||de.attribute!==ae||ae&&de.data!==ae.data)return!0;N++}return a.attributesNum!==N||a.index!==L}function p(P,H,C,L){let Y={},K=H.attributes,N=0,z=C.getAttributes();for(let X in z)if(z[X].location>=0){let de=K[X];de===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(de=P.instanceColor));let ae={};ae.attribute=de,de&&de.data&&(ae.data=de.data),Y[X]=ae,N++}a.attributes=Y,a.attributesNum=N,a.index=L}function b(){let P=a.newAttributes;for(let H=0,C=P.length;H<C;H++)P[H]=0}function g(P){m(P,0)}function m(P,H){let C=a.newAttributes,L=a.enabledAttributes,Y=a.attributeDivisors;C[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),Y[P]!==H&&(n.vertexAttribDivisor(P,H),Y[P]=H)}function M(){let P=a.newAttributes,H=a.enabledAttributes;for(let C=0,L=H.length;C<L;C++)H[C]!==P[C]&&(n.disableVertexAttribArray(C),H[C]=0)}function v(P,H,C,L,Y,K,N){N===!0?n.vertexAttribIPointer(P,H,C,Y,K):n.vertexAttribPointer(P,H,C,L,Y,K)}function S(P,H,C,L){b();let Y=L.attributes,K=C.getAttributes(),N=H.defaultAttributeValues;for(let z in K){let X=K[z];if(X.location>=0){let Q=Y[z];if(Q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let de=Q.normalized,ae=Q.itemSize,Ge=e.get(Q);if(Ge===void 0)continue;let W=Ge.buffer,me=Ge.type,Re=Ge.bytesPerElement,Ue=me===n.INT||me===n.UNSIGNED_INT||Q.gpuType===Bd;if(Q.isInterleavedBufferAttribute){let De=Q.data,Ke=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Ct=Q.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let Le=0;Le<X.locationSize;Le++)m(X.location+Le,De.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let Le=0;Le<X.locationSize;Le++)g(X.location+Le);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Le=0;Le<X.locationSize;Le++)v(X.location+Le,ae/X.locationSize,me,de,Ke*Re,(Ct+ae/X.locationSize*Le)*Re,Ue)}else{if(Q.isInstancedBufferAttribute){for(let De=0;De<X.locationSize;De++)m(X.location+De,Q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let De=0;De<X.locationSize;De++)g(X.location+De);n.bindBuffer(n.ARRAY_BUFFER,W);for(let De=0;De<X.locationSize;De++)v(X.location+De,ae/X.locationSize,me,de,ae*Re,ae/X.locationSize*De*Re,Ue)}}else if(N!==void 0){let de=N[z];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(X.location,de);break;case 3:n.vertexAttrib3fv(X.location,de);break;case 4:n.vertexAttrib4fv(X.location,de);break;default:n.vertexAttrib1fv(X.location,de)}}}}M()}function I(){E();for(let P in i){let H=i[P];for(let C in H){let L=H[C];for(let Y in L){let K=L[Y];for(let N in K)l(K[N].object),delete K[N];delete L[Y]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let H=i[P.id];for(let C in H){let L=H[C];for(let Y in L){let K=L[Y];for(let N in K)l(K[N].object),delete K[N];delete L[Y]}}delete i[P.id]}function D(P){for(let H in i){let C=i[H];for(let L in C){let Y=C[L];if(Y[P.id]===void 0)continue;let K=Y[P.id];for(let N in K)l(K[N].object),delete K[N];delete Y[P.id]}}}function R(P){for(let H in i){let C=i[H],L=P.isInstancedMesh===!0?P.id:0,Y=C[L];if(Y!==void 0){for(let K in Y){let N=Y[K];for(let z in N)l(N[z].object),delete N[z];delete Y[K]}delete C[L],Object.keys(C).length===0&&delete i[H]}}}function E(){A(),s=!0,a!==r&&(a=r,c(a.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:R,releaseStatesOfProgram:D,initAttributes:b,enableAttribute:g,disableUnusedAttributes:M}}function zM(n,e,t){let i;function r(d){i=d}function a(d,c){n.drawArrays(i,d,c),t.update(c,i,1)}function s(d,c,l){l!==0&&(n.drawArraysInstanced(i,d,c,l),t.update(c,i,l))}function o(d,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,c,0,l);let u=0;for(let f=0;f<l;f++)u+=c[f];t.update(u,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function OM(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(D){return!(D!==ln&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let R=D===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==yi&&D!==Ti&&!R&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function d(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=d(c);l!==c&&(Je("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:S,maxSamples:I,samples:T}}function qM(n){let e=this,t=null,i=0,r=!1,a=!1,s=new dn,o=new Qe,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||r;return r=u,i=h.length,f},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||a&&!g)a?l(null):c();else{let M=a?0:i,v=M*4,S=m.clippingState||null;d.value=S,S=l(p,u,v,f);for(let I=0;I!==v;++I)S[I]=t[I];m.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(h,u,f,p){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=d.value,p!==!0||g===null){let m=f+b*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,S=f;v!==b;++v,S+=4)s.copy(h[v]).applyMatrix4(M,o),s.normal.toArray(g,S),g[S+3]=s.constant}d.value=g,d.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Ap=256,e2=3,t2=20,Zp=256,Gp=16,i2=3,n2=new k,r2=new Ce,Ec=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=n2}=a,d=this._renderer;this._setSize(s);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let h=d.autoClear,u=d.autoClearColor,f=d.autoClearDepth,p=d.autoClearStencil,b=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,b===null&&(e.background=d.getClearColor(r2));let g=new Ia(i,r,l);return g.position.copy(o),g.update(d,e),d.autoClear=h,d.autoClearColor=u,d.autoClearDepth=f,d.autoClearStencil=p,e.background=b,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ap,Dc(e))}_fromTexture(e,t){e.mapping===Nn||e.mapping===cr?this._setSize(e.image.length===0?Ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Sc(e,!1,!1),i=Math.log2(e)-e2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a2(),this._integrationMaterial=s2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Gp);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-i2)a.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let d=o>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=d,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o2());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function a2(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s2(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function o2(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function d2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?s(u):a(u)}function a(u){if(u&&u.isTexture){let f=u.mapping;if(f===ys||f===Is)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new ws(p.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ys||f===Is,b=f===Nn||f===cr;if(p||b){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ec(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return p&&M&&M.height>0||b&&M&&d(M)?(i===null&&(i=new Ec(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",l),g.texture):null}}}return u}function o(u,f){return f===ys?u.mapping=Nn:f===Is&&(u.mapping=cr),u}function d(u){let f=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function c2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Mn("WebGLRenderer: "+i+" extension not supported."),r}}}function l2(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(p=>delete r[p]);function o(p){d(p.target)}function d(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],s.unregister(p);let b=a.get(p);b&&(e.remove(b),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),s.register(b,b.id,b),t.memory.geometries++),b}function l(p){let b=p.attributes;for(let g in b)e.update(b[g],n.ARRAY_BUFFER)}function h(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=b!==null?b.count:g.count-1,v=g.count>=65535?Ea:Sa,S=new v(Math.ceil(M/3)*6,1),I=S.array;if(b!==null){let D=b.array;m=b.version;for(let R=0,E=0;R<M;R+=3){let A=D[R+0],P=D[R+1],H=D[R+2];I[E++]=A,I[E++]=P,I[E++]=P,I[E++]=H,I[E++]=H,I[E++]=A}}else{m=g.version;for(let D=0,R=0;D<M;D+=3){let E=D+0,A=D+1,P=D+2;I[R++]=E,I[R++]=A,I[R++]=A,I[R++]=P,I[R++]=P,I[R++]=E}}S.version=m;let T=a.get(p);T&&e.remove(T),a.set(p,S)}function u(p){let b=a.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&h(p)}else h(p);return a.get(p)}function f(){for(let p in r){let b=r[p].deref();b!==void 0&&d(b)}}return{get:c,update:l,getWireframeAttribute:u,dispose:f}}function h2(n,e,t){let i;function r(h){i=h}let a,s;function o(h){a=h.type,s=h.bytesPerElement}function d(h,u){n.drawElements(i,u,a,h*s),t.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,a,h*s,f),t.update(u,i,f))}function l(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,h,0,f);let b=0;for(let g=0;g<f;g++)b+=u[g];t.update(b,i,1)}this.setMode=r,this.setIndex=o,this.render=d,this.renderInstances=c,this.renderMultiDraw=l}function u2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ne("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function f2(n,e,t){let i=new WeakMap,r=new Mt;function a(s,o,d){let c=s.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(o);if(u===void 0||u.count!==h){let E=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),b===!0&&(v=3);let S=o.attributes.position.count*v,I=1;S>e.maxTextureSize&&(I=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*I*4*h),D=new ds(T,S,I,h);D.type=Ti,D.needsUpdate=!0;let R=v*4;for(let A=0;A<h;A++){let P=g[A],H=m[A],C=M[A],L=S*I*4*A;for(let Y=0;Y<P.count;Y++){let K=Y*R;f===!0&&(r.fromBufferAttribute(P,Y),T[L+K+0]=r.x,T[L+K+1]=r.y,T[L+K+2]=r.z,T[L+K+3]=0),p===!0&&(r.fromBufferAttribute(H,Y),T[L+K+4]=r.x,T[L+K+5]=r.y,T[L+K+6]=r.z,T[L+K+7]=0),b===!0&&(r.fromBufferAttribute(C,Y),T[L+K+8]=r.x,T[L+K+9]=r.y,T[L+K+10]=r.z,T[L+K+11]=C.itemSize===4?r.w:1)}}u={count:h,texture:D,size:new ke(S,I)},i.set(o,u),o.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",c)}d.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function p2(n,e,t,i,r){let a=new WeakMap;function s(c){let l=r.render.frame,h=c.geometry,u=e.get(c,h);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",d)===!1&&c.addEventListener("dispose",d),a.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==l&&(f.update(),a.set(f,l))}return u}function o(){a=new WeakMap}function d(c){let l=c.target;l.removeEventListener("dispose",d),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var m2={[gh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function g2(n,e,t,i,r,a){let s=new di(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,d=null,c=null,l=new Tt;l.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ze([0,2,0,0,2,0],2));let h=new Md({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new lt(l,h),f=new $r(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,M=null,v=[],S=!1,I=performance.now();this.setSize=function(T,D){s.setSize(T,D),o!==null&&o.setSize(T,D),d!==null&&d.setSize(T,D);for(let R=0;R<v.length;R++){let E=v[R];E.setSize&&E.setSize(T,D)}},this.setEffects=function(T){v=T,S=v.length>0&&v[0].isRenderPass===!0;let D=s.width,R=s.height;v.length>0&&o===null&&(o=new di(D,R,{type:li,depthBuffer:!1,stencilBuffer:!1}),d=new di(D,R,{type:li,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&v.some(A=>A.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&c===null&&(c=new cn(D,R),a===!0&&(c.format=yn,c.type=Br)),s.dispose(),s.depthTexture=E?c:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let A=0;A<v.length;A++){let P=v[A];P.setSize&&P.setSize(D,R),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,D){if(g||T.toneMapping===Zi&&v.length===0)return!1;if(M=D,D!==null){let R=D.width,E=D.height;(s.width!==R||s.height!==E)&&this.setSize(R,E)}return S===!1&&T.setRenderTarget(s),m=T.toneMapping,T.toneMapping=Zi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=m,g=!0;let D=performance.now(),R=(D-I)/1e3;I=D;let E=s,A=o;for(let P=0;P<v.length;P++){let H=v[P];H.enabled!==!1&&(H.render(T,A,E,R),H.needsSwap!==!1&&(E=A,A=A===o?d:o))}if(p!==T.outputColorSpace||b!==T.toneMapping){p=T.outputColorSpace,b=T.toneMapping,h.defines={},at.getTransfer(p)===ft&&(h.defines.SRGB_TRANSFER="");let P=m2[b];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,T.setRenderTarget(M),T.render(u,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),d!==null&&d.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Wp=new Di,zp=new cn(1,1),Op=new ps(1),qp=new ds,em=new hd,tm=new us,$p=[],_p=[],Cp=new Float32Array(16),Pp=new Float32Array(9),kp=new Float32Array(4);function Ba(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=$p[r];if(a===void 0&&(a=new Float32Array(r),$p[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vc(n,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function D2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function b2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function M2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function T2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function S2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,i))return;kp.set(i),n.uniformMatrix2fv(this.addr,!1,kp),Zt(t,i)}}function E2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,i))return;Pp.set(i),n.uniformMatrix3fv(this.addr,!1,Pp),Zt(t,i)}}function R2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,i))return;Cp.set(i),n.uniformMatrix4fv(this.addr,!1,Cp),Zt(t,i)}}function v2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function y2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function I2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function A2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function C2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function xc(n){return n.version===0&&(n.compareFunction=kh,n.needsUpdate=!0),n}function P2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=xc(zp):a=Wp,t.setTexture2D(e||a,r)}function k2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||em,r)}function B2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xc(Op):a=tm,t.setTextureCube(e||a,r)}function H2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||qp,r)}function U2(n){switch(n){case 5126:return D2;case 35664:return b2;case 35665:return M2;case 35666:return T2;case 35674:return S2;case 35675:return E2;case 35676:return R2;case 5124:case 35670:return v2;case 35667:case 35671:return x2;case 35668:case 35672:return y2;case 35669:case 35673:return I2;case 5125:return A2;case 36294:return $2;case 36295:return _2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return H2}}function L2(n,e){n.uniform1fv(this.addr,e)}function w2(n,e){let t=Ba(e,this.size,2);n.uniform2fv(this.addr,t)}function J2(n,e){let t=Ba(e,this.size,3);n.uniform3fv(this.addr,t)}function F2(n,e){let t=Ba(e,this.size,4);n.uniform4fv(this.addr,t)}function Y2(n,e){let t=Ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N2(n,e){let t=Ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function V2(n,e){let t=Ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X2(n,e){n.uniform1iv(this.addr,e)}function Q2(n,e){n.uniform2iv(this.addr,e)}function K2(n,e){n.uniform3iv(this.addr,e)}function j2(n,e){n.uniform4iv(this.addr,e)}function Z2(n,e){n.uniform1uiv(this.addr,e)}function G2(n,e){n.uniform2uiv(this.addr,e)}function W2(n,e){n.uniform3uiv(this.addr,e)}function z2(n,e){n.uniform4uiv(this.addr,e)}function O2(n,e,t){let i=this.cache,r=e.length,a=vc(t,r);jt(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=xc(zp):s=Wp;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function q2(n,e,t){let i=this.cache,r=e.length,a=vc(t,r);jt(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||em,a[s])}function e1(n,e,t){let i=this.cache,r=e.length,a=vc(t,r);jt(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=xc(Op):s=tm;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function t1(n,e,t){let i=this.cache,r=e.length,a=vc(t,r);jt(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||qp,a[s])}function i1(n){switch(n){case 5126:return L2;case 35664:return w2;case 35665:return J2;case 35666:return F2;case 35674:return Y2;case 35675:return N2;case 35676:return V2;case 5124:case 35670:return X2;case 35667:case 35671:return Q2;case 35668:case 35672:return K2;case 35669:case 35673:return j2;case 5125:return Z2;case 36294:return G2;case 36295:return W2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}var Xh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=U2(t.type)}},Qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i1(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function Bp(n,e){n.seq.push(e),n.map[e.id]=e}function n1(n,e,t){let i=n.name,r=i.length;for(Yh.lastIndex=0;;){let a=Yh.exec(i),s=Yh.lastIndex,o=a[1],d=a[2]==="]",c=a[3];if(d&&(o=o|0),c===void 0||c==="["&&s+2===r){Bp(t,c===void 0?new Xh(o,n,e):new Qh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Kh(o),Bp(t,h)),t=h}}}var Pa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),d=e.getUniformLocation(t,o.name);n1(o,d,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],d=i[o.id];d.needsUpdate!==!1&&o.setValue(e,d.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Hp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var r1=37297,a1=0;function s1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var Up=new Qe;function o1(n){at._getMatrix(Up,at.workingColorSpace,n);let e=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case ss:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+s1(n.getShaderSource(e),o)}else return a}function d1(n,e){let t=o1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c1={[gh]:"Linear",[Dh]:"Reinhard",[bh]:"Cineon",[Mh]:"ACESFilmic",[Sh]:"AgX",[Eh]:"Neutral",[Th]:"Custom"};function l1(n,e){let t=c1[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new k;function h1(){at.getLuminanceCoefficients(Mc);let n=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function f1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function p1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Ls(n){return n!==""}function wp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(m1,g1)}function g1(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jh(t)}var D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(n){return n.replace(D1,b1)}function b1(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Yp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var M1={[_r]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function T1(n){return M1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S1={[cr]:"ENVMAP_MODE_REFRACTION"};function E1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":S1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R1={[Pd]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function v1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":R1[n.combine]||"ENVMAP_BLENDING_NONE"}function x1(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,d=T1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=E1(t),h=v1(t),u=u1(t),f=f1(a),p=r.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ls).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ls).join(`
`),g.length>0&&(g+=`
`)):(b=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),g=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?qe.tonemapping_pars_fragment:"",t.toneMapping!==Zi?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,d1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),s=jh(s),s=wp(s,t),s=Jp(s,t),o=jh(o),o=wp(o,t),o=Jp(o,t),s=Fp(s),o=Fp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+b+s,v=m+g+o,S=Hp(r,r.VERTEX_SHADER,M),I=Hp(r,r.FRAGMENT_SHADER,v);r.attachShader(p,S),r.attachShader(p,I),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function T(A){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",H=r.getShaderInfoLog(S)||"",C=r.getShaderInfoLog(I)||"",L=P.trim(),Y=H.trim(),K=C.trim(),N=!0,z=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,I);else{let X=Lp(r,S,"vertex"),Q=Lp(r,I,"fragment");Ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+X+`
`+Q)}else L!==""?Je("WebGLProgram: Program Info Log:",L):(Y===""||K==="")&&(z=!1);z&&(A.diagnostics={runnable:N,programLog:L,vertexShader:{log:Y,prefix:b},fragmentShader:{log:K,prefix:g}})}r.deleteShader(S),r.deleteShader(I),D=new Pa(r,p),R=p1(r,p)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,r1)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=I,this}var y1=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gh(e),t.set(e,i)),i}},Gh=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};function I1(n){return n===lr||n===Ps||n===ks}function A1(n,e,t,i,r,a){let s=new cs,o=new Zh,d=new Set,c=[],l=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(D){return d.add(D),D===0?"uv":`uv${D}`}function p(D,R,E,A,P,H){let C=A.fog,L=P.geometry,Y=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?A.environment:null,K=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,N=e.get(D.envMap||Y,K),z=u[D.type],X=i.precision;D.precision!==null&&(X=i.getMaxPrecision(D.precision),X!==D.precision&&Je("WebGLProgram.getParameters:",D.precision,"not supported, using",X,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,de=Q!==void 0?Q.length:0,ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let Ge,W,me,Re;if(z){let Me=An[z];Ge=Me.vertexShader,W=Me.fragmentShader}else{Ge=D.vertexShader,W=D.fragmentShader;let Me=o.getVertexShaderStage(D),Oe=o.getFragmentShaderStage(D);o.update(D,Me,Oe),me=Me.id,Re=Oe.id}let Ue=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),Ke=P.isInstancedMesh===!0,Ct=P.isBatchedMesh===!0,Le=!!D.map,pt=!!D.matcap,It=!!N,nt=It&&N.isPMREMTexture===!0,Ot=!!D.aoMap,Bt=!!D.lightMap,Ji=!!D.bumpMap&&D.wireframe===!1,At=!!D.normalMap,zi=!!D.displacementMap,qt=!!D.emissiveMap,_i=!!D.metalnessMap,Fi=!!D.roughnessMap,Yi=D.anisotropy>0,U=D.clearcoat>0,Ni=D.diffuseRoughness>0,$t=D.dispersion>0,_t=D.retroreflectivity>0,he=D.iridescence>0,Xt=D.sheen>0,Fe=D.transmission>0,je=Yi&&!!D.anisotropyMap,$=U&&!!D.clearcoatMap,x=U&&!!D.clearcoatNormalMap,w=U&&!!D.clearcoatRoughnessMap,ee=Ni&&!!D.diffuseRoughnessMap,O=he&&!!D.iridescenceMap,ce=he&&!!D.iridescenceThicknessMap,ue=Xt&&!!D.sheenColorMap,Z=Xt&&!!D.sheenRoughnessMap,G=!!D.specularMap,le=!!D.specularColorMap,xe=!!D.specularIntensityMap,_=Fe&&!!D.transmissionMap,j=Fe&&!!D.thicknessMap,te=!!D.gradientMap,se=!!D.alphaMap,ge=D.alphaTest>0,be=!!D.alphaHash,Ye=!!D.extensions,ie=Zi;D.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ie=n.toneMapping);let We=nt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Pe={shaderID:z,shaderType:D.type,shaderName:D.name,vertexShader:Ge,fragmentShader:W,defines:D.defines,customVertexShaderID:me,customFragmentShaderID:Re,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:X,batching:Ct,batchingColor:Ct&&P._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&P.instanceColor!==null,instancingMorph:Ke&&P.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!D.alphaToCoverage,map:Le,matcap:pt,envMap:It,envMapMode:It&&N.mapping,envMapPMREM:nt,envMapMaxLod:nt?We.length-1:null,envMapSize:nt?We[0].width:null,aoMap:Ot,lightMap:Bt,bumpMap:Ji,normalMap:At,displacementMap:zi,emissiveMap:qt,normalMapObjectSpace:At&&D.normalMapType===cp,normalMapTangentSpace:At&&D.normalMapType===gc,packedNormalMap:At&&D.normalMapType===gc&&I1(D.normalMap.format),metalnessMap:_i,roughnessMap:Fi,anisotropy:Yi,anisotropyMap:je,clearcoat:U,clearcoatMap:$,clearcoatNormalMap:x,clearcoatRoughnessMap:w,diffuseRoughness:Ni,diffuseRoughnessMap:ee,dispersion:$t,retroreflection:_t,iridescence:he,iridescenceMap:O,iridescenceThicknessMap:ce,sheen:Xt,sheenColorMap:ue,sheenRoughnessMap:Z,specularMap:G,specularColorMap:le,specularIntensityMap:xe,transmission:Fe,transmissionMap:_,thicknessMap:j,gradientMap:te,opaque:D.transparent===!1&&D.blending===$a&&D.alphaToCoverage===!1,alphaMap:se,alphaTest:ge,alphaHash:be,combine:D.combine,mapUv:Le&&f(D.map.channel),aoMapUv:Ot&&f(D.aoMap.channel),lightMapUv:Bt&&f(D.lightMap.channel),bumpMapUv:Ji&&f(D.bumpMap.channel),normalMapUv:At&&f(D.normalMap.channel),displacementMapUv:zi&&f(D.displacementMap.channel),emissiveMapUv:qt&&f(D.emissiveMap.channel),metalnessMapUv:_i&&f(D.metalnessMap.channel),roughnessMapUv:Fi&&f(D.roughnessMap.channel),anisotropyMapUv:je&&f(D.anisotropyMap.channel),clearcoatMapUv:$&&f(D.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:w&&f(D.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(D.diffuseRoughnessMap.channel),iridescenceMapUv:O&&f(D.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(D.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(D.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(D.sheenRoughnessMap.channel),specularMapUv:G&&f(D.specularMap.channel),specularColorMapUv:le&&f(D.specularColorMap.channel),specularIntensityMapUv:xe&&f(D.specularIntensityMap.channel),transmissionMapUv:_&&f(D.transmissionMap.channel),thicknessMapUv:j&&f(D.thicknessMap.channel),alphaMapUv:se&&f(D.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(At||Yi),vertexNormals:!!L.attributes.normal,vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Le||se),fog:!!C,useFog:D.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:D.wireframe===!1&&(D.flatShading===!0||L.attributes.normal===void 0&&At===!1&&(D.isMeshLambertMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isMeshPhysicalMaterial)),sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:De,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ae,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Me=>Me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:D.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Le&&D.map.isVideoTexture===!0&&at.getTransfer(D.map.colorSpace)===ft,decodeVideoTextureEmissive:qt&&D.emissiveMap.isVideoTexture===!0&&at.getTransfer(D.emissiveMap.colorSpace)===ft,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ji,flipSided:D.side===Mi,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Ye&&D.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&D.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Pe.vertexUv1s=d.has(1),Pe.vertexUv2s=d.has(2),Pe.vertexUv3s=d.has(3),d.clear(),Pe}function b(D){let R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(let E in D.defines)R.push(E),R.push(D.defines[E]);return D.isRawShaderMaterial===!1&&(g(R,D),m(R,D)),R.push(D.customProgramCacheKey),R.join()}function g(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapPMREM),D.push(R.envMapMaxLod),D.push(R.envMapSize),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.diffuseRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.numSunLights),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numSunLightShadows),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbeGrids),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function m(D,R){s.disableAll(),R.instancing&&s.enable(0),R.instancingColor&&s.enable(1),R.instancingMorph&&s.enable(2),R.matcap&&s.enable(3),R.envMap&&s.enable(4),R.normalMapObjectSpace&&s.enable(5),R.normalMapTangentSpace&&s.enable(6),R.clearcoat&&s.enable(7),R.iridescence&&s.enable(8),R.alphaTest&&s.enable(9),R.vertexColors&&s.enable(10),R.vertexAlphas&&s.enable(11),R.vertexUv1s&&s.enable(12),R.vertexUv2s&&s.enable(13),R.vertexUv3s&&s.enable(14),R.vertexTangents&&s.enable(15),R.anisotropy&&s.enable(16),R.alphaHash&&s.enable(17),R.batching&&s.enable(18),R.dispersion&&s.enable(19),R.retroreflection&&s.enable(24),R.diffuseRoughness&&s.enable(25),R.batchingColor&&s.enable(20),R.gradientMap&&s.enable(21),R.packedNormalMap&&s.enable(22),R.vertexNormals&&s.enable(23),D.push(s.mask),s.disableAll(),R.fog&&s.enable(0),R.useFog&&s.enable(1),R.flatShading&&s.enable(2),R.logarithmicDepthBuffer&&s.enable(3),R.reversedDepthBuffer&&s.enable(4),R.skinning&&s.enable(5),R.morphTargets&&s.enable(6),R.morphNormals&&s.enable(7),R.morphColors&&s.enable(8),R.premultipliedAlpha&&s.enable(9),R.shadowMapEnabled&&s.enable(10),R.doubleSided&&s.enable(11),R.flipSided&&s.enable(12),R.useDepthPacking&&s.enable(13),R.dithering&&s.enable(14),R.transmission&&s.enable(15),R.sheen&&s.enable(16),R.opaque&&s.enable(17),R.pointsUvs&&s.enable(18),R.decodeVideoTexture&&s.enable(19),R.decodeVideoTextureEmissive&&s.enable(20),R.alphaToCoverage&&s.enable(21),R.numLightProbeGrids>0&&s.enable(22),R.hasPositionAttribute&&s.enable(23),D.push(s.mask)}function M(D){let R=u[D.type],E;if(R){let A=An[R];E=Ep.clone(A.uniforms)}else E=D.uniforms;return E}function v(D,R){let E=l.get(R);return E!==void 0?++E.usedTimes:(E=new x1(n,R,D,r),c.push(E),l.set(R,E)),E}function S(D){if(--D.usedTimes===0){let R=c.indexOf(D);c[R]=c[c.length-1],c.pop(),l.delete(D.cacheKey),D.destroy()}}function I(D){o.remove(D)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:M,acquireProgram:v,releaseProgram:S,releaseShaderCache:I,programs:c,dispose:T}}function $1(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,d){n.get(s)[o]=d}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function _1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vp(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,b,g,m){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:s(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:m},n[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=s(u),M.groupOrder=b,M.renderOrder=u.renderOrder,M.z=g,M.group=m),e++,M}function d(u,f,p,b,g,m,M){M.reversedDepth===!0&&(g=-g);let v=o(u,f,p,b,g,m);p.transmission>0?i.push(v):p.transparent===!0?r.push(v):t.push(v)}function c(u,f,p,b,g,m){let M=o(u,f,p,b,g,m);p.transmission>0?i.unshift(M):p.transparent===!0?r.unshift(M):t.unshift(M)}function l(u,f){t.length>1&&t.sort(u||_1),i.length>1&&i.sort(f||Np),r.length>1&&r.sort(f||Np)}function h(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:d,unshift:c,finish:h,sort:l}}function C1(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new Vp,n.set(i,[s])):r>=a.length?(s=new Vp,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function P1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Ce};break;case"SpotLight":t={position:new k,direction:new k,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function k1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var B1=0;function H1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function U1(n){let e=new P1,t=k1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new k,a=new ot,s=new ot;function o(c){let l=0,h=0,u=0,f=0,p=0,b=0,g=0,m=0,M=0,v=0,S=0,I=0,T=0,D=0,R=0,E=0;c.sort(H1);for(let P=0,H=c.length;P<H;P++){let C=c[P],L=C.color,Y=C.intensity,K=C.distance,N=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===lr?N=C.shadow.map.texture:N=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)l+=L.r*Y,h+=L.g*Y,u+=L.b*Y;else if(C.isSunLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,Q=t.get(C);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=N;let de=X.getViewportCount();for(let ae=0;ae<de;ae++)i.sunShadowMatrix[b+ae]=X.getMatrix(ae),i.sunShadowCascade[b+ae]=X._cascadeData[ae];b+=de,p++}i.sun[f]=z,f++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,Q=t.get(C);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=N,i.directionalShadowMatrix[g]=C.shadow.matrix,I++}i.directional[g]=z,g++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(L).multiplyScalar(Y),z.distance=K,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[M]=z;let X=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,X.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[M]=X.matrix,C.castShadow){let Q=t.get(C);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=N,D++}M++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(L).multiplyScalar(Y),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=z,v++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let X=C.shadow,Q=t.get(C);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=C.shadow.matrix,T++}i.point[m]=z,m++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(Y),z.groundColor.copy(C.groundColor).multiplyScalar(Y),i.hemi[S]=z,S++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==M||A.rectAreaLength!==v||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==I||A.numPointShadows!==T||A.numSpotShadows!==D||A.numSpotMaps!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=M,i.rectArea.length=v,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=D,i.spotShadowMap.length=D,i.spotLightMatrix.length=D+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=M,A.rectAreaLength=v,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=I,A.numPointShadows=T,A.numSpotShadows=D,A.numSpotMaps=R,i.version=B1++)}function d(c,l){let h=0,u=0,f=0,p=0,b=0,g=0,m=l.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let S=c[M];if(S.isSunLight){let I=i.sun[h];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(m),h++}else if(S.isDirectionalLight){let I=i.directional[u];I.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),u++}else if(S.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let I=i.rectArea[b];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),s.identity(),a.copy(S.matrixWorld),a.premultiply(m),s.extractRotation(a),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(s),I.halfHeight.applyMatrix4(s),b++}else if(S.isPointLight){let I=i.point[f];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:o,setupView:d,state:i}}function Xp(n){let e=new U1(n),t=[],i=[],r=[];function a(h){l.camera=h,t.length=0,i.length=0,r.length=0}function s(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function d(){e.setup(t),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:l,setupLights:d,setupLightsView:c,pushLight:s,pushShadow:o}}function L1(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new Xp(n),e.set(r,[o])):a>=s.length?(o=new Xp(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Y1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Qp=new ot,Us=new k,Nh=new k;function N1(n,e,t){let i=new rr,r=new ke,a=new ke,s=new Mt,o=new xa,d=new Td,c={},l=t.maxTextureSize,h={[xn]:Mi,[Mi]:xn,[ji]:ji},u=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:w1,fragmentShader:J1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Tt;p.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new lt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let m=this.type;this.render=function(T,D,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===F0&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let E=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Cr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let C=m!==this.type;C&&D.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=T.length;L<Y;L++){let K=T[L],N=K.shadow;if(N===void 0){Je("WebGLShadowMap:",K,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let z=N.getFrameExtents();r.multiply(z),a.copy(N.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(a.x=Math.floor(l/z.x),r.x=a.x*z.x,N.mapSize.x=a.x),r.y>l&&(a.y=Math.floor(l/z.y),r.y=a.y*z.y,N.mapSize.y=a.y));let X=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=X,N.map===null||C===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Aa){if(K.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new di(r.x,r.y,{format:lr,type:li,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),N.map.texture.name=K.name+".shadowMap",N.map.depthTexture=new cn(r.x,r.y,Ti),N.map.depthTexture.name=K.name+".shadowMapDepth",N.map.depthTexture.format=Tn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=mt,N.map.depthTexture.magFilter=mt}else K.isPointLight?(N.map=new ws(r.x),N.map.depthTexture=new ps(r.x,Hi)):(N.map=new di(r.x,r.y),N.map.depthTexture=new cn(r.x,r.y,Hi)),N.map.depthTexture.name=K.name+".shadowMap",N.map.depthTexture.format=Tn,this.type===_r?(N.map.depthTexture.compareFunction=X?Ph:Ch,N.map.depthTexture.minFilter=Yt,N.map.depthTexture.magFilter=Yt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=mt,N.map.depthTexture.magFilter=mt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let Q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();K.isPointLight!==!0&&N.updateMatrices(K,R);let de=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:R.layers;for(let ae=0;ae<Q;ae++){let Ge=N.getCamera(ae);if(K.isPointLight){let W=N.camera,me=N.matrix,Re=K.distance||W.far;Re!==W.far&&(W.far=Re,W.updateProjectionMatrix()),Us.setFromMatrixPosition(K.matrixWorld),W.position.copy(Us),Nh.copy(W.position),Nh.add(F1[ae]),W.up.copy(Y1[ae]),W.lookAt(Nh),W.updateMatrixWorld(),me.makeTranslation(-Us.x,-Us.y,-Us.z),Qp.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Qp,W.coordinateSystem,W.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(N.map),n.clear());let W=N.getViewport(ae);s.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),H.viewport(s)}i=N.getFrustum(ae),S(D,R,Ge,K,de,this.type)}N.isPointLightShadow!==!0&&this.type===Aa&&M(N,R),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,A,P)};function M(T,D){let R=e.update(b);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new di(r.x,r.y,{format:lr,type:li}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(D,null,R,u,b,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(D,null,R,f,b,null)}function v(T,D,R,E){let A=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)A=P;else if(A=R.isPointLight===!0?d:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let H=A.uuid,C=D.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let Y=L[C];Y===void 0&&(Y=A.clone(),L[C]=Y,D.addEventListener("dispose",I)),A=Y}if(A.visible=D.visible,A.wireframe=D.wireframe,E===Aa?A.side=D.shadowSide!==null?D.shadowSide:D.side:A.side=D.shadowSide!==null?D.shadowSide:h[D.side],A.alphaMap=D.alphaMap,A.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,A.map=D.map,A.clipShadows=D.clipShadows,A.clippingPlanes=D.clippingPlanes,A.clipIntersection=D.clipIntersection,A.displacementMap=D.displacementMap,A.displacementScale=D.displacementScale,A.displacementBias=D.displacementBias,A.wireframeLinewidth=D.wireframeLinewidth,A.linewidth=D.linewidth,R.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=n.properties.get(A);H.light=R}return A}function S(T,D,R,E,A,P){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Aa)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let L=e.update(T),Y=T.material;if(Array.isArray(Y)){let K=L.groups;for(let N=0,z=K.length;N<z;N++){let X=K[N],Q=Y[X.materialIndex];if(Q&&Q.visible){let de=v(T,Q,E,P);T.onBeforeShadow(n,T,D,R,L,de,X),n.renderBufferDirect(R,null,L,de,T,X),T.onAfterShadow(n,T,D,R,L,de,X)}}}else if(Y.visible){let K=v(T,Y,E,P);T.onBeforeShadow(n,T,D,R,L,K,null),n.renderBufferDirect(R,null,L,K,T,null),T.onAfterShadow(n,T,D,R,L,K,null)}}let C=T.children;for(let L=0,Y=C.length;L<Y;L++)S(C[L],D,R,E,A,P)}function I(T){T.target.removeEventListener("dispose",I);for(let R in c){let E=c[R],A=T.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function V1(n,e){function t(){let _=!1,j=new Mt,te=null,se=new Mt(0,0,0,0);return{setMask:function(ge){te!==ge&&!_&&(n.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){_=ge},setClear:function(ge,be,Ye,ie,We){We===!0&&(ge*=ie,be*=ie,Ye*=ie),j.set(ge,be,Ye,ie),se.equals(j)===!1&&(n.clearColor(ge,be,Ye,ie),se.copy(j))},reset:function(){_=!1,te=null,se.set(-1,0,0,0)}}}function i(){let _=!1,j=!1,te=null,se=null,ge=null;return{setReversed:function(be){if(j!==be){let Ye=e.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),j=be;let ie=ge;ge=null,this.setClear(ie)}},getReversed:function(){return j},setTest:function(be){be?De(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(be){te!==be&&!_&&(n.depthMask(be),te=be)},setFunc:function(be){if(j&&(be=Tp[be]),se!==be){switch(be){case qo:n.depthFunc(n.NEVER);break;case ed:n.depthFunc(n.ALWAYS);break;case td:n.depthFunc(n.LESS);break;case pa:n.depthFunc(n.LEQUAL);break;case id:n.depthFunc(n.EQUAL);break;case nd:n.depthFunc(n.GEQUAL);break;case rd:n.depthFunc(n.GREATER);break;case ad:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=be}},setLocked:function(be){_=be},setClear:function(be){ge!==be&&(ge=be,j&&(be=1-be),n.clearDepth(be))},reset:function(){_=!1,te=null,se=null,ge=null,j=!1}}}function r(){let _=!1,j=null,te=null,se=null,ge=null,be=null,Ye=null,ie=null,We=null;return{setTest:function(Pe){_||(Pe?De(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(Pe){j!==Pe&&!_&&(n.stencilMask(Pe),j=Pe)},setFunc:function(Pe,Me,Oe){(te!==Pe||se!==Me||ge!==Oe)&&(n.stencilFunc(Pe,Me,Oe),te=Pe,se=Me,ge=Oe)},setOp:function(Pe,Me,Oe){(be!==Pe||Ye!==Me||ie!==Oe)&&(n.stencilOp(Pe,Me,Oe),be=Pe,Ye=Me,ie=Oe)},setLocked:function(Pe){_=Pe},setClear:function(Pe){We!==Pe&&(n.clearStencil(Pe),We=Pe)},reset:function(){_=!1,j=null,te=null,se=null,ge=null,be=null,Ye=null,ie=null,We=null}}}let a=new t,s=new i,o=new r,d={},c=new WeakMap,l={},h={},u={},f=new WeakMap,p=[],b=null,g=!1,m=null,M=null,v=null,S=null,I=null,T=null,D=null,R=new Ce(0,0,0),E=0,A=!1,P=null,H=null,C=null,L=null,Y=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,z=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(X)[1]),N=z>=1):X.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),N=z>=2);let Q=null,de={},ae=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),W=new Mt().fromArray(ae),me=new Mt().fromArray(Ge);function Re(_,j,te,se){let ge=new Uint8Array(4),be=n.createTexture();n.bindTexture(_,be),n.texParameteri(_,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(_,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<te;Ye++)_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(j+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return be}let Ue={};Ue[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),De(n.DEPTH_TEST),s.setFunc(pa),At(!1),zi(lh),De(n.CULL_FACE),Bt(Cr);function De(_){l[_]!==!0&&(n.enable(_),l[_]=!0)}function Ke(_){l[_]!==!1&&(n.disable(_),l[_]=!1)}function Ct(_,j){return _===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[_]===j?!1:(n.bindFramebuffer(_,j),u[_]=j,!0)}function Le(_){return _===n.FRAMEBUFFER&&(_=n.DRAW_FRAMEBUFFER),u[_]||null}function pt(_,j){let te=p,se=!1;if(_){te=f.get(j),te===void 0&&(te=[],f.set(j,te));let ge=_.textures;if(te.length!==ge.length||te[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ye=ge.length;be<Ye;be++)te[be]=n.COLOR_ATTACHMENT0+be;te.length=ge.length,se=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,se=!0);se&&n.drawBuffers(te)}function It(_){return b!==_?(n.useProgram(_),b=_,!0):!1}let nt={[Pr]:n.FUNC_ADD,[N0]:n.FUNC_SUBTRACT,[V0]:n.FUNC_REVERSE_SUBTRACT};nt[X0]=n.MIN,nt[Q0]=n.MAX;let Ot={[K0]:n.ZERO,[j0]:n.ONE,[Z0]:n.SRC_COLOR,[ph]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[O0]:n.DST_COLOR,[W0]:n.DST_ALPHA,[G0]:n.ONE_MINUS_SRC_COLOR,[mh]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[z0]:n.ONE_MINUS_DST_ALPHA,[tp]:n.CONSTANT_COLOR,[ip]:n.ONE_MINUS_CONSTANT_COLOR,[np]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function Bt(_,j,te,se,ge,be,Ye,ie,We,Pe){if(_===Cr){g===!0&&(Ke(n.BLEND),g=!1);return}if(g===!1&&(De(n.BLEND),g=!0),_!==Y0){if(_!==m||Pe!==A){if((M!==Pr||I!==Pr)&&(n.blendEquation(n.FUNC_ADD),M=Pr,I=Pr),Pe)switch(_){case $a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hh:n.blendFunc(n.ONE,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",_);break}else switch(_){case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uh:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",_);break}v=null,S=null,T=null,D=null,R.set(0,0,0),E=0,m=_,A=Pe}return}ge=ge||j,be=be||te,Ye=Ye||se,(j!==M||ge!==I)&&(n.blendEquationSeparate(nt[j],nt[ge]),M=j,I=ge),(te!==v||se!==S||be!==T||Ye!==D)&&(n.blendFuncSeparate(Ot[te],Ot[se],Ot[be],Ot[Ye]),v=te,S=se,T=be,D=Ye),(ie.equals(R)===!1||We!==E)&&(n.blendColor(ie.r,ie.g,ie.b,We),R.copy(ie),E=We),m=_,A=!1}function Ji(_,j){_.side===ji?Ke(n.CULL_FACE):De(n.CULL_FACE);let te=_.side===Mi;j&&(te=!te),At(te),_.blending===$a&&_.transparent===!1?Bt(Cr):Bt(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),s.setFunc(_.depthFunc),s.setTest(_.depthTest),s.setMask(_.depthWrite),a.setMask(_.colorWrite);let se=_.stencilWrite;o.setTest(se),se&&(o.setMask(_.stencilWriteMask),o.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),o.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),_i(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?De(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(_){P!==_&&(_?n.frontFace(n.CW):n.frontFace(n.CCW),P=_)}function zi(_){_!==w0?(De(n.CULL_FACE),_!==H&&(_===lh?n.cullFace(n.BACK):_===J0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),H=_}function qt(_){_!==C&&(N&&n.lineWidth(_),C=_)}function _i(_,j,te){_?(De(n.POLYGON_OFFSET_FILL),(L!==j||Y!==te)&&(L=j,Y=te,s.getReversed()&&(j=-j,te=-te),n.polygonOffset(j,te))):Ke(n.POLYGON_OFFSET_FILL)}function Fi(_){_?De(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function Yi(_){_===void 0&&(_=n.TEXTURE0+K-1),Q!==_&&(n.activeTexture(_),Q=_)}function U(_,j,te){te===void 0&&(Q===null?te=n.TEXTURE0+K-1:te=Q);let se=de[te];se===void 0&&(se={type:void 0,texture:void 0},de[te]=se),(se.type!==_||se.texture!==j)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(_,j||Ue[_]),se.type=_,se.texture=j)}function Ni(){let _=de[Q];_!==void 0&&_.type!==void 0&&(n.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function $t(){try{n.compressedTexImage2D(...arguments)}catch(_){Ne("WebGLState:",_)}}function _t(){try{n.compressedTexImage3D(...arguments)}catch(_){Ne("WebGLState:",_)}}function he(){try{n.texSubImage2D(...arguments)}catch(_){Ne("WebGLState:",_)}}function Xt(){try{n.texSubImage3D(...arguments)}catch(_){Ne("WebGLState:",_)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(_){Ne("WebGLState:",_)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(_){Ne("WebGLState:",_)}}function $(){try{n.texStorage2D(...arguments)}catch(_){Ne("WebGLState:",_)}}function x(){try{n.texStorage3D(...arguments)}catch(_){Ne("WebGLState:",_)}}function w(){try{n.texImage2D(...arguments)}catch(_){Ne("WebGLState:",_)}}function ee(){try{n.texImage3D(...arguments)}catch(_){Ne("WebGLState:",_)}}function O(_){return h[_]!==void 0?h[_]:n.getParameter(_)}function ce(_,j){h[_]!==j&&(n.pixelStorei(_,j),h[_]=j)}function ue(_){W.equals(_)===!1&&(n.scissor(_.x,_.y,_.z,_.w),W.copy(_))}function Z(_){me.equals(_)===!1&&(n.viewport(_.x,_.y,_.z,_.w),me.copy(_))}function G(_,j){let te=c.get(j);te===void 0&&(te=new WeakMap,c.set(j,te));let se=te.get(_);se===void 0&&(se=n.getUniformBlockIndex(j,_.name),n.uniformBlockBinding(j,se,se),te.set(_,se))}function le(_,j,te){let ge=c.get(j).get(_);d[ge]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,te),d[ge]=te)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},h={},Q=null,de={},u={},d={},f=new WeakMap,p=[],b=null,g=!1,m=null,M=null,v=null,S=null,I=null,T=null,D=null,R=new Ce(0,0,0),E=0,A=!1,P=null,H=null,C=null,L=null,Y=null,W.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:De,disable:Ke,bindFramebuffer:Ct,getBoundFramebuffer:Le,drawBuffers:pt,useProgram:It,setBlending:Bt,setMaterial:Ji,setFlipSided:At,setCullFace:zi,setLineWidth:qt,setPolygonOffset:_i,setScissorTest:Fi,activeTexture:Yi,bindTexture:U,unbindTexture:Ni,compressedTexImage2D:$t,compressedTexImage3D:_t,texImage2D:w,texImage3D:ee,pixelStorei:ce,getParameter:O,updateUBOMapping:G,uniformBlockBinding:le,texStorage2D:$,texStorage3D:x,texSubImage2D:he,texSubImage3D:Xt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:je,scissor:ue,viewport:Z,reset:xe}}function X1(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,l=new WeakMap,h=new Set,u,f=new WeakMap,p=new Set,b=new FinalizationRegistry($=>p.delete($)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m($,x){return g?new OffscreenCanvas($,x):os("canvas")}function M($,x,w){let ee=1,O=je($);if((O.width>w||O.height>w)&&(ee=w/Math.max(O.width,O.height)),ee<1)if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap||typeof VideoFrame<"u"&&$ instanceof VideoFrame){let ce=Math.floor(ee*O.width),ue=Math.floor(ee*O.height);u===void 0&&(u=m(ce,ue));let Z=x?m(ce,ue):u;return Z.width=ce,Z.height=ue,Z.getContext("2d").drawImage($,0,0,ce,ue),Je("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+ce+"x"+ue+")."),Z}else return"data"in $&&Je("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),$;return $}function v($){return $.type===Ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:$.generateMipmaps}function S($){n.generateMipmap($)}function I($){return $.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:$.isWebGL3DRenderTarget?n.TEXTURE_3D:$.isWebGLArrayRenderTarget||$.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T($,x,w,ee,O,ce=!1){if($!==null){if(n[$]!==void 0)return n[$];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+$+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===n.RED&&(w===n.FLOAT&&(Z=n.R32F),w===n.HALF_FLOAT&&(Z=n.R16F),w===n.UNSIGNED_BYTE&&(Z=n.R8),w===n.UNSIGNED_SHORT&&ue&&(Z=ue.R16_EXT),w===n.SHORT&&ue&&(Z=ue.R16_SNORM_EXT)),x===n.RED_INTEGER&&(w===n.UNSIGNED_BYTE&&(Z=n.R8UI),w===n.UNSIGNED_SHORT&&(Z=n.R16UI),w===n.UNSIGNED_INT&&(Z=n.R32UI),w===n.BYTE&&(Z=n.R8I),w===n.SHORT&&(Z=n.R16I),w===n.INT&&(Z=n.R32I)),x===n.RG&&(w===n.FLOAT&&(Z=n.RG32F),w===n.HALF_FLOAT&&(Z=n.RG16F),w===n.UNSIGNED_BYTE&&(Z=n.RG8),w===n.UNSIGNED_SHORT&&ue&&(Z=ue.RG16_EXT),w===n.SHORT&&ue&&(Z=ue.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(w===n.UNSIGNED_BYTE&&(Z=n.RG8UI),w===n.UNSIGNED_SHORT&&(Z=n.RG16UI),w===n.UNSIGNED_INT&&(Z=n.RG32UI),w===n.BYTE&&(Z=n.RG8I),w===n.SHORT&&(Z=n.RG16I),w===n.INT&&(Z=n.RG32I)),x===n.RGB_INTEGER&&(w===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),w===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),w===n.UNSIGNED_INT&&(Z=n.RGB32UI),w===n.BYTE&&(Z=n.RGB8I),w===n.SHORT&&(Z=n.RGB16I),w===n.INT&&(Z=n.RGB32I)),x===n.RGBA_INTEGER&&(w===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),w===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),w===n.UNSIGNED_INT&&(Z=n.RGBA32UI),w===n.BYTE&&(Z=n.RGBA8I),w===n.SHORT&&(Z=n.RGBA16I),w===n.INT&&(Z=n.RGBA32I)),x===n.RGB&&(w===n.UNSIGNED_SHORT&&ue&&(Z=ue.RGB16_EXT),w===n.SHORT&&ue&&(Z=ue.RGB16_SNORM_EXT),w===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),w===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),x===n.RGBA){let G=ce?ss:at.getTransfer(O);w===n.FLOAT&&(Z=n.RGBA32F),w===n.HALF_FLOAT&&(Z=n.RGBA16F),w===n.UNSIGNED_BYTE&&(Z=G===ft?n.SRGB8_ALPHA8:n.RGBA8),w===n.UNSIGNED_SHORT&&ue&&(Z=ue.RGBA16_EXT),w===n.SHORT&&ue&&(Z=ue.RGBA16_SNORM_EXT),w===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),w===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function D($,x){let w;return $?x===null||x===Hi||x===Br?w=n.DEPTH24_STENCIL8:x===Ti?w=n.DEPTH32F_STENCIL8:x===_a&&(w=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Hi||x===Br?w=n.DEPTH_COMPONENT24:x===Ti?w=n.DEPTH_COMPONENT32F:x===_a&&(w=n.DEPTH_COMPONENT16),w}function R($,x){return v($)===!0||$.isFramebufferTexture&&$.minFilter!==mt&&$.minFilter!==Yt?Math.log2(Math.max(x.width,x.height))+1:$.mipmaps.length>0?$.mipmaps.length:$.isCompressedTexture&&Array.isArray($.image)?x.mipmaps.length:1}function E($){let x=new WeakRef($);i.get($).__ref=x,p.add(x),b.register($,x,x)}function A($){let x=i.get($).__ref;x!==void 0&&(p.delete(x),b.unregister(x))}function P($){C($.target)}function H($){L($.target)}function C($){$.removeEventListener("dispose",P),A($),K($),$.isVideoTexture&&l.delete($),$.isHTMLTexture&&h.delete($)}function L($){$.removeEventListener("dispose",H),A($),z($)}function Y(){for(let $ of p){let x=$.deref();x!==void 0&&(x.isRenderTarget===!0?L(x):C(x))}p.clear(),h.clear()}function K($){let x=i.get($);if(x.__webglInit===void 0)return;let w=$.source,ee=f.get(w);if(ee){let O=ee[x.__cacheKey];O.usedTimes--,O.usedTimes===0&&N($),Object.keys(ee).length===0&&f.delete(w)}i.remove($)}function N($){let x=i.get($);n.deleteTexture(x.__webglTexture);let w=$.source,ee=f.get(w);delete ee[x.__cacheKey],s.memory.textures--}function z($){let x=i.get($);x.__depthDisposeCallback&&x.__depthDisposeCallback();let w=$.depthTexture;if(w&&w.renderTarget===$&&C(w),$.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(x.__webglFramebuffer[O]))for(let ce=0;ce<x.__webglFramebuffer[O].length;ce++)n.deleteFramebuffer(x.__webglFramebuffer[O][ce]);else n.deleteFramebuffer(x.__webglFramebuffer[O]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[O])}else{if(Array.isArray(x.__webglFramebuffer))for(let O=0;O<x.__webglFramebuffer.length;O++)n.deleteFramebuffer(x.__webglFramebuffer[O]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let O=0;O<x.__webglColorRenderbuffer.length;O++)x.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[O]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ee=$.textures;for(let O=0,ce=ee.length;O<ce;O++){let ue=i.get(ee[O]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),s.memory.textures--),i.remove(ee[O])}i.remove($)}let X=0;function Q(){X=0}function de(){return X}function ae($){X=$}function Ge(){let $=X;return $>=r.maxTextures&&Je("WebGLTextures: Trying to use "+($+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,$}function W($){let x=[];return x.push($.wrapS),x.push($.wrapT),x.push($.wrapR||0),x.push($.magFilter),x.push($.minFilter),x.push($.anisotropy),x.push($.internalFormat),x.push($.format),x.push($.type),x.push($.generateMipmaps),x.push($.mipmapsAutoUpdate),x.push($.premultiplyAlpha),x.push($.flipY),x.push($.unpackAlignment),x.push($.colorSpace),x.join()}function me($,x){let w=i.get($);if($.isVideoTexture&&Xt($),$.isRenderTargetTexture===!1&&$.isExternalTexture!==!0&&$.version>0&&w.__version!==$.version){let ee=$.image;if(ee===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(w,$,x);return}}else $.isExternalTexture&&(w.__webglTexture=$.sourceTexture?$.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,w.__webglTexture,n.TEXTURE0+x)}function Re($,x){let w=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&w.__version!==$.version){Bt(w,$,x);return}else $.isExternalTexture&&(w.__webglTexture=$.sourceTexture?$.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,w.__webglTexture,n.TEXTURE0+x)}function Ue($,x){let w=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&w.__version!==$.version){Bt(w,$,x);return}t.bindTexture(n.TEXTURE_3D,w.__webglTexture,n.TEXTURE0+x)}function De($,x){let w=i.get($);if($.version>0&&w.__version!==$.version){Ji(w,$,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+x)}let Ke={[ma]:n.REPEAT,[bn]:n.CLAMP_TO_EDGE,[sd]:n.MIRRORED_REPEAT},Ct={[mt]:n.NEAREST,[kd]:n.NEAREST_MIPMAP_NEAREST,[vh]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[op]:n.LINEAR_MIPMAP_NEAREST,[kr]:n.LINEAR_MIPMAP_LINEAR},Le={[hp]:n.NEVER,[kh]:n.ALWAYS,[up]:n.LESS,[Ch]:n.LEQUAL,[fp]:n.EQUAL,[Ph]:n.GEQUAL,[pp]:n.GREATER,[mp]:n.NOTEQUAL};function pt($,x){let w=x.magFilter,ee=x.minFilter;if(x.type===Ti&&x.format!==Tn&&x.format!==yn&&e.has("OES_texture_float_linear")===!1&&((w!==mt||ee!==mt&&ee!==kd)&&Mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),w=mt,ee=ee!==mt&&ee!==Yt&&x.mipmaps.length>0?kd:mt),n.texParameteri($,n.TEXTURE_WRAP_S,Ke[x.wrapS]),n.texParameteri($,n.TEXTURE_WRAP_T,Ke[x.wrapT]),($===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY)&&n.texParameteri($,n.TEXTURE_WRAP_R,Ke[x.wrapR]),n.texParameteri($,n.TEXTURE_MAG_FILTER,Ct[w]),n.texParameteri($,n.TEXTURE_MIN_FILTER,Ct[ee]),x.compareFunction&&(n.texParameteri($,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri($,n.TEXTURE_COMPARE_FUNC,Le[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===mt||x.minFilter!==vh&&x.minFilter!==kr||x.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf($,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function It($,x){let w=!1;$.__webglInit===void 0&&($.__webglInit=!0,x.addEventListener("dispose",P),E(x));let ee=x.source,O=f.get(ee);O===void 0&&(O={},f.set(ee,O));let ce=W(x);if(ce!==$.__cacheKey){O[ce]===void 0&&(O[ce]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,w=!0),O[ce].usedTimes++;let ue=O[$.__cacheKey];ue!==void 0&&(O[$.__cacheKey].usedTimes--,ue.usedTimes===0&&N(x)),$.__cacheKey=ce,$.__webglTexture=O[ce].texture}return w}function nt($,x,w){return Math.floor(Math.floor($/w)/x)}function Ot($,x,w,ee){let ce=$.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,w,ee,x.data);else{ce.sort((xe,_)=>xe.start-_.start);let ue=0;for(let xe=1;xe<ce.length;xe++){let _=ce[ue],j=ce[xe],te=_.start+_.count,se=nt(j.start,x.width,4),ge=nt(_.start,x.width,4);j.start<=te+1&&se===ge&&nt(j.start+j.count-1,x.width,4)===se?_.count=Math.max(_.count,j.start+j.count-_.start):(++ue,ce[ue]=j)}ce.length=ue+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),G=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let xe=0,_=ce.length;xe<_;xe++){let j=ce[xe],te=Math.floor(j.start/4),se=Math.ceil(j.count/4),ge=te%x.width,be=Math.floor(te/x.width),Ye=se,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,ge,be,Ye,ie,w,ee,x.data)}$.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,G),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Bt($,x,w){let ee=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ee=n.TEXTURE_3D);let O=It($,x),ce=x.source;t.bindTexture(ee,$.__webglTexture,n.TEXTURE0+w);let ue=i.get(ce);if(ce.version!==ue.__version||O===!0){if(t.activeTexture(n.TEXTURE0+w),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ie=at.getPrimaries(at.workingColorSpace),We=x.colorSpace===Vn?null:at.getPrimaries(x.colorSpace),Pe=x.colorSpace===Vn||ie===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let G=M(x.image,!1,r.maxTextureSize);G=Fe(x,G);let le=a.convert(x.format,x.colorSpace),xe=a.convert(x.type),_=T(x.internalFormat,le,xe,x.normalized,x.colorSpace,x.isVideoTexture);pt(ee,x);let j,te=x.mipmaps,se=x.isVideoTexture!==!0,ge=ue.__version===void 0||O===!0,be=ce.dataReady,Ye=R(x,G);if(x.isDepthTexture)_=D(x.format===yn,x.type),ge&&(se?t.texStorage2D(n.TEXTURE_2D,1,_,G.width,G.height):t.texImage2D(n.TEXTURE_2D,0,_,G.width,G.height,0,le,xe,null));else if(x.isDataTexture)if(te.length>0){se&&ge&&t.texStorage2D(n.TEXTURE_2D,Ye,_,te[0].width,te[0].height);for(let ie=0,We=te.length;ie<We;ie++)j=te[ie],se?be&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,j.width,j.height,le,xe,j.data):t.texImage2D(n.TEXTURE_2D,ie,_,j.width,j.height,0,le,xe,j.data);x.generateMipmaps=!1}else se?(ge&&t.texStorage2D(n.TEXTURE_2D,Ye,_,G.width,G.height),be&&Ot(x,G,le,xe)):t.texImage2D(n.TEXTURE_2D,0,_,G.width,G.height,0,le,xe,G.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){se&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,_,te[0].width,te[0].height,G.depth);for(let ie=0,We=te.length;ie<We;ie++)if(j=te[ie],x.format!==ln)if(le!==null)if(se){if(be)if(x.layerUpdates.size>0){let Pe=Fh(j.width,j.height,x.format,x.type);for(let Me of x.layerUpdates){let Oe=j.data.subarray(Me*Pe/j.data.BYTES_PER_ELEMENT,(Me+1)*Pe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Me,j.width,j.height,1,le,Oe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,j.width,j.height,G.depth,le,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,_,j.width,j.height,G.depth,0,j.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,j.width,j.height,G.depth,le,xe,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,_,j.width,j.height,G.depth,0,le,xe,j.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{se&&ge&&t.texStorage2D(n.TEXTURE_2D,Ye,_,te[0].width,te[0].height);for(let ie=0,We=te.length;ie<We;ie++)j=te[ie],x.format!==ln?le!==null?se?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,j.width,j.height,le,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,_,j.width,j.height,0,j.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?be&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,j.width,j.height,le,xe,j.data):t.texImage2D(n.TEXTURE_2D,ie,_,j.width,j.height,0,le,xe,j.data)}else if(x.isDataArrayTexture)if(se){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,_,G.width,G.height,G.depth),be)if(x.layerUpdates.size>0){let ie=Fh(G.width,G.height,x.format,x.type);for(let We of x.layerUpdates){let Pe=G.data.subarray(We*ie/G.data.BYTES_PER_ELEMENT,(We+1)*ie/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,G.width,G.height,1,le,xe,Pe)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,le,xe,G.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,_,G.width,G.height,G.depth,0,le,xe,G.data);else if(x.isData3DTexture)se?(ge&&t.texStorage3D(n.TEXTURE_3D,Ye,_,G.width,G.height,G.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,le,xe,G.data)):t.texImage3D(n.TEXTURE_3D,0,_,G.width,G.height,G.depth,0,le,xe,G.data);else if(x.isFramebufferTexture){if(ge)if(se)t.texStorage2D(n.TEXTURE_2D,Ye,_,G.width,G.height);else{let ie=G.width,We=G.height;for(let Pe=0;Pe<Ye;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,_,ie,We,0,le,xe,null),ie>>=1,We>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==ie){ie.appendChild(G),h.add(x),ie.onpaint=Oe=>{let Jt=Oe.changedElements;for(let Oi of h)Jt.includes(Oi.image)&&(Oi.needsUpdate=!0)},ie.requestPaint();return}let We;try{We=ie.getElementImageDefaultSize(G)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;ie.requestPaint();return}let Pe=Math.ceil(We.width),Me=Math.ceil(We.height);if(Pe===0||Me===0)return;(ge||$.__width!==Pe||$.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),$.__width=Pe,$.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,G,{width:Pe,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(se&&ge){let ie=je(te[0]);t.texStorage2D(n.TEXTURE_2D,Ye,_,ie.width,ie.height)}for(let ie=0,We=te.length;ie<We;ie++)j=te[ie],se?be&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,le,xe,j):t.texImage2D(n.TEXTURE_2D,ie,_,le,xe,j);x.generateMipmaps=!1}else if(se){if(ge){let ie=je(G);t.texStorage2D(n.TEXTURE_2D,Ye,_,ie.width,ie.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,xe,G)}else t.texImage2D(n.TEXTURE_2D,0,_,le,xe,G);v(x)&&x.mipmapsAutoUpdate===!0&&S(ee),ue.__version=ce.version,x.onUpdate&&x.onUpdate(x)}$.__version=x.version}function Ji($,x,w){if(x.image.length!==6)return;let ee=It($,x),O=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+w);let ce=i.get(O);if(O.version!==ce.__version||ee===!0){t.activeTexture(n.TEXTURE0+w);let ue=at.getPrimaries(at.workingColorSpace),Z=x.colorSpace===Vn?null:at.getPrimaries(x.colorSpace),G=x.colorSpace===Vn||ue===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let le=x.isCompressedTexture||x.image[0].isCompressedTexture,xe=x.image[0]&&x.image[0].isDataTexture,_=[];for(let Me=0;Me<6;Me++)!le&&!xe?_[Me]=M(x.image[Me],!0,r.maxCubemapSize):_[Me]=xe?x.image[Me].image:x.image[Me],_[Me]=Fe(x,_[Me]);let j=_[0],te=a.convert(x.format,x.colorSpace),se=a.convert(x.type),ge=T(x.internalFormat,te,se,x.normalized,x.colorSpace),be=x.isVideoTexture!==!0,Ye=ce.__version===void 0||ee===!0,ie=O.dataReady,We=R(x,j);pt(n.TEXTURE_CUBE_MAP,x);let Pe;if(x.isDepthTexture){if(ge=D(x.format===yn,x.type),Ye)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,j.width,j.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,j.width,j.height,0,te,se,null)}else if(le){be&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ge,j.width,j.height);for(let Me=0;Me<6;Me++){Pe=_[Me].mipmaps;for(let Oe=0;Oe<Pe.length;Oe++){let Jt=Pe[Oe];x.format!==ln?te!==null?be?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,0,0,Jt.width,Jt.height,te,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,ge,Jt.width,Jt.height,0,Jt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,0,0,Jt.width,Jt.height,te,se,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,ge,Jt.width,Jt.height,0,te,se,Jt.data)}}}else{if(Pe=x.mipmaps,be&&Ye){Pe.length>0&&We++;let Me=je(_[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ge,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(xe){be?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,_[Me].width,_[Me].height,te,se,_[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,_[Me].width,_[Me].height,0,te,se,_[Me].data);for(let Oe=0;Oe<Pe.length;Oe++){let Oi=Pe[Oe].image[Me].image;be?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,0,0,Oi.width,Oi.height,te,se,Oi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,ge,Oi.width,Oi.height,0,te,se,Oi.data)}}else{be?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,te,se,_[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,te,se,_[Me]);for(let Oe=0;Oe<Pe.length;Oe++){let Jt=Pe[Oe];be?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,0,0,te,se,Jt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,ge,te,se,Jt.image[Me])}}}v(x)&&x.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ce.__version=O.version,x.onUpdate&&x.onUpdate(x)}$.__version=x.version}function At($,x,w,ee,O,ce){let ue=a.convert(w.format,w.colorSpace),Z=a.convert(w.type),G=T(w.internalFormat,ue,Z,w.normalized,w.colorSpace),le=i.get(x),xe=i.get(w);if(xe.__renderTarget=x,!le.__hasExternalTextures){let _=Math.max(1,x.width>>ce),j=Math.max(1,x.height>>ce);O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?t.texImage3D(O,ce,G,_,j,x.depth,0,ue,Z,null):t.texImage2D(O,ce,G,_,j,0,ue,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,$),he(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,O,xe.__webglTexture,0,_t(x)):(O===n.TEXTURE_2D||O>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,O,xe.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function zi($,x,w){if(n.bindRenderbuffer(n.RENDERBUFFER,$),x.depthBuffer){let ee=x.depthTexture,O=ee&&ee.isDepthTexture?ee.type:null,ce=D(x.stencilBuffer,O),ue=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(x),ce,x.width,x.height):w?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(x),ce,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ce,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,$)}else{let ee=x.textures;for(let O=0;O<ee.length;O++){let ce=ee[O],ue=a.convert(ce.format,ce.colorSpace),Z=a.convert(ce.type),G=T(ce.internalFormat,ue,Z,ce.normalized,ce.colorSpace);he(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(x),G,x.width,x.height):w?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(x),G,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,G,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt($,x,w){let ee=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,$),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=i.get(x.depthTexture);O.__renderTarget=x;let ce=ee?x.depthTexture.image[0]:x.depthTexture.image;(!O.__webglTexture||ce.width!==x.width||ce.height!==x.height)&&(ce.width=x.width,ce.height=x.height,x.depthTexture.needsUpdate=!0),ee?De(x.depthTexture,0):me(x.depthTexture,0);let ue=O.__webglTexture,Z=_t(x),G=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+w:n.TEXTURE_2D,le=x.depthTexture.format===yn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Tn)he(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,G,ue,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,le,G,ue,0);else if(x.depthTexture.format===yn)he(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,G,ue,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,le,G,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i($){let x=i.get($),w=$.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==$.depthTexture){let ee=$.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ee){let O=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ee.removeEventListener("dispose",O)};ee.addEventListener("dispose",O),x.__depthDisposeCallback=O}x.__boundDepthTexture=ee}if($.depthTexture&&!x.__autoAllocateDepthBuffer)if(w)for(let ee=0;ee<6;ee++)qt(x.__webglFramebuffer[ee],$,ee);else $.texture.mipmaps.length>0?qt(x.__webglFramebuffer[0],$,0):qt(x.__webglFramebuffer,$,0);else if(w){x.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ee]),x.__webglDepthbuffer[ee]===void 0)x.__webglDepthbuffer[ee]=n.createRenderbuffer(),zi(x.__webglDepthbuffer[ee],$,!1);else{let O=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,ce)}}else if($.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),zi(x.__webglDepthbuffer,$,!1);else{let O=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fi($,x,w){let ee=i.get($);x!==void 0&&At(ee.__webglFramebuffer,$,$.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),w!==void 0&&_i($)}function Yi($){let x=$.texture,w=i.get($),ee=i.get(x);$.addEventListener("dispose",H),E($);let O=$.textures,ce=$.isWebGLCubeRenderTarget===!0,ue=O.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=x.version,s.memory.textures++),ce){w.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){w.__webglFramebuffer[Z]=[];for(let G=0;G<x.mipmaps.length;G++)w.__webglFramebuffer[Z][G]=n.createFramebuffer()}else w.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(x.mipmaps.length>0){w.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)w.__webglFramebuffer[Z]=n.createFramebuffer()}else w.__webglFramebuffer=n.createFramebuffer();if(ue)for(let Z=0,G=O.length;Z<G;Z++){let le=i.get(O[Z]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),s.memory.textures++)}if($.samples>0&&he($)===!1){w.__webglMultisampledFramebuffer=n.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let Z=0;Z<O.length;Z++){let G=O[Z];w.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,w.__webglColorRenderbuffer[Z]);let le=a.convert(G.format,G.colorSpace),xe=a.convert(G.type),_=T(G.internalFormat,le,xe,G.normalized,G.colorSpace,$.isXRRenderTarget===!0),j=_t($);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,_,$.width,$.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,w.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),$.depthBuffer&&(w.__webglDepthRenderbuffer=n.createRenderbuffer(),zi(w.__webglDepthRenderbuffer,$,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),pt(n.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let G=0;G<x.mipmaps.length;G++)At(w.__webglFramebuffer[Z][G],$,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,G);else At(w.__webglFramebuffer[Z],$,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);v(x)?S(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Z=0,G=O.length;Z<G;Z++){let le=O[Z],xe=i.get(le),_=n.TEXTURE_2D;($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(_=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_,xe.__webglTexture),pt(_,le),At(w.__webglFramebuffer,$,le,n.COLOR_ATTACHMENT0+Z,_,0),v(le)&&S(_)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if(($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(Z=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ee.__webglTexture),pt(Z,x),x.mipmaps.length>0)for(let G=0;G<x.mipmaps.length;G++)At(w.__webglFramebuffer[G],$,x,n.COLOR_ATTACHMENT0,Z,G);else At(w.__webglFramebuffer,$,x,n.COLOR_ATTACHMENT0,Z,0);v(x)?S(Z):x.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}$.depthBuffer&&_i($)}function U($){let x=$.textures;for(let w=0,ee=x.length;w<ee;w++){let O=x[w];if(v(O)&&O.mipmapsAutoUpdate===!0){let ce=I($),ue=i.get(O).__webglTexture;t.bindTexture(ce,ue),S(ce),t.unbindTexture()}}}let Ni=[];function $t($){if($.samples>0){if(he($)===!1){let x=$.textures,w=$.width,ee=$.height,O=n.COLOR_BUFFER_BIT,ce=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get($),Z=x.length>1;if(Z)for(let le=0;le<x.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),$.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<x.length;le++){if($.resolveDepthBuffer&&($.depthBuffer&&(O|=n.DEPTH_BUFFER_BIT),$.stencilBuffer&&$.resolveStencilBuffer&&(O|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let xe=i.get(x[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,w,ee,0,0,w,ee,O,n.NEAREST),d===!0&&(Ni.length=0,Ni.push(n.COLOR_ATTACHMENT0+le),$.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&Ni.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ni))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let le=0;le<x.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let xe=i.get(x[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if($.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&d){let x=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function _t($){return Math.min(r.maxSamples,$.samples)}function he($){let x=i.get($);return $.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Xt($){let x=s.render.frame;l.get($)!==x&&(l.set($,x),$.update())}function Fe($,x){let w=$.colorSpace,ee=$.format,O=$.type;return $.isCompressedTexture===!0||$.isVideoTexture===!0||w!==as&&w!==Vn&&(at.getTransfer(w)===ft?(ee!==ln||O!==yi)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",w)),x}function je($){return typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement?(c.width=$.naturalWidth||$.width,c.height=$.naturalHeight||$.height):typeof VideoFrame<"u"&&$ instanceof VideoFrame?(c.width=$.displayWidth,c.height=$.displayHeight):(c.width=$.width,c.height=$.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=Q,this.getTextureUnits=de,this.setTextureUnits=ae,this.setTexture2D=me,this.setTexture2DArray=Re,this.setTexture3D=Ue,this.setTextureCube=De,this.rebindTextures=Fi,this.setupRenderTarget=Yi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=At,this.useMultisampledRTT=he,this.dispose=Y}function Q1(n,e){function t(i,r=Vn){let a,s=at.getTransfer(r);if(i===yi)return n.UNSIGNED_BYTE;if(i===Hd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ud)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return n.BYTE;if(i===yh)return n.SHORT;if(i===_a)return n.UNSIGNED_SHORT;if(i===Bd)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===_h)return n.RGB;if(i===ln)return n.RGBA;if(i===Tn)return n.DEPTH_COMPONENT;if(i===yn)return n.DEPTH_STENCIL;if(i===Ca)return n.RED;if(i===Ld)return n.RED_INTEGER;if(i===lr)return n.RG;if(i===wd)return n.RG_INTEGER;if(i===Jd)return n.RGBA_INTEGER;if(i===As||i===$s||i===_s||i===Cs)if(s===ft)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===As)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===As)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$s)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_s)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fd||i===Yd||i===Nd||i===Vd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xd||i===Qd||i===Kd||i===jd||i===Zd||i===Ps||i===Gd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Xd||i===Qd)return s===ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Kd)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===jd)return a.COMPRESSED_R11_EAC;if(i===Zd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ps)return a.COMPRESSED_RG11_EAC;if(i===Gd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wd||i===zd||i===Od||i===qd||i===ec||i===tc||i===ic||i===nc||i===rc||i===ac||i===sc||i===oc||i===dc||i===cc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Wd)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zd)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Od)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qd)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oc)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return s===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===hc||i===uc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===lc)return s===ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fc||i===pc||i===ks||i===mc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===fc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ks)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ms(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bi({vertexShader:K1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends Sn{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",d=1,c=null,l=null,h=null,u=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new Wh,m={},M=t.getContextAttributes(),v=null,S=null,I=[],T=[],D=new ke,R=null,E=null,A=new vi;A.viewport=new Mt;let P=new vi;P.viewport=new Mt;let H=[A,P],C=new Cd,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let me=I[W];return me===void 0&&(me=new Ma,I[W]=me),me.getTargetRaySpace()},this.getControllerGrip=function(W){let me=I[W];return me===void 0&&(me=new Ma,I[W]=me),me.getGripSpace()},this.getHand=function(W){let me=I[W];return me===void 0&&(me=new Ma,I[W]=me),me.getHandSpace()};function K(W){let me=T.indexOf(W.inputSource);if(me===-1)return;let Re=I[me];Re!==void 0&&(Re.update(W.inputSource,W.frame,c||s),Re.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",z);for(let W=0;W<I.length;W++){let me=T[W];me!==null&&(T[W]=null,I[W].disconnect(me))}L=null,Y=null,g.reset();for(let W in m)delete m[W];if(e.setRenderTarget(v),f=null,u=null,h=null,r=null,S=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(D.width,D.height,!1),E!==null){let W=E.camera;W.fov=E.fov,W.zoom=E.zoom,W.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",N),r.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(D),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ue=null,De=null;M.depth&&(De=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=M.stencil?yn:Tn,Ue=M.stencil?Br:Hi);let Ke={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(Ke),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new di(u.textureWidth,u.textureHeight,{format:ln,type:yi,depthTexture:new cn(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new di(f.framebufferWidth,f.framebufferHeight,{format:ln,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(d),c=null,s=await r.requestReferenceSpace(o),Ge.setContext(r),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(W){for(let me=0;me<W.removed.length;me++){let Re=W.removed[me],Ue=T.indexOf(Re);Ue>=0&&(T[Ue]=null,I[Ue].disconnect(Re))}for(let me=0;me<W.added.length;me++){let Re=W.added[me],Ue=T.indexOf(Re);if(Ue===-1){for(let Ke=0;Ke<I.length;Ke++)if(Ke>=T.length){T.push(Re),Ue=Ke;break}else if(T[Ke]===null){T[Ke]=Re,Ue=Ke;break}if(Ue===-1)break}let De=I[Ue];De&&De.connect(Re)}}function X(W,me){me===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(me.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let me=W.near,Re=W.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),C.near=P.near=A.near=me,C.far=P.far=A.far=Re,(L!==C.near||Y!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,Y=C.far),C.layers.mask=W.layers.mask|6,A.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;let Ue=W.parent,De=C.cameras;X(C,Ue);for(let Ke=0;Ke<De.length;Ke++)X(De[Ke],Ue);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&W.isPerspectiveCamera&&(E={camera:W,fov:W.fov,zoom:W.zoom}),Q(W,C,Ue)};function Q(W,me,Re){Re===null?W.matrix.copy(me.matrixWorld):(W.matrix.copy(Re.matrixWorld),W.matrix.invert(),W.matrix.multiply(me.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(me.projectionMatrix),W.projectionMatrixInverse.copy(me.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=dd*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return d},this.setFoveation=function(W){d=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(W){return m[W]};let de=null;function ae(W,me){if(l=me.getViewerPose(c||s),p=me,l!==null){let Re=l.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ue=!1;Re.length!==C.cameras.length&&(C.cameras.length=0,Ue=!0);for(let Le=0;Le<Re.length;Le++){let pt=Re[Le],It=null;if(f!==null)It=f.getViewport(pt);else{let Ot=h.getViewSubImage(u,pt);It=Ot.viewport,Le===0&&(e.setRenderTargetTextures(S,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(S))}let nt=H[Le];nt===void 0&&(nt=new vi,nt.layers.enable(Le),nt.viewport=new Mt,H[Le]=nt),nt.matrix.fromArray(pt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(pt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(It.x,It.y,It.width,It.height),Le===0&&(C.matrix.copy(nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ue===!0&&C.cameras.push(nt)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let Le=h.getDepthInformation(Re[0]);Le&&Le.isValid&&Le.texture&&g.init(Le,r.renderState)}if(De&&De.includes("camera-access")&&b){e.state.unbindTexture(),h=i.getBinding();for(let Le=0;Le<Re.length;Le++){let pt=Re[Le].camera;if(pt){let It=m[pt];It||(It=new ms,m[pt]=It);let nt=h.getCameraImage(pt);It.sourceTexture=nt}}}}for(let Re=0;Re<I.length;Re++){let Ue=T[Re],De=I[Re];Ue!==null&&De!==void 0&&De.update(Ue,me,c||s)}de&&de(W,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),p=null}let Ge=new Kp;Ge.setAnimationLoop(ae),this.setAnimationLoop=function(W){de=W},this.dispose=function(){}}},Z1=new ot,im=new Qe;im.set(-1,0,0,0,1,0,0,0,1);function G1(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Lh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,v,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),h(g,m)):m.isMeshPhongMaterial?(a(g,m),l(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),b(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?d(g,m,M,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),v=M.envMap,S=M.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(im),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function d(g,m,M,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function W1(n,e,t,i){let r={},a={};function s(M,v){let S=v.program;i.uniformBlockBinding(M,S,r[M.id])}function o(M,v){let S=r[M.id];S===void 0&&(p(M),S=d(M),r[M.id]=S,M.addEventListener("dispose",g));let I=v.program;i.updateUBOMapping(M,I);let T=e.render.frame;a[M.id]!==T&&(c(M),a[M.id]=T)}function d(M){let v=n.createBuffer(),S=M.__size,I=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,I),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(M){let v=r[M.id],S=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,D=S.length;T<D;T++){let R=S[T];if(Array.isArray(R))for(let E=0,A=R.length;E<A;E++)l(R[E],T,E,I);else l(R,T,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(M,v,S,I){if(u(M,v,S,I)===!0){let T=M.__offset,D=M.value;if(Array.isArray(D)){let R=0;for(let E=0;E<D.length;E++){let A=D[E],P=b(A,!0);h(A,M.__data,R),R+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(D,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function h(M,v,S){typeof M=="number"||typeof M=="boolean"?v[S]=M:M.isMatrix3?(v[S]=M.elements[0],v[S+1]=M.elements[1],v[S+2]=M.elements[2],v[S+3]=0,v[S+4]=M.elements[3],v[S+5]=M.elements[4],v[S+6]=M.elements[5],v[S+7]=0,v[S+8]=M.elements[6],v[S+9]=M.elements[7],v[S+10]=M.elements[8],v[S+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-S),S):M.toArray(v,S)}function u(M,v,S,I){let T=M.value,D=v+"_"+S;if(Array.isArray(T)){I[D]===void 0&&(I[D]=[]);let R=I[D],E=!1;for(let A=0;A<T.length;A++)f(T[A],R,A)===!0&&(E=!0);return E}return f(T,I,D)}function f(M,v,S){if(v[S]===void 0)return typeof M=="number"||typeof M=="boolean"?v[S]=M:ArrayBuffer.isView(M)?v[S]=M.slice():v[S]=M.clone(),!0;{let I=v[S];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return v[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function p(M){let v=M.uniforms,S=0,I=16;for(let D=0,R=v.length;D<R;D++){let E=Array.isArray(v[D])?v[D]:[v[D]];for(let A=0,P=E.length;A<P;A++){let H=E[A],C=Array.isArray(H.value)?H.value:[H.value],L=Array.isArray(v[D])||Array.isArray(H.value),Y=S;for(let N=0,z=C.length;N<z;N++){let X=C[N],Q=b(X,L),de=S%I,ae=de%Q.boundary,Ge=de+ae;S+=ae,Ge!==0&&I-Ge<Q.storage&&(S+=I-Ge),N===0&&(Y=S),S+=Q.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((S-Y)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Y}}let T=S%I;return T>0&&(S+=I-T),M.__size=S,M.__cache={},this}function b(M,v){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){let v=M.target;v.removeEventListener("dispose",g),n.deleteBuffer(r[v.id]),delete r[v.id],delete a[v.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);r={},a={}}return{bind:s,update:o,dispose:m}}var z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function O1(){return In===null&&(In=new yr(z1,16,16,lr,li),In.name="DFG_LUT",In.minFilter=Yt,In.magFilter=Yt,In.wrapS=bn,In.wrapT=bn,In.generateMipmaps=!1,In.needsUpdate=!0),In}var Rc=class{constructor(e={}){let{canvas:t=Dp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let b=f,g=new Set([Jd,wd,Ld]),m=new Set([yi,Hi,_a,Br,Hd,Ud]),M=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,T=null,D=[],R=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,H=null,C=null,L=null,Y=null;this._outputColorSpace=gi;let K=0,N=0,z=null,X=-1,Q=null,de=new Mt,ae=new Mt,Ge=null,W=new Ce(0),me=0,Re=t.width,Ue=t.height,De=1,Ke=null,Ct=null,Le=new Mt(0,0,Re,Ue),pt=new Mt(0,0,Re,Ue),It=!1,nt=new rr,Ot=new fd,Bt=!1,Ji=!1,At=new ot,zi=new k,qt=new Mt,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fi=!1;function Yi(){return z===null?De:1}let U=i;function Ni(y,B){return t.getContext(y,B)}let $t,_t,he,Xt,Fe,je,$,x,w,ee,O,ce,ue,Z,G,le,xe,_,j,te,se,ge,be;try{let y={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let B="webgl2";if(U=Ni(B,y),U===null)throw Ni(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(y){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ne("WebGLRenderer: "+y.message),y}function Ye(){$t=new c2(U),$t.init(),se=new Q1(U,$t),_t=new OM(U,$t,e,se),he=new V1(U,$t),_t.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),C=U.createFramebuffer(),L=U.createFramebuffer(),Y=U.createFramebuffer(),Xt=new u2(U),Fe=new $1,je=new X1(U,$t,he,Fe,_t,se,Xt),$=new d2(A),x=new hD(U),ge=new WM(U,x),w=new l2(U,x,Xt,ge),ee=new p2(U,w,x,ge,Xt),_=new f2(U,_t,je),G=new qM(Fe),O=new A1(A,$,$t,_t,ge,G),ce=new G1(A,Fe),ue=new C1,Z=new L1($t),xe=new GM(A,$,he,ee,p,d),le=new N1(A,ee,_t),be=new W1(U,Xt,_t,he),j=new zM(U,$t,Xt),te=new h2(U,$t,Xt),Xt.programs=O.programs,A.capabilities=_t,A.extensions=$t,A.properties=Fe,A.renderLists=ue,A.shadowMap=le,A.state=he,A.info=Xt}b!==yi&&(E=new g2(b,t.width,t.height,o,r,a));let ie=new zh(A,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=$t.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=$t.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(y){y===void 0||y===De||(De=y,this.setSize(Re,Ue,!1))},this.getSize=function(y){return y.set(Re,Ue)},this.setSize=function(y,B,V=!0){if(ie.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=y,Ue=B,t.width=Math.floor(y*De),t.height=Math.floor(B*De),V===!0&&(t.style.width=y+"px",t.style.height=B+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,y,B)},this.getDrawingBufferSize=function(y){return y.set(Re*De,Ue*De).floor()},this.setDrawingBufferSize=function(y,B,V){Re=y,Ue=B,De=V,t.width=Math.floor(y*V),t.height=Math.floor(B*V),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,y,B)},this.setEffects=function(y){if(b===yi){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let B=0;B<y.length;B++)if(y[B].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(de)},this.getViewport=function(y){return y.copy(Le)},this.setViewport=function(y,B,V,J){y.isVector4?Le.set(y.x,y.y,y.z,y.w):Le.set(y,B,V,J),he.viewport(de.copy(Le).multiplyScalar(Yi()).round())},this.getScissor=function(y){return y.copy(pt)},this.setScissor=function(y,B,V,J){y.isVector4?pt.set(y.x,y.y,y.z,y.w):pt.set(y,B,V,J),he.scissor(ae.copy(pt).multiplyScalar(Yi()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(y){he.setScissorTest(It=y)},this.setOpaqueSort=function(y){Ke=y},this.setTransparentSort=function(y){Ct=y},this.getClearColor=function(y){return y.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(y=!0,B=!0,V=!0){let J=0;if(y){let F=!1;if(z!==null){let fe=z.texture.format;F=g.has(fe)}if(F){let fe=z.texture.type,Ie=m.has(fe),pe=xe.getClearColor(),Se=xe.getClearAlpha(),Be=pe.r,Ve=pe.g,rt=pe.b;Ie?(M[0]=Be,M[1]=Ve,M[2]=rt,M[3]=Se,U.clearBufferuiv(U.COLOR,0,M)):(v[0]=Be,v[1]=Ve,v[2]=rt,v[3]=Se,U.clearBufferiv(U.COLOR,0,v))}else J|=U.COLOR_BUFFER_BIT}B&&(J|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),H=y},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),E!==null&&E.dispose(),xe.dispose(),ue.dispose(),Z.dispose(),je.dispose(),Fe.dispose(),$.dispose(),ee.dispose(),w.dispose(),ge.dispose(),be.dispose(),O.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Bf),ie.removeEventListener("sessionend",Hf),mr.stop()};function We(y){y.preventDefault(),Hh("WebGLRenderer: Context Lost."),P=!0}function Pe(){Hh("WebGLRenderer: Context Restored."),P=!1;let y=Xt.autoReset,B=le.enabled,V=le.autoUpdate,J=le.needsUpdate,F=le.type;Ye(),Xt.autoReset=y,le.enabled=B,le.autoUpdate=V,le.needsUpdate=J,le.type=F}function Me(y){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Oe(y){let B=y.target;B.removeEventListener("dispose",Oe),Jt(B)}function Jt(y){Oi(y),Fe.remove(y)}function Oi(y){let B=Fe.get(y).programs;B!==void 0&&(B.forEach(function(V){O.releaseProgram(V)}),(y.isShaderMaterial||y.isNodeMaterial)&&O.releaseShaderCache(y))}this.renderBufferDirect=function(y,B,V,J,F,fe){B===null&&(B=_i);let Ie=F.isMesh&&F.matrixWorld.determinantAffine()<0,pe=qm(y,B,V,J,F);he.setMaterial(J,Ie);let Se=V.index,Be=1;if(J.wireframe===!0){if(Se=w.getWireframeAttribute(V),Se===void 0)return;Be=2}let Ve=V.drawRange,rt=V.attributes.position,_e=Ve.start*Be,tt=(Ve.start+Ve.count)*Be;fe!==null&&(_e=Math.max(_e,fe.start*Be),tt=Math.min(tt,(fe.start+fe.count)*Be)),Se!==null?(_e=Math.max(_e,0),tt=Math.min(tt,Se.count)):rt!=null&&(_e=Math.max(_e,0),tt=Math.min(tt,rt.count));let Ht=tt-_e;if(Ht<0||Ht===1/0)return;ge.setup(F,J,pe,V,Se);let St,gt=j;if(Se!==null&&(St=x.get(Se),gt=te,gt.setIndex(St)),F.isMesh)J.wireframe===!0?(he.setLineWidth(J.wireframeLinewidth*Yi()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(F.isLine){let ni=J.linewidth;ni===void 0&&(ni=1),he.setLineWidth(ni*Yi()),F.isLineSegments?gt.setMode(U.LINES):F.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else F.isPoints?gt.setMode(U.POINTS):F.isSprite&&gt.setMode(U.TRIANGLES);if(F.isBatchedMesh)if($t.get("WEBGL_multi_draw"))gt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let ni=F._multiDrawStarts,Ae=F._multiDrawCounts,pi=F._multiDrawCount,ht=Se?x.get(Se).bytesPerElement:1,gr=Fe.get(J).currentProgram.getUniforms();for(let ri=0;ri<pi;ri++)gr.setValue(U,"_gl_DrawID",ri),gt.render(ni[ri]/ht,Ae[ri])}else if(F.isInstancedMesh)gt.renderInstances(_e,Ht,F.count);else if(V.isInstancedBufferGeometry){let ni=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,ni);gt.renderInstances(_e,Ht,Ae)}else gt.render(_e,Ht)};function kf(y,B,V,J){H!==null&&y.isNodeMaterial&&H.setObject(J,y),Bt===!0&&G.setState(y,V,!1),y.transparent===!0&&y.side===ji&&y.forceSinglePass===!1?(y.side=Mi,y.needsUpdate=!0,Za(y,B,J),y.side=xn,y.needsUpdate=!0,Za(y,B,J),y.side=ji):Za(y,B,J)}this.compile=function(y,B,V=null){V===null&&(V=y),H!==null&&H.renderStart(y,B,V),T=Z.get(V),T.init(B),R.push(T),V.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),y!==V&&y.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),Ji=this.localClippingEnabled,Bt=G.init(this.clippingPlanes,Ji),Bt===!0&&G.setGlobalState(this.clippingPlanes,B),H!==null&&le.render(T.state.shadowsArray,V,B);let J=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let fe=F.material;if(fe)if(Array.isArray(fe))for(let Ie=0;Ie<fe.length;Ie++){let pe=fe[Ie];kf(pe,V,B,F),J.add(pe)}else kf(fe,V,B,F),J.add(fe)}),T=R.pop(),H!==null&&H.renderEnd(),J},this.compileAsync=function(y,B,V=null){let J=this.compile(y,B,V);return new Promise(F=>{function fe(){if(J.forEach(function(Ie){let Se=Fe.get(Ie).currentProgram;(Se===void 0||Se.isReady())&&J.delete(Ie)}),J.size===0){F(y);return}setTimeout(fe,10)}$t.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Tl=null;function zm(y){Tl&&Tl(y)}function Bf(){mr.stop()}function Hf(){mr.start()}let mr=new Kp;mr.setAnimationLoop(zm),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(y){Tl=y,ie.setAnimationLoop(y),y===null?mr.stop():mr.start()},ie.addEventListener("sessionstart",Bf),ie.addEventListener("sessionend",Hf),this.render=function(y,B){if(B!==void 0&&B.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;H!==null&&H.renderStart(y,B);let V=ie.enabled===!0&&ie.isPresenting===!0,J=E!==null&&(z===null||V)&&E.begin(A,z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,B,z),T=Z.get(y,R.length),T.init(B),T.state.textureUnits=je.getTextureUnits(),R.push(T),At.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ot.setFromArrayCamera(B):nt.setFromProjectionMatrix(At,Xi,B.reversedDepth),Ji=this.localClippingEnabled,Bt=G.init(this.clippingPlanes,Ji),I=ue.get(y,D.length),I.init(),D.push(I),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ie=A.xr.getDepthSensingMesh();Ie!==null&&Sl(Ie,B,-1/0,A.sortObjects)}Sl(y,B,0,A.sortObjects),I.finish(),H!==null&&H.updateLights(T.state.lightsArray),A.sortObjects===!0&&I.sort(Ke,Ct),Fi=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Fi&&xe.addToRenderList(I,y),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&G.beginShadows();let F=T.state.shadowsArray;if(le.render(F,y,B),Bt===!0&&G.endShadows(),(J&&E.hasRenderPass())===!1){let Ie=I.opaque,pe=I.transmissive;if(T.setupLights(),B.isArrayCamera){let Se=B.cameras;if(pe.length>0)for(let Be=0,Ve=Se.length;Be<Ve;Be++){let rt=Se[Be];Lf(Ie,pe,y,rt)}Fi&&xe.render(y);for(let Be=0,Ve=Se.length;Be<Ve;Be++){let rt=Se[Be];Uf(I,y,rt,rt.viewport)}}else pe.length>0&&Lf(Ie,pe,y,B),Fi&&xe.render(y),Uf(I,y,B)}z!==null&&N===0&&(je.updateMultisampleRenderTarget(z),je.updateRenderTargetMipmap(z)),J&&E.end(A),y.isScene===!0&&y.onAfterRender(A,y,B),ge.resetDefaultState(),X=-1,Q=null,R.pop(),R.length>0?(T=R[R.length-1],je.setTextureUnits(T.state.textureUnits),Bt===!0&&G.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,D.pop(),D.length>0?I=D[D.length-1]:I=null,H!==null&&H.renderEnd()};function Sl(y,B,V,J){if(y.visible===!1)return;if(y.layers.test(B.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(B);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Ie=B.isArrayCamera?Ot:nt;if(!y.frustumCulled||y.intersectsFrustum(Ie)){J&&qt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(At);let pe=ee.update(y),Se=y.material;Se.visible&&I.push(y,pe,Se,V,qt.z,null,B)}}else if(y.isMesh||y.isLine||y.isPoints){let Ie=B.isArrayCamera?Ot:nt;if(!y.frustumCulled||y.intersectsFrustum(Ie)){let pe=ee.update(y),Se=y.material;if(J&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qt.copy(y.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),qt.copy(pe.boundingSphere.center)),qt.applyMatrix4(y.matrixWorld).applyMatrix4(At)),Array.isArray(Se)){let Be=pe.groups;for(let Ve=0,rt=Be.length;Ve<rt;Ve++){let _e=Be[Ve],tt=Se[_e.materialIndex];tt&&tt.visible&&I.push(y,pe,tt,V,qt.z,_e,B)}}else Se.visible&&I.push(y,pe,Se,V,qt.z,null,B)}}}let fe=y.children;for(let Ie=0,pe=fe.length;Ie<pe;Ie++)Sl(fe[Ie],B,V,J)}function Uf(y,B,V,J){let{opaque:F,transmissive:fe,transparent:Ie}=y;T.setupLightsView(V),Bt===!0&&G.setGlobalState(A.clippingPlanes,V),J&&he.viewport(de.copy(J)),F.length>0&&so(F,B,V),fe.length>0&&so(fe,B,V),Ie.length>0&&so(Ie,B,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Lf(y,B,V,J){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){let _e=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new di(1,1,{generateMipmaps:!0,type:_e?li:yi,minFilter:kr,samples:Math.max(4,_t.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let fe=T.state.transmissionRenderTarget[J.id],Ie=J.viewport||de;fe.setSize(Ie.z*A.transmissionResolutionScale,Ie.w*A.transmissionResolutionScale);let pe=A.getRenderTarget(),Se=A.getActiveCubeFace(),Be=A.getActiveMipmapLevel();A.setRenderTarget(fe),A.getClearColor(W),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),Fi&&xe.render(V);let Ve=A.toneMapping;A.toneMapping=Zi;let rt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),Bt===!0&&G.setGlobalState(A.clippingPlanes,J),so(y,V,J),je.updateMultisampleRenderTarget(fe),je.updateRenderTargetMipmap(fe),$t.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let tt=0,Ht=B.length;tt<Ht;tt++){let St=B[tt],{object:gt,geometry:ni,material:Ae,group:pi}=St;if(Ae.side===ji&&gt.layers.test(J.layers)){let ht=Ae.side;Ae.side=Mi,Ae.needsUpdate=!0,wf(gt,V,J,ni,Ae,pi),Ae.side=ht,Ae.needsUpdate=!0,_e=!0}}_e===!0&&(je.updateMultisampleRenderTarget(fe),je.updateRenderTargetMipmap(fe))}A.setRenderTarget(pe,Se,Be),A.setClearColor(W,me),rt!==void 0&&(J.viewport=rt),A.toneMapping=Ve}function so(y,B,V){let J=B.isScene===!0?B.overrideMaterial:null;for(let F=0,fe=y.length;F<fe;F++){let Ie=y[F],{object:pe,geometry:Se,group:Be}=Ie,Ve=Ie.material;Ve.allowOverride===!0&&J!==null&&(Ve=J),pe.layers.test(V.layers)&&wf(pe,B,V,Se,Ve,Be)}}function wf(y,B,V,J,F,fe){H!==null&&F.isNodeMaterial&&H.setObject(y,F),y.onBeforeRender(A,B,V,J,F,fe),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(A,B,V,J,y,fe),F.transparent===!0&&F.side===ji&&F.forceSinglePass===!1?(F.side=Mi,F.needsUpdate=!0,A.renderBufferDirect(V,B,J,F,y,fe),F.side=xn,F.needsUpdate=!0,A.renderBufferDirect(V,B,J,F,y,fe),F.side=ji):A.renderBufferDirect(V,B,J,F,y,fe),y.onAfterRender(A,B,V,J,F,fe)}function Jf(y){let B=0;for(let V of y)V.texture!==null&&B++;return B}function Za(y,B,V){B.isScene!==!0&&(B=_i);let J=Fe.get(y),F=T.state.lights,fe=T.state.shadowsArray,Ie=F.state.version,pe=O.getParameters(y,F.state,fe,B,V,T.state.lightProbeGridArray),Se=O.getProgramCacheKey(pe),Be=J.programs;J.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let Ve=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;J.envMap=$.get(y.envMap||J.environment,Ve),J.envMapRotation=J.environment!==null&&y.envMap===null?B.environmentRotation:y.envMapRotation,Be===void 0&&(y.addEventListener("dispose",Oe),Be=new Map,J.programs=Be,J.programVariants=new Map);let rt=Be.get(Se);if(rt!==void 0){if(J.currentProgram===rt&&J.lightsStateVersion===Ie)return Yf(y,pe),rt}else pe.uniforms=O.getUniforms(y),H!==null&&y.isNodeMaterial&&H.build(y,V,pe),y.onBeforeCompile(pe,A),rt=O.acquireProgram(pe,Se),Be.set(Se,rt),J.uniforms=pe.uniforms;let _e=J.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(_e.clippingPlanes=G.uniform),Yf(y,pe),J.needsLights=tg(y),J.lightsStateVersion=Ie,J.needsLights&&(_e.ambientLightColor.value=F.state.ambient,_e.sunLights.value=F.state.sun,_e.sunLightShadows.value=F.state.sunShadow,_e.directionalLights.value=F.state.directional,_e.directionalLightShadows.value=F.state.directionalShadow,_e.spotLights.value=F.state.spot,_e.spotLightShadows.value=F.state.spotShadow,_e.rectAreaLights.value=F.state.rectArea,_e.ltc_1.value=F.state.rectAreaLTC1,_e.ltc_2.value=F.state.rectAreaLTC2,_e.pointLights.value=F.state.point,_e.pointLightShadows.value=F.state.pointShadow,_e.hemisphereLights.value=F.state.hemi,_e.sunShadowMatrix.value=F.state.sunShadowMatrix,_e.sunShadowCascade.value=F.state.sunShadowCascade,_e.directionalShadowMatrix.value=F.state.directionalShadowMatrix,_e.spotLightMatrix.value=F.state.spotLightMatrix,_e.spotLightMap.value=F.state.spotLightMap,_e.pointShadowMatrix.value=F.state.pointShadowMatrix),J.numLightProbeGrids=Jf(T.state.lightProbeGridArray),J.currentProgram=rt,J.uniformsList=null,rt}function Om(y,B,V,J,F){let fe=Fe.get(y),Ie=fe.currentProgram.id+","+J+","+F,pe=fe.programVariants.get(Ie);return pe===void 0?(pe=Za(y,B,V),fe.programVariants.set(Ie,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=J,fe.toneMapping=F),pe}function Ff(y){if(y.uniformsList===null){let B=y.currentProgram.getUniforms();y.uniformsList=Pa.seqWithValue(B.seq,y.uniforms)}return y.uniformsList}function Yf(y,B){let V=Fe.get(y);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function qm(y,B,V,J,F){B.isScene!==!0&&(B=_i),je.resetTextureUnits();let fe=B.fog,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,pe=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:at.workingColorSpace,Se=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Be=$.get(J.envMap||Ie,Se),Ve=J.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,rt=!!V.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),_e=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,Ht=!!V.morphAttributes.color,St=Zi;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(St=A.toneMapping);let gt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ni=gt!==void 0?gt.length:0,Ae=Fe.get(J),pi=T.state.lights;if(Bt===!0&&(Ji===!0||y!==Q)){let vt=y===Q&&J.id===X;G.setState(J,y,vt)}let ht=!1,gr=!1;J.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==pi.state.version||F.isBatchedMesh&&Ae.batching===!1||!F.isBatchedMesh&&Ae.batching===!0||F.isBatchedMesh&&Ae.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Ae.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Ae.instancing===!1||!F.isInstancedMesh&&Ae.instancing===!0||F.isSkinnedMesh&&Ae.skinning===!1||!F.isSkinnedMesh&&Ae.skinning===!0||F.isInstancedMesh&&Ae.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ae.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ae.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ae.instancingMorph===!1&&F.morphTexture!==null||Ae.envMap!==Be||J.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==G.numPlanes||Ae.numIntersection!==G.numIntersection)||Ae.vertexAlphas!==Ve||Ae.vertexTangents!==rt||Ae.morphTargets!==_e||Ae.morphNormals!==tt||Ae.morphColors!==Ht||Ae.morphTargetsCount!==ni||Ae.numLightProbeGrids!==Jf(T.state.lightProbeGridArray)?ht=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==St)&&(gr=!0):(ht=!0,Ae.__version=J.version);let ri=Ae.currentProgram;(ht===!0||gr===!0)&&(ri=gr===!0?Om(J,B,F,pe,St):Za(J,B,F),H&&J.isNodeMaterial&&H.onUpdateProgram(J,ri,Ae));let oo=!1,Wn=!1,Dr=!1,dt=ri.getUniforms(),Wt=Ae.uniforms;if(he.useProgram(ri.program)&&(oo=!0,Wn=!0,Dr=!0),J.id!==X&&(X=J.id,Wn=!0),oo||Q!==y){he.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),dt.setValue(U,"projectionMatrix",y.projectionMatrix),dt.setValue(U,"viewMatrix",y.matrixWorldInverse);let Qt=dt.map.cameraPosition;Qt!==void 0&&Qt.setValue(U,zi.setFromMatrixPosition(y.matrixWorld)),_t.logarithmicDepthBuffer&&dt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&dt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Wn=!0,Dr=!0)}if(Ae.needsLights&&(pi.state.sunShadowMap.length>0&&dt.setValue(U,"sunShadowMap",pi.state.sunShadowMap,je),pi.state.directionalShadowMap.length>0&&dt.setValue(U,"directionalShadowMap",pi.state.directionalShadowMap,je),pi.state.spotShadowMap.length>0&&dt.setValue(U,"spotShadowMap",pi.state.spotShadowMap,je),pi.state.pointShadowMap.length>0&&dt.setValue(U,"pointShadowMap",pi.state.pointShadowMap,je)),F.isSkinnedMesh){dt.setOptional(U,F,"bindMatrix"),dt.setOptional(U,F,"bindMatrixInverse");let vt=F.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),dt.setValue(U,"boneTexture",vt.boneTexture,je))}F.isBatchedMesh&&(dt.setOptional(U,F,"batchingTexture"),dt.setValue(U,"batchingTexture",F._matricesTexture,je),dt.setOptional(U,F,"batchingIdTexture"),dt.setValue(U,"batchingIdTexture",F._indirectTexture,je),dt.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&dt.setValue(U,"batchingColorTexture",F._colorsTexture,je));let qi=V.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&_.update(F,V,ri),(Wn||Ae.receiveShadow!==F.receiveShadow)&&(Ae.receiveShadow=F.receiveShadow,dt.setValue(U,"receiveShadow",F.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(Wt.envMapIntensity.value=B.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=O1()),Wn){if(dt.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&eg(Wt,Dr),fe&&J.fog===!0&&ce.refreshFogUniforms(Wt,fe),ce.refreshMaterialUniforms(Wt,J,De,Ue,T.state.transmissionRenderTarget[y.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let vt=S,Qt=0;for(let pn of T.state.lightProbeGridArray)pn.texture!==null&&(vt.textures[Qt]=pn.texture,vt.min[Qt]=pn.boundingBox.min,vt.max[Qt]=pn.boundingBox.max,vt.resolution[Qt]=pn.resolution,vt.intensity[Qt]=pn.intensity,Qt++);for(let pn in vt)vt[pn].length=Qt;Wt.probesSH.value=vt.textures,Wt.probesMin.value=vt.min,Wt.probesMax.value=vt.max,Wt.probesResolution.value=vt.resolution,Wt.probesIntensity.value=vt.intensity}Pa.upload(U,Ff(Ae),Wt,je)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Pa.upload(U,Ff(Ae),Wt,je),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&dt.setValue(U,"center",F.center),dt.setValue(U,"modelViewMatrix",F.modelViewMatrix),dt.setValue(U,"normalMatrix",F.normalMatrix),dt.setValue(U,"modelMatrix",F.matrixWorld),J.uniformsGroups!==void 0){let vt=J.uniformsGroups;for(let Qt=0,pn=vt.length;Qt<pn;Qt++){let Vf=vt[Qt];be.update(Vf,ri),be.bind(Vf,ri)}}return ri}function eg(y,B){y.ambientLightColor.needsUpdate=B,y.sunLights.needsUpdate=B,y.sunLightShadows.needsUpdate=B,y.directionalLights.needsUpdate=B,y.directionalLightShadows.needsUpdate=B,y.pointLights.needsUpdate=B,y.pointLightShadows.needsUpdate=B,y.spotLights.needsUpdate=B,y.spotLightShadows.needsUpdate=B,y.rectAreaLights.needsUpdate=B,y.hemisphereLights.needsUpdate=B}function tg(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(y,B,V){let J=Fe.get(y);J.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Fe.get(y.texture).__webglTexture=B,Fe.get(y.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:V,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,B){let V=Fe.get(y);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(y,B=0,V=0){z=y,K=B,N=V;let J=null,F=!1,fe=!1;if(y){let pe=Fe.get(y);if(pe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(U.FRAMEBUFFER,pe.__webglFramebuffer),de.copy(y.viewport),ae.copy(y.scissor),Ge=y.scissorTest,he.viewport(de),he.scissor(ae),he.setScissorTest(Ge),X=-1;return}else if(pe.__webglFramebuffer===void 0)je.setupRenderTarget(y);else if(pe.__hasExternalTextures)je.rebindTextures(y,Fe.get(y.texture).__webglTexture,Fe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ve=y.depthTexture;if(pe.__boundDepthTexture!==Ve){if(Ve!==null&&Fe.has(Ve)&&(y.width!==Ve.image.width||y.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(y)}}let Se=y.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(fe=!0);let Be=Fe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?J=Be[B][V]:J=Be[B],F=!0):y.samples>0&&je.useMultisampledRTT(y)===!1?J=Fe.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?J=Be[V]:J=Be,de.copy(y.viewport),ae.copy(y.scissor),Ge=y.scissorTest}else de.copy(Le).multiplyScalar(De).round(),ae.copy(pt).multiplyScalar(De).round(),Ge=It;if(V!==0&&(J=C),he.bindFramebuffer(U.FRAMEBUFFER,J)&&he.drawBuffers(y,J),he.viewport(de),he.scissor(ae),he.setScissorTest(Ge),F){let pe=Fe.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,pe.__webglTexture,V)}else if(fe){let pe=B;for(let Se=0;Se<y.textures.length;Se++){let Be=Fe.get(y.textures[Se]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Se,Be.__webglTexture,V,pe)}}else if(y!==null&&V!==0){let pe=Fe.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,V)}X=-1};function Nf(y){let B=Fe.get(y);return(B.__readFormat!==y.format||B.__readType!==y.type)&&(B.__readFormat=y.format,B.__readType=y.type,B.__formatReadable=_t.textureFormatReadable(y.format),B.__typeReadable=_t.textureTypeReadable(y.type)),B}this.readRenderTargetPixels=function(y,B,V,J,F,fe,Ie,pe=0){if(!(y&&y.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(Se=Se[Ie]),Array.isArray(Se)&&(Se=Se[0]),Se){let Be=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,Se);try{let Ve=y.textures[pe],rt=Ve.format,_e=Ve.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let tt=Nf(Ve);if(tt.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=y.width-J&&V>=0&&V<=y.height-F&&U.readPixels(B,V,J,F,se.convert(rt),se.convert(_e),fe)}finally{he.bindFramebuffer(U.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,B,V,J,F,fe,Ie,pe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(Se=Se[Ie]),Array.isArray(Se)&&(Se=Se[0]),Se)if(B>=0&&B<=y.width-J&&V>=0&&V<=y.height-F){let Be=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,Se);let Ve=y.textures[pe],rt=Ve.format,_e=Ve.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let tt=Nf(Ve);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),U.readPixels(B,V,J,F,se.convert(rt),se.convert(_e),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(U.READ_FRAMEBUFFER,Be);let St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Mp(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ht),U.deleteSync(St),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,B=null,V=0){let J=Math.pow(2,-V),F=Math.floor(y.image.width*J),fe=Math.floor(y.image.height*J),Ie=B!==null?B.x:0,pe=B!==null?B.y:0;je.setTexture2D(y,0),he.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Ie,pe,F,fe),he.unbindTexture()},this.copyTextureToTexture=function(y,B,V=null,J=null,F=0,fe=0){let Ie,pe,Se,Be,Ve,rt,_e,tt,Ht,St=y.isCompressedTexture?y.mipmaps[fe]:y.image;if(V!==null)Ie=V.max.x-V.min.x,pe=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Be=V.min.x,Ve=V.min.y,rt=V.isBox3?V.min.z:0;else{let dt=Math.pow(2,-F);Ie=Math.floor(y.width*dt),pe=Math.floor(y.height*dt),y.isDataArrayTexture?Se=St.depth:y.isData3DTexture?Se=Math.floor(St.depth*dt):Se=1,Be=0,Ve=0,rt=0}J!==null?(_e=J.x,tt=J.y,Ht=J.z):(_e=0,tt=0,Ht=0);let gt=se.convert(B.format),ni=se.convert(B.type),Ae;B.isData3DTexture?(je.setTexture3D(B,0),Ae=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(je.setTexture2DArray(B,0),Ae=U.TEXTURE_2D_ARRAY):(je.setTexture2D(B,0),Ae=U.TEXTURE_2D),he.activeTexture(U.TEXTURE0),he.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),he.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),he.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let pi=he.getParameter(U.UNPACK_ROW_LENGTH),ht=he.getParameter(U.UNPACK_IMAGE_HEIGHT),gr=he.getParameter(U.UNPACK_SKIP_PIXELS),ri=he.getParameter(U.UNPACK_SKIP_ROWS),oo=he.getParameter(U.UNPACK_SKIP_IMAGES);he.pixelStorei(U.UNPACK_ROW_LENGTH,St.width),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St.height),he.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),he.pixelStorei(U.UNPACK_SKIP_ROWS,Ve),he.pixelStorei(U.UNPACK_SKIP_IMAGES,rt);let Wn=y.isDataArrayTexture||y.isData3DTexture,Dr=B.isDataArrayTexture||B.isData3DTexture;if(y.isDepthTexture){let dt=Fe.get(y),Wt=Fe.get(B),qi=Fe.get(dt.__renderTarget),vt=Fe.get(Wt.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,qi.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Qt=0;Qt<Se;Qt++)Wn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.get(y).__webglTexture,F,rt+Qt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.get(B).__webglTexture,fe,Ht+Qt)),U.blitFramebuffer(Be,Ve,Be+Ie,Ve+pe,_e,tt,_e+Ie,tt+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(F!==0||y.isRenderTargetTexture||Fe.has(y)){let dt=Fe.get(y),Wt=Fe.get(B);he.bindFramebuffer(U.READ_FRAMEBUFFER,L),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,Y);for(let qi=0;qi<Se;qi++)Wn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.__webglTexture,F,rt+qi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,F),Dr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.__webglTexture,fe,Ht+qi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,fe),F!==0?U.blitFramebuffer(Be,Ve,Be+Ie,Ve+pe,_e,tt,_e+Ie,tt+pe,U.COLOR_BUFFER_BIT,U.NEAREST):Dr?U.copyTexSubImage3D(Ae,fe,_e,tt,Ht+qi,Be,Ve,Ie,pe):U.copyTexSubImage2D(Ae,fe,_e,tt,Be,Ve,Ie,pe);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Dr?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Ae,fe,_e,tt,Ht,Ie,pe,Se,gt,ni,St.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,fe,_e,tt,Ht,St.width,St.height,Se,gt,St.data):U.texSubImage3D(Ae,fe,_e,tt,Ht,Ie,pe,Se,gt,ni,St):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,_e,tt,Ie,pe,gt,ni,St.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,_e,tt,St.width,St.height,gt,St.data):U.texSubImage2D(U.TEXTURE_2D,fe,_e,tt,Ie,pe,gt,ni,St);he.pixelStorei(U.UNPACK_ROW_LENGTH,pi),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ht),he.pixelStorei(U.UNPACK_SKIP_PIXELS,gr),he.pixelStorei(U.UNPACK_SKIP_ROWS,ri),he.pixelStorei(U.UNPACK_SKIP_IMAGES,oo),fe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(Ae),he.unbindTexture()},this.initRenderTarget=function(y){Fe.get(y).__webglFramebuffer===void 0&&je.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?je.setTextureCube(y,0):y.isData3DTexture?je.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?je.setTexture2DArray(y,0):je.setTexture2D(y,0),he.unbindTexture()},this.resetState=function(){K=0,N=0,z=null,he.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};ne();ne();var et={grass:0,forest:1,sand:2,stone:3,moss:4,cave:5,rock:6,snow:7},Ha=96,Oh=25,Ua=class{constructor(e,t){this.seed=e;this.size=t;let i=Ze(e+68,1,1)*6.28319,r=t/2*.817,a=(s,o,d,c)=>({x:Math.cos(i)*(r+s)-Math.sin(i)*o,z:Math.sin(i)*(r+s)+Math.cos(i)*o,r:d,h:c});this.peaks=[a(0,0,50,32),a(0,-35,36,21),a(6,36,38,22)],this.caves=new po(this)}seed;size;ruins=new Map;caves;peaks;mountain(e,t){let i=0,r=0,a=this.seed+60;for(let s of this.peaks){if(Math.abs(e-s.x)>s.r||Math.abs(t-s.z)>s.r)continue;let o=1-Math.hypot(e-s.x,t-s.z)/s.r;if(o<=0)continue;let d=s.h*(o*(1+.3*(1-o)*xt(a,e/13,t/13))-.1*ai(.25,0,o)*o);d>i&&(i=d),r=Math.max(r,o)}return[i,r]}ruinNear(e,t,i){return this.ruinsNear(e,t).some(r=>Math.hypot(r.x-e,r.z-t)<i)}height(e,t){if(this.caves.holds(e))return this.caves.height(e,t);let i=e+.5,r=t+.5,a=this.seed,s=2.8+Zr(a,i/85,r/85,4)*5,o=ai(.02,.45,Zr(a+1,i/210+50,r/210,3));s+=o*(13+5*xt(a+2,i/50,r/50));let d=s/2,c=Math.floor(d);s=en(s,(c+ai(.3,.7,d-c))*2,ai(-.1,.25,xt(a+3,i/60,r/60)));let l=Math.abs(xt(a+4,i/150+17.3,r/150-4.1)+.1*xt(a+5,i/38,r/38));s=en(s,-1.7,1-ai(.035,.15,l)),s=en(2,s,ai(9,30,Math.hypot(i,r)));let h=Math.hypot(i,r)/(this.size/2)+.05*xt(a+6,i/70,r/70);s=en(s,-6,ai(.82,.97,h));let[u,f]=this.mountain(i,r);if(u>0){s+=u;let p=s/5,b=Math.floor(p);s=en(s,(b+ai(.35,.85,p-b))*5,ai(-.05,.3,xt(a+61,i/22,r/22))*ai(0,.25,f))}return Math.round(s/.5)*.5}forest(e,t){return this.caves.holds(e)?0:ai(-.32,.3,Zr(this.seed+20,e/75,t/75,3))*ai(8,22,Math.hypot(e,t))}ground(e,t,i){let r=i(e,t);if(this.caves.holds(e))return r>=qn?et.rock:et.cave;if(r<=.5)return et.sand;let a=Math.max(Math.abs(i(e+1,t)-r),Math.abs(i(e-1,t)-r),Math.abs(i(e,t+1)-r),Math.abs(i(e,t-1)-r));if(r>Oh+2*xt(this.seed+62,e/7,t/7)&&a<2)return et.snow;if(a>=1.5||r>15+2*xt(this.seed+21,e/9,t/9))return et.stone;let s=this.forest(e,t)+.18*xt(this.seed+22,e/7,t/7);return s>.72?et.forest:s>.55&&Ze(this.seed+23,e>>1,t>>1)<.5?et.moss:et.grass}ruinIn(e,t){let i=e+","+t,r=this.ruins.get(i);if(r!==void 0)return r;if(r=null,e===0&&t===0?r={x:40,z:34,y:0,id:0}:Ze(this.seed+30,e,t)<.6&&(r={x:(e+.25+.5*Ze(this.seed+31,e,t))*Ha,z:(t+.25+.5*Ze(this.seed+32,e,t))*Ha,y:0,id:0}),r){r.y=this.height(Math.floor(r.x),Math.floor(r.z)),r.id=Math.floor(Ze(this.seed+33,e,t)*1e6);for(let a=1;r.y<.5&&a<=2;a++)r.x=(e+.25+.5*Ze(this.seed+31+a*100,e,t))*Ha,r.z=(t+.25+.5*Ze(this.seed+32+a*100,e,t))*Ha,r.y=this.height(Math.floor(r.x),Math.floor(r.z));r.y<.5&&(r=null)}return this.ruins.set(i,r),r}ruinsNear(e,t){let i=Math.floor(e/Ha),r=Math.floor(t/Ha),a=[];for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++){let d=this.ruinIn(i+s,r+o);d&&a.push(d)}return a}props(e,t,i){if(this.caves.holds(e*32))return this.caves.props(e,t,i);let r=[],a=this.seed,s=e*32,o=t*32,d=this.ruinsNear(s+32/2,o+32/2),c=this.caves.mouthsNear(s+32/2,o+32/2,32),l=(g,m,M)=>d.some(v=>Math.hypot(v.x-g,v.z-m)<M)||c.some(v=>Math.hypot(v.x-g,v.z-m)<4),h=(g,m,M,v,S=1)=>{if(M<s||v<o||M>=s+32||v>=o+32)return;let I=i(Math.floor(M),Math.floor(v));if(I<.25)return;let T=g+e*7919+t*104729;r.push({i:g,cx:e,cz:t,k:m,x:M,y:I,z:v,s:S*(.85+.35*Ze(a+41,T,g)),r:Ze(a+42,T,g)*6.283,v:Ze(a+43,T,g)})},u=10,f=32/u;for(let g=0;g<u;g++)for(let m=0;m<u;m++){let M=e*u+g,v=t*u+m,S=s+(g+.2+.6*Ze(a+50,M,v))*f,I=o+(m+.2+.6*Ze(a+51,M,v))*f;if(Math.hypot(S,I)<8||l(S,I,8))continue;let T=Ze(a+52,M,v),D=Ze(a+53,M,v),R=this.forest(S,I),E=i(Math.floor(S),Math.floor(I)),A=ai(5,11,E);if(E>Oh)T>.8&&h(g*u+m,D<.26?"iron":D<.42?"crystal":D<.54?"coal":"rock",S,I);else if(T<.02+.56*R*(1-.55*A)){let P=E/14+xt(a+54,S/60,I/60)*.7;h(g*u+m,P>.5?"pine":D<.28+.4*xt(a+55,S/40,I/40)?"birch":"oak",S,I)}else T>.972-.09*A&&h(g*u+m,D<.02+.09*A?"iron":D<.13+.07*A?"copper":D<.22+.06*A?"tin":D<.33+.03*A?"coal":"rock",S,I)}let p=8,b=32/p;for(let g=0;g<p;g++)for(let m=0;m<p;m++){let M=e*p+g,v=t*p+m,S=s+(g+.1+.8*Ze(a+60,M,v))*b,I=o+(m+.1+.8*Ze(a+61,M,v))*b,T=Ze(a+62,M,v),D=this.forest(S,I),R=i(Math.floor(S),Math.floor(I))>Oh?T<.1?"pebble":null:T<.07?"berry":T<.07+.09*D?"mushroom":T<.28?"branch":T<.38?"pebble":T<.55-.08*D?"reed":null;R&&!c.some(E=>Math.hypot(E.x-S,E.z-I)<2.5)&&!r.some(E=>Et[E.k].radius&&Math.hypot(E.x-S,E.z-I)<1.1)&&h(100+g*p+m,R,S,I)}for(let g of c)h(220,"cave_mouth",g.x,g.z);for(let g of d){for(let M=0;M<7;M++){let v=M/7*6.283+g.id,S=5.2;Ze(g.id,M,1)<.85&&h(200+M,"pillar",g.x+Math.cos(v)*S,g.z+Math.sin(v)*S,.55+.6*Ze(g.id,M,2))}h(210,"monolith",g.x,g.z),h(211,"cache",g.x+1.9,g.z+1.2)}return r}};var Js={carrot:{name:"carrots",grow:600,drops:[["carrot",2,4],["carrot_seed",1,2]]},wheat:{name:"wheat",grow:900,drops:[["wheat",3,5],["wheat_seed",1,2]]},berry:{name:"berries",grow:1200,drops:[["berries",4,7]],again:.5}},qh=3.4;var eu=(n,e)=>n.crop?Math.max(0,Math.min(1,(e-(n.at??0))/Js[n.crop].grow)):0,tu=(n,e)=>Math.floor(eu(n,e)*3);function nm(n,e,t){for(let i of n.piecesNear(e,t,.01))if(i.t==="soil"&&Math.floor(i.x)===Math.floor(e)&&Math.floor(i.z)===Math.floor(t))return i;return null}function rm(n,e,t,i){let r=Math.floor(t)+.5,a=Math.floor(i)+.5,s=n.chunkAt(r,a),o=n.heightAt(r,a);if(!s||Math.hypot(r-e.x,a-e.z)>qh||Math.abs(o-e.y)>1.6)return"Too far away";for(let c of n.piecesNear(r,a,2)){let l=Math.abs(c.x-r),h=Math.abs(c.z-a);if(c.t==="soil"&&l<.1&&h<.1)return"Already dug. Plant something here.";if(c.t!=="soil"&&c.t!=="satchel"&&(/^(foundation|stairs)/.test(c.t)?l<1.2&&h<1.2:!/_/.test(c.t)&&Math.hypot(l,h)<.95)&&Math.abs(c.y-o)<2)return"Something is in the way"}let d=s.ground[(Math.floor(a)-s.cz*32)*32+Math.floor(r)-s.cx*32];if(d===et.sand)return"Nothing grows in sand";if(d===et.stone||d>=et.cave)return"Too rocky to dig";for(let c of n.propsNear(r,a,2))if(Et[c.k].radius&&Math.hypot(c.x-r,c.z-a)<Et[c.k].radius+.6)return Et[c.k].name+" in the way";return null}ne();var q1=1.5,eT=12,tT=-1;function iu(n,e,t,i){let r=Math.hypot(t-e.x,i-e.z),a=n.heightAt(t,i);return e.y<-.25-.3?"Stand on the bank to fish":!n.chunkAt(t,i)||a>=-.25?"Cast into water":r>eT?"Too far to cast":a>tT||r<q1?"Too shallow here":null}ne();var Gt={wood:{name:"Wood",desc:"Sturdy timber. The start of everything.",stack:100},stone:{name:"Stone",desc:"Rough fieldstone.",stack:100},fibre:{name:"Plant fibre",desc:"Twists into decent cord.",stack:100},hide:{name:"Hide",desc:"Warm, tough, slightly smelly.",stack:50},coal:{name:"Coal",desc:"Burns hot enough to melt ore.",stack:50},copper_ore:{name:"Copper ore",desc:"Soft and bright. A furnace makes ingots of it.",stack:50},tin_ore:{name:"Tin ore",desc:"Little use alone. Melted with copper it makes bronze.",stack:50},iron_ore:{name:"Iron ore",desc:"Needs a furnace.",stack:50},copper:{name:"Copper ingot",desc:"Soft, but it beats stone. Copper picks can break tin.",stack:50},bronze:{name:"Bronze ingot",desc:"Copper and tin, harder than either. Bronze picks can break iron.",stack:50},iron:{name:"Iron ingot",desc:"Ready for the smith. An anvil works it into fine gear.",stack:50},steel:{name:"Steel ingot",desc:"From a blast furnace. An anvil works it into crude steel gear.",stack:50},berries:{name:"Berries",desc:"Sweet and sharp. Can be planted.",stack:30,food:8,crop:"berry"},mushroom:{name:"Mushroom",desc:"Probably the good kind.",stack:30,food:6},crystal:{name:"Crystal",desc:"Cold, and never quite dark. Makes a lamp that needs no fire.",stack:50},silk:{name:"Spider silk",desc:"Lighter than thread and stronger than rope.",stack:50},fang:{name:"Brood fang",desc:"As long as your forearm. Still a little sticky.",stack:10},glowcap:{name:"Glowcap",desc:"Grows in caves. Tastes of rain.",stack:30,food:9,heal:3},raw_meat:{name:"Raw meat",desc:"Better cooked.",stack:20,food:6},cooked_meat:{name:"Roast meat",desc:"Smells of woodsmoke.",stack:20,food:32,heal:5},perch:{name:"Perch",desc:"Small and bony. Better cooked.",stack:20,food:5},trout:{name:"Trout",desc:"Rises at dusk, at dawn and in the rain.",stack:20,food:8},pike:{name:"Pike",desc:"A big one, from deep water.",stack:10,food:12},cooked_fish:{name:"Grilled fish",desc:"Crisp skin, a little smoke.",stack:20,food:26,heal:5},stew:{name:"Forest stew",desc:"The best thing out here.",stack:10,food:60,heal:20},bandage:{name:"Bandage",desc:"Restores health.",stack:10,heal:35},arrow:{name:"Arrow",desc:"Ammunition for a bow.",stack:50},torch:{name:"Torch",desc:"Hold it, or wear it in the off hand.",stack:1,slot:"off",light:!0,damage:4,cooldown:.6},hammer:{name:"Builder's hammer",desc:"Hold it to build. Refunds what you take down.",stack:1,tool:"hammer",damage:4,cooldown:.6},hoe:{name:"Hoe",desc:"Click grass to dig soil, then click the soil with seeds.",stack:1,tool:"hoe",damage:5,cooldown:.4},wheat_seed:{name:"Wheat seeds",desc:"Plant in soil dug with a hoe.",stack:50,crop:"wheat"},carrot_seed:{name:"Carrot seeds",desc:"Plant in soil dug with a hoe.",stack:50,crop:"carrot"},wheat:{name:"Wheat",desc:"Three make a loaf.",stack:50},carrot:{name:"Carrot",desc:"Crunchy.",stack:30,food:12},bread:{name:"Bread",desc:"Keeps you going.",stack:20,food:38,heal:5},fish_stew:{name:"Fisher's stew",desc:"River and garden in one bowl.",stack:10,food:65,heal:30},rod:{name:"Fishing rod",desc:"Click deep water to cast, and again when the float goes under.",stack:1,tool:"rod",damage:3,cooldown:.6},stone_axe:{name:"Stone axe",desc:"Fells trees.",stack:1,tool:"axe",power:2,damage:8,cooldown:.6},stone_pick:{name:"Stone pick",desc:"Breaks rock and ore.",stack:1,tool:"pick",power:2,damage:7,cooldown:.6},spear:{name:"Wooden spear",desc:"Keeps teeth at a distance.",stack:1,damage:14,cooldown:.65},bow:{name:"Hunting bow",desc:"Hold right mouse to aim, left to loose.",stack:1,tool:"bow",damage:22,cooldown:.9},copper_axe:{name:"Copper axe",desc:"Dulls easily, but it bites deeper than stone.",stack:1,tool:"axe",power:3,damage:10,cooldown:.58},copper_pick:{name:"Copper pick",desc:"Hard enough to break tin.",stack:1,tool:"pick",power:3,damage:8,cooldown:.58},copper_sword:{name:"Copper sword",desc:"Short, bright and a little bendy.",stack:1,damage:17,cooldown:.55},bronze_axe:{name:"Bronze axe",desc:"Holds an edge.",stack:1,tool:"axe",power:3.5,damage:12,cooldown:.56},bronze_pick:{name:"Bronze pick",desc:"Hard enough to break iron.",stack:1,tool:"pick",power:3.5,damage:9,cooldown:.56},bronze_sword:{name:"Bronze sword",desc:"Broad in the blade, like a leaf.",stack:1,damage:21,cooldown:.52},iron_axe:{name:"Crude iron axe",desc:"Lumpy, but trees still fall quickly.",stack:1,tool:"axe",power:4,damage:14,cooldown:.55},iron_pick:{name:"Crude iron pick",desc:"A bit bent. Makes short work of stone.",stack:1,tool:"pick",power:4,damage:11,cooldown:.55},iron_sword:{name:"Crude iron sword",desc:"Not quite straight. Sharp enough.",stack:1,damage:26,cooldown:.5},club:{name:"Goblin club",desc:"Crude, heavy, and chewed at one end.",stack:1,damage:18,cooldown:.7},hood:{name:"Hide hood",desc:"Keeps the rain off.",stack:1,slot:"head",armor:.06},tunic:{name:"Hide tunic",desc:"Light protection.",stack:1,slot:"body",armor:.14},copper_helm:{name:"Copper cap",desc:"Thin, but it is metal.",stack:1,slot:"head",armor:.08},copper_mail:{name:"Copper mail",desc:"Small plates sewn onto hide.",stack:1,slot:"body",armor:.18},bronze_helm:{name:"Bronze helm",desc:"Turns a goblin club.",stack:1,slot:"head",armor:.11},bronze_mail:{name:"Bronze mail",desc:"Warm in the sun, heavy all day.",stack:1,slot:"body",armor:.23},iron_helm:{name:"Crude iron helm",desc:"Dented before you even wore it.",stack:1,slot:"head",armor:.14},iron_mail:{name:"Crude iron mail",desc:"Heavy, scratchy, and better than nothing.",stack:1,slot:"body",armor:.28},fine_axe:{name:"Fine iron axe",desc:"Ground sharp, and the head stays on.",stack:1,tool:"axe",power:5,damage:17,cooldown:.52},fine_pick:{name:"Fine iron pick",desc:"Straight, for once.",stack:1,tool:"pick",power:5,damage:13,cooldown:.52},fine_sword:{name:"Fine iron sword",desc:"A plain, honest blade.",stack:1,damage:31,cooldown:.48},fine_helm:{name:"Fine iron helm",desc:"All the dents hammered out.",stack:1,slot:"head",armor:.17},fine_mail:{name:"Fine iron mail",desc:"Heavy and reassuring.",stack:1,slot:"body",armor:.32},steel_axe:{name:"Crude steel axe",desc:"A rough lump of very good metal.",stack:1,tool:"axe",power:6,damage:19,cooldown:.5},steel_pick:{name:"Crude steel pick",desc:"Uneven, but nothing chips it.",stack:1,tool:"pick",power:6,damage:15,cooldown:.5},steel_sword:{name:"Crude steel sword",desc:"Hard to forge well. Harder to break.",stack:1,damage:36,cooldown:.45},steel_helm:{name:"Crude steel helm",desc:"Lopsided. Rings when struck.",stack:1,slot:"head",armor:.19},steel_mail:{name:"Crude steel mail",desc:"Rough plates that turn a blade.",stack:1,slot:"body",armor:.36},broodfang:{name:"Broodfang",desc:"A blade of steel and fang. Light, quick, and its venom keeps hurting for 5 seconds.",stack:1,damage:40,cooldown:.4,venom:{dps:2,secs:5}},shield:{name:"Round shield",desc:"Wear it in the off hand, then hold right click to block.",stack:1,slot:"off",armor:.12}},am=n=>Object.values(Gt).filter(e=>e.tool==="pick"&&e.power>=n).sort((e,t)=>e.power-t.power)[0].name.toLowerCase();function sm(n,e){let t=n.slice(0,On).filter((a,s)=>a&&s!==e).map(a=>a.id),i=t.includes("bow")?["bow"]:[];t.includes("broodfang")&&i.push("broodfang");let r=t.filter(a=>/_sword$|^spear$|^club$/.test(a)).sort((a,s)=>Gt[s].damage-Gt[a].damage)[0];return r&&i.push(r),i}var we=(n,e,t,i,r=n)=>({id:r,out:n,n:e,cost:t,at:i}),om=[we("stone_axe",1,[["wood",2],["stone",2],["fibre",1]]),we("stone_pick",1,[["wood",2],["stone",3],["fibre",1]]),we("hammer",1,[["wood",3],["stone",1]]),we("torch",1,[["wood",1],["fibre",2]]),we("spear",1,[["wood",4],["stone",1],["fibre",2]]),we("rod",1,[["wood",4],["fibre",6]]),we("hoe",1,[["wood",3],["stone",2],["fibre",1]]),we("bandage",1,[["fibre",4]]),we("cooked_meat",1,[["raw_meat",1]],"campfire"),we("cooked_fish",1,[["perch",1]],"campfire"),we("cooked_fish",2,[["trout",1]],"campfire","cooked_trout"),we("cooked_fish",3,[["pike",1]],"campfire","cooked_pike"),we("bread",1,[["wheat",3]],"campfire"),we("fish_stew",1,[["cooked_fish",1],["carrot",2],["mushroom",1]],"campfire"),we("stew",1,[["raw_meat",1],["mushroom",2],["berries",2]],"campfire"),we("bow",1,[["wood",6],["fibre",6]],"workbench"),we("arrow",6,[["wood",2],["stone",1],["fibre",1]],"workbench"),we("hood",1,[["hide",2],["fibre",2]],"workbench"),we("tunic",1,[["hide",4],["fibre",3]],"workbench"),we("shield",1,[["wood",8],["hide",1]],"workbench"),we("coal",2,[["wood",4]],"furnace"),we("copper",1,[["copper_ore",2],["coal",1]],"furnace"),we("bronze",2,[["copper",2],["tin_ore",2],["coal",1]],"furnace"),we("iron",1,[["iron_ore",2],["coal",1]],"furnace"),we("copper_axe",1,[["copper",2],["wood",3]],"workbench"),we("copper_pick",1,[["copper",2],["wood",3]],"workbench"),we("copper_sword",1,[["copper",3],["wood",1],["hide",1]],"workbench"),we("copper_helm",1,[["copper",2],["hide",1]],"workbench"),we("copper_mail",1,[["copper",4],["hide",2]],"workbench"),we("bronze_axe",1,[["bronze",3],["wood",3]],"workbench"),we("bronze_pick",1,[["bronze",3],["wood",3]],"workbench"),we("bronze_sword",1,[["bronze",4],["wood",1],["hide",1]],"workbench"),we("bronze_helm",1,[["bronze",3],["hide",1]],"workbench"),we("bronze_mail",1,[["bronze",5],["hide",2]],"workbench"),we("iron_axe",1,[["iron",3],["wood",3]],"workbench"),we("iron_pick",1,[["iron",3],["wood",3]],"workbench"),we("iron_sword",1,[["iron",4],["wood",1],["hide",1]],"workbench"),we("iron_helm",1,[["iron",3],["hide",1]],"workbench"),we("iron_mail",1,[["iron",6],["hide",2]],"workbench"),we("steel",1,[["iron",2],["coal",2]],"blast_furnace"),we("fine_axe",1,[["iron",5],["wood",3]],"anvil"),we("fine_pick",1,[["iron",5],["wood",3]],"anvil"),we("fine_sword",1,[["iron",7],["wood",1],["hide",1]],"anvil"),we("fine_helm",1,[["iron",5],["hide",1]],"anvil"),we("fine_mail",1,[["iron",10],["hide",2]],"anvil"),we("steel_axe",1,[["steel",4],["wood",3]],"anvil"),we("steel_pick",1,[["steel",4],["wood",3]],"anvil"),we("steel_sword",1,[["steel",6],["wood",1],["hide",1]],"anvil"),we("steel_helm",1,[["steel",4],["hide",1]],"anvil"),we("steel_mail",1,[["steel",8],["hide",2]],"anvil"),we("broodfang",1,[["fang",2],["steel",4],["silk",3]],"anvil")],Xn=(n,e)=>n.reduce((t,i)=>t+(i?.id===e?i.n:0),0),Fs=(n,e)=>e.every(([t,i])=>Xn(n,t)>=i);ne();var nu=.28,ru=.56,iT=22,nT=7.2,Ic=(n,e,t)=>({x:n,y:e,z:t,vy:0,grounded:!0,stamina:100,winded:!1,fall:0,dodge:0,dx:0,dz:0,web:0}),rT=7,yc=15,dm=20,aT=3.1;function sT(n,e,t,i,r=nu){let a=-1/0,s=i+ru;for(let o=Math.floor(e-r);o<=Math.floor(e+r);o++)for(let d=Math.floor(t-r);d<=Math.floor(t+r);d++){let c=n.h(o,d);c<=s&&c>a&&(a=c)}for(let o of n.piecesNear(e,t,r+.3)){let d=Il(o,e,t);if(d!==null){d<=s&&d>a&&(a=d);continue}for(let c of mn(o))c[4]<=s&&c[4]>a&&e>c[0]-r&&e<c[3]+r&&t>c[2]-r&&t<c[5]+r&&(a=c[4])}return Math.max(a,-.25-.95)}function La(n,e,t,i,r=nu){let a=i+ru;for(let s=Math.floor(e-r);s<=Math.floor(e+r);s++)for(let o=Math.floor(t-r);o<=Math.floor(t+r);o++)if(n.h(s,o)>a)return!0;for(let s of n.piecesNear(e,t,r+.3)){let o=Il(s,e,t);if(o!==null&&o>a&&s.y<i+1.5)return!0;for(let d of mn(s))if(d[4]>a&&d[1]<i+1.6&&e>d[0]-r&&e<d[3]+r&&t>d[2]-r&&t<d[5]+r)return!0}return!1}var au=n=>n.y<-.25-.8;function Ys(n,e,t,i=3.7){let{mx:r,mz:a}=t,s=Math.hypot(r,a);s>1&&(r/=s,a/=s);let o=au(e),d=s>.05;if(e.web>0&&e.web--,e.dodge>0)e.dodge--;else if(t.dodge&&d&&e.grounded&&!o&&!e.winded&&e.stamina>=dm){let g=Math.hypot(r,a);e.dodge=rT+yc,e.dx=r/g,e.dz=a/g,e.stamina-=dm}let c=e.dodge>yc;c&&(r=e.dx,a=e.dz);let l=!c&&t.sprint&&d&&!e.winded&&!t.slow&&!t.guard&&!o&&!e.web;e.stamina=Math.min(100,Math.max(0,e.stamina+(c?0:l?-11:t.guard?5:16)*ei)),e.stamina<=0?e.winded=!0:e.stamina>30&&(e.winded=!1);let h=i*(c?aT:o?.55:l?1.6:t.slow||t.guard||e.web?.5:1)*ei,u=e.x+r*h,f=e.z+a*h;for(let g of n.propsNear(u,f,2)){let m=Et[g.k].radius*g.s;if(!m||e.y>g.y+Et[g.k].occH*g.s)continue;let M=u-g.x,v=f-g.z,S=Math.hypot(M,v),I=m+nu;if(S<I){let T=S>1e-4?I/S:0;u=g.x+(T?M*T:I),f=g.z+v*T}}La(n,e.x,e.z,e.y)||!La(n,u,f,e.y)?(e.x=u,e.z=f):La(n,u,e.z,e.y)?La(n,e.x,f,e.y)||(e.z=f):e.x=u;let b=sT(n,e.x,e.z,e.y);e.fall=0,e.grounded&&t.jump&&!o&&(e.vy=nT,e.grounded=!1),e.grounded&&(e.y-b>ru?(e.grounded=!1,e.vy=0):e.y=b),e.grounded||(e.vy-=iT*ei,e.y+=e.vy*ei,e.y<=b&&e.vy<=0&&(e.fall=b<-.25-.5?0:-e.vy,e.y=b,e.vy=0,e.grounded=!0))}ne();ne();var su=new Uint16Array(wt*tn),Ac=new yr(su,tn,wt,Ca,li);Ac.minFilter=Ac.magFilter=Yt;Ac.wrapT=ma;var He={uTime:{value:0},uHorizon:{value:Ac},uEye:{value:new k},uFeet:{value:new k},uSight:{value:ti},uSightOn:{value:0},uInk:{value:new Ce(329228)},uCloud:{value:.5},uBand:{value:.17},uWet:{value:0},uWind:{value:1},uCamR:{value:new k(1,0,0)},uCamU:{value:new k(0,1,0)},uPlayerV:{value:new k},uCutY:{value:1e4},uCutFront:{value:0},uCave:{value:0},uToCam:{value:new ke(0,1)},uSky:{value:new Ce(8961023)},uAtlas:{value:null}},ou=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float bayer(vec2 p){ ivec2 q=ivec2(p)&3; int i=q.x+q.y*4;
  int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i])+.5)/16.; }`,$c=`
uniform sampler2D uHorizon; uniform vec3 uEye; uniform float uSight,uSightOn; uniform vec3 uInk;
float sight(vec3 p){
  if(uSightOn<.5) return 1.;
  vec2 d=p.xz-uEye.xz; float r=length(d);
  if(r<1.1) return 1.;
  float h=texture2D(uHorizon,vec2(r/${ti.toFixed(1)},atan(d.y,d.x)/6.2831853)).r;
  return smoothstep(-.4,.1,p.y-(uEye.y+h*r))*smoothstep(uSight,uSight*.82,r);
}`,oT={leaf:`{ float s=length(iM[0].xyz); float w=sin(uTime*1.3+wPos4.x*.35+wPos4.z*.3)*.05+sin(uTime*2.9+position.x*4.+wPos4.z)*.03;
    wPos4.xyz+=(uCamR*aCorner.x+uCamU*aCorner.y)*s+vec3(w,w*.3,w*.6)*uWind*smoothstep(.5,4.,position.y); vUv2=aUv; }`,grass:`{ vec3 base=aOff.xyz; float s=aOff.w; vec2 c=aCorner;
    float w=(sin(uTime*1.6+base.x*.5+base.z*.35)+.5*sin(uTime*3.7+base.x*1.7))*.07*uWind;
    vec2 away=base.xz-uFeet.xz; float pd=length(away); vec2 push=pd<.8?normalize(away+.001)*(.8-pd)*.5:vec2(0.);
    wPos4=vec4(base+uCamR*c.x*s+vec3(w+push.x,0.,w*.5+push.y)*c.y+vec3(0.,c.y*s*1.15,0.),1.);
    origin=base; vUv2=vec2((aCorner.x+.5+aKind)/8.,.5+aCorner.y*.5); }`},Ns=n=>`if(vVP.z>uPlayerV.z+.7){ float q=length((vVP.xy-uPlayerV.xy)*vec2(1.,.85)); if(bayer(gl_FragCoord.xy)>smoothstep(${n},q)) discard; }`,dT={leaf:`if(texture2D(uAtlas,vUv2).a<.5) discard; ${Ns(".9,2.5")}`,grass:"{ vec4 t=texture2D(uAtlas,vUv2); if(t.a<.5) discard; if(t.r+t.g+t.b<2.9) diffuseColor.rgb=t.rgb; else diffuseColor.rgb*=.86+.3*(vUv2.y-.5)*2.; }",prop:Ns(".6,1.7"),struct:`if(vW.y>uCutY) discard; if(!gl_FrontFacing) diffuseColor.rgb*=.3;      // cut walls read as solid
    if(uCutFront>.5){ vec2 q=vW.xz-uFeet.xz; if(dot(q,uToCam)>.3&&vW.y>uFeet.y+.8&&length(q)<16.) discard; }
    else ${Ns(".7,1.9")}`,terrain:`if(uCave>.5&&vW.y>uFeet.y+.45){ ${Ns(".9,2.4")} } else if(vW.y>uFeet.y+1.6){ ${Ns(".7,1.9")} }      // see yourself through a hillside
    { vec2 p=floor(vW.xz*14.)/14.; float n=vnoise(p*.33)+.5*vnoise(p*1.3);
    float tone=n<.55?.9:n<.95?1.:1.09;
    if(vSide.x<.5){ float f=h21(p*14.); diffuseColor.rgb*=tone*(f>.985?1.16:f<.02?.86:1.); }
    else { float along=floor((vW.x+vW.z)*14.)/14.; float lip=.1+.2*vnoise(vec2(along*2.6,3.))+.08*h21(vec2(along,1.));
      if(vSide.y>lip){ float y=floor(vW.y*14.)/14.; float band=vnoise(vec2(along*.9,y*3.2)); float d=vSide.y;
        vec3 rock=mix(vec3(.19,.115,.06),vec3(.21,.2,.2),smoothstep(.5,1.1,d+band*.5+vSide.x-1.));
        rock*=band<.35?.74:band<.7?1.:1.22; if(d<lip+.1) rock*=.6; diffuseColor.rgb=rock; } } }`,water:`{ float depth=vSide.y; vec2 p=floor(vW.xz*10.)/10.; float n=vnoise(p*1.1+vec2(uTime*.32,uTime*.18))+vnoise(p*1.9-vec2(uTime*.27,-uTime*.21));
    vec3 c=mix(vec3(.08,.33,.36),vec3(.02,.09,.18),smoothstep(.1,1.9,depth)); c=mix(c,uSky*.55,.32);
    if(n>1.42) c+=uSky*.3; float shore=depth+.16*sin(uTime*1.1+n*3.); if(shore<.14) c=mix(c,vec3(.75,.88,.86),.75);
    diffuseColor.rgb=c; diffuseColor.a=mix(.62,.93,smoothstep(0.,1.6,depth)); }`},cT={terrain:"float vis=sight(vW+vec3(0.,.3,0.));",water:"float vis=sight(vW+vec3(0.,.3,0.));",grass:"float vis=sight(vO+vec3(0.,.35,0.)); if(vis<.04) discard;",prop:"vec2 tw=uEye.xz-vO.xz; float vis=sight(vec3(vO.x,vW.y+.3,vO.z)+vec3(tw.x,0.,tw.y)/max(length(tw),1.)*1.1); if(vis<.04) discard;",leaf:"vec2 tw=uEye.xz-vO.xz; float vis=sight(vec3(vO.x,vW.y+.5,vO.z)+vec3(tw.x,0.,tw.y)/max(length(tw),1.)*1.3); if(vis<.04) discard;",struct:"vec2 tw=uEye.xz-vW.xz; float vis=sight(vW+vec3(tw.x,0.,tw.y)/max(length(tw),1.)*.3+vec3(0.,.25,0.)); if(vis<.04) discard;",ent:"float vis=sight(vW+vec3(0.,.8,0.)); if(vis<.3) discard;",self:"float vis=1.;",ghost:"float vis=1.;"};function cm(n,e){return n.replace("#include <common>",`#include <common>
      uniform float uTime,uWind; uniform vec3 uCamR,uCamU,uFeet; varying vec3 vW,vVP,vO;
      ${e==="leaf"?"attribute vec2 aCorner,aUv; varying vec2 vUv2;":""}
      ${e==="grass"?"attribute vec4 aOff; attribute vec2 aCorner; attribute float aKind; varying vec2 vUv2;":""}
      ${e==="terrain"||e==="water"?"attribute vec2 aSide; varying vec2 vSide;":""}`).replace("#include <project_vertex>",`mat4 iM=modelMatrix;
      #ifdef USE_INSTANCING
        iM=modelMatrix*instanceMatrix;
      #endif
      vec4 wPos4=iM*vec4(transformed,1.); vec3 origin=iM[3].xyz;
      ${oT[e]??""}
      ${e==="terrain"||e==="water"?"vSide=aSide;":""}
      vW=wPos4.xyz; vO=origin; vec4 mvPosition=viewMatrix*wPos4; vVP=mvPosition.xyz; gl_Position=projectionMatrix*mvPosition;`).replace("#include <worldpos_vertex>","vec4 worldPosition=wPos4;")}function kt(n,e={}){let t=new Ms({vertexColors:!0,...e});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,He),i.vertexShader=cm(i.vertexShader,n),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime,uCloud,uBand,uWet,uCutY,uCutFront,uCave; uniform vec3 uPlayerV,uFeet,uSky; uniform vec2 uToCam; uniform sampler2D uAtlas;
        varying vec3 vW,vVP,vO; ${n==="leaf"||n==="grass"?"varying vec2 vUv2;":""} ${n==="terrain"||n==="water"?"varying vec2 vSide;":""}
        ${ou}${$c}`).replace("#include <color_fragment>",`#include <color_fragment>
        ${dT[n]??""} ${cT[n]}`).replace("#include <opaque_fragment>",`{
        vec3 alb=max(diffuseColor.rgb,vec3(.004)), dl=reflectedLight.directDiffuse/alb; float L=max(dl.r,max(dl.g,dl.b));
        float q=uBand, b=(floor(L/q+(bayer(gl_FragCoord.xy)-.5)*.35+.5))*q; dl*=b/max(L,1e-4);
        vec2 cp=floor(vW.xz*4.)/4.; float cl=vnoise(cp*.045+uTime*.022)*.65+vnoise(cp*.11+uTime*.03)*.35;
        dl*=mix(1.,smoothstep(.36,.52,cl)*.65+.35,uCloud);
        outgoingLight=alb*(1.-uWet*.22)*dl+reflectedLight.indirectDiffuse+totalEmissiveRadiance;
        outgoingLight=mix(uInk,outgoingLight,${n==="terrain"||n==="water"?"floor(vis*5.+bayer(gl_FragCoord.xy)*.9)/5.":"vis"}); }
        ${n==="water"?"diffuseColor.a=mix(1.,diffuseColor.a,vis);":""}
        #include <opaque_fragment>
        ${n==="grass"||n==="leaf"?"gl_FragColor.a=0.;":""}`)},t.customProgramCacheKey=()=>"pix-"+n,t}function lm(){let n=new xa;return n.onBeforeCompile=e=>{Object.assign(e.uniforms,He),e.vertexShader=cm(e.vertexShader,"leaf"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uAtlas; varying vec2 vUv2;`).replace("#include <map_fragment>","if(texture2D(uAtlas,vUv2).a<.5) discard;")},n.customProgramCacheKey=()=>"pix-leaf-depth",n}function _c(){let e=document.createElement("canvas");e.width=128,e.height=32;let t=e.getContext("2d"),i=(l,h,u)=>{t.fillStyle=u,t.fillRect(l,h,1,1)},r=7,a=()=>(r=r*16807%2147483647)/2147483647,s=(l,h,u,f,p="#fff")=>{for(let b=0;b<u;b++){let g=Math.round(h+f*(b/u)**2);g>=0&&g<16&&(i(l*16+g,15-b,p),b<u*.4&&g+1<16&&i(l*16+g+1,15-b,p))}};for(let l=0;l<3;l++)for(let h=0;h<6;h++)s(l,2+h*2.2,5+a()*(l===2?10:7),(a()-.5)*7);let o=(l,h,u)=>{for(let[f,p]of[[4,8],[11,11]]){s(l,f,p,0,"#4f7d33");let b=15-p;for(let[g,m]of[[0,-1],[0,1],[-1,0],[1,0]])i(l*16+f+g,b+m,h);i(l*16+f,b,u)}};o(3,"#f7f3e4","#f2c14e"),o(4,"#7b8fe8","#e9ecff"),o(5,"#e8705a","#ffd58a"),o(6,"#f0cf52","#b5762a");for(let l=0;l<7;l++)s(7,8,10,(l-3)*3.4);let d=(l,h,u,f,p)=>{for(let b=0;b<h;b++){let g=a()*6.28,m=Math.sqrt(a())*p,M=8+Math.cos(g)*m-u/2,v=8+Math.sin(g)*m*.85-f/2;t.fillStyle="#fff",t.fillRect(l*16+Math.round(M),16+Math.max(0,Math.round(v)),u,f)}};d(0,17,3,2,6),d(1,15,2,3,6),d(2,12,2,2,6);for(let l=0;l<13;l++){let h=1+l*.52;for(let u=-h;u<=h;u++)((u+l*2)%3!==0||l<4)&&i(56+Math.round(u),17+l,"#fff")}let c=new fs(e);return c.magFilter=c.minFilter=mt,c.generateMipmaps=!1,c.colorSpace=gi,c}ne();ne();ne();function um(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),a={},s={},o=n[0].morphTargetsRelative,d=new Tt;d.morphTargetsRelative=o;let c=0;for(let l=0;l<n.length;++l){let h=n[l],u=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.morphAttributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;d.addGroup(c,p,l),c+=p}}if(t){let l=0,h=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+l);l+=n[u].attributes.position.count}d.setIndex(h)}for(let l in a){let h=hm(a[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;d.setAttribute(l,h)}for(let l in s){let h=s[l][0].length;if(h!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[l]=[];for(let u=0;u<h;++u){let f=[];for(let b=0;b<s[l].length;++b)f.push(s[l][b][u]);let p=hm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;d.morphAttributes[l].push(p)}}}return d}function hm(n){let e,t,i,r=-1,a=0;for(let c=0;c<n.length;++c){let l=n[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=l.isInterleavedBufferAttribute?Ti:l.gpuType;if(r===-1&&(r=h),r!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=l.count*t}let s=new e(a),o=new Kt(s,t,i),d=0;for(let c=0;c<n.length;++c){let l=n[c];if(l.isInterleavedBufferAttribute){let h=d/t;for(let u=0,f=l.count;u<f;u++)for(let p=0;p<t;p++){let b=l.getComponent(u,p);o.setComponent(u+h,p,b)}}else s.set(l.array,d);d+=l.count*t}return r!==void 0&&(o.gpuType=r),o}var lT=new Float64Array(1),Yx=new Int32Array(lT.buffer);var Ee=class{parts=[];add(e,t,i=0,r=0,a=0,s=0,o=0,d=0){let c=e.index?e.toNonIndexed():e;c.deleteAttribute("uv"),c.applyMatrix4(new ot().compose(new k(i,r,a),new xi().setFromEuler(new ki(s,o,d)),new k(1,1,1))),c.computeVertexNormals();let l=new Ce(t),h=new Float32Array(c.attributes.position.count*3);for(let u=0;u<h.length;u+=3)h[u]=l.r,h[u+1]=l.g,h[u+2]=l.b;return c.setAttribute("color",new Kt(h,3)),this.parts.push(c),this}box(e,t,i,r,a=0,s=0,o=0,d=0,c=0,l=0){return this.add(new Ki(e,t,i),r,a,s,o,d,c,l)}cyl(e,t,i,r,a,s=0,o=0,d=0,c=0,l=0,h=0){return this.add(new ar(e,t,i,r),a,s,o,d,c,l,h)}ball(e,t,i=0,r=0,a=0,s=1,o=1,d=1,c=1){let l=new Ds(e,c);return l.scale(s,o,d),this.add(l,t,i,r,a)}rough(e,t=1){for(let i of this.parts){let r=i.attributes.position;for(let a=0;a<r.count;a++){let s=o=>{let d=Math.sin(Math.round(r.getX(a)*50)*12.9+Math.round(r.getY(a)*50)*78.2+Math.round(r.getZ(a)*50)*37.7+t*9.1+o)*43758.5;return(d-Math.floor(d)-.5)*2*e};r.setXYZ(a,r.getX(a)+s(1),r.getY(a)+s(2),r.getZ(a)+s(3))}i.computeVertexNormals()}return this}done(){let e=um(this.parts,!1);return this.parts=[],e.computeBoundingSphere(),e}},Qn=class{constructor(e,t,i,r=!0,a,s=32){this.scene=e;this.geo=t;this.mat=i;this.shadow=r;this.depth=a;this.mesh=this.make(s)}scene;geo;mat;shadow;depth;mesh;make(e){let t=new ls(this.geo,this.mat,e);return t.frustumCulled=!1,t.castShadow=this.shadow,t.receiveShadow=!0,t.count=0,this.depth&&(t.customDepthMaterial=this.depth),this.scene.add(t),t}fill(e,t){e.length>this.mesh.instanceMatrix.count&&(this.scene.remove(this.mesh),this.mesh.dispose(),this.mesh=this.make(Math.ceil(e.length*1.5))),e.forEach((i,r)=>{this.mesh.setMatrixAt(r,i),t&&this.mesh.setColorAt(r,t[r])}),this.mesh.count=e.length,this.mesh.visible=e.length>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}};var ii=[10122055,9135936,10911312,8346937],zt=6637612,Si=[10263960,9211531,11119009,8356480],hT=[12886098,11833157,13676128],uT=[6122364,5398641,6846346];function Cc(n,e,t){for(let[i,r,a,s]of t)if(e){let o=Math.max(1,Math.round((s-r)/.42)),d=(s-r)/o;for(let c=0;c<o;c++){let l=Math.max(1,Math.round((a-i)/.62)),h=(a-i)/l,u=c%2&&l>1?h/2:0;for(let f=0;f<l+(u?1:0);f++){let p=Math.max(i,i+f*h-u),b=Math.min(a,i+(f+1)*h-u);b-p>.02&&n.box(b-p-.02,d-.02,.26+(f+c)%3*.015,Si[(f*3+c*5)%4],(p+b)/2,r+(c+.5)*d,0)}}}else{let o=Math.max(1,Math.round((a-i)/.25)),d=(a-i)/o;for(let c=0;c<o;c++)n.box(d-.015,s-r,.13+c%2*.02,ii[(c*5+Math.round(i*7+20))%4],i+(c+.5)*d,(r+s)/2,0)}}function du(n){for(let e of[-.94,.94])n.box(.13,2.5,.22,zt,e,2.5/2,0);n.box(2,.14,.22,zt,0,2.5-.07,0).box(2,.12,.22,zt,0,.06,0)}function fT(n,e){let t=new Ee,i=yl(n),r=2.5,a=i?Si:ii;switch(mi(n)){case"foundation":if(i)for(let s=0;s<3;s++)for(let o=0;o<3;o++)t.box(.65,.2,.65,a[(s*2+o*3)%4],-.667+s*.667,-.1,-.667+o*.667);else for(let s=0;s<7;s++)t.box(.275,.1,2,a[s*3%4],-.857+s*.2857,-.05,0);return t.box(1.98,3.9,1.98,i?7303534:5915177,0,-2.06,0).done();case"floor":if(i)for(let s=0;s<3;s++)for(let o=0;o<3;o++)t.box(.65,.2,.65,a[(s*2+o*3)%4],-.667+s*.667,-.1,-.667+o*.667);else{for(let s=0;s<7;s++)t.box(.275,.08,2,a[s*3%4],-.857+s*.2857,-.04,0);for(let s of[-.7,.7])t.box(2,.12,.14,zt,0,-.14,s)}return t.done();case"wall":return Cc(t,i,[[-1,0,1,r]]),i||du(t),t.done();case"window":return Cc(t,i,[[-1,0,1,1.05],[-1,1.05,-.45,1.95],[.45,1.05,1,1.95],[-1,1.95,1,r]]),i||du(t),t.box(1.02,.09,.3,zt,0,1.06,0).box(1.02,.09,.3,zt,0,1.94,0).box(.06,.85,.08,zt,0,1.5,0).done();case"doorway":Cc(t,i,[[-1,0,-.55,r],[.55,0,1,r],[-.55,2.05,.55,r]]),i||du(t),t.box(.1,2.1,.3,zt,-.55,1.05,0).box(.1,2.1,.3,zt,.55,1.05,0).box(1.2,.1,.3,zt,0,2.08,0);{let o=e?-1.45:0,d=Math.cos(o),c=Math.sin(o);for(let l=0;l<4;l++){let h=.125+l*.25;t.box(.24,2,.08,ii[(l*3+1)%4],-.5+d*h,1.02,-c*h,0,o,0)}for(let l of[.45,1.6])t.box(.96,.1,.12,4869973,-.5+d*.5,l,-c*.5,0,o,0);t.box(.08,.1,.16,14266970,-.5+d*.88,1.02,-c*.88,0,o,0)}return t.done();case"fence":if(i){Cc(t,!0,[[-1,0,1,.62]]);for(let s of[-.72,.28])t.box(.55,.38,.3,Si[1],s,.81,0)}else{for(let s of[-.92,0,.92])t.box(.13,1,.13,zt,s,.5,0);for(let s of[.4,.8])t.box(2,.12,.08,ii[0],0,s,0)}return t.done();case"stairs":for(let s=0;s<8;s++)t.box(1.9,i?r*(s+1)/8:.1,.27,a[s*3%4],0,i?r*(s+1)/16:r*(s+1)/8-.05,.875-s*.25);if(!i)for(let s of[-.9,.9])t.box(.1,.24,3.15,zt,s,r/2-.08,0,Math.atan2(r,2),0,0);return t.done();case"roof":{let s=Math.atan2(1.25,2),o=i?uT:hT;t.box(2.02,.1,2.36,zt,0,.6,0,s,0,0);for(let d=0;d<6;d++)for(let c=0;c<4;c++){let l=-.95+d*.4;t.box(.5,.09,.42,o[(d*2+c)%3],-.75+c*.5,.68+l*.625,-l,s+.09,0,0)}return t.done()}case"pillar":if(i)for(let s=0;s<6;s++)t.box(.42-s%2*.03,r/6,.42-s%2*.03,Si[s%4],0,(s+.5)*r/6,0);else t.box(.26,r,.26,zt,0,r/2,0).box(.36,.16,.36,ii[0],0,.08,0).box(.36,.16,.36,ii[0],0,r-.08,0);return t.done();case"campfire":for(let s=0;s<8;s++){let o=s*.785;t.ball(.13,Si[s%4],Math.cos(o)*.42,.07,Math.sin(o)*.42,1,.8,1,0)}for(let s=0;s<4;s++)t.cyl(.05,.06,.6,5,s%2?4863268:6966320,Math.cos(s*1.57)*.12,.2,Math.sin(s*1.57)*.12,Math.sin(s*1.57)*.7,0,Math.cos(s*1.57)*.7);return t.done();case"workbench":t.box(1.3,.12,.7,ii[2],0,.82,0);for(let s of[-.52,.52])for(let o of[-.25,.25])t.box(.12,.78,.12,zt,s,.39,o);return t.box(1.1,.06,.5,ii[1],0,.28,0).box(.36,.05,.12,12107460,.3,.91,.1,0,.5,0).box(.06,.06,.4,8084540,-.3,.91,0,0,.4,0).box(.18,.12,.1,7699845,-.2,.94,.17,0,.4,0).done();case"anvil":return t.cyl(.34,.38,.42,9,ii[2],0,.21,0).cyl(.35,.35,.05,9,4869973,0,.32,0).box(.4,.1,.3,4869456,0,.47,0).box(.22,.14,.18,5527643,0,.58,0).box(.56,.17,.3,6251623,.04,.73,0).box(.54,.02,.27,10857648,.04,.825,0).cyl(.03,.11,.3,6,6251623,-.38,.75,0,0,0,1.57).box(.1,.1,.24,8225151,.14,.89,.02,0,.5).box(.05,.05,.4,8084540,0,.87,-.02,0,1.9).done();case"furnace":return t.box(1.15,.5,1.05,Si[1],0,.25,0).box(1.02,.5,.95,Si[0],0,.75,0).box(.8,.35,.75,Si[3],0,1.15,0).box(.45,.5,.45,Si[2],0,1.5,0).box(.5,.42,.1,1774615,0,.42,.5),t.rough(.025).box(.4,.2,.06,16747056,0,.32,.54).done();case"blast_furnace":{t.box(1.4,.35,1.3,Si[1],0,.175,0).box(1.22,.6,1.12,Si[2],0,.62,0).box(1.02,.55,.94,Si[1],0,1.18,0).box(.84,.5,.78,Si[2],0,1.69,0);for(let[s,o,d,c]of[[0,.3,.8,.16],[0,-.3,.8,.16],[.32,0,.16,.5],[-.32,0,.16,.5]])t.box(d,.36,c,Si[1],s,2.1,o);return t.box(.62,.62,.12,1774615,0,.5,.55).rough(.025),t.box(1.08,.08,1,4869973,0,.95,0).box(.9,.07,.84,4869973,0,1.47,0).box(.1,.72,.1,6054504,-.35,.52,.6).box(.1,.72,.1,6054504,.35,.52,.6).box(.8,.1,.1,6054504,0,.87,.6),t.box(.52,.3,.06,16747056,0,.34,.6).box(.3,.14,.07,16765040,0,.27,.605).box(.48,.05,.36,16742948,0,2.02,0),t.box(.2,.08,.5,ii[1],.76,.62,0,0,0,.25).box(.16,.2,.42,5913386,.74,.5,0).box(.2,.08,.5,ii[1],.74,.38,0).done()}case"loot":return t.ball(.36,14275556,0,.3,0,1,.9,.95).ball(.2,12893394,.2,.18,.18).box(.2,.18,.2,12433353,0,.64,0,.1,.5).box(.27,.06,.27,10104634,0,.58,0,0,.4).box(.74,.035,.05,11182266,0,.34,.27,0,0,.5).box(.74,.035,.05,11182266,0,.34,.27,0,0,-.5).box(.07,.24,.07,16050896,.12,.7,.05,.3,0,-.5).done();case"trophy":{t.box(.8,.12,.6,ii[0],0,.06,0).box(.6,.1,.44,ii[2],0,.17,0).box(.16,.6,.16,zt,0,.5,-.06).box(.8,.8,.1,ii[1],0,1.05,-.1).box(.9,.08,.13,zt,0,1.45,-.1).box(.9,.08,.13,zt,0,.66,-.1),t.ball(.32,2169383,0,1.08,.06,1.05,.8,1,2).box(.44,.3,.26,3352890,0,1.08,.3);for(let s of[-1,1])t.box(.09,.09,.03,10104618,s*.09,1.13,.44).box(.05,.05,.03,10104618,s*.18,1.18,.43).box(.08,.26,.08,14734260,s*.12,.87,.38,.2,0,s*.1).box(.05,.13,.05,16050896,s*.11,.71,.35,-.35);return t.done()}case"chest":return t.box(.85,.42,.55,ii[0],0,.21,0).box(.9,.2,.6,ii[1],0,.53,0).box(.1,.66,.62,4869973,-.28,.32,0).box(.1,.66,.62,4869973,.28,.32,0).box(.14,.16,.06,14266970,0,.42,.31).done();case"bed":return t.box(.8,.12,1.8,9071436,0,.07,0).box(.74,.1,1.25,6126234,0,.16,.24).box(.6,.14,.32,15129796,0,.19,-.68).done();case"lamp":return t.cyl(.05,.07,1.5,6,6637612,0,.75,0).cyl(.13,.08,.2,7,4869973,0,1.52,0).done();case"crystal_lamp":return t.cyl(.2,.26,.1,8,4869973,0,.05,0).cyl(.06,.09,.4,6,6054504,0,.28,0).cyl(.2,.1,.12,8,4869973,0,.52,0).done();case"soil":t.box(.98,.1,.98,5913896,0,.01,0);for(let s of[-.32,0,.32])t.box(.2,.08,.94,7294515,s,.07,0);return t.rough(.012).done();default:return t.ball(.26,10254926,0,.2,0,1,.85,.9).box(.12,.16,.12,8348224,0,.42,0).box(.2,.05,.2,13742202,0,.38,0).done()}}function pT(n,e){let t=new Ee,i=[8368202,6986818,5934923],r=(s,o)=>Math.sin(s*12.9+o*78.2)*43758.5%1*.06;if(n==="berry"){let s=[.12,.22,.32,.36][e];if(t.ball(s,i[1],0,.08+s*.8,0,1.1,.9,1.1).ball(s*.7,i[0],s*.5,.1+s,s*.3).ball(s*.6,i[2],-s*.5,.1+s*.9,-s*.4),e===3)for(let o=0;o<9;o++){let d=o*2.4;t.box(.08,.08,.08,o%2?14168650:15223390,Math.cos(d)*.36,.22+o%4*.11,Math.sin(d)*.36)}return t.done()}let a=0;for(let s of[-.32,0,.32])for(let o of n==="wheat"?[-.36,-.12,.12,.36]:[-.3,0,.3]){a++;let d=s+r(a,1),c=o+r(a,2),l=r(a,3)*2;if(n==="wheat"){let h=[.14,.36,.62,.7][e],u=e===3?14266442:e===2?11120714:i[a%3];t.box(.045,h,.045,u,d,.1+h/2,c,l,0,l).box(.045,h*.8,.045,u,d+.07,.1+h*.4,c+.05,-l,0,-.12),e>=2&&t.box(.09,.2,.09,e===3?15780962:12566618,d,.14+h,c,l,0,l).box(.08,.17,.08,e===3?14858574:11711826,d+.11,.1+h*.85,c+.05,0,0,-.12)}else{let h=[.1,.18,.28,.34][e];for(let u of[0,1,2])t.box(.045,h,.045,i[(a+u)%3],d+Math.cos(u*2.1)*h*.25,.1+h/2,c+Math.sin(u*2.1)*h*.25,Math.sin(u*2.1)*.45,0,-Math.cos(u*2.1)*.45);e===3&&t.cyl(.075,.06,.12,6,15237423,d,.13,c)}}return t.done()}function fm(n,e){let t=new Ee,i=n?Si:ii;for(let r=0;r<8;r++){let a=1.25*(r+.5)/8;t.box(n?.24:.13,a,.24,i[r*3%4],e?-.98:.98,a/2,.875-r*.25)}return t.done()}var mT=()=>new Ee().cyl(.02,.12,.2,5,14219263,0,1.08,0).cyl(.12,.13,.42,5,8376565,0,.78,0).cyl(.02,.07,.4,5,11068671,.12,.74,.05,0,0,-.3).cyl(.02,.07,.36,5,11068671,-.11,.72,.06,.1,0,.32).done(),pm=new Map;function cu(n,e=!1){let t=n+(e?"!":""),i=pm.get(t);return i||pm.set(t,i=fT(n,e)),i}function lu(n,e=new ot){let t=Dt[n.t];return t.cls==="edge"?(e.makeRotationY(n.r===0?0:Math.PI/2),e.setPosition(n.r===0?n.x:n.x-1,n.y,n.r===0?n.z-1:n.z)):(e.makeRotationY(t.grid?-n.r*Math.PI/2:n.r),e.setPosition(n.x,n.y,n.z)),e}var Pc=class{constructor(e,t){this.scene=e;this.w=t}scene;w;pools=new Map;dirty=!0;mat=kt("struct",{side:ji,shadowSide:xn});lit=kt("struct",{emissive:4169680,emissiveIntensity:.9});fires=[];crops=[];grow(e){this.clock=e,this.crops.some(t=>tu(t.p,e)!==t.s)&&(this.dirty=!0)}clock=0;pool(e,t){let i=this.pools.get(e);return i||this.pools.set(e,i=new Qn(this.scene,t(),e==="lamp-glow"?this.lit:this.mat,e!=="lamp-glow")),i}update(){if(!this.dirty)return;this.dirty=!1,this.fires=[],this.crops=[];let e=new Map,t=new Map,i=(a,s,o)=>{let d=e.get(a);d||(e.set(a,d=[]),t.set(a,o)),d.push(s)},r=new Set;for(let a of this.w.chunks.values())for(let s of a.pieces.values())mi(s.t)==="roof"&&r.add([s.x,s.y,s.z,s.r].join());for(let a of this.w.chunks.values())for(let s of a.pieces.values()){let o=lu(s);if(i(s.t+(s.open?"!":""),o,()=>cu(s.t,s.open)),s.crop){let d=s.crop,c=tu(s,this.clock);this.crops.push({p:s,s:c}),i(`crop-${d}-${c}`,o,()=>pT(d,c))}if(s.t==="crystal_lamp"&&i("lamp-glow",o,mT),Dt[s.t].light&&this.fires.push(s),mi(s.t)==="roof"){let[d,c]=[[1,0],[0,1],[-1,0],[0,-1]][s.r],l=yl(s.t);r.has([s.x-d*2,s.y,s.z-c*2,s.r].join())||i("gl"+l,o,()=>fm(l,!0)),r.has([s.x+d*2,s.y,s.z+c*2,s.r].join())||i("gr"+l,o,()=>fm(l,!1))}}for(let[a,s]of e)this.pool(a,t.get(a)).fill(s);for(let[a,s]of this.pools)e.has(a)||s.fill([])}};ne();var Rt="#8f6a42",it="#6b4c2e",Ui="#a2a5a1",uu="#c9d4de",gT="#8e9ba8",_n="#a87f50",kc="#7f5c38",DT="#c4a052",Zn="#747572",jn="#575755",Ur="#8f5a3c",Lr="#9aa1a6",wr="#c3cacf",Kn="#cf7340",hu="#93492a",Jr="#f2a878",Vs="#5fae93",$n="#bd9440",hr="#80602a",wa="#ecd080",hn="#9fb9d3",un="#6b84a0",Fr="#dcecfa",Bc=(n,e,t,i,r=5)=>n.d(7,8,r,e,i).d(7,9.5,r-1,t,i-1.8).l(12,8,14,5,e,2).l(12,8,14,11,e,2).r(7-r+2,7,1,1,"#1c1618"),bT={wood:n=>n.l(3,11,12,6,Rt,3).l(3,8,12,11,it,3).d(12,6,1.6,"#d9b27c").d(12,11,1.6,"#d9b27c"),stone:n=>n.d(7,9,4.5,Ui,3.6).d(11,11,2.6,"#858985").r(5,7,3,1,"#c5c8c3"),fibre:n=>n.l(5,13,3,4,"#9aa84f").l(7,13,7,2,"#b9bd62").l(9,13,11,3,"#9aa84f").l(8,13,13,6,"#c9c870").r(5,9,6,2,kc),hide:n=>n.d(8,8,4.6,_n,5).r(3,4,2,2,_n).r(11,4,2,2,_n).r(3,11,2,2,_n).r(11,11,2,2,_n).d(8,8,2,"#c49a68"),coal:n=>n.d(7,9,4,"#34343d").d(11,11,2.4,"#26262e").r(5,7,2,1,"#6b6b7a").r(8,9,1,1,"#6b6b7a"),iron_ore:n=>n.d(8,9,4.8,"#7a7574",4).r(5,7,2,2,"#96432f").r(9,9,2,2,"#96432f").r(8,5,1,1,"#c0705a").r(6,11,2,1,"#96432f"),copper_ore:n=>n.d(8,9,4.8,"#7d7a70",4).r(5,7,3,2,"#e07f3c").r(9,9,3,2,"#e07f3c").r(8,5,2,1,Jr).r(6,11,2,1,Vs).r(10,7,1,1,Vs),tin_ore:n=>n.d(8,9,4.8,"#5f646c",4).r(5,6,1,3,"#d3dadd").r(9,9,1,3,"#d3dadd").r(8,5,2,1,"#ffffff").r(6,10,2,2,"#d3dadd").r(11,7,1,2,"#f4f7f6"),copper:n=>n.r(3,8,10,4,hu).r(4,6,8,3,Kn).r(5,6,5,1,Jr),bronze:n=>n.r(3,8,10,4,hr).r(4,6,8,3,$n).r(5,6,5,1,wa),iron:n=>n.r(3,8,10,4,"#6f767b").r(4,6,8,3,Lr).r(5,6,5,1,wr),berries:n=>n.d(6,10,2.4,"#d8324a").d(10,9,2.4,"#c2264a").d(8,12,2,"#e84a5e").l(8,7,9,3,"#5a8f4b").r(9,3,3,2,"#6ea043"),mushroom:n=>n.r(6,8,4,5,"#eee3cf").d(8,6,4.8,"#c9583f",3).r(5,5,2,1,"#f3d9c7").r(9,4,2,1,"#f3d9c7"),raw_meat:n=>n.d(7,8,4.2,"#cf5f5b",3.6).d(6,8,1.6,"#eda39a").l(10,10,13,13,"#f1e8d6",2),cooked_meat:n=>n.d(7,8,4.2,"#8f5532",3.6).r(4,6,4,1,"#c98a55").l(10,10,13,13,"#f1e8d6",2),stew:n=>n.d(8,9,5,"#6b4c2e",3.6).d(8,7,4.4,"#c9783d",1.6).r(6,6,2,1,"#d8324a").r(9,7,2,1,"#6ea043").l(6,3,7,1,"#dfe6ea").l(9,4,10,2,"#dfe6ea"),bandage:n=>n.d(7,8,4,"#efe7d3").d(7,8,1.4,"#cbbd9d").r(9,10,5,3,"#efe7d3").r(10,11,2,1,"#d8324a"),arrow:n=>n.l(3,13,11,5,Rt,1).l(11,5,13,3,uu,2).l(3,11,4,13,"#f0ead8").l(2,12,5,13,"#d8324a"),torch:n=>n.l(6,14,8,7,Rt,2).d(9,5,2.6,"#f08a2c").d(9,4,1.3,"#ffe08a").r(9,1,1,2,"#f0b23c"),hammer:n=>n.l(4,13,9,7,Rt,2).l(7,3,13,8,"#7d817f",4).l(8,3,12,6,"#a9ada9",1),stone_axe:n=>n.l(4,14,10,4,Rt,2).d(11,5,2.8,Ui).r(12,4,2,4,"#c5c8c3"),stone_pick:n=>n.l(4,14,10,5,Rt,2).l(5,3,9,3,Ui,2).l(9,3,13,8,Ui,2),spear:n=>n.l(2,14,11,5,Rt,1).l(3,14,11,6,it,1).l(11,5,13,2,Ui,2),bow:n=>n.l(5,2,11,5,Rt,2).l(11,5,11,10,Rt,2).l(11,10,5,14,Rt,2).l(5,2,5,14,"#efe7d3",1),iron_axe:n=>n.l(4,14,10,4,it,2).d(11,5,2.9,Zn).r(13,3,1,4,"#8b8c88").r(10,4,1,2,Ur).r(12,7,1,1,jn),iron_pick:n=>n.l(4,14,10,5,it,2).l(5,4,9,3,Zn,2).l(9,3,13,8,Zn,2).r(5,4,1,1,Ur).r(12,6,1,1,Ur).r(9,4,1,1,jn),iron_sword:n=>n.l(5,11,9,7,Zn,2).l(9,6,13,3,Zn,2).r(8,7,1,1,"#8b8c88").r(11,4,1,1,"#8b8c88").r(9,7,1,1,Ur).r(12,4,1,1,jn).l(4,9,7,12,jn,1).l(2,14,4,12,it,2),copper_axe:n=>n.l(4,14,10,4,Rt,2).d(11,5,2.7,Kn).r(13,4,1,3,Jr).r(10,6,1,1,Vs),copper_pick:n=>n.l(4,14,10,5,Rt,2).l(5,3,9,3,Kn,2).l(9,3,13,8,Kn,2).r(5,3,3,1,Jr).r(12,6,1,1,Vs),copper_sword:n=>n.l(5,11,12,4,Kn,2).l(7,9,12,4,Jr,1).l(4,9,7,12,hu,1).l(2,14,4,12,Rt,2),copper_helm:n=>n.d(8,8,5,Kn,4.4).r(3,10,10,2,hu).r(5,5,3,1,Jr).r(10,7,1,2,Vs),copper_mail:n=>n.r(5,3,6,11,kc).r(2,3,3,3,_n).r(11,3,3,3,_n).r(5,5,2,2,Kn).r(8,5,2,2,Jr).r(6,8,2,2,Kn).r(9,8,2,2,Kn).r(5,12,6,1,it),bronze_axe:n=>n.l(4,14,10,3,it,2).r(9,4,3,3,hr).r(11,3,2,5,$n).r(13,1,2,9,wa),bronze_pick:n=>n.l(4,14,10,5,it,2).l(4,4,9,3,$n,2).l(9,3,13,9,$n,2).r(4,3,4,1,wa),bronze_sword:n=>n.l(5,11,8,8,$n,2).l(9,7,12,4,$n,3).l(7,9,13,3,wa,1).l(3,9,7,13,hr,2).l(2,14,4,12,it,2),bronze_helm:n=>n.d(8,7,5,$n,5).r(3,9,10,2,hr).r(3,11,2,2,$n).r(11,11,2,2,$n).r(7,2,2,7,wa),bronze_mail:n=>n.r(5,3,6,11,$n).r(2,3,3,3,hr).r(11,3,3,3,hr).r(6,5,4,1,wa).r(6,7,4,1,hr).r(6,9,4,1,hr).r(5,12,6,1,it),steel:n=>n.r(3,8,10,4,un).r(4,6,8,3,hn).r(5,6,5,1,Fr).r(3,11,10,1,"#4f6680"),fine_axe:n=>n.l(4,14,10,4,it,2).d(11,5,3,Lr).r(13,3,1,5,wr),fine_pick:n=>n.l(4,14,10,5,it,2).l(4,3,9,3,Lr,2).l(9,3,13,9,Lr,2).r(4,3,4,1,wr),fine_sword:n=>n.l(5,11,13,3,Lr,2).l(6,10,13,3,wr,1).l(3,9,7,13,"#6f767b",1).l(2,14,4,12,it,2),fine_helm:n=>n.d(8,7,5,Lr,5).r(3,8,10,4,"#6f767b").r(5,8,2,2,"#2a2a33").r(9,8,2,2,"#2a2a33").r(7,3,2,9,wr),fine_mail:n=>n.r(5,3,6,11,Lr).r(2,3,3,4,wr).r(11,3,3,4,wr).r(6,6,4,1,"#6f767b").r(6,8,4,1,"#6f767b").r(6,10,4,1,"#6f767b").r(5,12,6,1,it),steel_axe:n=>n.l(4,14,10,4,it,2).d(11,5,3.4,hn).r(13,2,2,5,Fr).r(10,5,1,2,un).r(12,8,1,1,un),steel_pick:n=>n.l(4,14,10,5,it,2).l(4,4,9,3,hn,3).l(9,3,13,9,hn,2).r(4,3,3,1,Fr).r(9,5,1,1,un).r(12,7,1,1,un),steel_sword:n=>n.l(5,11,9,7,hn,3).l(9,7,13,3,hn,2).l(7,9,13,3,Fr,1).r(9,8,1,1,un).l(3,9,7,13,un,2).l(2,14,4,12,it,2),steel_helm:n=>n.d(8,7,5,hn,4.8).r(2,9,12,2,un).r(5,9,2,2,"#2a2a33").r(9,9,2,2,"#2a2a33").r(7,4,2,8,Fr).r(11,11,2,2,hn).r(5,5,1,1,un),steel_mail:n=>n.r(5,3,6,11,"#4e3a2b").r(2,3,3,4,hn).r(11,4,3,3,un).r(5,4,6,4,hn).r(6,9,5,2,un).r(7,4,1,6,Fr).r(5,12,6,1,it),silk:n=>n.d(8,8,4.4,"#e9e6f0",5).l(4,6,12,9,"#bdb7c9",1).l(4,9,12,5,"#bdb7c9",1).l(5,12,11,10,"#bdb7c9",1).l(11,12,14,14,"#e9e6f0",1),fang:n=>n.r(4,2,5,4,"#4d4258").l(6,6,7,9,"#e0d3b4",4).l(7,9,10,12,"#e0d3b4",3).l(10,12,12,14,"#fff8e4",1).r(6,6,1,4,"#fff8e4"),broodfang:n=>n.l(5,11,8,8,hn,3).l(8,8,11,5,"#e0d3b4",3).l(11,5,12,2,"#fff8e4",2).l(6,9,10,5,Fr,1).l(3,9,7,13,"#4d4258",2).l(2,14,4,12,"#e9e6f0",2).r(2,14,1,1,"#8a3f3a"),club:n=>n.l(3,14,8,8,it,2).l(8,8,12,4,Rt,5).r(9,3,1,1,Ui).r(13,5,1,1,Ui).r(11,8,1,1,Ui),rod:n=>n.l(2,14,12,3,Rt,1).l(2,13,6,9,it,2).l(12,3,13,9,"#efe7d3",1).d(13,11,1.2,"#d8324a").d(5,11,1,gT),hoe:n=>n.l(4,14,11,4,Rt,2).l(6,3,11,3,Ui,2).r(5,3,2,4,"#c5c8c3"),wheat_seed:n=>n.d(5,9,1.4,"#d9b75a",2).d(9,7,1.4,"#c49a3e",2).d(11,11,1.4,"#d9b75a",2).d(7,12,1.2,"#c49a3e",1.6),carrot_seed:n=>n.d(5,8,1.3,"#8a6a3c").d(9,6,1.3,"#a58049").d(11,10,1.3,"#8a6a3c").d(7,12,1.3,"#a58049"),wheat:n=>n.l(7,14,4,5,"#c49a3e").l(8,14,8,4,"#d9b75a").l(9,14,12,5,"#c49a3e").d(4,4,1.4,"#e8c96a",2.4).d(8,3,1.4,"#e8c96a",2.4).d(12,4,1.4,"#e8c96a",2.4).r(6,10,5,1,it),carrot:n=>n.l(4,13,10,6,"#e07b2c",3).l(3,14,4,13,"#e07b2c").r(8,8,2,1,"#f5a45a").l(10,5,12,1,"#5a8f4b",2).l(11,5,14,4,"#6ea043",2),bread:n=>n.d(8,9,5.6,"#b9763a",3.6).d(8,8,4.6,"#d99a5a",2.4).l(5,7,6,9,"#8f5532").l(8,6,9,9,"#8f5532").l(11,7,12,9,"#8f5532"),fish_stew:n=>n.d(8,9,5,"#6b4c2e",3.6).d(8,7,4.4,"#d9b27c",1.6).r(5,6,3,1,"#8e9ba8").r(9,7,2,1,"#e07b2c").r(10,6,1,1,"#6ea043").l(6,3,7,1,"#dfe6ea").l(9,4,10,2,"#dfe6ea"),perch:n=>Bc(n,"#8a9a4e","#d8a04a",3),trout:n=>Bc(n,"#a98f86","#e08a7a",3.4).r(6,7,1,1,"#5a4a4a").r(9,6,1,1,"#5a4a4a"),pike:n=>Bc(n,"#5f7d55","#c9cf9a",2.8,6).r(5,7,1,1,"#c9cf9a").r(8,6,1,1,"#c9cf9a").r(10,7,1,1,"#c9cf9a"),cooked_fish:n=>Bc(n,"#a8673a","#d99a5a",3.2).l(6,6,7,10,"#6b3d22").l(9,6,10,9,"#6b3d22"),crystal:n=>n.l(8,13,8,3,"#7fd0f5",3).l(5,13,3,7,"#4f9fd0",2).l(11,13,13,6,"#4f9fd0",2).r(8,3,1,8,"#e2f8ff"),glowcap:n=>n.r(5,9,2,5,"#cfe0d6").r(10,10,2,4,"#cfe0d6").d(6,7,4,"#3fc9a0",2.6).d(11,9,2.6,"#2fa88a",1.8).r(5,6,2,1,"#c8ffe6").r(10,8,1,1,"#c8ffe6"),hood:n=>n.d(8,8,5,_n,5.4).d(8,10,3,"#3a2a20",3.4),tunic:n=>n.r(5,3,6,11,_n).r(2,4,3,5,kc).r(11,4,3,5,kc).r(5,9,6,1,it).r(6,3,4,1,"#e6dcc4"),iron_helm:n=>n.d(8,8,5,Zn,4.6).r(2,10,12,2,jn).r(3,12,9,1,jn).r(9,6,3,3,"#8b8c88").r(5,5,2,1,Ur).r(4,8,1,2,Ur),iron_mail:n=>n.r(5,3,6,11,"#6b4f38").r(2,3,3,4,jn).r(11,4,3,3,"#5a3f2b").r(5,5,3,3,Zn).r(8,4,3,3,"#8b8c88").r(6,9,4,2,jn).r(5,7,1,1,Ur).r(5,12,6,1,it),shield:n=>n.d(8,8,5.6,Rt).d(8,8,4.4,"#a87f50").d(8,8,1.7,uu).r(7,3,1,3,it).r(7,11,1,3,it)},fu={foundation:(n,e,t)=>n.r(2,7,12,3,e).r(2,10,12,4,t).r(6,7,1,3,t).r(10,7,1,3,t),floor:(n,e,t)=>n.r(2,7,12,3,e).r(6,7,1,3,t).r(10,7,1,3,t),wall:(n,e,t)=>n.r(3,2,10,12,e).r(6,3,1,10,t).r(9,3,1,10,t).r(3,2,10,1,t),window:(n,e,t)=>n.r(3,2,10,12,e).r(5,5,6,5,"#7fc3e8").r(8,5,1,5,t).r(3,2,10,1,t),doorway:(n,e,t)=>n.r(3,2,10,12,e).r(5,5,6,9,it).r(9,9,1,1,"#d9b25a").r(3,2,10,1,t),fence:(n,e,t)=>n.r(2,7,12,2,e).r(2,11,12,1,e).r(3,5,2,9,t).r(11,5,2,9,t),stairs:(n,e,t)=>{for(let i=0;i<4;i++)n.r(2+i*3,11-i*3,12-i*3,3,i%2?t:e)},roof:(n,e)=>{let t=e===Rt?DT:"#5d6b7c";for(let i=0;i<6;i++)n.r(7-i,3+i*2,2+i*2,2,i%2?t:e===Rt?"#a8863c":"#4c5868")},pillar:(n,e,t)=>n.r(6,2,4,12,e).r(5,2,6,2,t).r(5,12,6,2,t),campfire:n=>n.l(4,13,12,11,Rt,2).l(4,11,12,13,it,2).d(8,8,2.8,"#f08a2c",3.6).d(8,9,1.4,"#ffe08a",2),workbench:n=>n.r(2,6,12,2,Rt).r(3,8,2,6,it).r(11,8,2,6,it).l(5,5,9,3,uu),furnace:n=>n.r(3,5,10,9,Ui).r(6,2,4,3,"#7f8280").r(6,9,4,4,"#241a1c").r(7,11,2,2,"#ff8a30"),blast_furnace:n=>n.r(2,9,12,6,Ui).r(3,5,10,4,"#7f8280").r(4,2,8,3,Ui).r(5,1,6,1,"#ff8a30").r(3,8,10,1,"#4a4f55").r(4,4,8,1,"#4a4f55").r(5,10,6,5,"#241a1c").r(6,12,4,3,"#ff8a30").r(7,13,2,2,"#ffd070"),anvil:n=>n.r(4,11,8,3,it).r(6,8,4,3,jn).r(4,5,9,3,Zn).r(1,5,3,2,Zn).r(4,5,9,1,"#a9adac"),chest:n=>n.r(2,5,12,8,Rt).r(2,8,12,1,it).r(7,7,2,3,"#d9b25a").r(4,5,1,8,"#4a4f55").r(11,5,1,8,"#4a4f55"),trophy:n=>n.r(3,1,10,10,Rt).r(3,1,10,1,it).r(3,10,10,1,it).r(7,11,2,3,it).r(4,14,8,1,Rt).d(8,6,3.4,"#33293a",3).r(6,5,1,1,"#ff5a3c").r(9,5,1,1,"#ff5a3c").r(6,8,1,3,"#f4ead0").r(9,8,1,3,"#f4ead0"),crystal_lamp:n=>n.r(5,12,6,2,"#4a4f55").r(7,10,2,2,"#4a4f55").l(8,10,8,3,"#7fd0f5",3).l(5,9,5,6,"#4f9fd0",2).r(8,3,1,6,"#e2f8ff"),soil:n=>n.r(2,6,12,8,"#6b4a30").r(2,8,12,1,"#4e3524").r(2,11,12,1,"#4e3524"),bed:n=>n.r(2,8,12,5,"#5d7a9a").r(2,7,4,4,"#e6dcc4").r(2,13,12,1,it),lamp:n=>n.r(7,7,2,7,it).r(6,6,4,2,"#4a4f55").d(8,4,2,"#f08a2c").d(8,4,1,"#ffe08a"),loot:n=>n.d(8,10,5,"#d9d3e4",4.4).r(6,4,4,3,"#bdb7c9").r(5,6,6,1,"#8a3f3a").l(4,9,12,12,"#bdb7c9",1).l(4,12,12,9,"#bdb7c9",1),satchel:n=>n.d(8,10,4.4,_n)};function Hc(n){let e=document.createElement("canvas");e.width=e.height=16;let t=e.getContext("2d"),i={r(o,d,c,l,h){return t.fillStyle=h,t.fillRect(o,d,c,l),i},d(o,d,c,l,h=c){t.fillStyle=l;for(let u=0;u<16;u++)for(let f=0;f<16;f++)((f-o)/(c+.2))**2+((u-d)/(h+.2))**2<=1&&t.fillRect(f,u,1,1);return i},l(o,d,c,l,h,u=1){t.fillStyle=h;let f=Math.max(Math.abs(c-o),Math.abs(l-d));for(let p=0;p<=f;p++)t.fillRect(Math.round(o+(c-o)*p/f)-(u>>1),Math.round(d+(l-d)*p/f)-(u>>1),u,u);return i}};n(i);let r=t.getImageData(0,0,16,16),a=r.data.slice(),s=(o,d)=>o>=0&&d>=0&&o<16&&d<16&&a[(d*16+o)*4+3]>0;for(let o=0;o<16;o++)for(let d=0;d<16;d++){let c=(o*16+d)*4;if(s(d,o)){let l=!s(d,o+1)||!s(d+1,o)?.76:!s(d,o-1)||!s(d-1,o)?1.16:1;for(let h=0;h<3;h++)r.data[c+h]=Math.min(255,a[c+h]*l)}else(s(d-1,o)||s(d+1,o)||s(d,o-1)||s(d,o+1))&&r.data.set([28,20,26,255],c)}return t.putImageData(r,0,0),e.toDataURL()}var fn={};for(let[n,e]of Object.entries(bT))fn[n]=Hc(e);for(let n of br)fn[n+"_wood"]=Hc(e=>fu[n](e,Rt,it)),fn[n+"_stone"]=Hc(e=>fu[n](e,Ui,"#7a7e7b"));for(let n of[...uo,"satchel","loot","soil"])fn[n]=Hc(e=>fu[n](e,Rt,it));ne();var ye=n=>document.getElementById(n);function oe(n,e={},...t){let i=Object.assign(document.createElement(n),e);return i.append(...t),i}var Cn=document.body.classList.contains("solo"),mm=n=>{Cn=n,document.body.classList.toggle("solo",n)},Li={code:"",link:"",state:""},Ii={sfx:.8,music:.6,amb:.7,voice:1,openMic:!1,tilt:!0,minimap:!0,...JSON.parse(ve.getItem("settings")??"{}")},Uc=class{constructor(e,t,i,r,a){this.send=e;this.stations=t;this.sound=i;this.changed=r;this.micToggle=a;addEventListener("pointermove",s=>{this.drag&&(this.drag.ghost.style.left=s.clientX-20+"px",this.drag.ghost.style.top=s.clientY-20+"px"),this.tip(s)}),addEventListener("pointerup",s=>this.dropAt(s)),ye("rise").onclick=()=>e({t:"respawn"})}send;stations;sound;changed;micToggle;inv=[];eq={head:null,body:null,off:null};sel=0;box=null;people=new Map;reports=[];drag=null;get open(){return!ye("pack").hidden||!ye("menu").hidden||!ye("people").hidden||!ye("map").hidden}get packOpen(){return!ye("pack").hidden}closeAll(){this.box&&this.send({t:"close"}),this.box=null;for(let e of["pack","menu","people","map"])ye(e).hidden=!0;ye("tip").hidden=!0}toggle(e){let t=ye(e).hidden;this.closeAll(),t&&(ye(e).hidden=!1,this.sound("ui"),e==="pack"?this.pack():e==="menu"?this.menu():e==="people"&&this.folk())}slot(e,t,i,r){let a=oe("button",{className:"slot"+(e==="inv"&&t===this.sel?" sel":""),type:"button"});return a.dataset.c=e,a.dataset.i=String(t),a.setAttribute("aria-label",i?`${Gt[i.id].name}, ${i.n}`:"Empty slot"),r&&a.append(oe("em",{textContent:r})),i&&(a.dataset.item=i.id,a.append(oe("img",{src:fn[i.id],alt:"",draggable:!1})),i.n>1&&a.append(oe("span",{textContent:String(i.n)}))),a.onpointerdown=s=>{if(i){if(s.preventDefault(),s.shiftKey){this.send({t:"quick",a:e,i:t});return}a.classList.add("lift"),this.drag={c:e,i:t,half:s.button===2,x:s.clientX,y:s.clientY,ghost:oe("img",{id:"ghost",src:fn[i.id],alt:""})},this.drag.ghost.style.left=s.clientX-20+"px",this.drag.ghost.style.top=s.clientY-20+"px",document.body.append(this.drag.ghost)}},a.oncontextmenu=s=>s.preventDefault(),a}slotsOf(e){return e==="inv"?this.inv:e==="box"?this.box?.slots??[]:xl.map(t=>this.eq[t])}dropAt(e){let t=this.drag;if(!t)return;this.drag=null,t.ghost.remove(),document.querySelector(".lift")?.classList.remove("lift");let i=this.slotsOf(t.c)[t.i],r=e.target.closest?.(".slot[data-c]");if(i){if(r&&r.dataset.c===t.c&&Number(r.dataset.i)===t.i){t.c==="inv"&&!this.packOpen&&t.i<On?this.select(t.i):t.half&&t.c==="inv"&&(Gt[i.id].food||Gt[i.id].heal)&&this.send({t:"eat",i:t.i});return}r?(this.send({t:"move",a:t.c,i:t.i,b:r.dataset.c,j:Number(r.dataset.i),n:t.half?Math.ceil(i.n/2):void 0}),this.sound("ui")):!e.target.closest?.(".panel, #hud button")&&t.c!=="box"&&this.packOpen&&this.send({t:"drop",a:t.c,i:t.i})}}tip(e){let t=e.target.closest?.("[data-item],[data-tip]"),i=ye("tip");if(!t||this.drag){i.hidden=!0;return}if(t.dataset.tip)i.textContent=t.dataset.tip;else{let r=Gt[t.dataset.item],a=[];r.damage&&a.push(`${r.damage} damage`),r.armor&&a.push(`${Math.round(r.armor*100)}% protection`),r.food&&a.push(`+${r.food} hunger`),r.heal&&a.push(`+${r.heal} health`),i.replaceChildren(oe("b",{textContent:r.name}),oe("div",{textContent:r.desc}),oe("div",{textContent:a.join(", ")}))}i.hidden=!1,i.style.left=Math.min(innerWidth-260,e.clientX+16)+"px",i.style.top=Math.min(innerHeight-90,e.clientY+16)+"px"}select(e){this.sel=e,this.send({t:"sel",i:e}),this.hotbar(),this.changed()}setInv(e,t){this.inv=e,this.eq=t,this.refresh(),this.changed()}refresh(){this.hotbar(),this.packOpen&&this.pack()}hotbar(){ye("hotbar").replaceChildren(...this.inv.slice(0,On).map((e,t)=>this.slot("inv",t,e,String(t+1))))}pack(){let e=document.querySelector(".craft")?.scrollTop??0,t=this.stations(),i=oe("div");this.box?i.append(oe("h2",{textContent:this.box.name}),oe("div",{className:"grid"},...this.box.slots.map((d,c)=>this.slot("box",c,d))),oe("h3",{textContent:"Your pack"})):i.append(oe("h2",{textContent:"Pack"})),i.append(oe("div",{className:"grid"},...this.inv.slice(On).map((d,c)=>this.slot("inv",c+On,d))),oe("h3",{textContent:"Belt"}),oe("div",{className:"grid"},...this.inv.slice(0,On).map((d,c)=>this.slot("inv",c,d,String(c+1)))));let r=oe("div",{className:"grid"});xl.forEach((d,c)=>{let l=this.slot("eq",c,this.eq[d]);this.eq[d]||l.append(oe("em",{textContent:{head:"Head",body:"Body",off:"Off"}[d]})),r.append(l)}),i.append(oe("h3",{textContent:"Worn"}),r,oe("h3",{textContent:"Shift-click moves quickly. Right-drag splits. Right-click eats. Drag out to drop."}));let a=[...this.inv,...Object.values(this.eq)],s=oe("div",{className:"craft"}),o=d=>Fs(a,d.cost)?0:1;this.nearKey=[...t].sort().join();for(let d of om.filter(c=>!c.at||t.has(c.at)).sort((c,l)=>o(c)-o(l))){let c=oe("button",{type:"button",disabled:!Fs(a,d.cost),onclick:()=>this.send({t:"craft",id:d.id})},oe("img",{src:fn[d.out],alt:""})),l=oe("small");d.cost.forEach(([h,u],f)=>{let p=Xn(a,h);l.append(f?", ":"",oe("span",{className:p>=u?"yes":"no",textContent:`${Math.min(p,999)}/${u} ${Gt[h].name.toLowerCase()}`}))}),c.append(oe("div",{},Gt[d.out].name+(d.n>1?` x${d.n}`:""),l)),c.dataset.item=d.out,c.dataset.recipe=d.id,s.append(c)}ye("pack").replaceChildren(oe("div",{className:"cols"},i,oe("div",{},oe("h2",{textContent:"Craft"}),s))),s.scrollTop=e}nearKey="";moved(){this.packOpen&&[...this.stations()].sort().join()!==this.nearKey&&this.pack()}onSettings=()=>{};renew(){let e=document.getElementById("partystate");e&&(e.textContent=Li.state),ye("people").hidden||this.folk()}invite(){let e=oe("button",{type:"button",textContent:"Copy invite link",onclick:()=>navigator.clipboard.writeText(Li.link).then(()=>{e.textContent="Copied"},()=>{e.textContent="Copying was blocked. Read out the code instead"})});return oe("div",{id:"invite"},oe("h2",{textContent:"Play with friends"}),oe("p",{},"Your code is ",oe("b",{textContent:Li.code})),e,oe("p",{id:"partystate",textContent:Li.state}),oe("p",{textContent:"Keep this window open: the world runs here, and closes when you leave."}))}menu(){let e=(a,s)=>oe("label",{},s,oe("input",{type:"range",min:"0",max:"1",step:"0.05",value:String(Ii[a]),oninput:o=>{Ii[a]=Number(o.target.value),this.saveSettings()}})),t=(a,s)=>oe("label",{},s,oe("input",{type:"checkbox",checked:Ii[a],onchange:o=>{Ii[a]=o.target.checked,this.saveSettings()}})),i=[["WASD","Walk"],["Shift / Space","Sprint / jump"],["Double-tap WASD","Dodge that way, or tap two keys for a diagonal. Blows miss you while you roll. Keep holding to come out sprinting"],["Left click","Gather, open chests, chop, mine, strike, eat, build"],["Right click","Or Control-click. Open or close a door. Bow: start or stop aiming. Shield in the off hand: hold to block, letting go drops it. With the hammer: dismantle (Shift for doors)"],["Arrows / Q / F","Turn and tilt the camera"],["Wheel","Zoom"],["E","Pack and crafting"],["M","Map"],...Cn?[]:[["V","Hold to talk to those nearby"],["Enter","Local text chat"],["P","People you have met: mute, block, report"]],["R / T / X / Z / C","Hammer: rotate, material, storey up, storey down, building camera"]],r=oe("table");for(let[a,s]of i)r.append(oe("tr",{},oe("td",{},oe("kbd",{textContent:a})),oe("td",{textContent:s})));ye("menu").replaceChildren(...Li.code?[this.invite()]:[],oe("h2",{textContent:Cn?"Paused":"Settings"}),e("sfx","Effects"),e("music","Music"),e("amb","Ambience"),...Cn?[]:[e("voice","Voices"),t("openMic","Open microphone (otherwise hold V)")],t("tilt","Soft focus at screen edges"),t("minimap","Small map in the corner"),...Cn?[]:[oe("button",{type:"button",textContent:"Turn microphone on or off",onclick:()=>this.micToggle()})],oe("h2",{textContent:"Controls",style:"margin-top:16px"}),r,oe("button",{type:"button",textContent:"Back to the world",onclick:()=>this.closeAll()}))}saveSettings(){ve.setItem("settings",JSON.stringify(Ii)),this.onSettings()}folk(){let e=ye("people");e.replaceChildren(oe("h2",{textContent:"People you have met"})),this.people.size||e.append(oe("p",{textContent:"Nobody yet. You will know when you find someone."}));for(let t of this.reports)e.append(oe("p",{className:"report",textContent:`${t.by} reported ${t.who}: ${t.why||"no reason given"}`}));for(let t of[...this.people.values()].reverse()){let i=a=>()=>{this.send({t:"social",op:a,id:t.id}),a.endsWith("mute")?t.muted=a==="mute":t.blocked=a==="block",this.folk()},r=oe("div",{className:"p"},oe("span",{textContent:t.name+(t.blocked?" (blocked)":t.muted?" (muted)":"")}),oe("button",{type:"button",textContent:t.muted?"Unmute":"Mute",onclick:i(t.muted?"unmute":"mute")}),oe("button",{type:"button",textContent:t.blocked?"Unblock":"Block",onclick:i(t.blocked?"unblock":"block")}));Li.code&&r.append(oe("button",{type:"button",textContent:"Remove",title:"Send them out of your world",onclick:a=>{this.send({t:"kick",id:t.id});let s=a.target;s.textContent="Removed",s.disabled=!0}})),r.append(oe("button",{type:"button",textContent:"Report",onclick:()=>{if(r.querySelector("form"))return;let a=oe("input",{placeholder:"What happened?",maxLength:300,required:!0});r.append(oe("form",{onsubmit:s=>{s.preventDefault(),this.send({t:"social",op:"report",id:t.id,why:a.value}),s.target.remove()}},a,oe("button",{textContent:"Send"}))),a.focus()}})),e.append(r)}}meet(e,t,i=!1){let r=this.people.get(e);r?t&&(r.name=t):this.people.set(e,{id:e,name:t??"Unseen voice",muted:!1,blocked:i})}silenced(e){let t=this.people.get(e);return!!t&&(t.muted||t.blocked)}note(e,t=!1){let i=oe("div",{textContent:e,className:t?"bad":""}),r=ye("notes");for(;r.children.length>2;)r.firstChild.remove();r.append(i),setTimeout(()=>i.remove(),3400),t&&this.sound("bad")}got(e,t){let i=oe("div",{},oe("img",{src:fn[e],alt:""}),`+${t} ${Gt[e].name}`),r=ye("gains");for(;r.children.length>5;)r.firstChild.remove();r.append(i),setTimeout(()=>i.remove(),2800)}chat(e,t){let i=ye("log");for(i.append(oe("div",{},oe("b",{textContent:e+" "}),t));i.children.length>7;)i.firstChild.remove();let r=i.lastElementChild;setTimeout(()=>r.remove(),4e4)}vitals(e,t,i,r){let a=(s,o,d)=>{let c=document.querySelector("."+s);c.firstElementChild.style.transform=`scaleX(${Math.max(0,o)/100})`,c.classList.toggle("low",d)};a("hp",e,e<30),a("food",t,t<20),a("stam",i,!1),document.querySelector(".stam").classList.toggle("winded",r)}lastDial=-1;dial(e,t){let i=Math.floor(e);if(i===this.lastDial)return;this.lastDial=i;let r=ye("dial").getContext("2d"),a=Kr(e),s=a>.25&&a<.75,o=(a-.25+1)%1%.5*2*Math.PI;r.clearRect(0,0,48,26),r.fillStyle="#efe3c866";for(let l=0;l<=24;l++){let h=l/24*Math.PI;r.fillRect(Math.round(24-Math.cos(h)*20),Math.round(24-Math.sin(h)*19),1,1)}let d=Math.round(24-Math.cos(o)*20),c=Math.round(24-Math.sin(o)*19);r.fillStyle=s?"#f6cf5b":"#cfd9ff",r.fillRect(d-2,c-3,5,7),r.fillRect(d-3,c-2,7,5),s||r.clearRect(d,c-3,4,4),ye("daytext").textContent=`Day ${Math.floor(e/Qr)+1}, ${{clear:"clear",cloudy:"overcast",rain:"rain",mist:"mist",cave:"underground"}[t]??""}`}hint(e,t){let i=e+t.map(a=>typeof a=="string"?a:a.textContent).join(""),r=ye("hint");r.dataset.k!==i&&(r.dataset.k=i,r.replaceChildren(...e?[oe("small",{textContent:e}),...t]:[]))}},pu=n=>oe("kbd",{textContent:n});var Lc=class{constructor(e,t,i){this.w=t;this.pipe=i;this.ghost.renderOrder=8,this.outline.renderOrder=9,this.ghost.matrixAutoUpdate=!1,e.add(this.ghost,this.outline)}w;pipe;active=!1;shape="foundation";stone=!1;rot=0;level=0;topDown=!0;why=null;piece=null;target=null;ghost=new lt(new Tt,kt("ghost",{transparent:!0,opacity:.62,depthWrite:!1}));outline=new Ir(new gs(new Ki(1,1,1)),new va({color:16743004,depthTest:!1}));get type(){return br.includes(this.shape)?`${this.shape}_${this.stone?"stone":"wood"}`:this.shape}key(e,t){if(e==="KeyR")this.rot=(this.rot+1)%4;else if(e==="KeyT")this.stone=!this.stone;else if(e==="KeyX")this.level=Math.min(12,this.level+1);else if(e==="KeyZ")this.level=Math.max(0,this.level-1);else if(e==="KeyC")this.topDown=!this.topDown;else return!1;return this.palette(t),!0}palette(e){let t=ye("palette");if(t.hidden=!this.active,!this.active)return;let i=s=>{let o=br.includes(s)?`${s}_${this.stone?"stone":"wood"}`:s,d=Dt[o],c=oe("button",{className:"slot"+(s===this.shape?" sel":"")+(Fs(e,d.cost)?"":" poor"),type:"button",onclick:()=>{this.shape=s,this.palette(e)}},oe("img",{src:fn[o],alt:d.name}));return c.dataset.tip=`${d.name}: ${d.cost.map(([l,h])=>`${h} ${Gt[l].name.toLowerCase()}`).join(", ")}`,c.dataset.shape=s,c},r=Dt[this.type],a=r.cost.map(([s,o])=>`${Xn(e,s)}/${o} ${Gt[s].name.toLowerCase()}`).join(", ");t.replaceChildren(oe("div",{className:"row"},...br.map(i),oe("button",{className:"mat",type:"button",textContent:this.stone?"Stone (T)":"Timber (T)",onclick:()=>{this.stone=!this.stone,this.palette(e)}})),oe("div",{className:"row"},...uo.map(i),oe("p",{textContent:`${r.name}: ${a}`})),oe("p",{textContent:`Storey ${this.level+1} (Z/X)   Rotate (R)   Camera (C)   Right-click dismantles (Shift for doors)`}))}update(e,t,i){if(this.ghost.visible=this.outline.visible=!1,this.piece=this.target=null,this.why=null,!this.active)return;let r=this.pipe.forward,a=this.w.baseY(t.x,t.z),s=Dt[this.type],o=i,d=this.level+(this.shape==="roof"||this.shape==="floor"?1:0);if(d>0||!o){let f=(a+(this.shape==="floor"?Math.max(1,this.level):d)*2.5-e.y)/r.y;o=e.clone().addScaledVector(r,f)}let c=this.w.baseY(o.x,o.z)+this.level*2.5,l=this.rot;if(s.cls==="edge"){let f=o.x/2-Math.floor(o.x/2),p=o.z/2-Math.floor(o.z/2),b=[p,1-f,1-p,f];l=b.indexOf(Math.min(...b))}if(s.cls==="slab"&&this.level===0&&this.shape==="floor"&&(c=this.w.baseY(o.x,o.z)+2.5),this.shape==="roof"&&(c=this.roofY(o.x,o.z,c+2.5,l)),!s.grid){let f=-1/0;for(let p of this.w.piecesNear(o.x,o.z,1.5))Dt[p.t].cls==="slab"&&Math.abs(p.x-o.x)<=1&&Math.abs(p.z-o.z)<=1&&p.y<t.y+1.5+this.level*2.5&&p.y>f&&(f=p.y);c=Math.max(f,this.w.heightAt(o.x,o.z)),l=this.pipe.yaw+l*Math.PI/2,l=Math.round(l/(Math.PI/12))*(Math.PI/12)}let h=Gf({id:0,t:this.type,x:o.x,y:c,z:o.z,r:l});this.piece=h,this.why=Math.hypot(h.x-t.x,h.z-t.z)>vl?"Too far away":this.w.whyNotPlace(h),this.ghost.geometry=cu(h.t),lu(h,this.ghost.matrix),this.ghost.matrixWorldNeedsUpdate=!0,this.ghost.visible=!0;let u=this.ghost.material;if(u.color.set(this.why?16738901:12124096),u.emissive.set(this.why?5901573:1002012),this.target=this.pick(e,r,t,c),this.target){let f=gm(this.target);this.outline.position.set((f[0]+f[3])/2,(f[1]+f[4])/2,(f[2]+f[5])/2),this.outline.scale.set(f[3]-f[0]+.06,f[4]-f[1]+.06,f[5]-f[2]+.06),this.outline.visible=this.why==="Something is already there"||!s.grid}}roofY(e,t,i,r){let a=Math.floor(e/2)*2+1,s=Math.floor(t/2)*2+1,[o,d]=[[0,-1],[1,0],[0,1],[-1,0]][r];for(let c of this.w.piecesNear(a,s,3))if(mi(c.t)==="roof"&&Math.abs(c.y-i)<6&&c.y>=i-.1){if(c.r===r&&c.x===a-o*2&&c.z===s-d*2)return c.y+1.25;if(c.r===(r+2)%4&&c.x===a+o*2&&c.z===s+d*2||c.r===r&&Math.abs(c.x-a)+Math.abs(c.z-s)===2)return c.y}return i}pick(e,t,i,r){let a=null,s=1/0;for(let o of this.w.piecesNear(i.x,i.z,vl)){if(Dt[o.t].hidden||o.y>r+2.6)continue;let d=MT(e,t,gm(o));d!==null&&d<s&&(s=d,a=o)}return a}};function gm(n){let e=mi(n.t),t=Dt[n.t].h;return Dt[n.t].cls==="vol"?[n.x-1,n.y,n.z-1,n.x+1,n.y+t,n.z+1]:e==="foundation"||e==="floor"?[n.x-1,n.y-.2,n.z-1,n.x+1,n.y,n.z+1]:Dt[n.t].cls==="edge"?n.r===0?[n.x-1,n.y,n.z-1.13,n.x+1,n.y+t,n.z-.87]:[n.x-1.13,n.y,n.z-1,n.x-.87,n.y+t,n.z+1]:mn(n)[0]??[n.x-.5,n.y,n.z-.5,n.x+.5,n.y+t,n.z+.5]}function MT(n,e,t){let i=-1/0,r=1/0;for(let[a,s]of[["x",0],["y",1],["z",2]]){let o=(t[s]-n[a])/e[a],d=(t[s+3]-n[a])/e[a];i=Math.max(i,Math.min(o,d)),r=Math.min(r,Math.max(o,d))}return r>=Math.max(i,0)?i:null}ne();var Qs=[4160908,11028543,6130245,12618293,7034262,4022174,10116986,5988971],xu=[4861986,9067052,13212235,2827561,10111532,12038308,13201551,3358810],yu=n=>[...n].reduce((e,t)=>e*31+t.charCodeAt(0)>>>0,7),Iu=n=>{let e=(yu(n)>>3)%8;return e<0?5:e===6?0:e},Au=[15250572,13209190,10118468,15779232,8015157,5715498,11696722,16768196],$u=n=>Math.abs(yu(n)%5),Ai=kt("ent"),TT=kt("self"),Nt=(n,e)=>{let t=new lt(n instanceof Ee?n.done():n,e);return t.castShadow=t.receiveShadow=!0,t};function Dm(n){let e=new Ee,t=8084540,i=10132632,r=13226714,a=7105899,s=5658196,o=8355964,d=8606522,c=13135935,l=9390636,h=15245424,u=6268300,f=11963710,p=8215850,b=15124600,g=10133668,m=7633792,M=12173251,v=10729935,S=7637408,I=13886707,T=D=>e.cyl(.028,.032,D,5,t,0,D/2-.12,0);switch(n){case"stone_axe":return T(.72),e.box(.07,.24,.3,i,0,.5,.12).box(.05,.3,.07,12040626,0,.5,.29).done();case"iron_axe":return T(.72),e.box(.1,.17,.14,s,0,.5,.01).box(.07,.24,.16,a,0,.49,.14,.08).box(.05,.32,.08,o,0,.48,.25,.14).box(.075,.07,.1,d,0,.56,.12).box(.08,.04,.09,9402958,0,.38,0,.2).rough(.014).done();case"stone_pick":return T(.74),e.box(.07,.1,.34,i,0,.56,.17,.25).box(.07,.1,.34,i,0,.56,-.17,-.25).done();case"iron_pick":return T(.74),e.box(.1,.13,.14,s,0,.56,0).box(.075,.1,.2,a,0,.555,.13,.2).box(.05,.07,.16,o,0,.49,.28,.55).box(.08,.1,.22,a,0,.55,-.14,-.12).box(.08,.08,.06,d,0,.53,-.26,-.3).box(.08,.04,.09,9402958,0,.45,0,-.2).rough(.013).done();case"copper_axe":return T(.7),e.box(.09,.13,.12,l,0,.49,.01).box(.055,.17,.16,c,0,.49,.12).box(.04,.24,.06,h,0,.485,.22).box(.062,.05,.05,u,0,.55,.08).box(.08,.05,.08,12165226,0,.4,0).rough(.01).done();case"copper_pick":return T(.72),e.box(.09,.12,.12,l,0,.55,0).box(.06,.085,.22,c,0,.54,.14,.24).box(.045,.06,.12,h,0,.48,.28,.5).box(.06,.085,.18,c,0,.54,-.12,-.2).box(.063,.05,.06,u,0,.525,-.2,-.3).box(.08,.05,.08,12165226,0,.46,0).rough(.01).done();case"copper_sword":return e.cyl(.031,.03,.2,5,8084540,0,0,0).box(.05,.05,.05,l,0,-.12,0).box(.055,.05,.2,l,0,.11,0).box(.032,.4,.095,c,0,.33,0).box(.034,.36,.025,h,0,.33,0).box(.028,.12,.065,c,0,.58,0).box(.036,.05,.04,u,0,.19,.03).rough(.005).done();case"copper_helm":return e.box(.495,.08,.495,l,0,.345,-.01).box(.48,.13,.48,c,0,.44,-.01).box(.37,.06,.37,h,0,.53,-.01).box(.09,.05,.02,u,.13,.4,.236).rough(.009).done();case"copper_mail":e.box(.51,.56,.34,9070660,0,.27,0).box(.54,.08,.37,5125412,0,.06,0);for(let D of[.18,-.18])for(let R=0;R<9;R++)e.box(.13,.115,.025,R%4===2?h:R===7?u:c,(R%3-1)*.155,.44-Math.floor(R/3)*.135,D);return e.rough(.006).done();case"bronze_axe":return T(.72),e.box(.09,.15,.13,p,0,.5,.01).box(.06,.18,.18,f,0,.5,.13).box(.045,.27,.05,f,0,.5,.22).box(.035,.36,.05,b,0,.5,.26).box(.08,.04,.08,5913386,0,.4,0).done();case"bronze_pick":return T(.74),e.box(.09,.13,.13,p,0,.56,0).box(.065,.09,.24,f,0,.55,.16,.22).box(.045,.06,.13,b,0,.49,.31,.5).box(.065,.09,.22,f,0,.55,-.15,-.22).box(.045,.06,.11,b,0,.5,-.28,-.5).box(.08,.04,.08,5913386,0,.46,0).done();case"bronze_sword":return e.cyl(.03,.03,.2,5,5913386,0,0,0).box(.07,.05,.08,p,0,-.12,0).box(.06,.06,.2,p,0,.11,0).box(.03,.22,.08,f,0,.25,0).box(.03,.26,.12,f,0,.48,0).box(.028,.1,.075,f,0,.65,0).box(.025,.06,.035,b,0,.72,0).box(.034,.56,.025,b,0,.41,0).done();case"bronze_helm":return e.box(.505,.09,.505,p,0,.35,-.01).box(.485,.13,.485,f,0,.45,-.01).box(.38,.06,.38,f,0,.54,-.01).box(.06,.05,.42,b,0,.57,-.01).box(.04,.2,.17,f,.245,.23,.03).box(.04,.2,.17,f,-.245,.23,.03).box(.48,.18,.04,p,0,.24,-.25).done();case"bronze_mail":return e.box(.52,.56,.35,f,0,.27,0).box(.18,.12,.36,p,-.29,.5,0).box(.18,.12,.36,p,.29,.5,0).box(.19,.13,.03,b,-.11,.41,.18).box(.19,.13,.03,b,.11,.41,.18).box(.42,.03,.02,p,0,.29,.18).box(.42,.03,.02,p,0,.2,.18).box(.54,.08,.37,7031344,0,.06,0).done();case"fine_axe":return T(.73),e.box(.09,.15,.12,m,0,.51,0).box(.06,.22,.2,g,0,.51,.13).box(.045,.33,.07,M,0,.51,.25).box(.08,.04,.08,5913386,0,.41,0).done();case"fine_pick":return T(.75),e.box(.09,.13,.13,m,0,.57,0).box(.06,.09,.26,g,0,.56,.17,.22).box(.045,.06,.13,M,0,.5,.33,.5).box(.06,.09,.26,g,0,.56,-.17,-.22).box(.045,.06,.13,M,0,.5,-.33,-.5).box(.08,.04,.08,5913386,0,.47,0).done();case"fine_sword":return e.cyl(.03,.03,.2,5,5913386,0,0,0).box(.06,.06,.06,m,0,-.12,0).box(.06,.05,.26,m,0,.11,0).box(.03,.68,.09,g,0,.47,0).box(.032,.66,.03,M,0,.47,0).box(.028,.07,.05,M,0,.83,0).done();case"fine_helm":e.box(.5,.09,.5,m,0,.345,-.01).box(.485,.12,.485,g,0,.44,-.01).box(.41,.07,.41,g,0,.53,-.01).box(.28,.04,.28,M,0,.58,-.01).box(.06,.05,.43,m,0,.55,-.01).box(.06,.1,.5,m,0,.47,-.01).box(.06,.18,.04,m,0,.26,.235);for(let D of[-1,1])e.box(.04,.18,.15,g,D*.24,.21,.05);return e.box(.46,.08,.05,g,0,.27,-.25,.25).done();case"fine_mail":return e.box(.52,.56,.35,g,0,.27,0).box(.2,.15,.36,M,-.29,.5,0).box(.2,.15,.36,M,.29,.5,0).box(.4,.03,.02,m,0,.42,.18).box(.4,.03,.02,m,0,.3,.18).box(.4,.03,.02,m,0,.18,.18).box(.54,.08,.37,7031344,0,.06,0).done();case"steel_axe":return T(.74),e.box(.11,.18,.15,S,0,.51,.01).box(.08,.27,.18,v,0,.5,.15,.07).box(.055,.38,.09,I,0,.49,.27,.1).box(.085,.07,.07,S,0,.58,.14,.3).box(.08,.05,.09,5125412,0,.38,0,.15).rough(.013).done();case"steel_pick":return T(.76),e.box(.11,.15,.15,S,0,.57,0).box(.085,.11,.24,v,0,.565,.16,.2).box(.055,.075,.16,I,0,.5,.32,.5).box(.085,.11,.22,v,0,.56,-.15,-.15).box(.06,.08,.13,I,0,.51,-.29,-.4).box(.08,.05,.09,5125412,0,.45,0,-.15).rough(.012).done();case"steel_sword":return e.cyl(.034,.032,.2,5,5125412,0,0,0).box(.07,.07,.07,S,0,-.12,0,.3).box(.065,.065,.28,S,0,.115,0,.06).box(.04,.33,.125,v,0,.3,.003,.02).box(.036,.3,.115,v,0,.59,.002,-.03).box(.042,.55,.03,I,0,.42,0,0).box(.032,.11,.075,I,0,.77,-.008,-.12).box(.044,.05,.05,S,0,.5,.045,.5).rough(.006).done();case"steel_helm":return e.box(.51,.11,.51,S,0,.35,-.01,.02,0,-.03).box(.485,.13,.485,v,0,.445,-.01).box(.4,.07,.4,v,-.01,.535,-.01,0,0,.04).box(.12,.05,.46,I,0,.56,-.01,0,.06).box(.075,.18,.045,I,.005,.26,.24,0,0,.08).box(.045,.2,.18,v,.245,.21,.04,0,0,.05).box(.045,.14,.15,S,-.245,.24,.03,0,0,-.06).box(.03,.03,.02,I,-.17,.35,.25).box(.03,.03,.02,I,.17,.35,.25).rough(.011).done();case"steel_mail":return e.box(.52,.56,.35,5126699,0,.27,0).box(.45,.24,.03,v,0,.39,.185,0,0,.03).box(.4,.17,.035,S,.01,.2,.185,0,0,-.03).box(.05,.3,.02,I,.01,.36,.205,0,0,.03).box(.44,.42,.03,v,0,.31,-.185,0,0,.02).box(.22,.16,.37,v,-.29,.5,0,0,0,.1).box(.2,.14,.35,S,.29,.5,0,0,0,-.06).box(.54,.08,.37,3352351,0,.06,0).rough(.01).done();case"hammer":return T(.55),e.box(.14,.15,.32,8224637,0,.42,0).done();case"broodfang":return e.box(.04,.05,.04,9429050,0,.6,.075).box(.036,.09,.03,10940490,0,.8,.14,.4).cyl(.032,.03,.22,5,3812416,0,0,0).box(.07,.03,.07,15329008,0,-.05,0).box(.07,.03,.07,15329008,0,.04,0).box(.06,.07,.07,9060154,0,-.13,0).box(.07,.07,.24,5063256,0,.13,.01).box(.034,.28,.12,v,0,.29,.005,.05).box(.03,.28,.105,14734260,0,.53,.035,.18).box(.027,.24,.075,15787724,0,.74,.095,.36).box(.022,.13,.04,16775396,0,.88,.16,.55).box(.036,.5,.022,I,0,.42,-.045,.12).done();case"fang":return e.box(.12,.16,.12,5063256,0,0,0).box(.09,.22,.09,14734260,0,.17,.01,.1).box(.06,.18,.06,16050896,0,.34,.05,.35).done();case"club":return e.cyl(.035,.03,.4,5,5914408,0,.08,0).cyl(.1,.05,.4,6,8084540,0,.44,0).box(.05,.05,.26,i,0,.52,0).box(.26,.05,.05,i,0,.42,0).done();case"spear":return e.cyl(.025,.028,1.7,5,t,0,.35,0).cyl(0,.07,.26,4,i,0,1.3,0).done();case"iron_sword":return e.cyl(.032,.03,.2,5,5913386,0,0,0).box(.05,.05,.14,s,0,.11,.06,-.18).box(.05,.05,.12,s,0,.115,-.055,.1).box(.034,.28,.105,a,0,.27,.004,.03).box(.032,.25,.095,o,0,.51,.008,-.04).box(.03,.2,.08,a,0,.71,-.006,-.08).box(.028,.06,.045,s,0,.82,-.022,-.3).box(.037,.07,.05,d,0,.36,-.03).box(.035,.05,.04,d,0,.6,.03).box(.036,.03,.03,s,0,.45,.05,.6).done();case"bow":for(let D=-3;D<=3;D++)e.box(.045,.2,.05,D?t:5191718,0,D*.17,-(Math.abs(D)**1.6)*.035,-D*.17);return e.box(.012,1.1,.012,15327951,0,0,-.2).done();case"hoe":return T(.8),e.box(.24,.05,.2,i,0,.64,.1,.35).done();case"carrot":return e.cyl(.055,.015,.26,6,14711596,0,.02,0).box(.05,.14,.05,5934923,0,.21,0).done();case"rod":return e.cyl(.035,.035,.42,5,5191718,0,.02,0).cyl(.012,.028,1.6,5,10911312,0,1,0).box(.09,.09,.06,9345960,0,.3,.05).done();case"perch":case"trout":case"pike":case"cooked_fish":{let D={perch:9083470,trout:11569792,pike:6258005,cooked_fish:11036474}[n],R=n==="pike"?1.5:1;return e.ball(.13,D,0,.12*R,0,.5,1.5*R,.8,0).box(.04,.12,.2,D,0,-.12,0).done()}case"torch":return e.cyl(.035,.028,.5,5,t,0,.12,0).cyl(.07,.05,.14,6,3877408,0,.42,0).done();case"shield":return e.cyl(.36,.36,.06,10,9069368,.1,0,0,0,0,1.57).cyl(.12,.14,.09,8,r,.14,0,0,0,0,1.57).done();case"hood":return e.box(.51,.14,.5,9070660,0,.44,-.02).box(.41,.06,.4,10122832,0,.535,-.04).box(.52,.05,.04,7031344,0,.385,.225).box(.5,.4,.07,8018490,0,.16,-.265).box(.06,.36,.34,8018490,-.255,.16,-.1).box(.06,.36,.34,8018490,.255,.16,-.1).done();case"iron_helm":return e.box(.5,.1,.5,s,0,.35,-.01,.03,0,.03).box(.48,.13,.48,a,0,.44,-.01).box(.39,.06,.4,a,.01,.525,-.02,0,0,-.05).box(.17,.12,.02,o,.1,.435,.238,0,0,.12).box(.02,.12,.18,d,-.245,.42,-.07,.1).box(.14,.02,.12,d,-.08,.552,.05,0,.3,-.05).rough(.013).done();case"tunic":return e.box(.51,.56,.34,10122313,0,.27,0).box(.54,.08,.37,5125412,0,.06,0).box(.54,.14,.37,14272419,0,.5,0).done();case"iron_mail":return e.box(.51,.56,.34,7032632,0,.27,0).box(.26,.24,.03,a,-.1,.37,.18,0,0,.06).box(.21,.2,.03,o,.13,.36,.185,0,0,-.08).box(.3,.16,.03,s,.03,.19,.18,0,0,.04).box(.38,.38,.03,a,0,.32,-.18,0,0,-.03).box(.09,.07,.035,d,-.13,.29,.185).box(.1,.09,.035,d,.08,.42,-.185).box(.2,.13,.35,s,-.29,.5,0,0,0,.12).box(.15,.08,.3,5914411,.28,.51,0,0,0,-.1).box(.54,.07,.37,5125412,0,.06,0).rough(.01).done();default:return e.box(.16,.16,.16,{wood:10122055,stone:10132632,coal:2236966,iron:10133668,steel:10729935,iron_ore:9847599,copper:13135935,copper_ore:14712636,tin_ore:13884125,bronze:11963710,berries:14168650,raw_meat:13658719,cooked_meat:9393458,fibre:12170076,hide:10122313,silk:15329008,wheat:15255914,bread:13208138,wheat_seed:14268250,carrot_seed:9071164}[n]??14272419,0,.06,.03).done()}}var bm=["hips","torso","head","armL","armR","foreL","foreR","legL","legR","shinL","shinR"],mu=1.45,Gn=(n,e,t)=>n+(e-n)*t,Xs=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},Ja=class{constructor(e){this.self=e;let t=(i,r,a,s,o)=>{let d=new ct;d.position.set(a,s,o),r.add(d),this.bone[i]=d,this.rot[i]=new k};t("hips",this.root,0,.78,0),t("torso",this.bone.hips,0,0,0),t("head",this.bone.torso,0,.58,0),t("armL",this.bone.torso,.31,.5,0),t("armR",this.bone.torso,-.31,.5,0),t("foreL",this.bone.armL,0,-.27,0),t("foreR",this.bone.armR,0,-.27,0),t("legL",this.bone.hips,.13,0,0),t("legR",this.bone.hips,-.13,0,0),t("shinL",this.bone.legL,0,-.38,0),t("shinR",this.bone.legR,0,-.38,0)}self;root=new ct;bone={};rot={};gear=new Map;base=[];phase=0;swingT=9;lastN=-1;crouch=0;roll=0;tumble=9;guard=0;light=!1;bow=!1;rod=!1;shield=!1;swingAct=Xe.none;wrist=mu;lightBone="foreL";lookKey="";dress(e){let t=JSON.stringify(e);if(t===this.lookKey)return;this.lookKey=t;let i=this.self?TT:Ai;for(let o of[...this.base,...this.gear.values()])o.removeFromParent(),o.traverse(d=>{d instanceof lt&&d.geometry.dispose()});this.base=[],this.gear.clear(),this.flesh(e,(o,d)=>{let c=Nt(d,i);return this.bone[o].add(c),this.base.push(c),c});let r=(o,d,c,l,h=0)=>{if(!d)return;let u=Nt(Dm(d),i);u.position.y=l,u.rotation.x=h,this.bone[c].add(u),this.gear.set(o,u)};this.rod=e.hand==="rod",this.bow=e.hand==="bow",r("hand",e.hand,this.bow?"foreL":"foreR",-.24,1.45),r("off",e.eq.off,this.bow?"foreR":"foreL",e.eq.off==="shield"?-.12:-.24,e.eq.off==="shield"?0:1.2),r("head",e.eq.head,"head",0),r("body",e.eq.body,"torso",0);let a=e.eq.off==="shield"&&this.gear.get("off");a&&(a.position.x=.01),this.shield=!!a,a&&this.bow&&(this.bone.torso.add(a),a.position.set(0,.3,-.13),a.rotation.set(0,Math.PI/2,0));let s=this.shield&&this.bow?.09:0;for(let o of e.back??[]){let d=Nt(Dm(o),i);if(this.gear.set("back-"+o,d),o==="broodfang"){d.rotation.order="ZYX",d.rotation.set(0,Math.PI/2,-Math.PI/2),d.position.set(-.38,-.03,-.3),this.bone.hips.add(d);continue}let c=o==="bow"||o==="spear";o.endsWith("_sword")&&d.add(Nt(new Ee().box(.075,.62,.165,5913386,0,.5,0).box(.085,.07,.175,11569738,0,.21,0).box(.085,.08,.15,11569738,0,.82,0).box(.085,.04,.17,3810843,0,.42,0),i)),d.rotation.set(0,Math.PI/2,c?0:Math.PI),d.position.set(o==="bow"?.12:-.12,o==="bow"?.24:c?.22:.82,(o==="bow"?-.27:-.3)-s),this.bone.torso.add(d)}this.light=e.hand==="torch"||e.eq.off==="torch",this.lightBone=e.hand==="torch"||this.bow?"foreR":"foreL"}hair;flesh(e,t){let i=yu(e.name),r=Qs[e.hue],a=new Ce(r).multiplyScalar(.6).getHex(),s=Au[e.skin??$u(e.name)],o=xu[e.hair??Iu(e.name)];t("torso",new Ee().box(.46,.54,.3,r,0,.28,0).box(.5,.2,.34,a,0,-.05,0).box(.49,.07,.33,5913386,0,.07,0).box(.1,.1,.05,14266970,0,.07,.17).box(.36,.08,.32,15129796,0,.54,0)),t("head",new Ee().box(.38,.38,.36,s,0,.2,0).box(.06,.09,.02,2760740,-.09,.19,.185).box(.06,.09,.02,2760740,.09,.19,.185).box(.06,.05,.05,s,0,.13,.19)),this.hair=t("head",new Ee().box(.44,.16,.42,o,0,.38,-.02).box(.44,.34,.12,o,0,.24,-.18).box(.07,.2,.3,o,-.2,.29,-.03).box(.07,.2,.3,o,.2,.29,-.03).box(.24,.08,.06,o,.06,.33,.19));for(let d of["L","R"])t("arm"+d,new Ee().box(.15,.32,.17,r,0,-.12,0)),t("fore"+d,new Ee().box(.12,.2,.13,15129796,0,-.08,0).box(.13,.12,.14,s,0,-.23,0)),t("leg"+d,new Ee().box(.19,.42,.2,5982780,0,-.18,0)),t("shin"+d,new Ee().box(.17,.34,.18,4404010,0,-.17,0).box(.19,.12,.29,3352351,0,-.34,.05))}torchPos(e){return this.light?(this.bone[this.lightBone].localToWorld(e.set(0,-.08,.48)),!0):!1}rodTip(e){let t=this.gear.get("hand");return!this.rod||!t?!1:(t.localToWorld(e.set(0,1.78,0)),!0)}update(e,t,i){i.actN!==this.lastN&&(this.lastN>=0&&(i.act===Xe.swing||i.act===Xe.eat)&&(this.swingT=0,this.swingAct=i.act),this.lastN>=0&&i.act===Xe.dodge&&(this.tumble=0),this.lastN=i.actN),this.tumble+=e,this.swingT+=e;let r=i.act===Xe.aim||this.bow&&i.act===Xe.swing,a=Math.min(1,i.speed/3.4),s=Math.max(0,Math.min(1,(i.speed-4)/2)),o=!i.grounded&&!i.swim;this.phase+=e*(i.speed>.2?5.2+i.speed*1.55:0);let d=Math.sin(this.phase),c=Math.cos(this.phase),l=Math.sin(t*2.1),h={hips:[0,0,0],torso:[.1*a+.22*s,d*.12*a,0],head:[-.06*a-.12*s+l*.015,0,0],armL:[-d*(.75+.35*s)*a+l*.03,0,-.08-.05*a],armR:[d*(.75+.35*s)*a-l*.03,0,.08+.05*a],foreL:[-.2-.5*a-.5*s,0,0],foreR:[-.2-.5*a-.5*s,0,0],legL:[d*.8*a,0,0],legR:[-d*.8*a,0,0],shinL:[Math.max(0,c)*1.15*a,0,0],shinR:[Math.max(0,-c)*1.15*a,0,0]};if(this.light){let R=this.lightBone==="foreL"?"L":"R";h["arm"+R]=[-.75+d*.06*a,0,R==="L"?-.12:.12],h["fore"+R]=[-.55,0,0]}this.gear.has("off")&&!this.light&&!this.bow&&(h.armL=[-.35+h.armL[0]*.3,0,-.15],h.foreL=[-.8,0,0]);let u=this.gear.has("hand")&&(this.bow||this.lightBone!=="foreR");this.bow?(h.armL=[-d*.35*a+l*.03,0,-.12-.12*a],h.foreL=[-.2-.25*a,0,0]):u&&(h.armR=[d*.35*a-l*.03,0,.12+.12*a],h.foreR=[-.2-.25*a,0,0]);let f=this.gear.get("off");f&&(f.visible=!(this.light&&this.bow&&r));let p=0,b=1-Math.exp(-e*16);if(o){let R=i.vy>0?1:0;h.legL=[-.5,0,0],h.legR=[.35,0,0],h.shinL=[.8,0,0],h.shinR=[.6,0,0],h.armL=[-.5*R,0,-.7],h.armR=[-.5*R,0,.7]}if(i.swim){let R=Math.sin(t*5);h.torso=[.75,0,0],h.head=[-.6,0,0],h.armL=[-2.2+R*.7,0,-.5],h.armR=[-2.2-R*.7,0,.5],h.legL=[.5+R*.4,0,0],h.legR=[.5-R*.4,0,0]}r&&(h.torso=[0,.75,0],h.head=[0,-.7,0],h.armL=[-1.55,0,-.35],h.foreL=[0,0,0],h.armR=[-1.5,0,.45],h.foreR=[0,0,-2.3]);let g=this.gear.get("off"),m=i.act===Xe.guard&&this.shield&&!i.swim&&!this.bow;m&&(h.armL=[-.8,0,0],h.foreL=[-1.05,0,0],h.head=[.04,0,0],h.torso=[.08,0,0]);let M=mu+(u&&!r?.25*a:0)+(i.swim&&!r?1.1:0),v=b;if(this.rod&&!i.swim&&(i.act===Xe.fish&&(h.armR=[-1+l*.03,0,.1],h.foreR=[-.4,0,0],h.armL=[-.8,0,.35],h.foreL=[-.7,0,0]),M=(i.act===Xe.fish?.8:.4)-h.torso[0]-h.armR[0]-h.foreR[0]),this.swingT<.75&&(v=1-Math.exp(-e*7)),this.swingT<.44&&!r)if(this.swingAct===Xe.eat)h.armR=[-1.1,-.5,0],h.foreR=[-1.6,0,0];else if(this.rod){let R=this.swingT/.44,E=Xs(R/.35),A=Xs((R-.35)/.3);h.armR=[Gn(-1.9*E,-1,A),0,.12],h.foreR=[Gn(-1.2*E,-.3,A),0,0],M=Gn(2.4,2.2,A),b=v=1-Math.exp(-e*26)}else{let R=this.swingT/.44,E=Xs(R/.2),A=Xs((R-.2)/.4);h.armR=[Gn(-1.5*E,-.62,A),0,Gn(1.35*E,-1.2,A)],h.foreR=[Gn(-.3,-.1,A),0,0],h.torso=[.06+.12*A,Gn(.45*E,-.65,A),0],h.head=[0,-.7*h.torso[1],0],M=Gn(Gn(mu,2.75,E),3,A),b=v=1-Math.exp(-e*34)}this.wrist+=(M-this.wrist)*v;let S=this.gear.get("hand");S&&(S.rotation.x=this.wrist),i.act===Xe.hurt&&(h.torso[0]-=.3,h.head[0]-=.3);let I=this.tumble/.34,T=I<1?Math.sin(I*Math.PI):0;I<1&&(h.torso=[1.15*T,0,0],h.head=[.75*T,0,0],h.armL=[-1.1*T,0,.2],h.armR=[-1.1*T,0,-.2],h.foreL=h.foreR=[-1.3*T,0,0],h.legL=h.legR=[-1.7*T,0,0],h.shinL=h.shinR=[1.9*T,0,0],b=1-Math.exp(-e*30));let D=i.act===Xe.dead;if(D){for(let R of bm)h[R]=[0,0,0];h.armL=[-.4,0,-.9],h.armR=[-.2,0,.9]}a>.1&&!o&&(p=Math.abs(c)*.05*a-.02);for(let R of bm){let E=this.rot[R],A=h[R];E.x+=(A[0]-E.x)*b,E.y+=(A[1]-E.y)*b,E.z+=(A[2]-E.z)*b,this.bone[R].rotation.set(E.x,-E.y,-E.z)}if(this.guard+=((m?1:0)-this.guard)*b,g&&this.shield&&!this.bow){let R=this.guard,E=this.rot.torso.x+this.rot.armL.x+this.rot.foreL.x;g.rotation.set(-E*R,-1.571*R,0),g.position.set(.01-.28*R,-.14,0)}if(this.crouch+=(p-this.crouch)*b,this.roll+=((D?-1.5:0)-this.roll)*Math.min(1,e*7),this.bone.hips.position.y=.78-this.crouch+(D?-.62*Math.min(1,-this.roll/1.5):0),this.bone.hips.rotation.x+=this.roll,I<1){let R=Xs(I)*Math.PI*2;this.bone.hips.rotation.x+=R,this.bone.hips.position.y+=.1*(1-Math.cos(R))-.3*Math.abs(Math.sin(R))}}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof lt&&e.geometry.dispose()})}},ST={deer:{body:[.4,.44,1],leg:.72,coat:11565640,belly:14928804,head:[.24,.25,.4],neck:.5,tail:"puff",extra:"antlers"},rabbit:{body:[.24,.24,.4],leg:.12,coat:10849650,belly:15260870,head:[.2,.2,.22],neck:.08,tail:"puff",extra:"ears",hop:!0},boar:{body:[.5,.54,.98],leg:.36,coat:5850426,belly:7297098,head:[.34,.34,.46],neck:0,tail:"none",extra:"tusks"},wolf:{body:[.36,.4,.95],leg:.52,coat:6186098,belly:10133931,head:[.27,.26,.42],neck:.18,tail:"brush",extra:"wolf"}},gu=class{root=new ct;body=new ct;head=new ct;legs=[];phase=0;lunge=9;lastN=-1;s;constructor(e){let t=this.s=ST[e],[i,r,a]=t.body,s=new Ce(t.coat).multiplyScalar(.55).getHex();this.root.add(this.body),this.body.position.y=t.leg;let o=new Ee().box(i,r,a,t.coat,0,r/2,0).box(i*.8,r*.3,a*.86,t.belly,0,.03,0);e==="boar"&&o.box(.14,.14,a*.9,s,0,r+.03,0),e==="wolf"&&o.box(i*1.12,r*.8,.34,4935773,0,r*.6,a*.36),t.tail==="puff"&&o.box(i*.34,.14,.12,15986402,0,r*.8,-a/2-.04),t.tail==="brush"&&o.box(.13,.13,.5,4935773,0,r*.6,-a/2-.2,.6),t.neck>.3&&o.box(i*.55,t.neck,.24,t.coat,0,r+t.neck*.3,a*.46,.45),this.body.add(Nt(o,Ai));let[d,c,l]=t.head,h=new Ee().box(d,c,l*.6,t.coat,0,0,0).box(d*.66,c*.62,l*.5,t.extra==="wolf"?10133931:t.coat,0,-c*.14,l*.5).box(d*.4,c*.24,.05,2366494,0,-c*.03,l*.76);for(let u of[-1,1])h.box(.05,.07,.05,e==="wolf"?15909198:1840664,u*d*.48,c*.12,l*.18),t.extra==="ears"?h.box(.06,.28,.05,t.coat,u*.055,.22,-.03,-.2):h.box(.08,.13,.05,s,u*d*.42,c*.62,-l*.12),t.extra==="antlers"&&h.box(.04,.34,.04,15062709,u*.12,.28,-.04,0,0,-u*.45).box(.04,.22,.04,15062709,u*.24,.42,.04,.5).box(.04,.2,.04,15062709,u*.18,.36,-.12,-.6),t.extra==="tusks"&&h.box(.05,.15,.05,15985362,u*.13,-.05,l*.64,.3);this.head.position.set(0,r*.75+t.neck*.85,a/2+(t.neck>.3?.14:l*.18)),this.head.add(Nt(h,Ai)),this.body.add(this.head);for(let[u,f]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let p=new ct;p.position.set(u*i*.34,.06,f*a*.38),p.add(Nt(new Ee().box(i*.24,t.leg,i*.26,t.coat,0,-t.leg/2,0).box(i*.27,.09,i*.32,s,0,-t.leg-.01,.01),Ai)),this.body.add(p),this.legs.push(p)}}update(e,t,i){i.actN!==this.lastN&&(this.lastN>=0&&(this.lunge=0),this.lastN=i.actN),this.lunge+=e;let r=Math.min(1,i.speed/3),a=i.speed>3;this.phase+=e*(3+i.speed*2.1)*(i.speed>.1?1:0),this.legs.forEach((c,l)=>{let h=a||this.s.hop?l<2?0:2.2:l===0||l===3?0:Math.PI;c.rotation.x=Math.sin(this.phase+h)*(.45+.35*r)*Math.min(1,i.speed*2)});let s=this.s.hop||a?Math.abs(Math.sin(this.phase*.5))*(this.s.hop?.22:.1)*r:0,o=this.lunge<.35?Math.sin(this.lunge/.35*Math.PI):0;this.body.position.y=this.s.leg+s,this.body.position.z=i.act===Xe.swing?o*.35:0,this.body.rotation.x=i.act===Xe.hurt?-.2*o:a?Math.sin(this.phase)*.07:0;let d=i.speed<.1&&Math.sin(t*.35+this.root.id)>.45?.75:0;this.head.rotation.x+=(d-this.head.rotation.x)*Math.min(1,e*3),this.head.rotation.y=i.speed<.1?Math.sin(t*.6+this.root.id)*.35:0}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof lt&&e.geometry.dispose()})}},Du=class extends Ja{constructor(t){super(!1);this.slings=t;this.root.scale.setScalar(.72),this.dress({name:"",hue:0,hand:t?"stone":"club",eq:{head:null,body:null,off:null}})}slings;flesh(t,i){let r=this.slings?9411134:7313983,a=this.slings?6844971:5075504,s=this.slings?6967194:10500652,o=4861986,d=16767050;i("torso",new Ee().box(.44,.46,.32,r,0,.28,0).box(.48,.4,.36,s,0,.2,0).box(.5,.1,.38,o,0,.03,0).box(.46,.14,.34,s,0,-.08,0).box(.1,.1,.04,15985362,0,.42,.17));let c=new Ee().box(.5,.36,.42,r,0,.17,.03).box(.53,.12,.45,s,0,.35,.01).box(.36,.12,.34,s,0,.45,-.03).box(.2,.12,.22,s,0,.53,-.1).box(.1,.1,.24,a,0,.15,.32,.3).box(.28,.04,.03,2759196,0,.045,.245);for(let l of[-1,1])c.box(.36,.13,.06,r,l*.4,.24,-.02,0,l*.35,l*.35).box(.2,.06,.03,a,l*.38,.23,.02,0,l*.35,l*.35).box(.11,.09,.03,d,l*.13,.21,.245).box(.04,.07,.02,1840664,l*.12,.2,.262).box(.15,.04,.05,a,l*.13,.28,.25,0,0,l*.3).box(.035,.08,.03,15985362,l*.1,.08,.25);i("head",c);for(let l of["L","R"])i("arm"+l,new Ee().box(.13,.32,.14,r,0,-.12,0)),i("fore"+l,new Ee().box(.13,.22,.14,r,0,-.08,0).box(.15,.06,.16,s,0,-.12,0).box(.16,.13,.16,a,0,-.24,0)),i("leg"+l,new Ee().box(.17,.42,.18,a,0,-.18,0)),i("shin"+l,new Ee().box(.14,.34,.15,r,0,-.17,0).box(.2,.1,.34,a,0,-.35,.08))}},Mm=kt("ent",{vertexColors:!1,color:0,emissive:16734780,emissiveIntensity:1.6}),ET=kt("ent",{emissive:722710}),RT=kt("ent",{vertexColors:!1,color:0,emissive:12946431,emissiveIntensity:2.4,transparent:!0,depthTest:!1}),bu=class{root=new ct;body=new ct;head=new ct;arms=[];rags=[];born=0;reach=0;slash=9;lastN=-1;constructor(){let e=(r,a,s=ET)=>{let o=Nt(a,s);return o.castShadow=!1,r.add(o),o};this.root.add(this.body),e(this.body,new Ee().cyl(.2,.34,1.1,7,1380383,0,.95,0).box(.66,.24,.3,2497592,0,1.46,0).box(.5,.2,.26,1380383,0,1.6,-.03).rough(.03));for(let r=0;r<7;r++){let a=r/7*6.283,s=e(this.body,new Ee().box(.17,.55+r%3*.13,.05,r%2?1380383:2497592,0,-.26,0));s.position.set(Math.sin(a)*.27,.62,Math.cos(a)*.27),s.rotation.order="YXZ",s.rotation.y=a,this.rags.push(s)}this.head.position.set(0,1.68,.06),this.body.add(this.head),e(this.head,new Ee().box(.32,.4,.32,1380383,0,.18,0).box(.4,.22,.38,2497592,0,.36,-.05).box(.2,.2,.2,2497592,0,.5,-.16,-.5)),e(this.head,new Ee().box(.1,.07,.03,16777215,-.085,.2,.17,0,0,-.3).box(.1,.07,.03,16777215,.085,.2,.17,0,0,.3),RT).renderOrder=9;for(let r of[-1,1]){let a=new ct;a.position.set(r*.34,1.5,0);let s=new Ee().box(.1,.8,.1,1380383,0,-.38,0);for(let o of[-1,0,1])s.box(.03,.26,.04,2497592,o*.05,-.88,.03,-.25,0,o*.18);e(a,s),this.body.add(a),this.arms.push(a)}}update(e,t,i){i.actN!==this.lastN&&(this.lastN>=0&&i.act===Xe.swing&&(this.slash=0),this.lastN=i.actN),this.slash+=e,this.born=Math.min(1,this.born+e/1.4);let r=Math.min(1,i.speed/3),a=this.root.id,s=this.slash<.5?Math.sin(this.slash/.5*Math.PI):0,o=Math.min(1,e*5);this.reach+=(r-this.reach)*o,this.head.children[1].visible=this.born>.8&&Math.cos(this.root.rotation.y-Math.atan2(He.uToCam.value.x,He.uToCam.value.y))>-.25,this.body.position.y=-2.2*(1-this.born)**2+Math.sin(t*1.6+a)*.06+.08,this.body.rotation.x=.28*this.reach+.25*s+(i.act===Xe.hurt?-.4:0),this.head.rotation.x=-.24*this.reach,this.head.rotation.z=Math.sin(t*.7+a)*.14,this.arms.forEach((d,c)=>{let l=c?1:-1;d.rotation.x=-.15-1.15*this.reach-1.5*s+Math.sin(t*1.9+c*2)*.07,d.rotation.z=l*(.12+.3*s)}),this.rags.forEach((d,c)=>{d.rotation.x=-.12-.12*Math.sin(t*2.6+c*1.7+a)-.3*this.reach*Math.max(0,-Math.cos(c/7*6.283))})}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof lt&&e.geometry.dispose()})}},Mu=class{root=new ct;body=new ct;belly=new ct;legs=[];phase=0;since=9;lastN=-1;act=0;rear=0;low=0;tail=0;constructor(){this.root.add(this.body),this.body.position.y=1,this.belly.position.set(0,.1,-.45),this.body.add(this.belly);let s=new Ee().ball(.95,5522271,0,.22,-.75,1,.86,1.18,2).ball(.5,3812932,0,.05,-1.65,1,.8,.9);for(let d=0;d<4;d++){let c=-.2-d*.36,l=.98-Math.abs(d-1.5)*.1;s.box(.62-d*.07,.09,.13,d%2?11029058:13942752,0,l,c,(d-1.5)*-.28).box(.13,.09,.2,d%2?11029058:13942752,0,l+.01,c-.14,(d-1.5)*-.28)}for(let d=0;d<12;d++){let c=d*2.4,l=.62+d%3*.1;s.box(.05,.26,.05,5917282,Math.cos(c)*l,.62+d%4*.06,-.75+Math.sin(c)*l,Math.sin(c)*.7,0,-Math.cos(c)*.7)}this.belly.add(Nt(s.done(),Ai));let o=new Ee().ball(.55,3812932,0,.05,.05,1.05,.78,1.1,2).box(.62,.42,.42,5522271,0,.06,.6).box(.5,.12,.3,4602447,0,.3,.56,.2);for(let d of[-1,1])o.box(.17,.26,.2,5522271,d*.17,-.16,.78,.2).box(.1,.36,.1,14734260,d*.17,-.4,.86,.25,0,d*.12).box(.06,.18,.06,16050896,d*.15,-.62,.8,-.35,0,d*.1).box(.1,.1,.42,4602447,d*.36,-.1,.92,.35,d*.25);this.body.add(Nt(o.done(),Ai)),this.body.add(Nt(new Ee().box(.12,.12,.04,16777215,-.12,.12,.82).box(.12,.12,.04,16777215,.12,.12,.82).box(.07,.07,.04,16777215,-.25,.2,.8).box(.07,.07,.04,16777215,.25,.2,.8).box(.05,.05,.04,16777215,-.08,.25,.8).box(.05,.05,.04,16777215,.08,.25,.8),Mm));for(let d=0;d<8;d++){let c=d<4?-1:1,l=d%4,h=(.75-l*.5)*c,u=new ct;u.position.set(c*.34,.02,.32-l*.24),u.add(Nt(new Ee().box(1.15,.19,.19,5522271,c*.5,.32,0,0,0,c*.56).box(.22,.22,.22,11029058,c*.98,.62,0,0,0,c*.3).box(.14,1.5,.14,3812932,c*1.24,-.06,0,0,0,c*.36).box(.16,.12,.16,13942752,c*1.17,.13,0,0,0,c*.36).box(.09,.42,.09,1051667,c*1.55,-.84,0,0,0,c*.2).done(),Ai)),this.body.add(u),this.legs.push({g:u,a:-h,s:c})}}update(e,t,i){i.actN!==this.lastN&&(this.lastN>=0&&(this.since=0,this.act=i.act),this.lastN=i.actN),this.since+=e,i.act||(this.act=0),this.phase+=e*(i.speed>.1?3+i.speed*2:0);let r=Math.min(1,i.speed/1.5)*(this.act===Xe.leap?0:1),a=(c,l,h)=>c+(l-c)*(1-Math.exp(-e*h)),s=this.act===Xe.swing&&this.since<.35?Math.sin(this.since/.35*Math.PI):0,o=this.act===Xe.leap?Math.sin(Math.min(1,this.since/.55)*Math.PI):0;this.rear=a(this.rear,this.act===Xe.rear?1:0,9),this.low=a(this.low,this.act===Xe.crouch?1:0,8),this.tail=a(this.tail,this.act===Xe.spit?1:0,9);let d=this.low>.5?Math.sin(t*46)*.02:0;this.legs.forEach(({g:c,a:l,s:h},u)=>{let f=this.phase+(u%2===(u<4?0:1)?0:Math.PI),p=u%4===0?1:u%4===1?.35:0;c.rotation.set(0,l+Math.sin(f)*.24*r-h*p*this.rear*.5,h*(Math.max(0,Math.cos(f))*.22*r+p*(this.rear*.85-s*.3)+this.low*.3-o*.45))}),this.body.position.set(d,1+Math.sin(t*1.7)*.03-this.low*.45+this.rear*.2+o*1.9,s*.55-this.rear*.25),this.body.rotation.x=-this.rear*.42+s*.35+this.tail*.22-o*.15,this.belly.rotation.x=this.tail*.75,this.belly.scale.setScalar(1+Math.sin(t*1.7)*.012)}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof lt&&e.geometry.dispose()})}},Tu=class{root=new ct;ball=Nt(new Ee().ball(.2,15329008,0,0,0,1,.9,1.2).box(.05,.05,.7,13617883,.08,.04,-.4).box(.04,.04,.6,13617883,-.09,-.04,-.36),Ai);constructor(){this.root.add(this.ball)}update(e){this.ball.rotation.z+=e*9}dispose(){this.root.removeFromParent(),this.ball.geometry.dispose()}},Su=class{root=new ct;body=new ct;legs=[];phase=0;lunge=9;lastN=-1;constructor(){this.root.add(this.body),this.body.position.y=.36,this.body.add(Nt(new Ee().ball(.34,4010816,0,.08,-.36,1,.85,1.15).box(.36,.07,.1,9067082,0,.35,-.3,.1).box(.3,.07,.1,9067082,0,.3,-.52,.5).ball(.22,2761261,0,.02,.06,1,.8,1.1).box(.26,.18,.18,4010816,0,.03,.28).box(.05,.14,.05,14207400,-.07,-.1,.36,.3).box(.05,.14,.05,14207400,.07,-.1,.36,.3),Ai)),this.body.add(Nt(new Ee().box(.06,.06,.03,16777215,-.06,.07,.38).box(.06,.06,.03,16777215,.06,.07,.38).box(.035,.035,.03,16777215,-.11,.12,.36).box(.035,.035,.03,16777215,.11,.12,.36),Mm));for(let r=0;r<8;r++){let a=r<4?-1:1,s=(.55-r%4*.42)*a,o=new ct;o.position.set(a*.14,0,.12-r%4*.08),o.add(Nt(new Ee().box(.46,.07,.07,4010816,a*.21,.11,0,0,0,a*.55).box(.5,.055,.055,2761261,a*.52,-.05,0,0,0,-a*1.05),Ai)),this.body.add(o),this.legs.push({g:o,a:-s,s:a})}}update(e,t,i){i.actN!==this.lastN&&(this.lastN>=0&&(this.lunge=0),this.lastN=i.actN),this.lunge+=e,this.phase+=e*(i.speed>.1?6+i.speed*4:0);let r=Math.min(1,i.speed),a=this.lunge<.35?Math.sin(this.lunge/.35*Math.PI):0,s=i.act===Xe.swing?a:0;this.legs.forEach(({g:o,a:d,s:c},l)=>{let h=this.phase+(l%2===(l<4?0:1)?0:Math.PI);o.rotation.set(0,d+Math.sin(h)*.32*r,c*(Math.max(0,Math.cos(h))*.35*r+(l%4===0?s*.9:0)))}),this.body.position.set(0,.36+Math.sin(t*2.2+this.root.id)*.015+s*.12,s*.35-(i.act===Xe.hurt?a*.2:0)),this.body.rotation.x=-s*.35}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof lt&&e.geometry.dispose()})}},Eu=class{root=new ct;rock=Nt(new Ee().ball(.12,10132632,0,0,0,1,.85,1.1,0),Ai);constructor(){this.root.add(this.rock)}update(e){this.rock.rotation.x+=e*14}dispose(){this.root.removeFromParent(),this.rock.geometry.dispose()}},Ru=class{root=new ct;constructor(){this.root.add(Nt(new Ee().box(.03,.03,.75,13279338,0,0,0).box(.05,.05,.12,13226714,0,0,.4).box(.1,.1,.12,15788760,0,0,-.34),Ai))}update(){}dispose(){this.root.removeFromParent()}},vu=class{root=new ct;float=new ct;bits=[];dip=0;to=new k;a=new k;b=new k;constructor(){this.float.add(Nt(new Ee().ball(.1,14168650,0,.05,0).ball(.092,15986402,0,-.02,0).cyl(.014,.014,.16,4,15986402,0,.18,0),Ai)),this.root.add(this.float);for(let e=0;e<10;e++){let t=Nt(new Ee().box(.034,.034,1,15986402),Ai);t.castShadow=!1,t.visible=!1,this.bits.push(t),this.root.add(t)}}update(e,t,i){let r=i.act===Xe.swing,a=r?.2+.07*Math.sin(t*26):i.act===Xe.eat?.09:0;this.dip+=(a-this.dip)*(1-Math.exp(-e*20)),this.float.position.set(r?Math.sin(t*17)*.06:0,Math.sin(t*2.2)*.025-this.dip,r?Math.cos(t*13)*.06:0),this.float.rotation.z=Math.sin(t*1.7)*.12+this.dip*1.5}line(e){this.root.rotation.y=0;let t=Math.max(0,.5-this.dip*3),i=this.bits.length,r=this.float.position;e&&this.to.copy(e).sub(this.root.position);let a=(s,o)=>(o.set(r.x,r.y+.24,r.z).lerp(this.to,s),o.y=Math.max(o.y-Math.sin(s*Math.PI)*t,-.25-this.root.position.y+.02),o);this.bits.forEach((s,o)=>{s.visible=!!e,e&&(a(o/i,this.a),a((o+1)/i,this.b),s.position.copy(this.a).add(this.b).multiplyScalar(.5),s.scale.z=this.a.distanceTo(this.b),s.lookAt(this.b.add(this.root.position)))})}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof lt&&e.geometry.dispose()})}},wc=n=>n==="player"?new Ja(!1):n==="arrow"?new Ru:n==="rock"?new Eu:n==="bobber"?new vu:n==="goblin"||n==="slinger"?new Du(n==="slinger"):n==="shade"?new bu:n==="spider"?new Su:n==="broodmother"?new Mu:n==="web"?new Tu:new gu(n);ne();var vT={[et.grass]:[118,158,78],[et.forest]:[86,124,66],[et.sand]:[214,193,140],[et.stone]:[143,141,138],[et.moss]:[101,142,74],[et.cave]:[128,119,130],[et.snow]:[226,233,240]},xT={oak:[52,92,46],birch:[122,150,52],pine:[36,78,60],rock:[104,103,104],copper:[218,130,70],tin:[212,216,218],iron:[142,66,54],coal:[58,58,64],crystal:[120,205,245]},Jc=class{constructor(e,t,i){this.world=e;this.size=t;this.land.width=this.land.height=this.deep.width=this.deep.height=t,this.g=this.land.getContext("2d"),this.seen=new Set(i),this.paint=new Set(i);let r=ye("chart"),a=null;r.onpointerdown=s=>{a=[s.clientX,s.clientY],r.setPointerCapture(s.pointerId)},r.onpointerup=r.onpointercancel=()=>{a=null},r.onpointermove=s=>{a&&(this.pan[0]+=s.clientX-a[0],this.pan[1]+=s.clientY-a[1],a=[s.clientX,s.clientY])},r.onwheel=s=>{s.preventDefault();let o=this.scale;this.scale=Math.max(1,Math.min(8,o*(s.deltaY<0?1.15:1/1.15))),this.pan=this.pan.map(d=>d*this.scale/o)}}world;size;land=document.createElement("canvas");g;deep=document.createElement("canvas");seen;paint=new Set;gone=new Map;home=null;fell=null;scale=2.4;pan=[0,0];at=-1;mini=0;touch(e,t){let i=bt(e,t);this.seen.has(i)&&this.paint.add(i)}recentre(){this.pan=[0,0]}get explored(){return this.seen.size}explore(e,t){let i=Pt(e),r=Pt(t),a=bt(i,r);if(a!==this.at){this.at=a;for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++){let d=bt(i+s,r+o);if(!this.seen.has(d)){this.seen.add(d);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=bt(i+s+c,r+o+l);this.seen.has(h)&&this.paint.add(h)}}}}}draw(e){let t=Math.floor(e/65536)-32768,i=e%65536-32768,r=this.world.chunk(t,i)??this.gone.get(e)??new Ga(this.world.gen,t,i),a=this.g.createImageData(32,32),s=a.data;this.gone.set(e,r);let o=(l,h)=>this.seen.has(bt(t+l,i+h)),d=(l,h,[u,f,p],b=1)=>{if(l<0||h<0||l>=32||h>=32)return;let g=(h*32+l)*4;s[g]=u*b,s[g+1]=f*b,s[g+2]=p*b,s[g+3]=255};for(let l=0;l<32;l++)for(let h=0;h<32;h++){let u=r.h(h,l);if(r.ground[l*32+h]!==et.rock){if(u<-.25){d(h,l,u<-.25-1?[52,98,138]:[78,138,168]);continue}d(h,l,vT[r.ground[l*32+h]],Math.max(.66,Math.min(1.22,1+(u-r.h(h-1,l-1))*.13))*(.94+Math.min(.12,u*.008)))}}for(let l of r.props){let h=xT[l.k];if(!h||r.gone.has(l.i))continue;let u=Math.floor(l.x)-t*32,f=Math.floor(l.z)-i*32;d(u,f,h,1.12),d(u+1,f,h),l.k in{oak:1,pine:1,birch:1}&&(d(u,f+1,h),d(u+1,f+1,h,.8))}for(let l of r.pieces.values()){let h=l.t.endsWith("_stone"),u=Math.floor(l.x)-t*32,f=Math.floor(l.z)-i*32;if(/^(foundation|floor|roof|stairs)/.test(l.t))for(let[p,b]of[[-1,-1],[0,-1],[-1,0],[0,0]])d(u+p,f+b,h?[176,176,180]:[150,98,56]);else l.t==="soil"?d(u,f,l.crop?[150,138,62]:[112,78,50]):l.t==="campfire"&&d(u,f,[255,160,60])}for(let l=0;l<32;l++)for(let h=0;h<32;h++){let u=9;if(o(-1,0)||(u=Math.min(u,h)),o(1,0)||(u=Math.min(u,31-h)),o(0,-1)||(u=Math.min(u,l)),o(0,1)||(u=Math.min(u,31-l)),o(-1,-1)||(u=Math.min(u,Math.max(h,l))),o(1,1)||(u=Math.min(u,31-Math.min(h,l))),o(1,-1)||(u=Math.min(u,Math.max(31-h,l))),o(-1,1)||(u=Math.min(u,Math.max(h,31-l))),u<9){let f=Math.sin((h+t*32)*12.99+(l+i*32)*78.23)*43758.5;(f-Math.floor(f))*8>u&&(s[(l*32+h)*4+3]=0)}}let c=this.world.gen.caves;(c.holds(t*32)?this.deep.getContext("2d"):this.g).putImageData(a,c.flat(t*32)+this.size/2,i*32+this.size/2)}update(e,t,i,r,a){this.explore(e.x,e.z);let s=bt(Pt(e.x),Pt(e.z)),o=this.paint.has(s)?s:this.paint.values().next().value;o!==void 0&&(this.paint.delete(o),this.draw(o));let d=ye("minimap");d.hidden=!a,a&&++this.mini%3===0&&this.view(d,1.5,[0,0],e,t,i,r,!1),ye("map").hidden||this.view(ye("chart"),this.scale,this.pan,e,t,i,r,!0)}view(e,t,i,r,a,s,o,d){let c=this.world.gen.caves,l=c.holds(r.x),h=Q=>c.flat(Q);r={x:h(r.x),z:r.z};let u=e.getContext("2d"),f=e.width,p=e.height,b=Math.sin(s),g=Math.cos(s),m=f/(e.clientWidth||f),M=f/2+i[0]*m,v=p/2+i[1]*m;t*=m;let S=(Q,de)=>{let ae=h(Q)-r.x,Ge=de-r.z;return[M+(g*ae-b*Ge)*t,v+(b*ae+g*Ge)*t]};u.setTransform(1,0,0,1,0,0),u.fillStyle="#1b1722",u.fillRect(0,0,f,p),u.imageSmoothingEnabled=!1,u.setTransform(g*t,b*t,-b*t,g*t,M,v),u.drawImage(l?this.deep:this.land,-this.size/2-r.x,-this.size/2-r.z),u.setTransform(1,0,0,1,0,0);let I=d?3:2,T=8*I,D=(Q,de,ae,Ge,W=!1)=>{let[me,Re]=S(Q,de);W&&(me=Math.max(T,Math.min(f-T,me)),Re=Math.max(T,Math.min(p-T,Re)));let Ue=ae[0].length;me=Math.round(me-Ue*I/2),Re=Math.round(Re-ae.length*I/2),ae.forEach((De,Ke)=>[...De].forEach((Ct,Le)=>{Ge[Ct]&&(u.fillStyle=Ge[Ct],u.fillRect(me+Le*I,Re+Ke*I,I,I))}))};for(let Q of c.mouths())this.seen.has(bt(Pt(Q.x+(l?c.dx:0)),Pt(Q.z)))&&D(Q.x,Q.z,l?AT:IT,{o:"#1c141a",x:"#a9a6a0",k:"#0b0910",w:"#e2b657"});let R=c.lair;l&&R&&this.seen.has(bt(Pt(R.x+c.dx),Pt(R.z)))&&D(R.x,R.z,yT,{o:"#1c141a",x:"#b9a2c4",r:"#ff5a3c"});let E=96;if(!l)for(let Q=Math.floor(-this.size/2/E);Q<=this.size/2/E;Q++)for(let de=Math.floor(-this.size/2/E);de<=this.size/2/E;de++){let ae=this.world.gen.ruinIn(Q,de);ae&&this.seen.has(bt(Pt(ae.x),Pt(ae.z)))&&D(ae.x,ae.z,CT,{o:"#1c141a",x:"#d8d4cc",c:"#5fe0e0"})}this.home&&D(...this.home,$T,{o:"#1c141a",x:"#e2b657",d:"#7a4a2c"},!0),this.fell&&D(...this.fell,_T,{o:"#1c141a",x:"#e8574a"},!0);for(let Q of o)if(D(Q.x,Q.z,PT,{o:"#1c141a",x:Q.hue}),d&&Q.name){let[de,ae]=S(Q.x,Q.z);u.font='15px "Pixelify Sans", sans-serif',u.textAlign="center",u.fillStyle="#1c141a",u.fillText(Q.name,de+1,ae-11),u.fillStyle="#efe3c8",u.fillText(Q.name,de,ae-12)}let[A,P]=S(r.x,r.z),H=Math.sin(a),C=Math.cos(a),L=g*H-b*C,Y=b*H+g*C,K=d?11:7;for(let[Q,de]of[[2.5,"#1c141a"],[0,"#fff6dc"]]){let ae=K+Q;u.fillStyle=de,u.beginPath(),u.moveTo(A+L*ae*1.2,P+Y*ae*1.2),u.lineTo(A-L*ae*.7-Y*ae*.75,P-Y*ae*.7+L*ae*.75),u.lineTo(A-L*ae*.25,P-Y*ae*.25),u.lineTo(A-L*ae*.7+Y*ae*.75,P-Y*ae*.7-L*ae*.75),u.fill()}let N=Math.min(f,p)/2-(d?18:11),z=f/2+b*N,X=p/2-g*N;u.font=(d?20:14)+'px "Pixelify Sans", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillStyle="#1c141a",u.fillText("N",z+1.5,X+1.5),u.fillStyle="#e2b657",u.fillText("N",z,X),u.textBaseline="alphabetic"}},yT=["x..ooo..x",".xoxxxox.","..oxxxo..","xxoxxxoxx","..orxro..",".xoxxxox.","x..x.x..x"],IT=["..ooooo..",".oxxxxxo.","oxxkkkxxo","oxkkkkkxo","oxkkkkkxo","ooooooooo"],AT=["oo...oo","owooowo","owwwwwo","owooowo","owwwwwo","owooowo","oo...oo"],$T=["...ooo...","..oxxxo..",".oxxxxxo.","oxxxxxxxo","ooxxxxxoo",".oxdddxo.",".oxdddxo.",".ooooooo."],_T=["oo...oo","oxo.oxo",".oxoxo.","..oxo..",".oxoxo.","oxo.oxo","oo...oo"],CT=["ooo.ooo","oxo.oxo","oxocoxo","oxocoxo","oxocoxo","ooooooo"],PT=[".ooo.","oxxxo","oxxxo","oxxxo",".ooo."];ne();var wi=1800,Fa=class{pos=new Float32Array(wi*3);col=new Float32Array(wi*4);size=new Float32Array(wi);vel=new Float32Array(wi*3);life=new Float32Array(wi);max=new Float32Array(wi);grav=new Float32Array(wi);drag=new Float32Array(wi);c1=new Float32Array(wi*3);c2=new Float32Array(wi*3);flick=new Uint8Array(wi);next=0;geo=new Tt;tmp=new Ce;rain;rainMat;constructor(e){this.geo.setAttribute("position",new Kt(this.pos,3).setUsage(Bs)),this.geo.setAttribute("aCol",new Kt(this.col,4).setUsage(Bs)),this.geo.setAttribute("aSize",new Kt(this.size,1).setUsage(Bs));let t=new hs(this.geo,new bi({uniforms:He,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; varying vec3 vW; void main(){ vC=aCol; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); gl_PointSize=aSize; }",fragmentShader:`precision highp float; varying vec4 vC; varying vec3 vW; ${ou}${$c} void main(){ if(vC.a<=0.||sight(vW+vec3(0.,.5,0.))<.4||bayer(gl_FragCoord.xy)>vC.a) discard; gl_FragColor=vec4(vC.rgb,1.); }`}));t.frustumCulled=!1,t.renderOrder=5,e.add(t);let i=700,r=[];for(let s=0;s<i;s++){let o=Math.random(),d=Math.random(),c=Math.random();r.push(o,d,c,o,d,c)}let a=new Tt;a.setAttribute("position",new ze(r,3)),a.setAttribute("aEnd",new ze(Array.from({length:i*2},(s,o)=>o%2),1)),this.rainMat=new bi({uniforms:{...He,uAmt:{value:0},uC:{value:new k}},transparent:!0,depthWrite:!1,vertexShader:"attribute float aEnd; uniform float uTime; uniform vec3 uC; varying vec3 vW; varying float vI; void main(){ vec3 b=vec3(44.,16.,44.); vec3 q=position*b; q.y-=uTime*21.; q.x+=uTime*3.; vec3 o=uC-b*.5; vec3 w=o+mod(q-o,b); w+=vec3(-.09,.62,0.)*aEnd; vW=w; vI=position.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`precision highp float; uniform float uAmt; uniform vec3 uSky; varying vec3 vW; varying float vI; ${$c} void main(){ if(fract(vI*37.)>uAmt||sight(vec3(vW.x,max(vW.y,uEye.y),vW.z))<.4) discard; gl_FragColor=vec4(uSky*.6+.12,.5); }`}),this.rain=new Ir(a,this.rainMat),this.rain.frustumCulled=!1,this.rain.renderOrder=6,e.add(this.rain)}emit(e,t,i,r,a,s,o,d,c,l,h=0,u=0,f=1,p=!1){let b=this.next;this.next=(b+1)%wi,this.pos.set([e,t,i],b*3),this.vel.set([r,a,s],b*3),this.life[b]=this.max[b]=l,this.grav[b]=h,this.drag[b]=u,this.size[b]=c,this.flick[b]=p?1:0,this.tmp.set(o).multiplyScalar(f),this.c1.set([this.tmp.r,this.tmp.g,this.tmp.b],b*3),this.tmp.set(d).multiplyScalar(f),this.c2.set([this.tmp.r,this.tmp.g,this.tmp.b],b*3)}burst(e,t,i,r,a,s=2.4,o=2.2,d=2,c=.6){for(let l=0;l<r;l++){let h=Math.random()*6.28,u=s*(.3+Math.random()*.7),f=a[Math.floor(Math.random()*a.length)];this.emit(e+Math.cos(h)*.1,t,i+Math.sin(h)*.1,Math.cos(h)*u,o*(.4+Math.random()),Math.sin(h)*u,f,f,1+Math.floor(Math.random()*d),c*(.6+Math.random()*.8),9,.5)}}leaves(e,t,i,r){for(let a=0;a<r;a++)this.emit(e+(Math.random()-.5)*2.4,t+Math.random()*1.6,i+(Math.random()-.5)*2.4,(Math.random()-.5)*.8,-.3,(Math.random()-.5)*.8,[7249987,8562240,5934923][a%3],7174712,2,1.4+Math.random()*1.3,.7,.8)}fire(e,t,i,r,a){let s=34*r*a;for(let o=0;o<s+(Math.random()<s%1?0:-1)+1e-4;o++){let d=Math.random()*6.28,c=Math.random()*.17*r;this.emit(e+Math.cos(d)*c,t,i+Math.sin(d)*c,(Math.random()-.5)*.25,.9+Math.random()*.9*r,(Math.random()-.5)*.25,Math.random()<.35?16771488:16756800,13909274,Math.random()<.5*r?3:2,.32+Math.random()*.36,-.5,.6,2.4)}Math.random()<2.2*a*r&&this.emit(e,t+.3,i,(Math.random()-.5)*.8,1.6+Math.random(),(Math.random()-.5)*.8,16760928,16732192,1,1.5,-.2,.2,2.6),Math.random()<5*a*r&&this.emit(e+(Math.random()-.5)*.2,t+.8*r,i,.25,.85,.1,5920096,3618111,3,2.2,-.1,.15,.6)}update(e,t,i){for(let r=0;r<wi;r++){if(this.life[r]<=0){this.col[r*4+3]=0;continue}this.life[r]-=e;let a=r*3,s=Math.max(0,this.life[r]/this.max[r]),o=Math.exp(-this.drag[r]*e);this.vel[a+1]-=this.grav[r]*e;for(let d=0;d<3;d++)this.vel[a+d]*=o,this.pos[a+d]+=this.vel[a+d]*e,this.col[r*4+d]=this.c2[a+d]+(this.c1[a+d]-this.c2[a+d])*s;this.col[r*4+3]=this.flick[r]?Math.max(0,Math.sin(s*3.14)*(Math.sin(this.life[r]*5+r)>-.2?1:0)):Math.min(1,s*2.5)}for(let r of["position","aCol","aSize"])this.geo.attributes[r].needsUpdate=!0;this.rain.visible=i>.02,this.rainMat.uniforms.uAmt.value=i,this.rainMat.uniforms.uC.value.set(t.x,t.y+4,t.z)}};ne();var Em=new Tt;Em.setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3));var Rm={value:new ke(1,1)},Fc=(n,e)=>new bi({uniforms:{...e,sub:Rm},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; varying vec2 vUv; uniform vec2 sub; vec4 S(sampler2D t,vec2 uv){ return texture2D(t,clamp(uv,0.,1.)*sub); }"+n}),Tm=13,Sm=37,Ya=class{constructor(e){this.canvas=e;this.renderer=new Rc({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_r,this.renderer.toneMapping=Zi,this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.scene3.depthTexture=new cn(4,4,Hi),this.edge.uniforms.tD.value=this.scene3.depthTexture,this.resize(),addEventListener("resize",this.resized)}canvas;renderer;cam=new $r(-1,1,1,-1,.1,200);width=0;height=0;scale=1;span=16;yaw=Math.PI/4;pitch=.66;tilt=1;shake=0;alloc=new ke(4,4);lines=340;off=new ke;view=new ke(1,1);scene3=new di(4,4,{type:li,minFilter:mt,magFilter:mt});inked=new di(4,4,{type:li,minFilter:Yt,magFilter:Yt,depthBuffer:!1});bloomA=this.inked.clone();bloomB=this.inked.clone();quad=new lt(Em);quadScene=new Yn;quadCam=new Ar;edge=Fc(`uniform sampler2D tC,tD; uniform vec2 px; uniform float range;
    float z(vec2 o){ return S(tD,vUv+o*px).r*range; }
    void main(){ vec4 c=S(tC,vUv); float d=z(vec2(0.)),l=z(vec2(-1,0)),r=z(vec2(1,0)),u=z(vec2(0,1)),b=z(vec2(0,-1));
      float far=max(max(l-d,r-d),max(u-d,b-d)); float sil=smoothstep(.55,1.1,far);
      float cx=l+r-2.*d, cy=u+b-2.*d; float ridge=c.a*(1.-sil)*smoothstep(.035,.09,max(cx,cy))*(1.-smoothstep(.45,.6,max(cx,cy)));
      vec3 o=c.rgb*(1.-.42*sil*step(.5,c.a)-.16*sil*(1.-step(.5,c.a)))*(1.+.22*ridge); gl_FragColor=vec4(o,1.); }`,{tC:{value:this.scene3.texture},tD:{value:null},px:{value:new ke},range:{value:200}});bright=Fc("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=max(S(t,vUv+vec2(x,y)*px).rgb-.72,0.); gl_FragColor=vec4(c/9.,1.); }",{t:{value:this.inked.texture},px:{value:new ke}});blur=Fc("uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=S(t,vUv).rgb*.227; c+=(S(t,vUv+d*1.38).rgb+S(t,vUv-d*1.38).rgb)*.316; c+=(S(t,vUv+d*3.23).rgb+S(t,vUv-d*3.23).rgb)*.07; gl_FragColor=vec4(c,1.); }",{t:{value:null},d:{value:new ke}});final=Fc(`uniform sampler2D tC,tB; uniform vec2 lo,off,view; uniform float up,soft,tilt,sat,hurt; uniform vec3 tint;
    void main(){ vec2 t=vUv*view+off+(lo-view)*.5, p=t/lo;
      // Flat texels whose borders are blended over one screen pixel, so uneven enlargements neither shimmer nor blur.
      vec2 h=fract(t)-.5; float rr=.5-.5/up; vec2 n=(floor(t)+.5+(h-clamp(h,-rr,rr))*up)/lo; vec3 c=S(tC,n).rgb;
      float e=smoothstep(.27,.52,abs(vUv.y-.5))*tilt; if(e>.01){ vec3 b=vec3(0.); float w=0.; for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){ float k=1./(1.+float(x*x+y*y)*.5); b+=S(tC,p+vec2(x,y)*1.15*soft*e/lo).rgb*k; w+=k; } c=mix(c,b/w,min(1.,e*1.6)); }
      c+=S(tB,p).rgb*1.15; c*=tint; float g=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(g),c,sat),0.);
      c=c*(1.+c*.12)/(1.+c*.42)*1.16;
      vec2 q=vUv-.5; float v=dot(q,q); c*=1.-v*.55; c=mix(c,vec3(.45,.02,.02),hurt*smoothstep(.12,.5,v)*.7);
      c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c,1.); }`,{tC:{value:this.inked.texture},tB:{value:this.bloomA.texture},lo:{value:new ke},off:{value:new ke},view:{value:new ke},up:{value:1},soft:{value:1},tilt:{value:1},sat:{value:1.12},hurt:{value:0},tint:{value:new Ce(1,1,1)}});resized=()=>this.resize();dispose(){removeEventListener("resize",this.resized),this.renderer.dispose(),this.renderer.forceContextLoss()}resize(){let e=devicePixelRatio||1,t=Math.max(2,Math.round(innerWidth*e)),i=Math.max(2,Math.round(innerHeight*e));this.scale=Math.max(1,Math.round(i/340)),this.lines=i/this.scale,this.renderer.setPixelRatio(1),this.renderer.setSize(t,i,!1);let r=Math.min(i,this.lines*Sm/Tm);this.alloc.set(this.pad(r*t/i),this.pad(r));let{x:a,y:s}=this.alloc;this.scene3.setSize(a,s),this.inked.setSize(a,s),this.bloomA.setSize(a/2,s/2),this.bloomB.setSize(a/2,s/2),this.fit()}pad(e){return 2*Math.ceil(e/2)+4}fit(){let e=this.canvas.width,t=this.canvas.height,i=Math.min(t,this.lines*Math.max(1,Math.min(Sm,this.span)/Tm)),r=i*e/t;this.view.set(r,i);let a=this.width=Math.min(this.alloc.x,this.pad(r)),s=this.height=Math.min(this.alloc.y,this.pad(i));for(let d of[this.scene3,this.inked])d.viewport.set(0,0,a,s);for(let d of[this.bloomA,this.bloomB])d.viewport.set(0,0,a/2,s/2);Rm.value.set(a/this.alloc.x,s/this.alloc.y),this.edge.uniforms.px.value.set(1/a,1/s),this.bright.uniforms.px.value.set(1/a,1/s);let o=this.final.uniforms;o.lo.value.set(a,s),o.view.value.copy(this.view),o.up.value=t/i,o.soft.value=i/this.lines}r=new k;u=new k;f=new k;aim(e){this.fit();let t=Math.cos(this.pitch),i=Math.sin(this.pitch),r=Math.sin(this.yaw),a=Math.cos(this.yaw);this.f.set(-r*t,-i,-a*t),this.r.set(a,0,-r),this.u.crossVectors(this.r,this.f);let s=this.span/this.view.y,o=e.dot(this.r),d=e.dot(this.u),c=Math.floor(o/s)*s,l=Math.floor(d/s)*s;this.off.set((o-c)/s,(d-l)/s),this.final.uniforms.off.value.copy(this.off);let h=this.cam;h.position.copy(e).addScaledVector(this.r,c-o).addScaledVector(this.u,l-d).addScaledVector(this.f,-110),h.up.set(0,1,0),h.lookAt(h.position.x+this.f.x,h.position.y+this.f.y,h.position.z+this.f.z),h.top=s*this.height/2,h.bottom=-h.top,h.right=s*this.width/2,h.left=-h.right,h.updateProjectionMatrix(),h.updateMatrixWorld()}get right(){return this.r}get up(){return this.u}get forward(){return this.f}ray(e,t,i){let r=this.view,a=this.off;return i.set(((e/innerWidth-.5)*r.x+a.x)*2/this.width,((.5-t/innerHeight)*r.y+a.y)*2/this.height,-1).unproject(this.cam)}toScreen(e){let t=e.clone().project(this.cam),i=this.view,r=this.off;return{x:((t.x*this.width/2-r.x)/i.x+.5)*innerWidth,y:(.5-(t.y*this.height/2-r.y)/i.y)*innerHeight}}blit(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.quadCam)}render(e){this.renderer.setRenderTarget(this.scene3),this.renderer.render(e,this.cam),this.blit(this.edge,this.inked),this.blit(this.bright,this.bloomA);for(let t=1;t<=2;t++)this.blur.uniforms.t.value=this.bloomA.texture,this.blur.uniforms.d.value.set(t*2/this.width,0),this.blit(this.blur,this.bloomB),this.blur.uniforms.t.value=this.bloomB.texture,this.blur.uniforms.d.value.set(0,t*2/this.height),this.blit(this.blur,this.bloomA);this.final.uniforms.tilt.value=this.tilt,this.blit(this.final,null)}};ne();function Yc(n,e,t,i,r,a=!1){let s=Al(n),o=[],d=[],c=[],l=[],h=[],u=[],f=e.reduce((g,m)=>g+m[3]**2,0),p=e.reduce((g,m)=>g+m[1],0)/e.length;for(let[g,m,M,v]of e)for(let S=0,I=Math.round(t*v**2/f);S<I;S++){let T=s()*6.283,D=a?-.2+s()*.5:s()*1.75-.75,R=Math.sqrt(1-D*D),E=v*(.72+.28*s()),A=Math.cos(T)*R,P=D,H=Math.sin(T)*R,C=g+A*E,L=m+P*E*(a?.7:.82),Y=M+H*E,K=o.length/3,N=i*(.8+.45*s()),z=new k(A+g*.35,P+.45+(L-p)*.22,H+M*.35).normalize(),X=.88+.24*s();for(let[Q,de]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])o.push(C,L,Y),d.push(z.x,z.y,z.z),c.push(X,X,X),l.push(Q*N,de*N),h.push((r+.5+Q)/8,(.5+de)*.5);u.push(K,K+1,K+2,K,K+2,K+3)}let b=new Tt;return b.setAttribute("position",new ze(o,3)),b.setAttribute("normal",new ze(d,3)),b.setAttribute("color",new ze(c,3)),b.setAttribute("aCorner",new ze(l,2)),b.setAttribute("aUv",new ze(h,2)),b.setIndex(u),b}var _u=(n,e,t,i,r,a=.1)=>{let s=new Ee().cyl(n*.8,n,t*.5,7,i,0,t*.25,0).cyl(e,n*.8,t*.5,7,r,a*.5,t*.75,0,0,0,-a*.4);for(let o=0;o<4;o++){let d=o*1.57+.4;s.box(n*.7,.28,n*1.1,i,Math.cos(d)*n*.95,.08,Math.sin(d)*n*.95,.5,-d+1.57,0)}return s},Cu={oak:[0,1,2].map(n=>({solid:_u(.3,.16,3.4,6112817,7033401,.15*(n-1)).cyl(.06,.12,1.5,5,7033401,.5,2.7,.1,0,0,-.9).cyl(.05,.11,1.3,5,6112817,-.45,2.9,-.15,0,0,.9).done(),leaf:Yc(11+n,[[0,4.4,0,1.45],[1.05,3.6,.35,1.05],[-1,3.75,-.3,1.1],[.1+n*.2,3.5,-1,.95],[-.2,3.45,1.05,.95]],230,.95,0),tints:[6263872,7249987,5211716,8562240,5934923]})),birch:[0,1].map(n=>({solid:(()=>{let e=_u(.19,.1,4.2,14276296,15131606,.2*(n-.5));for(let t=0;t<7;t++)e.box(.2,.05,.12,4012598,.07*Math.cos(t*2.4),.5+t*.47,.12*Math.sin(t*2.4)+.06);return e.done()})(),leaf:Yc(31+n,[[0,5,0,1],[.45,4.1,.2,.85],[-.45,3.9,-.2,.85],[0,3.2,.3,.65]],130,.75,1),tints:[10336843,11779918,8826959,13677893]})),pine:[0,1].map(n=>({solid:_u(.27,.07,6.2,5061164,5784111,0).done(),leaf:Yc(51+n,[[0,1.9,0,1.75],[0,2.8,0,1.5],[0,3.7,0,1.22],[0,4.6,0,.95],[0,5.4,0,.66],[0,6.1,0,.36]],210,.95,3,!0),tints:[3959628,4485714,3498064,5143116]})),berry:[{solid:(()=>{let n=new Ee,e=Al(5);for(let t=0;t<13;t++){let i=e()*6.28,r=.42+e()*.1;n.ball(.065,14168650,Math.cos(i)*r,.3+e()*.45,Math.sin(i)*r,1,1,1,0)}return n.done()})(),leaf:Yc(71,[[0,.42,0,.5]],34,.5,2),tints:[5016133,6001735]}],mushroom:[{solid:new Ee().cyl(.05,.07,.2,6,15655887,0,.1,0).cyl(.03,.17,.13,8,13195327,0,.25,0).cyl(.035,.05,.13,6,15655887,.2,.06,.08).cyl(.02,.11,.09,8,14184525,.2,.16,.08).cyl(.03,.04,.09,6,15655887,-.13,.05,.14).cyl(.02,.09,.07,8,13195327,-.13,.12,.14).done()}],rock:[0,1].map(n=>({solid:new Ee().ball(.8,9145738,0,.35,0,1,.8,.9).ball(.45,8159102,.6,.18,.35-n*.7,1,.8,1).box(.5,.06,.4,7049032,-.05,.98,0,.1).rough(.09,n+2).done()})),iron:[{solid:(()=>{let n=new Ee().ball(.82,7236201,0,.4,0,1,.9,.9).ball(.4,6446686,-.6,.2,.35);for(let e=0;e<9;e++)n.box(.2,.16,.2,e%3?9387824:11558986,Math.cos(e*2.4)*.66,.35+e%4*.2,Math.sin(e*2.4)*.62,e,e,0);return n.rough(.05).done()})()}],copper:[{solid:(()=>{let n=new Ee().ball(.8,8223344,0,.35,0,1,.85,.95).ball(.42,7302500,.58,.2,.32);for(let e=0;e<11;e++)n.box(.22,.17,.22,e%4===3?6270611:e%2?14712636:16098917,Math.cos(e*2.4)*.64,.33+e%4*.19,Math.sin(e*2.4)*.61,e,e,0);return n.rough(.05,4).done()})()}],tin:[{solid:(()=>{let n=new Ee().ball(.76,6251628,0,.36,0,.95,.95,.9).ball(.4,5527905,-.55,.2,.36);for(let e=0;e<11;e++)n.box(.13,.26,.13,e%3?13884125:16054262,Math.cos(e*2.4)*.6,.33+e%4*.2,Math.sin(e*2.4)*.57,e,e,.4);return n.rough(.04,6).done()})()}],coal:[{solid:(()=>{let n=new Ee().ball(.8,8027002,0,.35,0,1,.85,.9).ball(.4,7171694,.6,.2,.3);for(let e=0;e<9;e++)n.box(.24,.2,.24,1907746,Math.cos(e*2.4)*.6,.35+e%4*.18,Math.sin(e*2.4)*.58,e,e,0);return n.rough(.05).done()})()}],branch:[{solid:new Ee().cyl(.05,.07,.95,5,8084540,0,.07,0,0,0,1.57).cyl(.03,.04,.45,5,9071175,.15,.09,.16,0,.8,1.5).cyl(.03,.04,.35,5,8084540,-.2,.09,-.12,0,-.9,1.5).done()}],pebble:[{solid:new Ee().ball(.15,10724511,0,.08,0,1.2,.8,1,0).ball(.11,9343116,.23,.06,.08,1,.8,1,0).ball(.09,11842732,-.12,.05,.2,1,.8,1,0).done()}],reed:[{solid:(()=>{let n=new Ee;for(let e=0;e<9;e++){let t=e*2.4,i=.05+e%3*.07;n.box(.045,.75+e%4*.12,.045,e%2?12170076:9413197,Math.cos(t)*i,.42,Math.sin(t)*i,Math.sin(t)*.22,0,-Math.cos(t)*.22),e%2&&n.box(.08,.17,.08,14271098,Math.cos(t)*(i+.1),.86+e%4*.06,Math.sin(t)*(i+.1))}return n.done()})()}],pillar:[{solid:new Ee().box(1,.3,1,8816767,0,.12,0).cyl(.36,.42,2.3,8,10592919,0,1.4,0).box(.8,.2,.8,9606282,.05,2.55,0,.06).box(.5,.07,.5,7180108,.05,2.68,0).rough(.05).done()}],monolith:[{solid:new Ee().box(1.15,4.1,.7,4936288,0,1.95,0,0,0,.03).box(1.7,.35,1.3,8224889,0,.12,0).rough(.06).done()}],cache:[{solid:new Ee().box(.75,.4,.5,6970175,0,.2,0).box(.79,.16,.54,8351049,0,.47,0).box(.09,.6,.57,6056818,-.25,.28,0).box(.09,.6,.57,6056818,.25,.28,0).box(.12,.14,.05,14266970,0,.38,.28).done()}],cave_mouth:[{solid:(()=>{let n=new Ee;for(let e=0;e<11;e++){let t=1.5350000000000001+e/10*4.78,i=1-Math.abs(e-5)/5,r=1.15;n.ball(.42+.2*i,[9145738,8159102,9606287][e%3],Math.sin(t)*r,.2+.35*i,Math.cos(t)*r,1,.9+.7*i,1),e%3===1&&n.box(.5,.07,.4,7049032,Math.sin(t)*r,.62+.9*i,Math.cos(t)*r,.1,t)}n.rough(.08,5).cyl(1.05,1.05,.06,12,723216,0,.05,0);for(let e of[-.26,.26])n.box(.08,1.3,.08,8084540,e*.707+.1,.45,-e*.707+.1,.3,.785);for(let e of[.35,.75])n.box(.56,.07,.07,10122055,.1+e*.12,e,.1+e*.12,0,.785);return n.done()})()}],ladder:[{solid:(()=>{let n=new Ee;for(let e of[-.3,.3])n.box(.1,4.6,.1,8084540,e*.707,2.25,-e*.707);for(let e=0;e<9;e++)n.box(.62,.08,.08,e%2?10122055:9071175,0,.35+e*.5,0,0,.785);for(let e=0;e<6;e++){let t=e*1.05+.3;n.ball(.16+e%3*.05,8159102,Math.cos(t)*.62,.08,Math.sin(t)*.62,1,.8,1,0)}return n.done()})()}],crystal:[0,1].map(n=>({solid:new Ee().ball(.5,6117732,0,.12,0,1.2,.6,1).rough(.06,n+3).done(),glow:(()=>{let e=new Ee;for(let t=0;t<6;t++){let i=t*1.05+n,r=t?.55+(t*7+n*3)%5*.09:1.15,a=t?.42:.06,s=t?.26:0;e.add(new ar(.02,.09,r*.35,5).translate(0,r*.82,0),12578815,Math.cos(i)*s,.18,Math.sin(i)*s,Math.sin(i)*a,0,-Math.cos(i)*a).add(new ar(.09,.12,r*.65,5).translate(0,r*.33,0),7324910,Math.cos(i)*s,.18,Math.sin(i)*s,Math.sin(i)*a,0,-Math.cos(i)*a)}return e.done()})()})),spire:[0,1].map(n=>({solid:new Ee().cyl(.03,.34,1.9,7,7696250,0,.92,0,.04,0,n?.06:-.05).cyl(.02,.2,.9,6,6775404,.34,.42,.12).cyl(.02,.17,.6,6,8354180,-.28,.28,.2-n*.4).rough(.05,n+7).done()})),glowcap:[{solid:new Ee().cyl(.035,.05,.3,6,13623510,0,.15,0).cyl(.03,.04,.18,6,13623510,.2,.09,.1).cyl(.025,.035,.13,6,13623510,-.16,.07,.13).done(),glow:new Ee().cyl(.04,.2,.14,8,5628080,0,.34,0).cyl(.03,.13,.1,8,4575144,.2,.2,.1).cyl(.02,.1,.08,8,5628080,-.16,.15,.13).done()}],cobweb:[0,1].map(n=>{let e=new Ee,t=[14276066,12433353],i=[n?.12:-.1,1.15],r=[0,1,2,3,4,5,6,7].map(s=>{let o=s*.785+.2+n*.2,d=1.25+.3*Math.sin(s*2.3+n);return[i[0]+Math.cos(o)*d*1.1,Math.max(.05,i[1]+Math.sin(o)*d)]}),a=(s,o,d,c,l=0)=>{let h=o[0]-s[0],u=o[1]-s[1];e.box(Math.hypot(h,u),d,d,c,(s[0]+o[0])/2,(s[1]+o[1])/2,l,0,0,Math.atan2(u,h))};return r.forEach((s,o)=>{a(i,s,.045,t[0]);let d=r[(o+1)%8];for(let c of[.3,.55,.8])a([i[0]+(s[0]-i[0])*c,i[1]+(s[1]-i[1])*c-.03],[i[0]+(d[0]-i[0])*c,i[1]+(d[1]-i[1])*c-.03],.035,t[1],.01)}),{solid:e.done()}}),cocoon:[0,1].map(n=>{let e=new Ee().ball(.36,14341348,0,.42,0,.85,1.3,.85).ball(.26,12893394,.32,.24,.16,1,1.05,1);n&&e.ball(.2,14341348,-.28,.18,.2);for(let t=0;t<4;t++)e.box(.62-Math.abs(t-1.5)*.12,.035,.62-Math.abs(t-1.5)*.12,11182266,0,.2+t*.17,0,.15-t*.1,t,.1);return{solid:e.rough(.015,n+3).done()}}),hoard:[{solid:new Ee().box(.95,.46,.6,4863268,0,.23,0).box(.99,.2,.64,5915184,0,.55,0).box(1.01,.08,.66,8226704,0,.44,0).box(.1,.68,.67,8226704,-.34,.33,0).box(.1,.68,.67,8226704,.34,.33,0).box(.18,.2,.06,14857815,0,.42,.34).box(.05,.08,.07,2365980,0,.4,.35).done()}]},Na=class{constructor(e,t){this.w=t;let i=kt("prop"),r=kt("leaf"),a=lm();for(let d of Object.keys(Cu))Cu[d].forEach((c,l)=>{c.solid&&this.pools.set(`${d}${l}s`,new Qn(e,c.solid,i)),c.glow&&this.pools.set(`${d}${l}g`,new Qn(e,c.glow,this.glow[d==="glowcap"?1:0],!1)),c.leaf&&this.pools.set(`${d}${l}l`,new Qn(e,c.leaf,r,!0,a))});let s=new Ee;for(let d=0;d<5;d++)s.box(.32-d%2*.14,.07,.03,6750176,(d%3-1)*.1,.9+d*.5,.39).box(.07,.3,.03,6750176,((d+1)%3-1)*.16,1.1+d*.5,.39);let o=kt("prop",{emissive:3797200,emissiveIntensity:1});this.pools.set("runes",new Qn(e,s.done(),o,!1)),this.runes=this.pools.get("runes").mesh,this.runeMat=o}w;pools=new Map;glow=[kt("prop",{emissive:3114680,emissiveIntensity:.8}),kt("prop",{emissive:2072440,emissiveIntensity:.8})];shakes=new Map;dirty=!0;runes;runeMat;shake(e,t){this.shakes.set(e.join(),t),this.dirty=!0}update(e){for(let[d,c]of this.shakes)e-c>.4&&this.shakes.delete(d);if(!this.dirty&&!this.shakes.size)return;this.dirty=!1;let t=new Map,i=new Map,r=(d,c,l)=>{let h=t.get(d);h||(t.set(d,h=[]),i.set(d,[])),h.push(c),i.get(d).push(l)},a=new Ce(1,1,1),s=new xi,o=new ki;for(let d of this.w.chunks.values())for(let c of d.props){if(d.gone.has(c.i))continue;let l=Cu[c.k],h=Math.floor(c.v*.999*l.length),u=l[h],f=this.shakes.get(`${c.cx},${c.cz},${c.i}`),p=f===void 0?0:Math.sin((e-f)*45)*.045*(1-(e-f)/.4),b=new ot().compose(new k(c.x,c.y-.04,c.z),s.setFromEuler(o.set(p,c.k==="monolith"?c.r*.1:c.k==="cave_mouth"?0:c.r,p)),new k(c.s,c.s,c.s));u.solid&&r(`${c.k}${h}s`,b,a),u.glow&&r(`${c.k}${h}g`,b,a),u.leaf&&r(`${c.k}${h}l`,b,new Ce(u.tints[Math.floor(c.v*97%1*u.tints.length)])),c.k==="monolith"&&r("runes",b,a)}for(let[d,c]of this.pools)c.fill(t.get(d)??[],i.get(d)??[])}*near(e,t,i,r){for(let a of this.w.propsNear(t,i,r))a.k===e&&(yield a)}};ne();var Wi=n=>new Ce(n),Pu={noon:Wi(16773330),low:Wi(16751182),moon:Wi(8365055)},ku={day:Wi(10404846),low:Wi(10849208),night:Wi(3297423)},Bu={day:Wi(9225458),low:Wi(15771516),night:Wi(1320264)},Va=class{sun=new vs(16777215,3);hemi=new Ss(16777215,7039557,1);pool=[];cave=!1;rain=0;grey=0;mist=0;night=0;constructor(e){let t=this.sun.shadow;this.sun.castShadow=!0,t.mapSize.set(2048,2048),t.camera.near=1,t.camera.far=190,t.bias=-6e-4,t.normalBias=.035,e.add(this.sun,this.sun.target,this.hemi);for(let i=0;i<7;i++){let r=new Rs(16751690,0,11,1.5);this.pool.push(r),e.add(r)}}update(e,t,i,r,a,s,o){let d=(D,R)=>D+(R-D)*Math.min(1,e*.35);this.rain=d(this.rain,r==="rain"?1:0),this.grey=d(this.grey,r==="clear"?0:r==="cloudy"?.6:1),this.mist=d(this.mist,r==="mist"?1:r==="rain"?.25:0);let c=Kr(i),l=-Math.cos(c*Math.PI*2),h=this.night=jr(i),u=ai(.62,.12,l)*(1-h),f=1-this.grey*.62,p=(c-.25)*Math.PI*2,b=l>.02,g=b?Math.max(.3,Math.min(1.12,l*1.25)):.95,m=b?-.9+p*.55:.9;this.sun.position.set(Math.cos(m)*Math.cos(g),Math.sin(g),Math.sin(m)*Math.cos(g)).multiplyScalar(100);let M=s.span*1.55+8,v=this.sun.shadow.camera;Math.abs(v.right-M)>1.5&&(v.left=v.bottom=-M,v.right=v.top=M,v.updateProjectionMatrix());let S=M*2/512;this.sun.target.position.set(Math.round(a.x/S)*S,a.y,Math.round(a.z/S)*S),this.sun.position.add(this.sun.target.position);let I=Math.min(1,Math.abs(l-.02)/.1);this.sun.color.copy(Pu.noon).lerp(Pu.low,u).lerp(Pu.moon,b?0:1),this.sun.intensity=(b?3.5-u*.6:.95)*f*I,this.hemi.color.copy(ku.day).lerp(ku.low,u*.8).lerp(ku.night,h),this.hemi.groundColor.set(7303240).lerp(Wi(1712960),h),this.hemi.intensity=1.5-h*.72+this.grey*.15*(1-h),He.uSky.value.copy(Bu.day).lerp(Bu.low,u).lerp(Bu.night,h).lerp(Wi(8227220),this.grey*.5*(1-h)),He.uCloud.value=(.6-this.grey*.5)*(1-h*.7),He.uBand.value=.17-h*.115,He.uWet.value=this.rain,He.uWind.value=1+this.rain*1.3,He.uSight.value=ti*(1-this.mist*.52),He.uInk.value.set(395021).lerp(Wi(5858156),this.mist*.5*(1-h));let T=s.final.uniforms;T.sat.value=1.03-this.grey*.22,T.tint.value.setRGB(1+u*.05-h*.08,1-u*.02,1-u*.08+h*.1),this.cave&&(this.rain=this.mist=0,this.sun.intensity=0,this.hemi.color.set(5925526),this.hemi.groundColor.set(2761779),this.hemi.intensity=.42,He.uSky.value.set(1846336),He.uCloud.value=0,He.uBand.value=.055,He.uWet.value=0,He.uWind.value=.3,He.uSight.value=ti,He.uInk.value.set(328713),T.sat.value=1.03,T.tint.value.setRGB(.95,1,1.07)),o.sort((D,R)=>Math.hypot(D.x-a.x,D.z-a.z)-Math.hypot(R.x-a.x,R.z-a.z)),this.pool.forEach((D,R)=>{let E=o[R];if(!E||Math.hypot(E.x-a.x,E.z-a.z)>40){D.intensity=0;return}D.position.set(E.x,E.y,E.z),D.color.set(E.color??16751690),D.intensity=E.power*(.3+.7*Math.max(this.cave?1:h,this.grey*.4,u*.6))*(E.color?.85+.15*Math.sin(t*1.3):.9+.1*Math.sin(t*11+R*3)*Math.sin(t*7.3+R))})}};ne();var kT=kt("terrain"),BT=kt("water",{transparent:!0,depthWrite:!1}),HT=kt("grass"),Pn=n=>new Ce(n),UT={[et.grass]:Pn(7576140),[et.forest]:Pn(7304248),[et.sand]:Pn(14206092),[et.stone]:Pn(9277323),[et.moss]:Pn(6064704),[et.cave]:Pn(7038320),[et.rock]:Pn(1578268),[et.snow]:Pn(13227232)},LT=Pn(11117655),wT=Pn(5082214),Nc=new Ce;function JT(n,e,t,i){let r=n.chunkAt(e,t),a=r?r.ground[(t-r.cz*32)*32+e-r.cx*32]:n.gen.ground(e,t,(s,o)=>n.h(s,o));if(i.copy(UT[a]),a===et.grass||a===et.moss){let s=Zr(n.gen.seed+70,e/45,t/45,2);i.lerp(s>0?LT:wT,Math.min(.6,Math.abs(s)*1.2))}return i}var Xa=class{constructor(e,t){this.w=e;this.c=t;this.group.add(this.ground());let i=this.water();i&&this.group.add(i),this.regrass()}w;c;group=new ct;grass=null;corners(){let e=33,t=this.c.cx*32,i=this.c.cz*32,r=[],a=new Float32Array(e*e*3),s=(o,d)=>r[(d+1)*34+o+1];for(let o=-1;o<=32;o++)for(let d=-1;d<=32;d++)r.push(JT(this.w,t+d,i+o,new Ce));for(let o=0;o<e;o++)for(let d=0;d<e;d++)Nc.copy(s(d,o)).add(s(d-1,o)).add(s(d,o-1)).add(s(d-1,o-1)).multiplyScalar(.25),a.set([Nc.r,Nc.g,Nc.b],(o*e+d)*3);return a}col;tops(){let{c:e}=this,t=34,i=new Float32Array(t*t),r=this.w.gen.caves,a=r.holds(e.cx*32);for(let s=-1;s<=32;s++)for(let o=-1;o<=32;o++){let d=e.h(o,s);i[(s+1)*t+o+1]=a&&d>=qn?r.shown(e.cx*32+o,e.cz*32+s):d}return(s,o)=>i[(o+1)*t+s+1]}ground(){let{c:e}=this,t=e.cx*32,i=e.cz*32,r=33,a=[],s=[],o=[],d=[],c=[];this.col=this.corners();let l=this.tops(),h=(f,p,b)=>{let g=a.length/3;for(let[m,M,v,S,I,T]of f){a.push(t+m,M,i+v),s.push(...p);let D=(I*r+S)*3;o.push(this.col[D],this.col[D+1],this.col[D+2]),d.push(T<0?0:1+b,Math.max(T,0))}c.push(g,g+1,g+2,g,g+2,g+3)};for(let f=0;f<32;f++)for(let p=0;p<32;p++){let b=l(p,f),g=e.ground[f*32+p],m=g===et.stone||g>=et.cave?1:0;h([[p,b,f,p,f,-1],[p,b,f+1,p,f+1,-1],[p+1,b,f+1,p+1,f+1,-1],[p+1,b,f,p+1,f,-1]],[0,1,0],m);let M=(v,S,I,T,D,R)=>{v<b&&h([[S,b,I,S,I,0],[S,v,I,S,I,b-v],[T,v,D,T,D,b-v],[T,b,D,T,D,0]],R,m)};M(l(p,f+1),p,f+1,p+1,f+1,[0,0,1]),M(l(p,f-1),p+1,f,p,f,[0,0,-1]),M(l(p+1,f),p+1,f+1,p+1,f,[1,0,0]),M(l(p-1,f),p,f,p,f+1,[-1,0,0])}let u=new lt(vm(a,s,o,d,c),kT);return u.castShadow=u.receiveShadow=!0,u}water(){let{c:e}=this,t=e.cx*32,i=e.cz*32,r=[],a=[],s=[],o=[],d=[],c=(h,u)=>{let f=0;for(let[p,b]of[[0,0],[-1,0],[0,-1],[-1,-1]])f+=Math.max(0,-.25-e.h(Math.max(-1,h+p),Math.max(-1,u+b)));return f/4};for(let h=0;h<32;h++)for(let u=0;u<32;u++){if(e.h(u,h)>=-.25)continue;let f=r.length/3;for(let[p,b]of[[0,0],[0,1],[1,1],[1,0]])r.push(t+u+p,-.25,i+h+b),a.push(0,1,0),s.push(1,1,1),o.push(0,c(u+p,h+b));d.push(f,f+1,f+2,f,f+2,f+3)}if(!d.length)return null;let l=new lt(vm(r,a,s,o,d),BT);return l.receiveShadow=!0,l.renderOrder=2,l}regrass(){this.grass&&(this.group.remove(this.grass),this.grass.geometry.dispose());let{c:e,w:t}=this,i=t.gen.seed,r=e.cx*32,a=e.cz*32,s=33,o=new Set;for(let u of e.pieces.values())if(mi(u.t)==="foundation")for(let f=-1;f<1;f++)for(let p=-1;p<1;p++)o.add((u.z+p-a)*32+u.x+f-r);else u.t==="soil"&&o.add((Math.floor(u.z)-a)*32+Math.floor(u.x)-r);for(let u of e.props)if(u.k==="cave_mouth")for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++){let b=Math.floor(u.x)+f-r,g=Math.floor(u.z)+p-a;b>=0&&g>=0&&b<32&&g<32&&o.add(g*32+b)}let d=[],c=[],l=[];for(let u=0;u<32;u++)for(let f=0;f<32;f++){let p=e.ground[u*32+f];if(p===et.sand||p===et.stone||p>=et.cave||o.has(u*32+f))continue;let b=r+f,g=a+u,m=e.h(f,u),M=xt(i+80,b/11,g/11),v=p===et.forest?1.6+M*2:4+M*2.4;for(let S=0;S<v;S++){let I=Ze(i+81+S,b,g),T=Ze(i+91+S,b,g),D=Ze(i+101+S,b,g),R=(u*s+f)*3,E=L=>(this.col[R+L]*(1-I)+this.col[R+3+L]*I)*(1-T)+(this.col[R+s*3+L]*(1-I)+this.col[R+s*3+3+L]*I)*T,A=xt(i+110,b/14,g/14),P=Math.floor(D*2.99),H=.34+.24*D+.1*M;p!==et.forest&&A>.12&&D<.05+A*.14?(P=3+Math.floor(((xt(i+111,b/20,g/20)+1)*2+I)%4),H=.5):p!==et.grass&&D>.86&&(P=7,H=.7);let C=.95+.16*Ze(i+120,b+S,g);d.push(b+I,m,g+T,H),c.push(E(0)*C,E(1)*C,E(2)*C),l.push(P)}}if(!l.length){this.grass=null;return}let h=new xs;h.setAttribute("position",new ze(new Float32Array(12),3)),h.setAttribute("normal",new ze([0,1,0,0,1,0,0,1,0,0,1,0],3)),h.setAttribute("aCorner",new ze([-.5,0,.5,0,.5,1,-.5,1],2)),h.setIndex([0,1,2,0,2,3]),h.setAttribute("aOff",new vn(new Float32Array(d),4)),h.setAttribute("color",new vn(new Float32Array(c),3)),h.setAttribute("aKind",new vn(new Float32Array(l),1)),h.instanceCount=l.length,h.boundingSphere=new Qi(new k(r+32/2,e.h(32/2,32/2),a+32/2),32),this.grass=new lt(h,HT),this.grass.receiveShadow=!0,this.group.add(this.grass)}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{e instanceof lt&&e.geometry.dispose()})}};function vm(n,e,t,i,r){let a=new Tt;return a.setAttribute("position",new ze(n,3)),a.setAttribute("normal",new ze(e,3)),a.setAttribute("color",new ze(t,3)),a.setAttribute("aSide",new ze(i,2)),a.setIndex(r),a.computeBoundingSphere(),a}var Hu=.64,FT=.2,xm=1.4,YT=new Set(["KeyW","KeyA","KeyS","KeyD"]),ym=new Set(["arrow","rock","bobber","web"]),Vc=(n,e)=>((n-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,Xc=class{constructor(e,t,i,r,a,s,o,d){this.net=e;this.sound=i;this.id=t.id,He.uSightOn.value=t.sight?1:0,this.world=new zr(new Ua(t.seed,t.size)),this.clock=t.clock,this.weather=t.weather,this.voice=d,this.map=new Jc(this.world,t.size,t.seen),this.map.home=t.home,this.map.fell=t.fell,He.uAtlas.value=_c(),this.pipe=new Ya(ye("view")),this.scene.background=He.uInk.value,this.scene.matrixWorldAutoUpdate=!0,this.props=new Na(this.scene,this.world),this.structs=new Pc(this.scene,this.world),this.sky=new Va(this.scene),this.parts=new Fa(this.scene),this.builder=new Lc(this.scene,this.world,this.pipe),this.look={name:r,hue:a,hair:s,skin:o,hand:null,eq:{head:null,body:null,off:null}},this.avatar.dress(this.look),this.scene.add(this.avatar.root,this.tile),this.tile.visible=!1,this.tile.renderOrder=8,ye("labels").append(this.prompt,this.meLabel),this.ui=new Uc(c=>e.send(c),()=>this.stations(),c=>i.play(c),()=>this.relook(),()=>this.toggleMic()),this.ui.onSettings=()=>this.applySettings(),this.applySettings();for(let c of t.blocked)this.ui.meet(c,"Blocked player",!0);this.bindInput()}net;sound;world;pipe;scene=new Yn;ui;voice;views=new Map;queue=[];props;structs;sky;parts;builder;me=Ic(0,0,0);prev=new k;err=new k;pos=new k;yaw=0;started=!1;seq=0;pending=[];acc=0;ents=new Map;clockOff=null;avatar=new Ja(!0);look;myAct=0;myActN=0;myActUntil=0;mySay=null;clock=400;weather="clear";stats={hp:100,food:100,dead:!1};hurt=0;keys=new Set;mouse={x:innerWidth/2,y:innerHeight/2,l:!1,m:!1,r:!1,ctrl:!1};aimOn=!1;paused=!1;focus=new k;camYaw=Math.PI/4;zoom=Number(ve.getItem("zoom")??13);smoothY=0;horizon=new Float32Array(wt*tn);horizonKey="";version=0;nextUse=0;ground=null;target=null;hovered=!1;prompt=oe("div",{className:"label under"},oe("div"));meLabel=oe("div",{className:"label"},oe("div"));aiming=!1;guarding=!1;stepAcc=0;forest=0;left=!1;perf={fps:0,ms:0,frames:0,t:0,work:0};id;map;idleLimit=5*6e4;active=performance.now();micLost=!1;applySettings(){this.sound.volumes(Ii),this.voice.volume=Ii.voice,this.voice.mode=Ii.openMic?"open":"push"}idle(){(this.keys.size||this.voice.pressed)&&(this.active=performance.now()),!(performance.now()-this.active<this.idleLimit)&&(this.voice.away=!0,this.voice.on&&(this.voice.disable(),this.micLost=!0),this.micStatus())}stir(){this.active=performance.now(),this.voice.away&&(this.voice.away=!1,this.micLost&&this.ui.note("Welcome back. You can hear people again. Press V to turn your microphone back on."),this.micLost=!1)}async toggleMic(){this.voice.on?this.voice.disable():await this.voice.enable(),this.voice.error&&this.ui.note(this.voice.error,!0)}handlers(){let e=t=>t;return{chunk:e(t=>{let i=this.world.chunk(t.cx,t.cz)??this.world.load(t.cx,t.cz);i.gone=new Set(t.gone);for(let r of t.pieces)this.world.addPiece(r);this.queue.push({cx:t.cx,cz:t.cz}),this.map.touch(t.cx,t.cz),this.touched()}),marks:e(t=>{this.map.home=t.home,this.map.fell=t.fell}),unchunk:e(t=>{let i=bt(t.cx,t.cz);this.views.get(i)?.dispose(),this.views.delete(i),this.queue=this.queue.filter(r=>r.cx!==t.cx||r.cz!==t.cz),this.world.unload(t.cx,t.cz),this.touched()}),prop:e(t=>{let i=this.world.chunk(t.cx,t.cz);i&&(this.world.setGone(i,t.i,t.gone),this.map.touch(t.cx,t.cz),this.touched())}),piece:e(t=>{let i=this.world.findPiece(t.p.id,t.p.x,t.p.z,1);i&&this.world.removePiece(i),this.world.addPiece(t.p),this.pieceChanged(t.p)}),unpiece:e(t=>{let i=this.world.findPiece(t.id,t.x,t.z,1);i&&(this.world.removePiece(i),this.pieceChanged(i))}),ent:e(t=>{let i=this.ents.get(t.id);i||(i={id:t.id,kind:t.k,by:t.by,actor:wc(t.k),buf:[],act:0,actN:0,hp:100,pos:new k,yaw:0,speed:0,stepAt:0},i.actor.root.visible=!1,this.scene.add(i.actor.root),this.ents.set(t.id,i)),t.look&&(i.look=t.look,i.actor.dress?.(t.look),this.ui.meet(t.id,t.look.name),i.label||ye("labels").append(i.label=oe("div",{className:"label"},oe("div"))))}),snap:e(t=>this.snapshot(t)),inv:e(t=>{this.ui.sel=t.sel,this.ui.setInv(t.inv,t.eq)}),box:e(t=>{this.ui.box=t,this.ui.packOpen||(ye("pack").hidden=!1,this.sound.play("door")),this.ui.pack()}),unbox:e(()=>{this.ui.box=null,this.ui.packOpen&&this.ui.pack()}),stats:e(t=>{t.s.hp<this.stats.hp-2&&(this.hurt=1),this.stats=t.s,ye("fallen").hidden=!t.s.dead,t.s.dead&&this.ui.closeAll()}),fx:e(t=>this.effect(t)),note:e(t=>this.ui.note(t.m,t.bad)),report:e(t=>{t.id!==this.id&&this.ui.meet(t.id,t.who),this.ui.reports.push(t),this.ui.note(`${t.by} reported ${t.who}. Press P to see why.`),this.ui.renew()}),got:e(t=>this.ui.got(t.id,t.n)),chat:e(t=>{if(t.id===this.id){this.ui.chat("You",t.m),this.mySay={text:t.m,until:performance.now()+7e3};return}let i=this.ents.get(t.id);this.ui.meet(t.id,i?.look?.name??null),i&&(i.say={text:t.m,until:performance.now()+7e3}),this.ui.chat(i?.look?.name??"Someone unseen",t.m)}),env:e(t=>{this.clock=t.clock,this.weather=t.weather})}}heard(e){this.ui.meet(e,this.ents.get(e)?.look?.name??null)}lost(){this.left=!0}touched(){this.props.dirty=this.structs.dirty=!0,this.version++}pieceChanged(e){this.map.touch(Math.floor(e.x/32),Math.floor(e.z/32)),this.structs.dirty=!0,this.version++,(e.t.startsWith("foundation")||e.t==="soil")&&this.views.get(bt(Math.floor(e.x/32),Math.floor(e.z/32)))?.regrass(),this.ui.packOpen&&this.ui.pack()}snapshot(e){let[t,i,r,a,s,o,d,c,l,h,u]=e.me,f=this.me,p=f.x,b=f.y,g=f.z;if(Object.assign(f,{x:t,y:i,z:r,vy:a,grounded:!!s,stamina:o,winded:!!d,dodge:c,dx:l,dz:h,web:u}),this.pending=this.pending.filter(T=>T.s>e.ack),this.world.chunkAt(t,r))for(let T of this.pending)this.applyInput(T);let m=p-f.x,M=b-f.y,v=g-f.z;!this.started||Math.hypot(m,M,v)>3?(this.started=!0,this.prev.set(f.x,f.y,f.z),this.err.set(0,0,0),this.smoothY=f.y,this.focus.set(f.x,f.y+.9,f.z)):(this.prev.x-=m,this.prev.y-=M,this.prev.z-=v,this.err.x+=m,this.err.y+=M,this.err.z+=v);let S=e.c-performance.now()/1e3;this.clockOff=this.clockOff===null||Math.abs(S-this.clockOff)>.6?S:this.clockOff+(S-this.clockOff)*.08;for(let T of e.g)this.drop(T);let I=new Map(e.e.map(T=>[T[0],T]));for(let T of this.ents.values()){let D=I.get(T.id),R=T.buf[T.buf.length-1];D?(T.buf.push({c:e.c,x:D[1]/100,y:D[2]/100,z:D[3]/100,w:D[4]/100}),T.act=D[5],T.actN=D[6],T.hp=D[7]):R&&T.buf.push({...R,c:e.c}),T.buf.length>20&&T.buf.shift()}}trip=0;landed=!1;below=!1;travel(e){let t=this.world.gen.caves.holds(this.me.x);if(t!==this.below&&(this.below=t,this.landed=!0,this.trip||=e,this.sky.cave=t,He.uCave.value=t?1:0,this.map.recentre()),this.trip){let i=Math.floor(this.me.x/32),r=Math.floor(this.me.z/32),a=[-1,0,1].every(o=>[-1,0,1].every(d=>this.views.has(bt(i+o,r+d)))),s=e-this.trip;(this.landed?a&&s>.3||s>8:s>2)&&(this.trip=0,this.landed=!1)}ye("dark").classList.toggle("on",this.trip>0)}drop(e){let t=this.ents.get(e);t&&(t.actor.dispose(),t.label?.remove(),this.ents.delete(e))}whoosh(e,t,i){this.sound.play("dodge",e,i),this.parts.burst(e,t+.08,i,12,[13221266,12168580,10272597],1.6,.9,2,.45)}effect(e){if(e.k==="dodge"){e.who!==this.id&&this.whoosh(e.x,e.y,e.z);return}this.sound.play(e.k,e.x,e.z);let t=this.parts,{x:i,y:r,z:a}=e;if(e.prop&&this.props.shake(e.prop,He.uTime.value),e.k==="screech"||e.k==="slam")for(let s=0;s<34;s++){let o=s*.185,d=e.k==="slam"?3.4:2;t.emit(i+Math.sin(o)*.8,this.world.heightAt(i,a)+.15,a+Math.cos(o)*.8,Math.sin(o)*d,.7+Math.random(),Math.cos(o)*d,s%2?9077906:13617883,6117478,2,.7,3,.2)}else if(e.k==="mark")for(let s=0;s<5;s++)setTimeout(()=>{for(let o=0;o<26;o++){let d=o*.2417+s;t.emit(i+Math.sin(d)*2.5,r+.12,a+Math.cos(d)*2.5,-Math.sin(d)*.5,.25,-Math.cos(d)*.5,16747100,10631740,2,.4,0,.2)}},s*170);else if(e.k==="venom")for(let s=0;s<9;s++)t.emit(i+(Math.random()-.5)*.6,r+(Math.random()-.3)*.7,a+(Math.random()-.5)*.6,(Math.random()-.5)*.4,.5+Math.random()*.5,(Math.random()-.5)*.4,10940490,4160028,2,.8,.6,.2);else if(e.k==="snare"||e.k==="spit")t.burst(i,r,a,e.k==="snare"?22:9,[15329008,13617883,11182266],1.8,1.6,2,.9);else if(e.k==="chop"||e.k==="fell")t.burst(i,r,a,9,[14267004,10122055,7033401]),e.prop&&t.leaves(i,r+2.6,a,e.k==="fell"?60:5);else if(e.k==="mine")t.burst(i,r,a,11,[12961987,9145738,16769696]);else if(e.k==="hit")t.burst(i,r,a,8,[13784138,10366773],2,1.6);else if(e.k==="build"||e.k==="raze")t.burst(i,r,a,14,[13218956,10127980],2.4,1.2,3);else if(e.k==="pick")t.burst(i,r+.3,a,7,[10272597,14205562],1.4,1.8);else if(e.k==="block")t.burst(i,r,a,12,[14267004,10122055,16769696],1.9,1.4);else if(e.k==="thud")t.burst(i,r,a,5,[13218956],1.2,1);else if(e.k==="plop"||e.k==="nibble")t.burst(i,r+.05,a,e.k==="plop"?9:4,[12575726,8369868],1.1,e.k==="plop"?1.5:.7);else if(e.k==="bite"||e.k==="catch")t.burst(i,r+.05,a,e.k==="bite"?16:26,[15267835,12575726,8369868],1.7,2.4);else if(e.k==="forge")for(let s of[0,280,500])setTimeout(()=>{for(let o=0;o<16;o++){let d=Math.random()*6.283,c=1+Math.random()*2.2;t.emit(i,r,a,Math.cos(d)*c,1.2+Math.random()*2,Math.sin(d)*c,16769162,16738848,1,.5+Math.random()*.4,7,.1,2.6)}},s);else e.k==="vanish"?t.burst(i,r,a,26,[1380383,276e4,4863344],1.6,1.8,3,1):e.k==="dig"||e.k==="plant"?t.burst(i,r,a,e.k==="dig"?14:5,[7294515,5913896,9071176],1.5,1.7):e.k==="craft"&&t.burst(i,r+.4,a,10,[16769162,16169034],1.3,2)}relook(){let e=this.ui.inv[this.ui.sel]?.id??null;this.look={...this.look,hand:e,eq:{head:this.ui.eq.head?.id??null,body:this.ui.eq.body?.id??null,off:this.ui.eq.off?.id??null},back:sm(this.ui.inv,this.ui.sel)},this.avatar.dress(this.look),this.builder.active=e==="hammer",this.builder.palette(this.ui.inv)}get typing(){return document.activeElement instanceof HTMLInputElement&&document.activeElement.type!=="range"&&document.activeElement.type!=="checkbox"}bindInput(){let e=ye("say"),t=ye("view");if(addEventListener("keydown",i=>{if(this.typing){i.code==="Escape"&&(e.classList.remove("open"),document.activeElement.blur());return}if(i.metaKey||i.ctrlKey&&!this.mouse.r||(["Tab","Space"].includes(i.code)&&i.preventDefault(),i.repeat))return;this.keys.add(i.code),this.tap(i.code);let r=i.code.match(/^Digit([1-8])$/);if(r)this.ui.select(Number(r[1])-1);else if(i.code==="KeyE"||i.code==="Tab")this.ui.toggle("pack");else if(i.code==="KeyM")this.map.recentre(),this.ui.toggle("map");else if(i.code==="Escape")this.ui.open?this.ui.closeAll():this.ui.toggle("menu");else{if(Cn&&["KeyP","Enter","KeyV"].includes(i.code))return;if(i.code==="KeyP")this.ui.toggle("people");else if(i.code==="Enter")i.preventDefault(),e.classList.add("open"),e.focus();else if(i.code==="KeyV")this.voice.pressed=!0,this.voice.on||this.toggleMic();else{if(this.stats.dead)return;this.builder.active&&this.builder.key(i.code,this.ui.inv)?this.sound.play("ui"):i.code==="KeyQ"?this.camYaw-=Math.PI/4:i.code==="KeyF"&&(this.camYaw+=Math.PI/4)}}}),!Cn){for(let i of["keydown","pointerdown","wheel"])addEventListener(i,()=>this.stir(),{capture:!0,passive:!0});addEventListener("pointermove",i=>{(i.clientX!==this.mouse.x||i.clientY!==this.mouse.y)&&this.stir()},!0),setInterval(()=>this.idle(),1e3)}addEventListener("keyup",i=>{this.keys.delete(i.code),i.code==="KeyV"&&(this.voice.pressed=!1)}),addEventListener("blur",()=>{this.keys.clear(),this.voice.pressed=!1,this.mouse.l=this.mouse.m=this.mouse.r=!1}),e.onkeydown=i=>{i.key==="Enter"&&(i.stopPropagation(),e.value.trim()&&this.net.send({t:"chat",m:e.value}),e.value="",e.classList.remove("open"),e.blur())},t.addEventListener("mousedown",i=>{if(this.typing&&document.activeElement.blur(),this.ui.open){this.ui.closeAll();return}let r=i.button===0&&i.ctrlKey?2:i.button;r===0&&(this.mouse.l=!0,this.primary(!0)),r===2&&(i.shiftKey&&this.builder.active||!this.openDoor())&&(this.aimOn=!this.aimOn,this.mouse.r=!0,this.mouse.ctrl=i.button===0,this.builder.active&&this.builder.target&&this.net.send({t:"raze",id:this.builder.target.id})),i.button===1&&(i.preventDefault(),this.mouse.m=!0)}),addEventListener("mouseup",i=>{i.button===0&&(this.mouse.l=!1),i.button===(this.mouse.ctrl?0:2)&&(this.mouse.r=!1),i.button===1&&(this.mouse.m=!1)}),addEventListener("pointermove",i=>{this.mouse.m&&(this.camYaw-=i.movementX*.006,this.tiltBy(i.movementY*.003)),this.mouse.x=i.clientX,this.mouse.y=i.clientY}),document.addEventListener("visibilitychange",()=>{Cn&&document.hidden&&!this.left&&(this.paused=!0,this.net.send({t:"pause",on:!0}))}),addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("wheel",i=>{i.preventDefault(),this.zoom=Math.max(9,Math.min(23,this.zoom*(1+Math.sign(i.deltaY)*.07))),ve.setItem("zoom",this.zoom.toFixed(1))},{passive:!1})}pitchAdj=0;tiltBy(e){this.pitchAdj=Math.max(FT-Hu,Math.min(xm-Hu,this.pitchAdj+e))}facing(){return this.ground?Math.atan2(this.ground.x-this.me.x,this.ground.z-this.me.z):this.yaw}get door(){let e=this.target;return this.hovered&&e?.kind==="piece"&&e.piece.t.startsWith("doorway")?e.piece:null}openDoor(){let e=this.door,t=performance.now()/1e3;return!e||this.stats.dead||this.aiming?!1:(this.yaw=Math.atan2(e.x-this.me.x,e.z-this.me.z),this.myAct=Xe.eat,this.myActN++,this.myActUntil=t+.3,this.net.send({t:"act",piece:e.id}),!0)}primary(e=!1){let t=performance.now()/1e3;if(t<this.nextUse||this.stats.dead)return;let i=this.ui.inv[this.ui.sel],r=i?Gt[i.id]:null,a=(h,u)=>{this.myAct=h,this.myActN++,this.myActUntil=t+u},s=this.target,o=s?.kind==="prop"?s.prop:null,d=s?.kind==="piece"?this.door?null:s.piece:o;if(d&&!(o&&Et[o.k].hp)&&!this.aiming&&(!this.builder.active||this.hovered&&this.builder.why)){if(!e)return;this.nextUse=t+.25,this.yaw=Math.atan2(d.x-this.me.x,d.z-this.me.z),a(Xe.eat,.3),o&&Et[o.k].way&&!this.trip&&(this.trip=t,this.landed=!1),this.net.send(o?{t:"act",prop:[o.cx,o.cz,o.i]}:{t:"act",piece:d.id});return}if(this.builder.active){if(!e&&this.builder.why)return;this.nextUse=t+.18;let h=this.builder.piece;if(!h)return;if(this.builder.why)this.ui.note(this.builder.why,!0);else{let{id:u,...f}=h;this.net.send({t:"build",p:f}),a(Xe.swing,.3),this.yaw=this.facing()}return}if(i?.id==="rod"){if(!e)return;this.nextUse=t+.5;let h=this.ground;if(this.line){this.net.send({t:"reel"}),a(Xe.swing,.45);return}let u=h?iu(this.world,this.me,h.x,h.z):"Cast into water";if(u)return this.ui.note(u,!0);this.yaw=this.facing(),a(Xe.swing,.45),this.net.send({t:"cast",x:h.x,z:h.z});return}let c=this.plot;if(c?.ok){if(!e)return;this.nextUse=t+.35,this.yaw=this.facing(),a(c.dig?Xe.swing:Xe.eat,.3),this.net.send({t:"farm",x:c.x,z:c.z});return}if(r?.tool==="hoe"&&c){e&&this.ui.note(c.text,!0);return}if(r?.crop&&!r.food){e&&this.ui.note("Dig soil with a hoe, then click it to plant.",!0);return}if(i&&r&&(r.food||r.heal)){if(!e)return;this.nextUse=t+.75,this.net.send({t:"eat",i:this.ui.sel}),a(Xe.eat,.6);return}if(i?.id==="bow"){if(!this.aiming){e&&this.ui.note("Right click to aim, then left click to shoot.");return}this.nextUse=t+r.cooldown;let h=this.ground;this.net.send({t:"shoot",w:this.facing(),d:h?Math.hypot(h.x-this.me.x,h.z-this.me.z):20,h:h?h.y-this.me.y:0});return}this.nextUse=t+(r?.cooldown??.5);let l=o;this.yaw=l?Math.atan2(l.x-this.me.x,l.z-this.me.z):this.facing(),this.net.send({t:"use",w:this.yaw,prop:l?[l.cx,l.cz,l.i]:void 0}),a(Xe.swing,.3)}applyInput(e){this.world.chunkAt(this.me.x+e.x,this.me.z+e.z)&&Ys(this.world,this.me,{mx:e.x,mz:e.z,jump:!!(e.b&nn.jump),sprint:!!(e.b&nn.sprint),slow:!!(e.b&nn.aim),dodge:!!(e.b&nn.dodge),guard:!!(e.b&nn.guard)})}taps=new Map;tapped=new Set;dodgeAt=0;rush=!1;tap(e){if(!YT.has(e))return;let t=performance.now(),i=t-(this.taps.get(e)??-1e9)<260;this.taps.set(e,i?-1e9:t),i&&(this.tapped.size||(this.dodgeAt=t+45),this.tapped.add(e))}tick(){let e=this.tapped.size>0&&performance.now()>=this.dodgeAt,t=f=>this.keys.has(f)||e&&this.tapped.has(f)?1:0,i=this.typing;if(e)for(let[f,p]of[["KeyA","KeyD"],["KeyW","KeyS"]])this.tapped.has(f)?this.keys.delete(p):this.tapped.has(p)&&this.keys.delete(f);let r=i?0:t("KeyD")-t("KeyA"),a=i?0:t("KeyW")-t("KeyS"),s=Math.sin(this.pipe.yaw),o=Math.cos(this.pipe.yaw),d=o*r-s*a,c=-s*r-o*a,l=Math.hypot(d,c);l>1&&(d/=l,c/=l),this.aiming||this.guarding&&performance.now()/1e3>this.myActUntil?this.yaw=this.facing():l>.1&&performance.now()/1e3>this.myActUntil&&(this.yaw+=Vc(Math.atan2(d,c),this.yaw)*.35),(l<.1&&this.me.dodge<=yc||this.me.winded||this.stats.dead)&&(this.rush=!1);let h={s:++this.seq,x:Math.round(d*1e3)/1e3,z:Math.round(c*1e3)/1e3,b:(!i&&t("Space")?nn.jump:0)|(this.rush||t("ShiftLeft")||t("ShiftRight")?nn.sprint:0)|(this.aiming?nn.aim:0)|(this.guarding?nn.guard:0)|(e&&!i?nn.dodge:0)},u=this.me.dodge;e&&this.tapped.clear(),this.prev.set(this.me.x,this.me.y,this.me.z),this.stats.dead||(this.applyInput(h),this.pending.push(h),this.pending.length>90&&this.pending.shift()),this.me.dodge>u&&(this.rush=!0,!this.aiming&&!this.guarding&&(this.yaw=Math.atan2(this.me.dx,this.me.dz)),this.myAct=Xe.dodge,this.myActN++,this.myActUntil=performance.now()/1e3+.35,this.whoosh(this.me.x,this.me.y,this.me.z)),this.net.send({t:"in",s:h.s,x:h.x,z:h.z,b:h.b,w:Math.round(this.yaw*100)/100})}stations(){let e=new Set;for(let t of this.world.piecesNear(this.me.x,this.me.z,4)){let i=Dt[t.t].station;i&&Math.hypot(t.x-this.me.x,t.z-this.me.z)<4&&e.add(i)}return e}pickGround(e){let t=this.pipe.forward,i=e.clone(),r=Math.min(this.me.y-14,-.25-1);for(i.addScaledVector(t,(this.me.y+18-i.y)/t.y);i.y>r;){i.addScaledVector(t,.12);let a=Math.max(this.world.solid(i.x,i.z)?this.me.y:this.world.heightAt(i.x,i.z),-.25);if(i.y<this.me.y+1.5&&i.y>this.me.y-1)for(let s of this.world.piecesNear(i.x,i.z,.1))Dt[s.t].cls==="slab"&&s.y<this.me.y+.6&&Math.abs(s.x-i.x)<=1&&Math.abs(s.z-i.z)<=1&&(a=Math.max(a,s.y));if(i.y<=a)return i}return null}hover(e,t,i,r){let a=this.pipe.toScreen(new k(e,t,i)),s=this.pipe.toScreen(new k(e,t+r,i)),o=s.x-a.x,d=s.y-a.y,c=Math.max(0,Math.min(1,((this.mouse.x-a.x)*o+(this.mouse.y-a.y)*d)/(o*o+d*d||1)));return Math.hypot(this.mouse.x-a.x-o*c,this.mouse.y-a.y-d*c)*this.pipe.span/innerHeight}plot=null;tile=new lt(new Ki(.96,.1,.96).deleteAttribute("uv"),kt("ghost",{transparent:!0,opacity:.4,depthWrite:!1,vertexColors:!1,color:12124096,emissive:3111484}));get line(){for(let e of this.ents.values())if(e.kind==="bobber"&&e.by===this.id)return e;return null}findTargets(){let{x:e,y:t,z:i}=this.me,r=this.ground??this.pos,a=this.ui.inv[this.ui.sel],s=a?Gt[a.id]:null,o=!s||s.tool==="axe"||s.tool==="pick"||!(s.food||s.heal||s.damage),d=null,c=1,l=null,h=1/0,u=!1;for(let m of this.world.propsNear(e,i,lo+1)){let M=Et[m.k],v=Math.hypot(m.x-e,m.z-i),S=M.tool==="axe";if(M.fixed&&!M.way||Math.abs(m.y-t)>2||v>(M.hp||M.way?lo+M.radius-.3:2.6))continue;let I=this.hover(m.x,m.y,m.z,S?4.5*m.s:m.k==="ladder"?3:M.hp||M.way?1:.7)/(S?1.1:M.way?1.2:M.hp?.95:.75),T=Math.hypot(m.x-r.x,m.z-r.z)*.6+v;I<c&&(c=I,d={kind:"prop",prop:m}),!M.way&&(M.hp||o)&&s?.tool!=="rod"&&s?.tool!=="hoe"&&!s?.crop&&T<h&&(h=T,l={kind:"prop",prop:m})}for(let m of this.world.piecesNear(e,i,lo+1)){let M=m.t.startsWith("doorway"),v=m.t==="bed";if(!(M||v||Dt[m.t].slots)||Math.abs(m.y-t)>1.8)continue;let S=M&&m.r===3?m.x-1:m.x,I=M&&m.r===0?m.z-1:m.z;if(Math.hypot(S-e,I-i)>2.8)continue;let T=this.hover(S,m.y,I,M?2:v?.2:.7)/(v?1:.75);T<c&&(c=T,d={kind:"piece",piece:m})}for(let m of this.ents.values()){if(ym.has(m.kind)||Math.hypot(m.pos.x-e,m.pos.z-i)>3.3)continue;let M=this.hover(m.pos.x,m.pos.y,m.pos.z,m.kind==="player"||m.kind==="shade"||m.kind==="broodmother"?1.6:m.kind==="goblin"||m.kind==="slinger"?1.15:.8)/.75;M<c&&(c=M,d=null,u=!0),Math.hypot(m.pos.x-r.x,m.pos.z-r.z)<1.5&&(l=null)}this.plot=null;let f=nm(this.world,r.x,r.z),p=Math.hypot(r.x-e,r.z-i)<qh;if(!d&&!u&&this.ground&&p){let m=Math.floor(r.x)+.5,M=Math.floor(r.z)+.5;if(f?.crop){let v=eu(f,this.clock),S=Js[f.crop];v>=1?d={kind:"piece",piece:f}:this.plot={x:m,z:M,ok:!1,dig:!1,text:`Growing ${S.name}: ${Math.floor(v*100)}%`}}else if(s?.tool==="hoe"){let v=rm(this.world,this.me,r.x,r.z);this.plot={x:m,z:M,ok:!v,dig:!0,text:v??"Dig here"}}else s?.crop&&f?this.plot={x:m,z:M,ok:!0,dig:!1,text:"Plant "+Js[s.crop].name}:f&&(this.plot={x:m,z:M,ok:!1,dig:!1,text:"Bare soil. Hold seeds to plant."})}let b=this.tile,g=this.plot;b.visible=!!g&&g.ok&&!this.stats.dead,g&&b.visible&&b.position.set(g.x,this.world.heightAt(g.x,g.z)+.07,g.z),this.hovered=!!d,this.target=d??(u?null:l)}showPrompt(){let e=this.prompt.firstChild,t=null,i="",r="",a=this.target;if(a&&!this.stats.dead&&!this.ui.open&&!this.aiming&&(!this.builder.active||this.door||this.hovered&&this.builder.why&&!(a.kind==="prop"&&Et[a.prop.k].hp)))if(i=this.door?"Right click":"Click",a.kind==="piece"){let c=a.piece,l=c.t.startsWith("doorway");t=new k(l&&c.r===3?c.x-1:c.x,c.y,l&&c.r===0?c.z-1:c.z),r=l?c.open?"Close door":"Open door":c.crop?`Harvest ${Js[c.crop].name}`:c.t==="bed"?"Sleep here from now on":c.t==="loot"?c.own===this.id?"Open your loot bag":`${c.who}'s loot bag`:`Open ${Dt[c.t].name.toLowerCase()}`}else{let c=a.prop,l=Et[c.k];if(t=new k(c.x,c.y,c.z),l.way)r=l.way==="down"?"Climb down into the cave":"Climb up to the surface";else if(!l.hp)r=c.k==="hoard"?"Open the lost strongbox":c.k==="cache"?"Open the forgotten cache":`Gather ${l.name.toLowerCase()}`;else{let h=Gt[this.ui.inv[this.ui.sel]?.id??"wood"],u=h.tool===l.tool,f=u&&(h.power??1)<(l.hardness??0);r=(l.tool==="axe"?"Chop ":"Mine ")+l.name.toLowerCase()+(f||!u&&l.hardness?` (needs a ${am(l.hardness)})`:u?"":l.tool==="axe"?" (slow without an axe)":" (slow without a pick)")}}let s=this.line,o=this.ui.inv[this.ui.sel]?.id==="rod"&&!this.stats.dead&&!this.ui.open,d=!!s&&s.act===Xe.swing;if(o&&s)t=s.pos,i="Click",r=d?"Reel it in!":"Reel in";else if(o&&!t&&this.ground&&!iu(this.world,this.me,this.ground.x,this.ground.z))t=this.ground,i="Click",r="Cast here";else if(!t&&this.plot&&!this.stats.dead&&!this.ui.open&&!this.aiming){let c=this.plot;t=new k(c.x,this.world.heightAt(c.x,c.z),c.z),i=c.ok?"Click":"",r=c.text}this.prompt.classList.toggle("now",d),this.prompt.hidden=!t,t&&(e.dataset.k!==i+r&&(e.dataset.k=i+r,e.replaceChildren(oe("span",{className:"prompt"},...i?[pu(i)," "+r]:[r]))),this.place(this.prompt,t))}place(e,t){let i=this.pipe.toScreen(t);e.style.transform=`translate(${Math.round(i.x)}px,${Math.round(i.y)}px)`}guide(){let e=this.ui.inv,t=(...s)=>e.some(o=>o&&s.includes(o.id)),i=pu;if(ve.getItem("guided")==="1"||this.stats.dead)return this.ui.hint("",[]);let a=this.stations();e.some(s=>s&&Gt[s.id].tool==="axe")?t("hammer")?!a.has("campfire")&&![...this.structs.fires].length?this.ui.hint("Before dark",["Hold the hammer, choose the campfire and click to place it. Wolves keep away from fire."]):[...this.world.chunks.values()].some(s=>[...s.pieces.values()].some(o=>o.t.startsWith("roof")))?(ve.setItem("guided","1"),this.ui.note("The rest is yours to find.")):this.ui.hint("Shelter",["Lay a foundation, raise walls and a doorway, then a roof. ",i("R")," rotates, ",i("X")," goes up a storey."]):this.ui.hint("Timber",["Hold the axe (",i("1"),"-",i("8"),") and click a tree to fell it. Then craft a builder's hammer."]):Xn(e,"wood")<2||Xn(e,"stone")<2||Xn(e,"fibre")<1?this.ui.hint("First light",["Walk up to fallen branches, loose stones and tall fibre, and ",i("click")," to gather them. You need 2 wood, 2 stone and 1 fibre for an axe."]):this.ui.hint("Hands remember",["Open your pack with ",i("E")," and craft a stone axe."])}last=performance.now();start(){ye("hud").hidden=!1;let e=()=>{requestAnimationFrame(e);let t=performance.now(),i=Math.min(.1,(t-this.last)/1e3);this.last=t,this.started&&this.frame(i);let r=performance.now()-t;this.perf.work+=r,this.perf.frames++,t-this.perf.t>1e3&&(this.perf.fps=this.perf.frames*1e3/(t-this.perf.t),this.perf.ms=this.perf.work/this.perf.frames,this.perf.frames=this.perf.work=0,this.perf.t=t,this.net.send({t:"ping",c:t}),this.structs.grow(this.clock),this.guide())};e()}frame(e){let t=He.uTime.value+=e,i=performance.now()/1e3,r=this.me,a=Cn&&!ye("menu").hidden;for(a!==this.paused&&(this.paused=a,this.net.send({t:"pause",on:a})),a||(this.clock+=e,this.left||(this.acc+=e)),this.acc=Math.min(this.acc,.2);this.acc>=ei;)this.tick(),this.acc-=ei;this.travel(i);for(let E=this.trip?3:1;E>0&&this.queue.length;E--){this.queue.sort((C,L)=>Math.hypot((C.cx+.5)*32-r.x,(C.cz+.5)*32-r.z)-Math.hypot((L.cx+.5)*32-r.x,(L.cz+.5)*32-r.z));let A=this.queue.shift(),P=this.world.chunk(A.cx,A.cz),H=bt(A.cx,A.cz);if(P&&!this.views.has(H)){let C=new Xa(this.world,P);this.views.set(H,C),this.scene.add(C.group)}}this.err.multiplyScalar(Math.exp(-e*12));let s=this.acc/ei;this.pos.set(this.prev.x+(r.x-this.prev.x)*s,this.prev.y+(r.y-this.prev.y)*s,this.prev.z+(r.z-this.prev.z)*s).add(this.err),this.smoothY+=(this.pos.y-this.smoothY)*(r.grounded?1-Math.exp(-e*18):1),this.pos.y=this.smoothY;let o=this.ui.inv[this.ui.sel]?.id;if((o!=="bow"||this.stats.dead||this.ui.open)&&(this.aimOn=!1),this.aiming=this.aimOn,this.guarding=this.mouse.r&&this.ui.eq.off?.id==="shield"&&o!=="bow"&&!this.builder.active&&!r.winded&&!this.stats.dead&&!this.ui.open,!this.typing&&!this.ui.open){let E=A=>this.keys.has(A)?1:0;this.camYaw+=(E("ArrowRight")-E("ArrowLeft"))*e*2,this.tiltBy((E("ArrowUp")-E("ArrowDown"))*e*.8)}let d=this.pipe,c=this.builder.active&&this.builder.topDown,l=1-Math.exp(-e*7);d.yaw+=(this.camYaw-d.yaw)*l,d.pitch+=(Math.max(this.below?.55:0,Math.asin(Math.min(1,d.span/78)),Math.min(xm,(c?.98:Hu)+this.pitchAdj))-d.pitch)*l,d.span+=((this.aiming?Math.max(26,this.zoom*1.6):c?Math.max(this.zoom,19):this.zoom)-d.span)*l,d.tilt+=((Ii.tilt&&!this.aiming&&!c?1:0)-d.tilt)*l;let h=new k(this.pos.x,this.pos.y+.95,this.pos.z);if(this.aiming){let E=(this.mouse.x/innerWidth-.5)*9,A=(.5-this.mouse.y/innerHeight)*9,P=-He.uToCam.value.x,H=-He.uToCam.value.y;h.x+=d.right.x*E+P*A,h.z+=d.right.z*E+H*A}this.focus.lerp(h,1-Math.exp(-e*10)),d.aim(this.focus),He.uCamR.value.copy(d.right),He.uCamU.value.copy(d.up),He.uFeet.value.copy(this.pos),He.uPlayerV.value.copy(this.pos).setY(this.pos.y+.9).applyMatrix4(d.cam.matrixWorldInverse),He.uToCam.value.set(-d.forward.x,-d.forward.z).normalize();let u=this.world.isUnderCover(r.x,r.y,r.z);He.uCutY.value=this.builder.active?this.world.baseY(r.x,r.z)+(this.builder.level+1)*2.5+(this.builder.shape==="roof"?4:.05):u!==null?u-.22:1e4,He.uCutFront.value=u!==null&&!this.builder.active?1:0;let f=this.pos.x,p=this.pos.y+Qf,b=this.pos.z,g=`${f.toFixed(2)},${p.toFixed(2)},${b.toFixed(2)},${this.version}`;if(He.uSightOn.value&&g!==this.horizonKey){this.horizonKey=g,i0(this.world,f,p,b,this.horizon);for(let E=0;E<this.horizon.length;E++)su[E]=VT(this.horizon[E]);He.uHorizon.value.needsUpdate=!0,He.uEye.value.set(f,p,b)}let m=d.ray(this.mouse.x,this.mouse.y,new k);this.ground=this.pickGround(m),this.builder.update(m,r,this.ground),this.ui.moved(),this.ui.open||this.findTargets(),this.mouse.l&&!this.ui.open&&this.primary(),r.web>0&&Math.random()<e*40&&this.parts.emit(this.pos.x+(Math.random()-.5)*.7,this.pos.y+.1+Math.random()*1.1,this.pos.z+(Math.random()-.5)*.7,0,.1,0,15855351,12433353,2,.5,.4,.1);let M=[...this.ents.values()].find(E=>E.kind==="broodmother"&&E.actor.root.visible&&(E.woke=E.woke&&!(E.hp===100&&!E.act&&E.speed<.05&&Math.hypot(E.pos.x-r.x,E.pos.z-r.z)>14)||E.act>0||E.hp<100)&&Math.hypot(E.pos.x-r.x,E.pos.z-r.z)<20);ye("boss").hidden=!M,this.below&&this.sound.prepare(),this.sound.battle(!!M&&!this.stats.dead),M&&(ye("boss").querySelector("i").style.transform=`scaleX(${M.hp/100})`);let v=Math.hypot(r.x-this.prev.x,r.z-this.prev.z)/ei,S=au(r);this.myAct&&i>this.myActUntil&&(this.myAct=0),this.avatar.root.position.copy(this.pos),this.avatar.root.rotation.y+=Vc(this.yaw,this.avatar.root.rotation.y)*(1-Math.exp(-e*20)),this.avatar.update(e,t,{speed:v,grounded:r.grounded,swim:S,vy:r.vy,act:this.stats.dead?Xe.dead:this.aiming&&this.myAct!==Xe.dodge?Xe.aim:this.myAct||(this.guarding?Xe.guard:this.line?Xe.fish:0),actN:this.myActN}),v>.5&&r.grounded&&(this.stepAcc+=v*e)>1.7&&(this.stepAcc=0,this.footstep(this.pos.x,this.pos.y,this.pos.z));let I=[],T=new k;this.avatar.torchPos(T)&&(this.parts.fire(T.x,T.y,T.z,.34,e),I.push({x:T.x,y:T.y+.25,z:T.z,power:13}));let D=i+(this.clockOff??0)-.14;for(let E of this.ents.values()){let A=E.buf;if(!A.length)continue;let P=A.length-1;for(;P>0&&A[P-1].c>=D;)P--;let H=A[P],C=A[Math.max(0,P-1)],L=H===C?1:Math.max(0,Math.min(1,(D-C.c)/(H.c-C.c||1))),Y=E.pos.x,K=E.pos.z,N=!E.actor.root.visible;E.pos.set(C.x+(H.x-C.x)*L,C.y+(H.y-C.y)*L,C.z+(H.z-C.z)*L);let z=N?0:Math.hypot(E.pos.x-Y,E.pos.z-K)/Math.max(e,.001);E.speed+=(z-E.speed)*Math.min(1,e*12),E.yaw=C.w+Vc(H.w,C.w)*L;let X=E.actor.root;X.visible=!0,X.position.copy(E.pos),X.rotation.y=N?E.yaw:X.rotation.y+Vc(E.yaw,X.rotation.y)*(1-Math.exp(-e*14));let Q=this.world.heightAt(E.pos.x,E.pos.z);E.kind==="shade"&&E.actor.root.visible&&Math.random()<e*14&&this.parts.emit(E.pos.x+(Math.random()-.5)*.6,E.pos.y+.2+Math.random()*1.6,E.pos.z+(Math.random()-.5)*.6,(Math.random()-.5)*.3,.35,(Math.random()-.5)*.3,276e4,854294,2,1.1,-.05,.2),E.actor.update(e,t,{speed:E.speed,grounded:E.pos.y-Q<.4||Math.abs(H.y-C.y)<.02,swim:E.pos.y<-.25-.8,vy:H.y-C.y,act:E.act,actN:E.actN}),E.speed>.6&&(E.stepAt+=E.speed*e)>1.8&&(E.stepAt=0,!ym.has(E.kind)&&E.kind!=="shade"&&this.footstep(E.pos.x,E.pos.y,E.pos.z)),E.actor.torchPos?.(T)&&(this.parts.fire(T.x,T.y,T.z,.34,e),I.push({x:T.x,y:T.y+.25,z:T.z,power:13})),E.label&&this.tag(E.label,E.pos,E.look.name,E.say,this.voice.speaking(E.id)&&!this.ui.silenced(E.id))}for(let E of this.ents.values())if(E.actor.line&&E.actor.root.visible){let A=E.by===this.id?this.avatar:this.ents.get(E.by)?.actor;E.actor.line(A?.root.visible&&A.rodTip?.(T)?T:null)}this.mySay&&performance.now()>this.mySay.until&&(this.mySay=null),this.meLabel.hidden=!this.mySay,this.mySay&&this.tag(this.meLabel,this.pos,"",this.mySay,!1);let R=0;for(let E of this.structs.fires){let A=Math.hypot(E.x-r.x,E.z-r.z);if(A>34)continue;if(E.t==="crystal_lamp"){I.push({x:E.x,y:E.y+1.25,z:E.z,power:17,color:10476799});continue}let P=E.t==="lamp",H=E.t==="blast_furnace",C=H||E.t==="furnace",L=C?E.x+Math.sin(E.r)*(H?.62:.5):E.x,Y=C?E.z+Math.cos(E.r)*(H?.62:.5):E.z,K=E.y+(P?1.6:.25);this.parts.fire(L,K,Y,P?.4:H?.6:C?.45:1.15,e),H&&this.parts.fire(E.x,E.y+2.1,E.z,.6,e),I.push({x:C?E.x+Math.sin(E.r)*.9:L,y:K+.55,z:C?E.z+Math.cos(E.r)*.9:Y,power:P?14:H?15:C?9:24}),R=Math.max(R,1-A/9)}for(let E of this.props.near("monolith",r.x,r.z,34))I.push({x:E.x+Math.sin(E.r*.1)*.9,y:E.y+1.7,z:E.z+Math.cos(E.r*.1)*.9,power:8,color:3797200});if(this.props.runeMat.emissiveIntensity=.75+.45*Math.sin(t*.9)+this.sky.night*1.1,this.below)for(let E of this.world.propsNear(r.x,r.z,18))E.k==="crystal"?I.push({x:E.x,y:E.y+1.2,z:E.z,power:6,color:7325951}):E.k==="glowcap"?I.push({x:E.x,y:E.y+.6,z:E.z,power:2.5,color:5234864}):E.k==="cocoon"?I.push({x:E.x,y:E.y+1.3,z:E.z,power:3.5,color:12165876}):E.k==="ladder"&&I.push({x:E.x,y:E.y+3,z:E.z,power:7+9*(1-this.sky.night),color:this.sky.night>.5?10467583:16772299});if(this.props.update(t),this.structs.update(),this.sky.update(e,t,this.clock,this.weather,this.focus,d,I),this.atmosphere(e),this.parts.update(e,this.focus,this.sky.rain),this.hurt=Math.max(0,this.hurt-e*2),d.final.uniforms.hurt.value=Math.max(this.hurt,this.stats.hp<25?.45+.15*Math.sin(t*4):0),Math.random()<e*2){let E=0;for(let P of this.world.propsNear(r.x,r.z,12))Et[P.k].tool==="axe"&&E++;this.forest=Math.min(1,E/14);let A=0;for(let P=0;P<12;P++)this.world.heightAt(r.x+Math.cos(P*.52)*7,r.z+Math.sin(P*.52)*7)<-.25&&A++;this.water=A/12}this.sound.listener(this.pos.x,this.pos.z,d.right.x,d.right.z),this.sound.update(e,{night:jf(this.clock)&&this.forest>.35?.45:jr(this.clock),rain:this.sky.rain,forest:this.forest,fire:Math.max(0,R),water:this.water,cave:this.below}),this.voice.update(f,p,b,d.forward.x,d.forward.z,(E,A)=>mo(this.world,f,p,b,A[0],A[1],A[2])),this.ui.vitals(this.stats.hp,this.stats.food,r.stamina,r.winded),this.ui.dial(this.clock,this.below?"cave":this.weather),this.micStatus(),this.showPrompt(),this.map.update(r,this.yaw,d.yaw,[...this.ents.values()].filter(E=>E.kind==="player"&&E.actor.root.visible).map(E=>({x:E.pos.x,z:E.pos.z,hue:"#"+Qs[E.look?.hue??0].toString(16).padStart(6,"0"),name:E.look?.name})),Ii.minimap),d.render(this.scene)}water=0;tag(e,t,i,r,a){let s=e.firstChild,o=r&&performance.now()<r.until?r.text:"",d=i+"|"+o+a;s.dataset.k!==d&&(s.dataset.k=d,s.replaceChildren(...o?[oe("span",{className:"say",textContent:o})]:[],...i?[oe("span",{className:a?"talk":"",textContent:a?i+" (speaking)":i})]:[])),this.place(e,new k(t.x,t.y+2.15,t.z))}footstep(e,t,i){if(t<-.25){this.sound.play("splash",e,i),this.parts.burst(e,-.25,i,6,[12575718,9422544],1.3,1.6);return}let r=t-this.world.heightAt(e,i)>.1;this.sound.play(r?"stepHard":"step",e,i),!r&&Math.random()<.5&&this.parts.burst(e,t+.05,i,2,this.below?[9077906,6117478]:[12168580,10272597],.7,.8,1,.35)}atmosphere(e){let t=this.sky.night,i=()=>(Math.random()-.5)*26,r=this.focus.x+i(),a=this.focus.z+i(),s=this.world.heightAt(r,a);if(this.below){!this.world.solid(r,a)&&Math.random()<e*7&&this.parts.emit(r,s+.4+Math.random()*2.2,a,.08,.04,.05,9407132,4867670,1,4,0,0,.8);for(let o of this.world.propsNear(this.me.x,this.me.z,14))o.k==="ladder"&&this.sky.night<.5&&Math.random()<e*9&&this.parts.emit(o.x+(Math.random()-.5)*1.4,o.y+1+Math.random()*3,o.z+(Math.random()-.5)*1.4,.03,-.12,.02,16773324,16769696,1,3,0,0,1.3);return}t>.5&&this.sky.rain<.3&&Math.random()<e*12&&s>0&&this.parts.emit(r,s+.4+Math.random()*1.3,a,(Math.random()-.5)*.5,.1,(Math.random()-.5)*.5,14221178,10149978,1,3+Math.random()*3,0,0,2.6,!0),t<.4&&this.sky.rain<.3&&Math.random()<e*9&&this.parts.emit(r,s+.5+Math.random()*2.5,a,.25,.05,.12,16774084,16771488,1,4+Math.random()*3,0,0,1.1,!0),this.forest>.1&&Math.random()<e*5*this.forest&&this.parts.emit(r,s+4,a,.5,-.5,.25,12173390,9076538,2,5,.1,.3),this.sky.rain>.3&&Math.random()<e*60*this.sky.rain&&this.parts.emit(r,Math.max(s,-.25)+.05,a,0,.7,0,12572390,10467014,1,.16,5)}micKey="";micStatus(){let e=this.voice,t=[...e.speakers.keys()].filter(a=>e.speaking(a)&&!this.ents.has(a)&&!this.ui.silenced(a)).length,i=e.away?"Away: voice chat is off":t?"You hear a voice, out of sight":e.transmitting?"Speaking":e.on?Ii.openMic?"Microphone open":"Hold V to talk":"V to talk nearby";if(i===this.micKey)return;this.micKey=i;let r=ye("mic");r.textContent=i,r.classList.toggle("live",e.transmitting||t>0)}},Im=new Float32Array(1),NT=new Uint32Array(Im.buffer);function VT(n){Im[0]=n;let e=NT[0],t=e>>>16&32768,i=(e>>>23&255)-112;return i<=0?t:i>=31?t|31743:t|i<<10|e>>>13&1023}ne();ne();ne();ne();var Uu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return XT(e).buffer}};function XT(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let a=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(a,i),i+=r.byteLength}return t}function Ju(n){return new Lu(n).unpack()}function Fu(n){let e=new wu,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Lu=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",a,s;for(;i<e;)a=t[i],a<160?(s=a,i++):(a^192)<32?(s=(a&31)<<6|t[i+1]&63,i+=2):(a^224)<16?(s=(a&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(s=(a&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(s);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,s=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*s}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},wu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let a=this.pack(e[r]);return a instanceof Promise?a.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,a=Math.floor(r*2**52),s=2**32,o=t<<31|i+1023<<20|a/s&1048575,d=a%s;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(d)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=a=>{if(a<t.length){let s=t[a];if(e.hasOwnProperty(s)){this.pack(s);let o=this.pack(e[s]);if(o instanceof Promise)return o.then(()=>r(a+1))}return r(a+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Uu,this._textEncoder=new TextEncoder}};ne();ne();ne();var $m=!0,_m=!0;function Qa(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function kn(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Ks("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,a=r.addEventListener;r.addEventListener=function(o,d){if(o!==e)return a.apply(this,arguments);let c=l=>{let h=t(l);h&&(d.handleEvent?d.handleEvent(h):d(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(d,c),a.apply(this,[o,c])};let s=r.removeEventListener;r.removeEventListener=function(o,d){if(o!==e||!this._eventMap||!this._eventMap[e])return s.apply(this,arguments);if(!this._eventMap[e].has(d))return s.apply(this,arguments);let c=this._eventMap[e].get(d);return this._eventMap[e].delete(d),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,s.apply(this,[o,c])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function Cm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):($m=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Pm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(_m=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Ks(){if(typeof window=="object"){if($m)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ka(n,e){_m&&console.warn(n+" is deprecated, please use "+e+" instead.")}function km(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Qa(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Qa(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Qa(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Qa(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Am(n){return Object.prototype.toString.call(n)==="[object Object]"}function Nu(n){return Am(n)?Object.keys(n).reduce(function(e,t){let i=Am(n[t]),r=i?Nu(n[t]):n[t],a=i&&!Object.keys(r).length;return r===void 0||a?e:Object.assign(e,{[t]:r})},{}):n}function Yu(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Yu(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{Yu(n,n.get(r),t)})}))}function Vu(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let a=[];return n.forEach(s=>{s.type==="track"&&s.trackIdentifier===e.id&&a.push(s)}),a.forEach(s=>{n.forEach(o=>{o.type===i&&o.trackId===s.id&&Yu(n,o,r)})}),r}var jc={};co(jc,{fixNegotiationNeeded:()=>Gu,shimAddTrackRemoveTrack:()=>Zu,shimAddTrackRemoveTrackWithNative:()=>Hm,shimGetSendersWithDtmf:()=>Ku,shimGetUserMedia:()=>Qc,shimMediaStream:()=>Xu,shimOnTrack:()=>Qu,shimPeerConnection:()=>Kc,shimSenderReceiverGetStats:()=>ju});ne();ne();var Bm=Ks;function Qc(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let d={};return Object.keys(o).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let l=typeof o[c]=="object"?o[c]:{ideal:o[c]};l.exact!==void 0&&typeof l.exact=="number"&&(l.min=l.max=l.exact);let h=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(l.ideal!==void 0){d.optional=d.optional||[];let u={};typeof l.ideal=="number"?(u[h("min",c)]=l.ideal,d.optional.push(u),u={},u[h("max",c)]=l.ideal,d.optional.push(u)):(u[h("",c)]=l.ideal,d.optional.push(u))}l.exact!==void 0&&typeof l.exact!="number"?(d.mandatory=d.mandatory||{},d.mandatory[h("",c)]=l.exact):["min","max"].forEach(u=>{l[u]!==void 0&&(d.mandatory=d.mandatory||{},d.mandatory[h(u,c)]=l[u])})}),o.advanced&&(d.optional=(d.optional||[]).concat(o.advanced)),d},r=function(o,d){if(e.version>=61)return d(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let c=function(l,h,u){h in l&&!(u in l)&&(l[u]=l[h],delete l[h])};o=JSON.parse(JSON.stringify(o)),c(o.audio,"autoGainControl","googAutoGainControl"),c(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let c=o.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let l=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!l)){delete o.video.facingMode;let h;if(c.exact==="environment"||c.ideal==="environment"?h=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(u=>{u=u.filter(p=>p.kind==="videoinput");let f=u.find(p=>h.some(b=>p.label.toLowerCase().includes(b)));return!f&&u.length&&h.includes("back")&&(f=u[u.length-1]),f&&(o.video.deviceId=c.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=i(o.video),Bm("chrome: "+JSON.stringify(o)),d(o)})}o.video=i(o.video)}return Bm("chrome: "+JSON.stringify(o)),d(o)},a=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},s=function(o,d,c){r(o,l=>{t.webkitGetUserMedia(l,d,h=>{c&&c(a(h))})})};if(t.getUserMedia=s.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(d){return r(d,c=>o(c).then(l=>{if(c.audio&&!l.getAudioTracks().length||c.video&&!l.getVideoTracks().length)throw l.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return l},l=>Promise.reject(a(l))))}}}function Xu(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Qu(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",a=>{let s;n.RTCPeerConnection.prototype.getReceivers?s=this.getReceivers().find(d=>d.track&&d.track.id===a.track.id):s={track:a.track};let o=new Event("track");o.track=a.track,o.receiver=s,o.transceiver={receiver:s},o.streams=[r.stream],this.dispatchEvent(o)}),r.stream.getTracks().forEach(a=>{let s;n.RTCPeerConnection.prototype.getReceivers?s=this.getReceivers().find(d=>d.track&&d.track.id===a.id):s={track:a};let o=new Event("track");o.track=a,o.receiver=s,o.transceiver={receiver:s},o.streams=[r.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else kn(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Ku(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,a){return{track:a,get dtmf(){return this._dtmf===void 0&&(a.kind==="audio"?this._dtmf=r.createDTMFSender(a):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,d){let c=r.apply(this,arguments);return c||(c=e(this,o),this._senders.push(c)),c};let a=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){a.apply(this,arguments);let d=this._senders.indexOf(o);d!==-1&&this._senders.splice(d,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._senders=this._senders||[],t.apply(this,[a]),a.getTracks().forEach(s=>{this._senders.push(e(this,s))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){this._senders=this._senders||[],i.apply(this,[a]),a.getTracks().forEach(s=>{let o=this._senders.find(d=>d.track===s);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function ju(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=r.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>Vu(o,s.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let a=i.apply(this,[]);return a.forEach(s=>s._pc=this),a}),kn(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let a=this;return this._pc.getStats().then(s=>Vu(s,a.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],a,s,o;return this.getSenders().forEach(d=>{d.track===r&&(a?o=!0:a=d)}),this.getReceivers().forEach(d=>(d.track===r&&(s?o=!0:s=d),d.track===r)),o||a&&s?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):a?a.getStats():s?s.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Hm(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(s=>this._shimmedLocalStreams[s][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(s,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let d=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(d)===-1&&this._shimmedLocalStreams[o.id].push(d):this._shimmedLocalStreams[o.id]=[o,d],d};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._shimmedLocalStreams=this._shimmedLocalStreams||{},s.getTracks().forEach(c=>{if(this.getSenders().find(h=>h.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let d=this.getSenders().filter(c=>o.indexOf(c)===-1);this._shimmedLocalStreams[s.id]=[s].concat(d)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[s.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(s){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},s&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let d=this._shimmedLocalStreams[o].indexOf(s);d!==-1&&this._shimmedLocalStreams[o].splice(d,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),r.apply(this,arguments)}}function Zu(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Hm(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let l=t.apply(this);return this._reverseStreams=this._reverseStreams||{},l.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(l){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},l.getTracks().forEach(h=>{if(this.getSenders().find(f=>f.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[l.id]){let h=new n.MediaStream(l.getTracks());this._streams[l.id]=h,this._reverseStreams[h.id]=l,l=h}i.apply(this,[l])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(l){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[l.id]||l]),delete this._reverseStreams[this._streams[l.id]?this._streams[l.id].id:l.id],delete this._streams[l.id]},n.RTCPeerConnection.prototype.addTrack=function(l,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(b=>b===l))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(b=>b.track===l))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let p=this._streams[h.id];if(p)p.addTrack(l),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let b=new n.MediaStream([l]);this._streams[h.id]=b,this._reverseStreams[b.id]=h,this.addStream(b)}return this.getSenders().find(b=>b.track===l)};function a(c,l){let h=l.sdp;return Object.keys(c._reverseStreams||[]).forEach(u=>{let f=c._reverseStreams[u],p=c._streams[f.id];h=h.replace(new RegExp(p.id,"g"),f.id)}),new RTCSessionDescription({type:l.type,sdp:h})}function s(c,l){let h=l.sdp;return Object.keys(c._reverseStreams||[]).forEach(u=>{let f=c._reverseStreams[u],p=c._streams[f.id];h=h.replace(new RegExp(f.id,"g"),p.id)}),new RTCSessionDescription({type:l.type,sdp:h})}["createOffer","createAnswer"].forEach(function(c){let l=n.RTCPeerConnection.prototype[c],h={[c](){let u=arguments;return arguments.length&&typeof arguments[0]=="function"?l.apply(this,[p=>{let b=a(this,p);u[0].apply(null,[b])},p=>{u[1]&&u[1].apply(null,p)},arguments[2]]):l.apply(this,arguments).then(p=>a(this,p))}};n.RTCPeerConnection.prototype[c]=h[c]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=s(this,arguments[0]),o.apply(this,arguments))};let d=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=d.get.apply(this);return c.type===""?c:a(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(l){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!l._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(l._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(b=>l.track===b)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(l.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Kc(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function Gu(n,e){e.version>102||kn(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Wc={};co(Wc,{shimAddTransceiver:()=>nf,shimCreateAnswer:()=>sf,shimCreateOffer:()=>af,shimGetDisplayMedia:()=>Um,shimGetParameters:()=>rf,shimGetStats:()=>zu,shimGetUserMedia:()=>Zc,shimOnTrack:()=>Wu,shimPeerConnection:()=>Gc,shimRTCDataChannel:()=>tf,shimReceiverGetStats:()=>qu,shimRemoveStream:()=>ef,shimSenderGetStats:()=>Ou});ne();ne();function Zc(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,a,s){Ka("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(a,s)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(s,o,d){o in s&&!(d in s)&&(s[d]=s[o],delete s[o])},a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(s){return typeof s=="object"&&typeof s.audio=="object"&&(s=JSON.parse(JSON.stringify(s)),r(s.audio,"autoGainControl","mozAutoGainControl"),r(s.audio,"noiseSuppression","mozNoiseSuppression")),a(s)},i&&i.prototype.getSettings){let s=i.prototype.getSettings;i.prototype.getSettings=function(){let o=s.apply(this,arguments);return r(o,"mozAutoGainControl","autoGainControl"),r(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let s=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o,"autoGainControl","mozAutoGainControl"),r(o,"noiseSuppression","mozNoiseSuppression")),s.apply(this,[o])}}}}ne();function Um(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Wu(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Gc(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function zu(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[a,s,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[a||null]).then(d=>{if(e.version<53&&!s)try{d.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;d.forEach((l,h)=>{d.set(h,Object.assign({},l,{type:t[l.type]||l.type}))})}return d}).then(s,o)}}function Ou(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(a=>a._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function qu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),kn(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function ef(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Ka("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function tf(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function nf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let a=r.length>0;a&&r.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let s=t.apply(this,arguments);if(a){let{sender:o}=s,d=o.getParameters();(!("encodings"in d)||d.encodings.length===1&&Object.keys(d.encodings[0]).length===0)&&(d.encodings=r,o.sendEncodings=r,this.setParametersPromises.push(o.setParameters(d).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return s})}function rf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function af(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function sf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var zc={};co(zc,{shimAudioContext:()=>pf,shimCallbacksAPI:()=>cf,shimConstraints:()=>Lm,shimCreateOfferLegacy:()=>ff,shimGetUserMedia:()=>lf,shimLocalStreamsAPI:()=>of,shimRTCIceServerUrls:()=>hf,shimRemoteStreamsAPI:()=>df,shimTrackEventTransceiver:()=>uf});ne();function of(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(a=>{this._localStreams?this._localStreams.includes(a)||this._localStreams.push(a):this._localStreams=[a]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(a=>{r.includes(a.track)&&this.removeTrack(a)})})}}function df(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,this.dispatchEvent(a)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(a=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(a)>=0)return;i._remoteStreams.push(a);let s=new Event("addstream");s.stream=a,i.dispatchEvent(s)})}),e.apply(i,arguments)}}}function cf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,a=e.setRemoteDescription,s=e.addIceCandidate;e.createOffer=function(c,l){let h=arguments.length>=2?arguments[2]:arguments[0],u=t.apply(this,[h]);return l?(u.then(c,l),Promise.resolve()):u},e.createAnswer=function(c,l){let h=arguments.length>=2?arguments[2]:arguments[0],u=i.apply(this,[h]);return l?(u.then(c,l),Promise.resolve()):u};let o=function(d,c,l){let h=r.apply(this,[d]);return l?(h.then(c,l),Promise.resolve()):h};e.setLocalDescription=o,o=function(d,c,l){let h=a.apply(this,[d]);return l?(h.then(c,l),Promise.resolve()):h},e.setRemoteDescription=o,o=function(d,c,l){let h=s.apply(this,[d]);return l?(h.then(c,l),Promise.resolve()):h},e.addIceCandidate=o}function lf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(Lm(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,a){e.mediaDevices.getUserMedia(i).then(r,a)}.bind(e))}function Lm(n){return n&&n.video!==void 0?Object.assign({},n,{video:Nu(n.video)}):n}function hf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let a=[];for(let s=0;s<i.iceServers.length;s++){let o=i.iceServers[s];o.urls===void 0&&o.url?(Ka("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,a.push(o)):a.push(i.iceServers[s])}i.iceServers=a}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function uf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ff(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(s=>s.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let a=this.getTransceivers().find(s=>s.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&a?a.direction==="sendrecv"?a.setDirection?a.setDirection("sendonly"):a.direction="sendonly":a.direction==="recvonly"&&(a.setDirection?a.setDirection("inactive"):a.direction="inactive"):i.offerToReceiveVideo===!0&&!a&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function pf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Df={};co(Df,{removeExtmapAllowMixed:()=>el,shimAddIceCandidateNullOrEmpty:()=>Ws,shimConnectionState:()=>qc,shimMaxMessageSize:()=>Zs,shimParameterlessSetLocalDescription:()=>zs,shimRTCIceCandidate:()=>js,shimRTCIceCandidateRelayProtocol:()=>Oc,shimSendThrowTypeError:()=>Gs});ne();var ja=Xf(gf());function js(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),a=ja.default.parseCandidate(i.candidate);for(let s in a)s in r||Object.defineProperty(r,s,{value:a[s]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,kn(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Oc(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||kn(n,"icecandidate",e=>{if(e.candidate){let t=ja.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Zs(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let d=ja.default.splitSections(o.sdp);return d.shift(),d.some(c=>{let l=ja.default.parseMLine(c);return l&&l.kind==="application"&&l.protocol.indexOf("SCTP")!==-1})},i=function(o){let d=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(d===null||d.length<2)return-1;let c=parseInt(d[1],10);return c!==c?-1:c},r=function(o){let d=65536;return e.browser==="firefox"&&(e.version<57?o===-1?d=16384:d=2147483637:e.version<60?d=e.version===57?65535:65536:d=2147483637),d},a=function(o,d){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let l=ja.default.matchPrefix(o.sdp,"a=max-message-size:");return l.length>0?c=parseInt(l[0].substring(19),10):e.browser==="firefox"&&d!==-1&&(c=2147483637),c},s=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:d}=this.getConfiguration();d==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let d=i(arguments[0]),c=r(d),l=a(arguments[0],d),h;c===0&&l===0?h=Number.POSITIVE_INFINITY:c===0||l===0?h=Math.max(c,l):h=Math.min(c,l);let u={};Object.defineProperty(u,"maxMessageSize",{get(){return h}}),this._sctp=u}return s.apply(this,arguments)}}function Gs(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,a){let s=r.send;r.send=function(){let d=arguments[0],c=d.length||d.size||d.byteLength;if(r.readyState==="open"&&a.sctp&&c>a.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+a.sctp.maxMessageSize+" bytes)");return s.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let a=i.apply(this,arguments);return t(a,this),a},kn(n,"datachannel",r=>(t(r.channel,r.target),r))}function qc(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let a=r.target;if(a._lastConnectionState!==a.connectionState){a._lastConnectionState=a.connectionState;let s=new Event("connectionstatechange",r);a.dispatchEvent(s)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function el(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let a=r.sdp.split(`
`).filter(s=>s.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:a}):r.sdp=a}return t.apply(this,arguments)}}function Ws(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function zs(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(s=>t.apply(this,[s]))})}var QT=Xf(gf());function wm({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Ks,i=km(n),r={browserDetails:i,commonShim:Df,extractVersion:Qa,disableLog:Cm,disableWarnings:Pm,sdp:QT};switch(i.browser){case"chrome":if(!jc||!Kc||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=jc,Ws(n,i),zs(n,i),Qc(n,i),Xu(n,i),Kc(n,i),Qu(n,i),Zu(n,i),Ku(n,i),ju(n,i),Gu(n,i),js(n,i),Oc(n,i),qc(n,i),Zs(n,i),Gs(n,i),el(n,i);break;case"firefox":if(!Wc||!Gc||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Wc,Ws(n,i),zs(n,i),Zc(n,i),Gc(n,i),zu(n,i),Wu(n,i),ef(n,i),Ou(n,i),qu(n,i),tf(n,i),nf(n,i),rf(n,i),af(n,i),sf(n,i),js(n,i),qc(n,i),Zs(n,i),Gs(n,i);break;case"safari":if(!zc||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=zc,Ws(n,i),zs(n,i),hf(n,i),ff(n,i),cf(n,i),of(n,i),df(n,i),uf(n,i),lf(n,i),pf(n,i),js(n,i),Oc(n,i),Zs(n,i),Gs(n,i),el(n,i);break;default:t("Unsupported browser!");break}return r}var KT=wm({window:typeof window>"u"?void 0:window}),bf=KT;function Nr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var il=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),a=0,s=0;for(;s<i;){let o=Math.min(i,s+this.chunkedMTU),d=e.slice(s,o),c={__peerData:this._dataCount,n:a,data:d,total:r};t.push(c),s=o,a++}return this._dataCount++,t}}};function jT(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var Mf=bf.default||bf,Os=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Mf.browserDetails.browser}getVersion(){return Mf.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Mf.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},ZT=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Fm=()=>Math.random().toString(36).slice(2),Jm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Tf=class extends il{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Jm,this.browser=Os.getBrowser(),this.browserVersion=Os.getVersion(),this.pack=Fu,this.unpack=Ju,this.supports=(function(){let t={browser:Os.isBrowserSupported(),webRTC:Os.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Jm),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Os.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=ZT,this.randomToken=Fm}},$i=new Tf,GT="PeerJS: ";var Sf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[GT,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},$e=new Sf,Af={},WT=Object.prototype.hasOwnProperty,Ei="~";function eo(){}Object.create&&(eo.prototype=Object.create(null),new eo().__proto__||(Ei=!1));function zT(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Ym(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var a=new zT(t,i||n,r),s=Ei?Ei+e:e;return n._events[s]?n._events[s].fn?n._events[s]=[n._events[s],a]:n._events[s].push(a):(n._events[s]=a,n._eventsCount++),n}function tl(n,e){--n._eventsCount===0?n._events=new eo:delete n._events[e]}function fi(){this._events=new eo,this._eventsCount=0}fi.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)WT.call(t,i)&&e.push(Ei?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};fi.prototype.listeners=function(e){var t=Ei?Ei+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,a=i.length,s=new Array(a);r<a;r++)s[r]=i[r].fn;return s};fi.prototype.listenerCount=function(e){var t=Ei?Ei+e:e,i=this._events[t];return i?i.fn?1:i.length:0};fi.prototype.emit=function(e,t,i,r,a,s){var o=Ei?Ei+e:e;if(!this._events[o])return!1;var d=this._events[o],c=arguments.length,l,h;if(d.fn){switch(d.once&&this.removeListener(e,d.fn,void 0,!0),c){case 1:return d.fn.call(d.context),!0;case 2:return d.fn.call(d.context,t),!0;case 3:return d.fn.call(d.context,t,i),!0;case 4:return d.fn.call(d.context,t,i,r),!0;case 5:return d.fn.call(d.context,t,i,r,a),!0;case 6:return d.fn.call(d.context,t,i,r,a,s),!0}for(h=1,l=new Array(c-1);h<c;h++)l[h-1]=arguments[h];d.fn.apply(d.context,l)}else{var u=d.length,f;for(h=0;h<u;h++)switch(d[h].once&&this.removeListener(e,d[h].fn,void 0,!0),c){case 1:d[h].fn.call(d[h].context);break;case 2:d[h].fn.call(d[h].context,t);break;case 3:d[h].fn.call(d[h].context,t,i);break;case 4:d[h].fn.call(d[h].context,t,i,r);break;default:if(!l)for(f=1,l=new Array(c-1);f<c;f++)l[f-1]=arguments[f];d[h].fn.apply(d[h].context,l)}}return!0};fi.prototype.on=function(e,t,i){return Ym(this,e,t,i,!1)};fi.prototype.once=function(e,t,i){return Ym(this,e,t,i,!0)};fi.prototype.removeListener=function(e,t,i,r){var a=Ei?Ei+e:e;if(!this._events[a])return this;if(!t)return tl(this,a),this;var s=this._events[a];if(s.fn)s.fn===t&&(!r||s.once)&&(!i||s.context===i)&&tl(this,a);else{for(var o=0,d=[],c=s.length;o<c;o++)(s[o].fn!==t||r&&!s[o].once||i&&s[o].context!==i)&&d.push(s[o]);d.length?this._events[a]=d.length===1?d[0]:d:tl(this,a)}return this};fi.prototype.removeAllListeners=function(e){var t;return e?(t=Ei?Ei+e:e,this._events[t]&&tl(this,t)):(this._events=new eo,this._eventsCount=0),this};fi.prototype.off=fi.prototype.removeListener;fi.prototype.addListener=fi.prototype.on;fi.prefixed=Ei;fi.EventEmitter=fi;Af=fi;var Vr={};Nr(Vr,"ConnectionType",()=>fr);Nr(Vr,"PeerErrorType",()=>Vt);Nr(Vr,"BaseConnectionErrorType",()=>Ef);Nr(Vr,"DataConnectionErrorType",()=>$f);Nr(Vr,"SerializationType",()=>dl);Nr(Vr,"SocketEventType",()=>ur);Nr(Vr,"ServerMessageType",()=>ui);var fr=(function(n){return n.Data="data",n.Media="media",n})({}),Vt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Ef=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),$f=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),dl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ur=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),ui=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Nm="1.5.5",Rf=class extends Af.EventEmitter{constructor(e,t,i,r,a,s=5e3){super(),this.pingInterval=s,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+r+"peerjs?key="+a}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Nm),this._disconnected=!1,this._socket.onmessage=r=>{let a;try{a=JSON.parse(r.data),$e.log("Server message received:",a)}catch{$e.log("Invalid server message",r.data);return}this.emit(ur.Message,a)},this._socket.onclose=r=>{this._disconnected||($e.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(ur.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),$e.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){$e.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:ui.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ur.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},nl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===fr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},a=t.createDataChannel(i.label,r);i._initializeDataChannel(a),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){$e.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,a=this.connection.provider;$e.log("Listening for ICE candidates."),e.onicecandidate=s=>{!s.candidate||!s.candidate.candidate||($e.log(`Received ICE candidates for ${t}:`,s.candidate),a.socket.send({type:ui.Candidate,payload:{candidate:s.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":$e.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Ef.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":$e.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Ef.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":$e.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},$e.log("Listening for data channel"),e.ondatachannel=s=>{$e.log("Received data channel");let o=s.channel;a.getConnection(t,i)._initializeDataChannel(o)},$e.log("Listening for remote stream"),e.ontrack=s=>{$e.log("Received remote stream");let o=s.streams[0],d=a.getConnection(t,i);if(d.type===fr.Media){let c=d;this._addStreamToMediaConnection(o,c)}}}cleanup(){$e.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);$e.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),$e.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===fr.Data){let a=this.connection;r={...r,label:a.label,reliable:a.reliable,serialization:a.serialization}}t.socket.send({type:ui.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Vt.WebRTC,r),$e.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Vt.WebRTC,i),$e.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();$e.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),$e.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:ui.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Vt.WebRTC,r),$e.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Vt.WebRTC,i),$e.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;$e.log("Setting remote description",t);let a=this;try{await i.setRemoteDescription(t),$e.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await a._makeAnswer()}catch(s){r.emitError(Vt.WebRTC,s),$e.log("Failed to setRemoteDescription, ",s)}}async handleCandidate(e){$e.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),$e.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Vt.WebRTC,t),$e.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if($e.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return $e.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){$e.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},rl=class extends Af.EventEmitter{emitError(e,t){$e.error("Error:",t),this.emit("error",new vf(`${e}`,t))}},vf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},al=class extends rl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},sl=class n extends al{static#e=this.ID_PREFIX="mc_";get type(){return fr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+$i.randomToken(),this._negotiator=new nl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{$e.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{$e.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){$e.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case ui.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case ui.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:$e.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){$e.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},xf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:a,key:s}=this._options,o=new URL(`${t}://${i}:${r}${a}${s}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Nm),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){$e.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==$i.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===$i.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw $e.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},ol=class n extends al{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return fr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+Fm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new nl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{$e.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{$e.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{$e.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError($f.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case ui.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case ui.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:$e.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},to=class extends ol{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ol.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return $e.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},qs=class extends to{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new il,this.serialization=dl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Ju(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=jT(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=Fu(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);$e.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},yf=class extends to{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=dl.None}},If=class extends to{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=$i.chunkedMTU){this.emitError($f.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=dl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var io=class n extends rl{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:yf,json:If,binary:qs,"binary-utf8":qs,default:qs},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:$i.CLOUD_HOST,port:$i.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:$i.randomToken(),config:$i.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==$i.CLOUD_HOST?this._options.secure=$i.isSecure():this._options.host==$i.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&$e.setLogFunction(this._options.logFunction),$e.logLevel=this._options.debug||0,this._api=new xf(t),this._socket=this._createServerConnection(),!$i.supports.audioVideo&&!$i.supports.data){this._delayedAbort(Vt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!$i.validateId(i)){this._delayedAbort(Vt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Vt.ServerError,r))}_createServerConnection(){let e=new Rf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ur.Message,t=>{this._handleMessage(t)}),e.on(ur.Error,t=>{this._abort(Vt.SocketError,t)}),e.on(ur.Disconnected,()=>{this.disconnected||(this.emitError(Vt.Network,"Lost connection to server."),this.disconnect())}),e.on(ur.Close,()=>{this.disconnected||this._abort(Vt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case ui.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case ui.Error:this._abort(Vt.ServerError,i.msg);break;case ui.IdTaken:this._abort(Vt.UnavailableID,`ID "${this.id}" is taken`);break;case ui.InvalidKey:this._abort(Vt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case ui.Leave:$e.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case ui.Expire:this.emitError(Vt.PeerUnavailable,`Could not connect to peer ${r}`);break;case ui.Offer:{let a=i.connectionId,s=this.getConnection(r,a);if(s&&(s.close(),$e.warn(`Offer received for existing Connection ID:${a}`)),i.type===fr.Media){let d=new sl(r,this,{connectionId:a,_payload:i,metadata:i.metadata});s=d,this._addConnection(r,s),this.emit("call",d)}else if(i.type===fr.Data){let d=new this._serializers[i.serialization](r,this,{connectionId:a,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});s=d,this._addConnection(r,s),this.emit("connection",d)}else{$e.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(a);for(let d of o)s.handleMessage(d);break}default:{if(!i){$e.warn(`You received a malformed message from ${r} of type ${t}`);return}let a=i.connectionId,s=this.getConnection(r,a);s&&s.peerConnection?s.handleMessage(e):a?this._storeMessage(a,e):$e.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){$e.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Vt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){$e.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Vt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){$e.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new sl(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){$e.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){$e.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||($e.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;$e.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)$e.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)$e.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Vt.ServerError,t))}};var cl="whint-v1-",Vm="wss://api.schappistudios.com/relay",OT=4e3,qT=16e3,no=5e4,eS=32768,Xm=4<<20,pl=n=>(/join=([a-z0-9]+)/i.exec(n)?.[1]??n).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),Qm=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>"ACDEFHJKMNPQRTUVWXY3479"[n%23]).join(""),ll=class{onopen=()=>{};onmessage=()=>{};onclose=()=>{};opened=!1;closed=!1;heard=performance.now();limit=8<<20;partial="";send(e){if(!this.opened||this.closed)return;let t=[];for(let i of e){if(typeof i!="string"||i.length<=no){t.push(i);continue}for(let r=0;r<i.length;r+=no)t.push((r+no<i.length?"+":".")+i.slice(r,r+no))}this.put(t)}up(){this.closed||this.opened||(this.opened=!0,this.heard=performance.now(),this.onopen())}take(e){if(!this.closed){if(this.heard=performance.now(),e instanceof ArrayBuffer&&(e=new Uint8Array(e)),e instanceof Uint8Array){e.length<=this.limit&&this.onmessage(e);return}if(typeof e=="string"){if(e.length+this.partial.length>this.limit)return this.close();if(e[0]==="+")this.partial+=e.slice(1);else if(e[0]==="."){let t=this.partial+e.slice(1);this.partial="",this.onmessage(t)}else this.onmessage(e)}}}close(){this.closed||(this.closed=!0,this.end(),this.onclose())}},hl=class extends ll{constructor(t){super();this.c=t;t.on("open",()=>this.up()),t.on("data",i=>this.take(i)),t.on("close",()=>this.close()),t.on("error",()=>this.close())}c;via="direct";put(t){let i=this.c.dataChannel?.bufferedAmount??0;if(i>Xm)return this.close();for(let r of t)(typeof r=="string"||i<eS)&&this.c.send(r)}end(){setTimeout(()=>this.c.close(),400)}},ul=class extends ll{constructor(t,i,r){super();this.out=t;this.stop=i;this.gap=r}out;stop;gap;via="relay";queue=[];last=0;timer=0;ready(){this.up()}got(t){if(Array.isArray(t))for(let i of t)if(typeof i=="string"&&i[0]==="v")try{this.take(Uint8Array.from(atob(i.slice(1)),r=>r.charCodeAt(0)))}catch{}else this.take(i)}put(t){for(let r of t)this.queue.push(r);let i=this.last+this.gap-performance.now();i<=0?this.flush():this.timer||=window.setTimeout(()=>this.flush(),i)}flush(){clearTimeout(this.timer),this.timer=0,this.last=performance.now();let t=[],i=0;for(let r of this.queue){let a=typeof r=="string"?r:"v"+btoa(String.fromCharCode(...r));i&&i+a.length>no*4&&(this.out(t),t=[],i=0),t.push(a),i+=a.length}this.queue=[],t.length&&!this.out(t)&&this.close()}end(){this.queue.length&&this.flush(),this.stop()}},fl=class{constructor(e,t,i,r){this.code=e;this.key=t;this.arrive=i;this.changed=r;this.openPeer(),this.openRelay(),addEventListener("pagehide",()=>this.close()),setInterval(()=>{for(let a of this.links)performance.now()-a.heard>75e3&&a.close()},5e3)}code;key;arrive;changed;peer=null;ws=null;done=!1;links=new Set;relayFails=0;direct=!1;relay=!1;get open(){return this.direct||this.relay}set(e,t){this[e]!==t&&(this[e]=t,this.changed())}accept(e){if(this.done||this.links.size>=24)return e.close();e.limit=4096,this.links.add(e),this.arrive(e);let t=e.onclose;e.onclose=()=>{this.links.delete(e),t()}}openPeer(){if(this.done)return;let e=this.peer=new io(cl+this.code,{debug:0}),t=!1,i=()=>{this.peer!==e||t||(t=!0,this.set("direct",!1),e.destroy(),setTimeout(()=>this.openPeer(),3e3))};e.on("open",()=>this.set("direct",!0)),e.on("connection",r=>{if(r.serialization!=="raw")return r.close();this.accept(new hl(r))}),e.on("disconnected",()=>{this.set("direct",!1),setTimeout(()=>{this.peer===e&&!e.destroyed&&e.disconnected&&e.reconnect()},2e3)}),e.on("error",r=>{(r.type==="unavailable-id"||e.destroyed)&&i()}),e.on("close",i)}openRelay(){if(this.done)return;let e=this.ws=new WebSocket(Vm),t=new Map,i=r=>e.readyState!==1||e.bufferedAmount>Xm?!1:(e.send(JSON.stringify(r)),!0);e.onopen=()=>i({c:"host",room:cl+this.code,key:this.key}),e.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}if(a.c==="hosting")this.relayFails=0,this.set("relay",!0);else if(a.c==="open"){let s=new ul(o=>i({c:"to",id:a.id,d:o}),()=>i({c:"kick",id:a.id}),30);t.set(a.id,s),this.accept(s),s.ready()}else a.c==="msg"?t.get(a.id)?.got(a.d):a.c==="close"&&(t.get(a.id)?.close(),t.delete(a.id))},e.onclose=()=>{this.set("relay",!1);for(let r of t.values())r.close();setTimeout(()=>this.openRelay(),Math.min(3e4,2e3*2**this.relayFails++))}}close(){this.done||(this.done=!0,this.peer?.destroy(),this.ws?.close())}};function Km(n,e){return new Promise((t,i)=>{let r=new io({debug:0}),a=[],s=!1,o=!1,d=2,c=!1,l=m=>{if(!s){s=!0,clearTimeout(b),clearTimeout(g);for(let M of a)M!==m&&M.close();m?.via!=="direct"&&r.destroy(),m?t(m):i(new Error(c?`No world is open with the code ${n}. Your friend needs to be playing for you to join.`:"Could not connect to your friend. Check that both of you are online, then try again."))}},h=m=>{a.push(m),m.onopen=()=>l(m),m.onclose=()=>f(m.via)},u=new Set,f=m=>{s||u.has(m)||(u.add(m),m==="direct"&&p(),--d||l(null))},p=()=>{if(o||s)return;o=!0,e("Trying another way in...");let m=new WebSocket(Vm),M=new ul(v=>m.readyState!==1?!1:(m.send(JSON.stringify({d:v})),!0),()=>m.close(),45);h(M),m.onopen=()=>m.send(JSON.stringify({c:"join",room:cl+n})),m.onclose=()=>M.close(),m.onmessage=v=>{let S;try{S=JSON.parse(v.data)}catch{return}S.c==="joined"?M.ready():S.c==="nohost"?c=!0:"d"in S&&M.got(S.d)}},b=setTimeout(p,OT),g=setTimeout(()=>l(null),qT);r.on("open",()=>{s||h(new hl(r.connect(cl+n,{reliable:!0,serialization:"raw"})))}),r.on("error",m=>{m.type==="peer-unavailable"&&(c=!0),f("direct")}),addEventListener("pagehide",()=>{r.destroy();for(let m of a)m.close()})})}var pr=!0,ml=class{readyState=0;bufferedAmount=0;binaryType="";why="";onopen=null;onclose=null;onmessage=null},gl=class extends ml{w=new Worker(new URL("worker-CLJMOVTR.js",import.meta.url),{type:"module"});links=new Map;next=1;constructor(e){super(),this.w.onerror=()=>this.close(),this.post({open:e}),this.w.onmessage=t=>{let i=t.data;if(i.c){let r=this.links.get(i.c);"m"in i?r?.send(i.m):r?.close();return}if("closed"in i)this.close();else for(let r of i.m)this.onmessage?.({data:r})},setTimeout(()=>{this.readyState=1,this.onopen?.()})}post(e){this.w.postMessage(e)}guest(e){let t=this.next++;this.links.set(t,e),e.onmessage=i=>this.post({c:t,m:i}),e.onclose=()=>{this.links.delete(t),this.post({c:t,gone:!0})}}send(e){this.post({c:0,m:e})}close(){if(this.readyState!==3){this.readyState=3,this.w.terminate();for(let e of[...this.links.values()])e.close();this.onclose?.()}}},ro=class extends ml{link=null;beat=0;constructor(e,t){super(),Km(e,t).then(i=>{this.link=i,i.onmessage=r=>this.onmessage?.({data:r}),i.onclose=()=>this.close(),this.readyState=1,this.onopen?.(),this.beat=window.setInterval(()=>{performance.now()-i.heard>12e3?this.close():this.send(JSON.stringify({t:"ping",c:performance.now()}))},3e3)},i=>{this.why=i.message,this.close()})}send(e){this.link?.send([e])}close(){this.readyState!==3&&(this.readyState=3,clearInterval(this.beat),this.link?.close(),this.onclose?.())}get via(){return this.link?.via??""}},Dl=class{constructor(e,t,i,r,a,s=()=>{}){this.on=t;this.ws=e.kind==="server"?new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host):e.kind==="join"?new ro(e.code,s):new gl(e.kind),this.ws.binaryType="arraybuffer",this.ws.onopen=i,this.ws.onclose=r,this.ws.onmessage=o=>{let d=o.data;if(typeof d!="string")return this.bytesIn+=d.byteLength,a(d instanceof Uint8Array?d.slice().buffer:d);this.bytesIn+=d.length;let c=JSON.parse(d);if(c.t==="pong"){this.rtt=performance.now()-c.c;return}this.on[c.t]?.(c)}}on;ws;rtt=0;bytesIn=0;get why(){return this.ws instanceof ro?this.ws.why:""}get via(){return this.ws instanceof ro?this.ws.via:""}guest(e){this.ws instanceof gl&&this.ws.guest(e)}send(e){this.ws.readyState===1&&this.ws.send(JSON.stringify(e))}voice(e){this.ws.readyState===1&&this.ws.bufferedAmount<16384&&this.ws.send(e)}close(){this.ws.close()}};ne();ne();var tS=20260,iS=512,bl=2,jm=11,Zm=40,Ml=class{constructor(e,t,i){this.canvas=e;this.sound=t;this.still=i;this.pipe=new Ya(e),He.uAtlas.value=_c(),He.uSightOn.value=0,He.uCutY.value=1e4,He.uCutFront.value=0,He.uFeet.value.set(1e5,0,1e5),He.uPlayerV.value.set(0,0,1e6),this.scene.background=He.uInk.value,this.props=new Na(this.scene,this.world),this.sky=new Va(this.scene),this.parts=new Fa(this.scene),this.at=this.find("ruin"),this.todo=this.around(this.at),this.build=[...this.todo],this.pipe.span=17,this.pipe.pitch=.5,this.loop()}canvas;sound;still;pipe;scene=new Yn;world=new zr(new Ua(tS,iS));props;sky;parts;todo=[];build=[];animals=[];at;next=null;bag=[];views=new Map;left=Zm;dark=0;focus=new k;clock=Qr*(.3+Math.random()*.36);last=performance.now();acc=0;over=!1;forest=0;water=0;ready=!1;side=0;sway=0;around(e){let t=Pt(e.x),i=Pt(e.z),r=[];for(let a=-bl;a<=bl;a++)for(let s=-bl;s<=bl;s++)r.push([t+a,i+s]);return r.sort((a,s)=>Math.hypot(s[0]-t,s[1]-i)-Math.hypot(a[0]-t,a[1]-i))}find(e){let t=this.world.gen,i=(a,s)=>!this.at||Math.hypot(a-this.at.x,s-this.at.z)>30;if(e!=="ruin")for(let a=0;a<500;a++){let s=Math.floor((Math.random()-.5)*300)+.5,o=Math.floor((Math.random()-.5)*300)+.5,d=t.height(Math.floor(s),Math.floor(o));if(d<0||!i(s,o))continue;let c=0,l=0;for(let u=0;u<16;u++){let f=t.height(Math.floor(s+Math.cos(u*.3927)*8),Math.floor(o+Math.sin(u*.3927)*8));f<-.25&&c++,l=Math.max(l,Math.abs(f-d))}let h=t.forest(s,o);if(e==="shore"?c>=5&&c<=9&&d<2:!c&&l<2.5&&(e==="woods"?h>.5:h<.2))return{kind:e,x:s,y:d,z:o}}let r=[];for(let a=-2;a<=1;a++)for(let s=-2;s<=1;s++){let o=t.ruinIn(a,s);o&&Math.hypot(o.x,o.z)<150&&i(o.x,o.z)&&r.push({kind:"ruin",x:o.x,y:o.y,z:o.z})}return r[Math.floor(Math.random()*r.length)]??this.at}travel(e){this.left-=e;let t=this.world;if(!this.next&&this.left<8){this.bag.length||(this.bag=["shore","ruin","woods","ruin","meadow","ruin"].slice());let r=this.bag.shift();this.next=this.find(r),this.todo=this.around(this.next).filter(([a,s])=>!t.chunk(a,s)),this.build=this.around(this.next).filter(([a,s])=>!this.views.has(bt(a,s)))}if(this.next&&this.todo.length&&(this.tick++&7)===0){let[r,a]=this.todo.pop();t.load(r,a)}if(!this.next||this.todo.length||this.left>0||(this.canvas.classList.add("dim"),(this.dark+=e)<1.1))return;if(this.animals.length){for(let r of this.animals)r.actor.dispose();this.animals=[]}if(this.build.length){let[r,a]=this.build.pop();this.show(r,a);return}this.at=this.next;let i=new Set(this.around(this.at).map(([r,a])=>bt(r,a)));for(let r of[...t.chunks.values()]){let a=bt(r.cx,r.cz);i.has(a)||(this.views.get(a)?.dispose(),this.views.delete(a),t.unload(r.cx,r.cz))}this.next=null,this.dark=0,this.left=Zm,this.sway=0,this.settle(),this.canvas.classList.remove("dim")}tick=0;show(e,t){let i=new Xa(this.world,this.world.chunk(e,t));this.views.set(bt(e,t),i),this.scene.add(i.group)}stop(){this.over||(this.over=!0,this.pipe.dispose(),this.canvas.remove())}loop=()=>{if(this.over)return;requestAnimationFrame(this.loop);let e=performance.now(),t=Math.min(.1,(e-this.last)/1e3);if(this.last=e,!this.ready&&this.todo.length){let[i,r]=this.todo.pop();this.world.load(i,r);return}if(!this.ready&&this.build.length){let[i,r]=this.build.pop();this.show(i,r),this.build.length||this.settle();return}this.travel(t),this.frame(t),this.ready||(this.ready=!0,this.canvas.classList.add("on"))};settle(){this.props.dirty=!0;let e=this.world,t=this.at;for(let[o,d]of[["deer",1.2],["deer",1.2],["deer",1.2],["rabbit",1.6],["rabbit",1.6],["rabbit",1.6],["boar",1.1]])for(let c=0;c<40;c++){let l=Math.random()*6.283,h=3+Math.random()*(jm-3),u=t.x+Math.cos(l)*h,f=t.z+Math.sin(l)*h,p=e.heightAt(u,f);if(p<0||Math.abs(p-t.y)>4||La(e,u,f,p,.6))continue;let b=wc(o);this.scene.add(b.root),this.animals.push({kind:o,m:Ic(u,p,f),was:new k(u,p,f),yaw:Math.random()*6.283,until:Math.random()*6,walking:!1,speed:d,pace:0,actor:b,step:0});break}let i=1e9,r=Math.random()*6.283;for(let o=0;o<16;o++){let d=r+o*.3927,c=Math.sin(d),l=Math.cos(d),h=0;for(let u of e.propsNear(t.x,t.z,26))if(Et[u.k].tool==="axe"){let f=u.x-t.x,p=u.z-t.z,b=f*c+p*l,g=Math.abs(f*l-p*c);b>1&&b<20&&g<9&&(h+=b<12&&g<6?2:1)}h<i&&(i=h,this.side=d)}let a=0,s=0;for(let o of e.propsNear(t.x,t.z,14))Et[o.k].tool==="axe"&&a++;for(let o=0;o<24;o++)e.heightAt(t.x+Math.cos(o*.26)*13,t.z+Math.sin(o*.26)*13)<-.25&&s++;this.forest=Math.min(1,.35+a/14),this.water=Math.min(1,s/12)}think(e){e.was.set(e.m.x,e.m.y,e.m.z);let t=this.at,i=this.world,r=e.m;if((e.until-=ei)<0){e.walking=!e.walking,e.until=e.walking?1.5+Math.random()*4:3+Math.random()*8;let o=Math.hypot(r.x-t.x,r.z-t.z)>jm;e.yaw=o?Math.atan2(t.x-r.x,t.z-r.z)+(Math.random()-.5):e.yaw+(Math.random()-.5)*2.6}let a=0,s=0;if(e.walking){a=Math.sin(e.yaw),s=Math.cos(e.yaw);let o=i.heightAt(r.x+a,r.z+s);if(o<-.25-.3||Math.abs(o-r.y)>1.1)e.yaw+=1.3,a=s=0;else{Ys(i,r,{mx:a,mz:s,jump:o>r.y+.6,sprint:!1,slow:!1},e.speed),Math.hypot(r.x-e.was.x,r.z-e.was.z)<e.speed*ei*.3&&(e.yaw+=.9);return}}Ys(i,r,{mx:0,mz:0,jump:!1,sprint:!1,slow:!1})}frame(e){let t=He.uTime.value+=e,i=this.pipe,r=this.at,a=this.sound();for(this.clock+=e*5,this.still()||(this.sway+=e*.05),i.yaw=this.side+Math.sin(this.sway)*.55,this.acc+=e;this.acc>=ei;){for(let u of this.animals)this.think(u);this.acc-=ei}let s=innerWidth>900?i.span*innerWidth/innerHeight*.17:0;this.focus.set(r.x-Math.cos(i.yaw)*s,r.y+1.2,r.z+Math.sin(i.yaw)*s),i.aim(this.focus),He.uCamR.value.copy(i.right),He.uCamU.value.copy(i.up),He.uToCam.value.set(-i.forward.x,-i.forward.z).normalize();let o=this.acc/ei;for(let u of this.animals){let f=u.actor.root,p=Math.hypot(u.m.x-u.was.x,u.m.z-u.was.z)/ei;u.pace+=(p-u.pace)*Math.min(1,e*8),f.position.set(u.was.x+(u.m.x-u.was.x)*o,u.was.y+(u.m.y-u.was.y)*o,u.was.z+(u.m.z-u.was.z)*o),f.rotation.y+=(((u.yaw-f.rotation.y+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*(1-Math.exp(-e*4)),u.actor.update(e,t,{speed:u.pace,grounded:u.m.grounded,swim:!1,vy:u.m.vy,act:Xe.none,actN:0}),(u.step+=u.pace*e)>1.8&&(u.step=0,a?.play("step",u.m.x,u.m.z))}let d=[];for(let u of this.props.near("monolith",r.x,r.z,34))d.push({x:u.x+Math.sin(u.r*.1)*.9,y:u.y+1.7,z:u.z+Math.cos(u.r*.1)*.9,power:8,color:3797200});this.props.runeMat.emissiveIntensity=.75+.45*Math.sin(t*.9)+this.sky.night*1.1,this.props.update(t),this.sky.update(e,t,this.clock,"clear",this.focus,i,d);let c=r.x+(Math.random()-.5)*30,l=r.z+(Math.random()-.5)*30,h=this.world.heightAt(c,l);h>0&&(this.sky.night>.5?Math.random()<e*14&&this.parts.emit(c,h+.4+Math.random()*1.3,l,(Math.random()-.5)*.5,.1,(Math.random()-.5)*.5,14221178,10149978,1,3+Math.random()*3,0,0,2.6,!0):Math.random()<e*10&&this.parts.emit(c,h+.5+Math.random()*2.5,l,.25,.05,.12,16774084,16771488,1,4+Math.random()*3,0,0,1.1,!0)),this.parts.update(e,this.focus,0),a&&(a.listener(r.x,r.z,i.right.x,i.right.z),a.update(e,{night:jr(this.clock),rain:0,forest:this.forest,fire:0,water:this.water})),i.render(this.scene)}};function nS(n){let e=ye("hush"),t=matchMedia("(prefers-reduced-motion: reduce)"),i=oe("canvas",{id:"scenery"}),r=null,a=null,s=ve.getItem("menuquiet")==="1",o=!1;ye("title").prepend(i);try{r=new Ml(i,()=>s?null:a,()=>t.matches),new URLSearchParams(location.search).has("debug")&&Object.assign(window,{scenery:r})}catch(l){console.warn("no living background:",l),i.remove()}let d=()=>{e.hidden=!r,e.textContent=s?"Sound: off":"Sound: on"},c=()=>{!r||o||(a??=n(),a.ctx.resume(),a.volumes(Ii),a.master.gain.value=s?0:1)};e.onclick=()=>{s=!s,ve.setItem("menuquiet",s?"1":"0"),c(),d()},d();for(let l of["pointerdown","keydown"])addEventListener(l,c);return document.addEventListener("visibilitychange",()=>{!o&&a&&(document.hidden?a.ctx.suspend():a.ctx.resume())}),()=>{o=!0,r?.stop(),r=null,a&&(a.master.gain.value=1),ye("backdrop").hidden=!0}}function Gm(n,e){let t=nS(e),i=ye("name");i.value=ve.getItem("name")??"";let r=(f,p,b,g)=>{let m=b.map((v,S)=>{let I=oe("button",{type:"button",onclick:()=>M(S)});return I.style.background="#"+v.toString(16).padStart(6,"0"),I.setAttribute("aria-label",`${p} colour ${S+1}`),I}),M=v=>{g=v,m.forEach((S,I)=>S.setAttribute("aria-pressed",String(I===v)))};return M(g),ye(f).replaceChildren(...m),()=>g},a=()=>Math.floor(Math.random()*8),s=r("hues","Tunic",Qs,Number(ve.getItem("hue")??a())),o=r("hairs","Hair",xu,Number(ve.getItem("hair")??(i.value?Iu(i.value):a()))),d=r("skins","Skin",Au,Number(ve.getItem("skin")??(i.value?$u(i.value):a()))),c=ye("join"),l=ye("code"),h=f=>{c.reportValidity()&&(ve.setItem("name",i.value.trim()),ve.setItem("hue",String(s())),ve.setItem("hair",String(o())),ve.setItem("skin",String(d())),ye("joinmsg").textContent=f.kind==="join"?"Looking for your friend...":"Finding the path...",c.inert=!0,n(i.value.trim(),s(),o(),d(),ye("pass").value,f))},u=()=>{let f=l.value=pl(l.value);if(f.length!==6){ye("joinmsg").textContent="Type the six-letter code your friend sees.",l.focus();return}history.replaceState(null,"","#join="+f),h({kind:"join",code:f})};return c.onsubmit=f=>{f.preventDefault(),h({kind:pr?"alone":"server"})},ye("hostworld").onclick=()=>h({kind:"host"}),ye("visit").onclick=u,l.onkeydown=f=>{f.key==="Enter"&&(f.preventDefault(),u())},i.focus(),{say:f=>{c.inert=!1,ye("joinmsg").textContent=f},leave:t}}var Pf=n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join("");function _f(n,e){let t=ve.getItem(n);return t||(t=e(),ve.setItem(n,t)),t}var Wm=()=>_f("token",()=>Pf(crypto.getRandomValues(new Uint8Array(24)))),aS=async n=>Pf(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(Wm()+":"+n)))),ao=null,{say:Cf,leave:sS}=Gm((n,e,t,i,r,a)=>{pr&&mm(a.kind==="alone"),ao??=new Wa,ao.ctx.resume(),pr&&a.kind!=="join"&&navigator.storage?.persist?.().catch(()=>{});let s=null,o="",d={welcome:u=>{sS(),s=new Xc(l,u,ao,n,e,t,i,h),Object.assign(d,s.handlers()),ye("title").hidden=!0,s.start(),a.kind==="host"&&oS(s,l),new URLSearchParams(location.search).has("debug")&&Object.assign(window,{game:s,lineOfSight:mo})},deny:u=>{o=u.why}},c=u=>l.send({t:"hello",v:18,token:u,name:n,hue:e,hair:t,skin:i,pass:r}),l=new Dl(a,d,()=>{a.kind==="join"?aS(a.code).then(c):c(Wm())},()=>{if(!s){Cf(o||l.why||(a.kind==="join"?"The connection to your friend was lost. Try again.":pr?"The world could not be opened.":"Could not reach the world. Is the server running?"));return}s.lost(),ye("title").hidden=!1,ye("friends").remove(),Cf(o||(a.kind==="join"?"Your friend's world closed, or the connection was lost. Your character is saved there.":pr?"The game stopped unexpectedly. Your last save is safe.":"The connection was lost. Your progress is saved on the server."));let u=ye("join");u.onsubmit=f=>{f.preventDefault(),location.reload()},u.querySelector("button:not([type])").textContent="Return"},u=>{if(h.away)return;let f=h.receive(u);s?.heard(f)},u=>{ye("joinmsg").textContent=u}),h=new go(ao.ctx,u=>l.voice(u))},()=>ao??=new Wa);function oS(n,e){Li.code=_f("code",Qm),Li.link=location.origin+location.pathname+"#join="+Li.code,Li.state="Opening your world...";let t=new fl(Li.code,_f("hostkey",()=>Pf(crypto.getRandomValues(new Uint8Array(16)))),i=>e.guest(i),()=>{Li.state=t.open?"Open. Friends can join while you play.":"Friends cannot get in right now. Trying again...",n.ui.renew()});n.ui.toggle("menu")}if(pr){let n=pl(/join=/.test(location.hash)?location.hash:"");n&&(ye("code").value=n,Cf("A friend has invited you. Choose a name, then press Join."))}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
