var Bm=Object.create;var mh=Object.defineProperty;var zm=Object.getOwnPropertyDescriptor;var Hm=Object.getOwnPropertyNames;var Gm=Object.getPrototypeOf,Vm=Object.prototype.hasOwnProperty;var Wm=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Xm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},ta=(i,e)=>{for(var t in e)mh(i,t,{get:e[t],enumerable:!0})},qm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Hm(e))!Vm.call(i,s)&&s!==t&&mh(i,s,{get:()=>e[s],enumerable:!(n=zm(e,s))||n.enumerable});return i};var If=(i,e,t)=>(t=i!=null?Bm(Gm(i)):{},qm(e||!i||!i.__esModule?mh(t,"default",{value:i,enumerable:!0}):t,i));var $i,Os,gh,Me,se=Wm(()=>{"use strict";$i=globalThis.localStorage,Os="whint:",gh="pixel-wilds:";if($i.getItem(Os+"token")===null)for(let i of Object.keys($i))i.startsWith(gh)&&$i.getItem(Os+i.slice(gh.length))===null&&$i.setItem(Os+i.slice(gh.length),$i.getItem(i));Me={getItem:i=>$i.getItem(Os+i),setItem:(i,e)=>$i.setItem(Os+i,e),removeItem:i=>$i.removeItem(Os+i)}});var nf=Xm((xA,tf)=>{"use strict";se();var re={};re.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};re.localCName=re.generateIdentifier();re.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};re.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};re.getDescription=function(i){let e=re.splitSections(i);return e&&e[0]};re.getMediaSections=function(i){let e=re.splitSections(i);return e.shift(),e};re.matchPrefix=function(i,e){return re.splitLines(i).filter(t=>t.indexOf(e)===0)};re.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};re.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};re.parseIceOptions=function(i){return i.substring(14).split(" ")};re.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};re.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};re.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};re.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};re.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[s,...r]=t[n].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};re.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};re.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};re.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};re.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};re.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};re.getMid=function(i){let e=re.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};re.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};re.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:re.matchPrefix(i+e,"a=fingerprint:").map(re.parseFingerprint)}};re.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};re.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};re.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?re.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};re.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};re.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};re.getCryptoParameters=function(i,e){return re.matchPrefix(i+e,"a=crypto:").map(re.parseCryptoLine)};re.getIceParameters=function(i,e){let t=re.matchPrefix(i+e,"a=ice-ufrag:")[0],n=re.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};re.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};re.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=re.splitLines(i)[0].split(" ");e.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=re.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=re.parseRtpMap(a),l=re.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?re.parseFmtp(l[0]):{},c.rtcpFeedback=re.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(re.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}re.matchPrefix(i,"a=extmap:").forEach(r=>{e.headerExtensions.push(re.parseExtmap(r))});let s=re.matchPrefix(i,"a=rtcp-fb:* ").map(re.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};re.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=re.writeRtpMap(s),t+=re.writeFmtp(s),t+=re.writeRtcpFb(s)});let n=0;return e.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=re.writeExtmap(s)}),t};re.parseRtpEncodingParameters=function(i){let e=[],t=re.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=re.matchPrefix(i,"a=ssrc:").map(h=>re.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=re.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=re.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};re.parseRtcpParameters=function(i){let e={},t=re.matchPrefix(i,"a=ssrc:").map(r=>re.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=re.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let s=re.matchPrefix(i,"a=rtcp-mux");return e.mux=s.length>0,e};re.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};re.parseMsid=function(i){let e,t=re.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=re.matchPrefix(i,"a=ssrc:").map(s=>re.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};re.parseSctpDescription=function(i){let e=re.parseMLine(i),t=re.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let s=re.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let r=re.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};re.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};re.generateSessionId=function(){return Math.random().toString().substr(2,22)};re.writeSessionBoilerplate=function(i,e,t){let n,s=e!==void 0?e:2;return i?n=i:n=re.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};re.getDirection=function(i,e){let t=re.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?re.getDirection(e):"sendrecv"};re.getKind=function(i){return re.splitLines(i)[0].split(" ")[0].substring(2)};re.isRejected=function(i){return i.split(" ",2)[1]==="0"};re.parseMLine=function(i){let t=re.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};re.parseOLine=function(i){let t=re.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};re.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=re.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof tf=="object"&&(tf.exports=re)});se();se();var Jt=.03333333333333333;var jt=48,Lf=1.55,Df=30;var na=2.9,xh=14,Bs=1200,K1=3*Bs,zs=8;var yh=["head","body","off"],Hs=i=>i/Bs%1,Nf=i=>{let e=Hs(i);return e>.91||e<.09};function Gs(i){let e=-Math.cos(Hs(i)*Math.PI*2),t=Math.min(1,Math.max(0,(.12-e)/.4));return t*t*(3-2*t)}se();se();var kf={foundation:["foundation","slab",0,6],floor:["floor","slab",0,4],wall:["wall","edge",2.5,5],window:["window","edge",2.5,5],doorway:["door","edge",2.5,6],fence:["parapet","edge",1,2],stairs:["stairs","vol",2.5,6],roof:["roof","vol",1.25,4],pillar:["pillar","post",2.5,3]},ps=Object.keys(kf),sa=["campfire","workbench","furnace","blast_furnace","anvil","chest","bed","lamp","crystal_lamp"],gt={campfire:{name:"Campfire",cost:[["wood",5],["stone",3]],grid:!1,cls:"free",h:.4,station:"campfire",light:!0,radius:.45},workbench:{name:"Workbench",cost:[["wood",10],["stone",2]],grid:!1,cls:"free",h:.9,station:"workbench",radius:.6},furnace:{name:"Furnace",cost:[["stone",20],["wood",4]],grid:!1,cls:"free",h:1.5,station:"furnace",light:!0,radius:.65},blast_furnace:{name:"Blast furnace",cost:[["stone",30],["iron",6]],grid:!1,cls:"free",h:2.3,station:"blast_furnace",light:!0,radius:.75},anvil:{name:"Anvil",cost:[["iron",5],["wood",6]],grid:!1,cls:"free",h:.85,station:"anvil",radius:.5},chest:{name:"Chest",cost:[["wood",10]],grid:!1,cls:"free",h:.7,slots:24,radius:.45},bed:{name:"Bedroll",cost:[["fibre",10],["hide",2]],grid:!1,cls:"free",h:.25,radius:0},lamp:{name:"Standing torch",cost:[["wood",2],["fibre",2]],grid:!1,cls:"free",h:1.7,light:!0,radius:.12},crystal_lamp:{name:"Crystal lamp",cost:[["crystal",3],["iron",1]],grid:!1,cls:"free",h:1.1,light:!0,radius:.2},soil:{name:"Soil",cost:[],grid:!1,cls:"free",h:.1,radius:0,hidden:!0},satchel:{name:"Satchel",cost:[],grid:!1,cls:"free",h:.4,slots:45,radius:0,hidden:!0}};for(let i of ps)for(let e of["wood","stone"]){let[t,n,s,r]=kf[i];gt[`${i}_${e}`]={name:(e==="wood"?"Timber ":"Stone ")+t,cost:i==="doorway"&&e==="stone"?[["stone",r],["wood",2]]:[[e,r]],grid:!0,cls:n,h:s}}var un=i=>i.replace(/_(wood|stone)$/,""),vh=i=>i.endsWith("_stone");function Uf(i){let e=gt[i.t];return e.grid&&(i.x=Math.floor(i.x/2)*2+1,i.z=Math.floor(i.z/2)*2+1,i.r=(Math.round(i.r)%4+4)%4,e.cls==="edge"?i.r===2?(i.r=0,i.z+=2):i.r===1&&(i.r=3,i.x+=2):(e.cls==="slab"||e.cls==="post")&&(i.r=0)),i.y=Math.round(i.y*4)/4,i}var ia=.12;function ui(i){let e=gt[i.t],{x:t,y:n,z:s}=i,r=un(i.t);if(e.cls==="slab")return[[t-1,n-(r==="foundation"?4:.2),s-1,t+1,n,s+1]];if(e.cls==="post")return[[t-.2,n,s-.2,t+.2,n+e.h,s+.2]];if(e.cls==="edge"){let o=(a,c,l,h)=>i.r===0?[t+a,l,s-1-ia,t+c,h,s-1+ia]:[t-1-ia,l,s+a,t-1+ia,h,s+c];if(r==="doorway"){let a=[o(-1,-.55,n,n+e.h),o(.55,1,n,n+e.h)];return i.open||a.push(o(-.55,.55,n,n+e.h)),a}return[o(-1,1,n,n+e.h)]}if(e.cls==="free"&&e.radius){let o=e.radius*.8;return[[t-o,n,s-o,t+o,n+e.h,s+o]]}return[]}function _h(i,e,t){if(gt[i.t].cls!=="vol")return null;let n=e-i.x,s=t-i.z;if(Math.abs(n)>1||Math.abs(s)>1)return null;let r=((i.r===0?-s:i.r===1?n:i.r===2?s:-n)+1)/2;return i.y+r*gt[i.t].h}se();var bt={oak:{name:"Oak",hp:10,tool:"axe",drops:[["wood",5,7]],radius:.38,occH:5.5,occR:.5,respawn:1800},birch:{name:"Birch",hp:7,tool:"axe",drops:[["wood",3,5]],radius:.28,occH:5.5,occR:.36,respawn:1500},pine:{name:"Pine",hp:11,tool:"axe",drops:[["wood",6,8]],radius:.36,occH:7,occR:.75,respawn:1800},berry:{name:"Berry bush",hp:0,drops:[["berries",2,4],["fibre",0,1]],radius:0,occH:0,respawn:420},mushroom:{name:"Mushroom",hp:0,drops:[["mushroom",1,2]],radius:0,occH:0,respawn:600},rock:{name:"Boulder",hp:10,tool:"pick",drops:[["stone",5,7]],radius:.75,occH:1.2,occR:.7,respawn:2400},iron:{name:"Iron vein",hp:14,tool:"pick",hardness:2,drops:[["iron_ore",3,5],["stone",1,2]],radius:.75,occH:1.3,occR:.7,respawn:3600},coal:{name:"Coal seam",hp:10,tool:"pick",drops:[["coal",3,5],["stone",1,2]],radius:.75,occH:1.2,occR:.7,respawn:3e3},branch:{name:"Fallen branch",hp:0,drops:[["wood",1,2]],radius:0,occH:0,respawn:300},pebble:{name:"Loose stones",hp:0,drops:[["stone",1,2]],radius:0,occH:0,respawn:300},reed:{name:"Tall fibre",hp:0,drops:[["fibre",2,3],["wheat_seed",-2,1],["carrot_seed",-2,1]],radius:0,occH:0,respawn:300},pillar:{name:"Weathered pillar",hp:0,drops:[],radius:.45,occH:2.6,occR:.45,respawn:0,fixed:!0},monolith:{name:"Silent monolith",hp:0,drops:[],radius:.8,occH:4,occR:.7,respawn:0,fixed:!0},cache:{name:"Forgotten cache",hp:0,drops:[["iron_ore",3,5],["arrow",6,10],["coal",2,4],["bandage",1,2]],radius:0,occH:0,respawn:5400},cave_mouth:{name:"Cave mouth",hp:0,drops:[],radius:1.15,occH:1.7,occR:1,respawn:0,fixed:!0,way:"down"},ladder:{name:"Ladder",hp:0,drops:[],radius:.3,occH:0,respawn:0,fixed:!0,way:"up"},crystal:{name:"Crystal",hp:14,tool:"pick",hardness:4,drops:[["crystal",2,3]],radius:.6,occH:1,occR:.5,respawn:3600},spire:{name:"Stone spire",hp:8,tool:"pick",drops:[["stone",3,5]],radius:.4,occH:1.8,occR:.35,respawn:3e3},glowcap:{name:"Glowcaps",hp:0,drops:[["glowcap",1,2]],radius:0,occH:0,respawn:900},hoard:{name:"Lost strongbox",hp:0,drops:[["iron",2,4],["steel",-1,2],["crystal",1,3],["arrow",6,12],["bandage",1,2]],radius:0,occH:0,respawn:7200}};se();se();se();function Ke(i,e,t){let n=i^Math.imul(e|0,374761393)^Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,n=Math.imul(n,2246822519),n^=n>>>13,(n>>>0)/4294967296}var di=(i,e,t)=>i+(e-i)*t,ra=(i,e,t)=>i<e?e:i>t?t:i,Gn=(i,e,t)=>{let n=ra((t-i)/(e-i),0,1);return n*n*(3-2*n)},Ff=i=>i*i*i*(i*(i*6-15)+10);function kt(i,e,t){let n=Math.floor(e),s=Math.floor(t),r=e-n,o=t-s,a=(h,u,d,f)=>{let p=Ke(i,h,u)*Math.PI*2;return Math.cos(p)*d+Math.sin(p)*f},c=Ff(r),l=Ff(o);return 1.5*di(di(a(n,s,r,o),a(n+1,s,r-1,o),c),di(a(n,s+1,r,o-1),a(n+1,s+1,r-1,o-1),c),l)}function Vs(i,e,t,n){let s=.5,r=0,o=0;for(let a=0;a<n;a++)r+=s*kt(i+a*101,e,t),o+=s,s*=.5,e=e*2.03+11.7,t=t*2.03-7.3;return r/o}function bh(i){let e=i|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ki=8,Ws=48,Ym=64,oa=class{constructor(e){this.up=e;this.dx=e.size*4,this.n=Math.max(2,Math.floor(e.size/Ws)),this.o=-this.n*Ws/2,this.s=e.seed+200}up;dx;n;o;s;nodes=new Map;around=new Map;first=null;holds(e){return e>this.dx-this.up.size/2-Ym}flat(e){return this.holds(e)?e-this.dx:e}open(e,t){let n=e>=this.n-1,s=t>=this.n-1,r=Ke(this.s,e,t)<.5,o=Ke(this.s+1,e,t)<.4;return[!n&&(s||r||o),!s&&(n||!r||o)]}place(e,t){return{x:Math.round(this.o+(e+.5+.4*(Ke(this.s+2,e,t)-.5))*Ws)+.5,z:Math.round(this.o+(t+.5+.4*(Ke(this.s+3,e,t)-.5))*Ws)+.5}}suits(e,t){let{x:n,z:s}=this.place(e,t),r=(a,c)=>this.up.height(Math.floor(n+a),Math.floor(s+c)),o=r(0,0);if(o<.75||Math.hypot(n,s)<20||this.up.ruinNear(n,s,11))return!1;for(let a=0;a<8;a++)if(Math.abs(r(Math.cos(a*.785)*3,Math.sin(a*.785)*3)-o)>.5)return!1;return!0}get nearest(){if(this.first!==null)return this.first;let e=Math.floor(this.n/2),t=[];for(let n=Math.max(0,e-3);n<Math.min(this.n,e+3);n++)for(let s=Math.max(0,e-3);s<Math.min(this.n,e+3);s++){let r=this.place(n,s);t.push([n*4096+s,Math.hypot(r.x,r.z)])}return this.first=t.sort((n,s)=>n[1]-s[1]).find(([n])=>this.suits(Math.floor(n/4096),n%4096))?.[0]??-1}chamber(e,t){if(e<0||t<0||e>=this.n||t>=this.n)return null;let n=e*4096+t,s=this.nodes.get(n);if(s)return s;let[r,o]=this.open(e,t),a=+r+ +o+ +(e>0&&this.open(e-1,t)[0])+ +(t>0&&this.open(e,t-1)[1]),c=n===this.nearest||Ke(this.s+4,e,t)<.45&&this.suits(e,t),l=!c&&a>1&&Ke(this.s+5,e,t)<.3;return this.nodes.set(n,s={a:e,b:t,...this.place(e,t),r:(l?8.5:5.5)+3*Ke(this.s+6,e,t),lake:l,links:a,mouth:c}),s}*mouths(){for(let e=0;e<this.n;e++)for(let t=0;t<this.n;t++){let n=this.chamber(e,t);n.mouth&&(yield n)}}mouthsNear(e,t,n){return this.region(e,t).rooms.filter(s=>s.mouth&&Math.hypot(s.x-e,s.z-t)<n)}region(e,t){let n=Math.floor((e-this.o)/Ws),s=Math.floor((t-this.o)/Ws),r=(n+8)*4096+s+8,o=this.around.get(r);if(o)return o;o={rooms:[],segs:[]};for(let a=n-1;a<=n+1;a++)for(let c=s-1;c<=s+1;c++){let l=this.chamber(a,c);if(!l)continue;o.rooms.push(l);let[h,u]=this.open(a,c),d=1.7+.9*Ke(this.s+7,a,c);for(let f of[h&&this.chamber(a+1,c),u&&this.chamber(a,c+1)])f&&o.segs.push({x0:l.x,z0:l.z,x1:f.x,z1:f.z,w:d})}return this.around.set(r,o),o}field(e,t){let n=this.s,s=this.region(e,t),r=e+3.4*kt(n+10,e/17,t/17)+.5*kt(n+12,e/4,t/4),o=t+3.4*kt(n+11,e/17,t/17)+.5*kt(n+13,e/4,t/4),a=1+.24*kt(n+14,e/5,t/5),c=99,l=99,h=null;for(let u of s.rooms){let d=Math.hypot(u.x-e,u.z-t)-u.r*a;d<c&&(c=d,h=u)}for(let u of s.segs){let d=u.x1-u.x0,f=u.z1-u.z0,p=ra(((r-u.x0)*d+(o-u.z0)*f)/(d*d+f*f),0,1);l=Math.min(l,Math.hypot(r-u.x0-d*p,o-u.z0-f*p)-u.w)}return{d:Math.min(l,c),room:c,at:h}}floor(e,t,n){let s=1.3+.8*kt(this.s+15,e/26,t/26);return n?.lake&&(s=di(-2,s,ra((Math.hypot(n.x-e,n.z-t)/n.r-.2)/1.05,0,1))),s}height(e,t){let n=e+.5-this.dx,s=t+.5,r=this.field(n,s);return r.d>=0?Ki:Math.round(this.floor(n,s,r.at)/.5)*.5}shown(e,t){let n=e+.5-this.dx,s=t+.5,r=this.field(n,s);return Math.round((Math.max(.5,this.floor(n,s,r.at))+Math.min(3.5,1.5+.6*Math.max(0,r.d)))/.5)*.5}props(e,t,n){let s=[],r=this.s,o=e*32,a=t*32,c=(d,f,p,y,m=1,g=!1)=>{if(p<o||y<a||p>=o+32||y>=a+32)return;let _=n(Math.floor(p),Math.floor(y));if(_>=Ki||_<.25&&!g)return;let T=d+e*7919+t*104729;s.push({i:d,cx:e,cz:t,k:f,x:p,y:_,z:y,s:g?1:m*(.85+.35*Ke(r+41,T,d)),r:g?0:Ke(r+42,T,d)*6.283,v:Ke(r+43,T,d)})},l=this.region(o+32/2-this.dx,a+32/2).rooms;for(let d of l)d.mouth?c(220,"ladder",d.x+this.dx,d.z,1,!0):!d.lake&&d.links===1&&c(221,"hoard",d.x+this.dx,d.z);let h=11,u=32/h;for(let d=0;d<h;d++)for(let f=0;f<h;f++){let p=e*h+d,y=t*h+f,m=o+(d+.15+.7*Ke(r+50,p,y))*u,g=a+(f+.15+.7*Ke(r+51,p,y))*u,_=this.field(m-this.dx,g);if(_.d>-.7)continue;let T=Ke(r+52,p,y),M=_.at?Math.hypot(_.at.x+this.dx-m,_.at.z-g):9;if(_.room<-.9&&M>3.6){let E=T<.13?"iron":T<.23?"coal":T<.33?"crystal":T<.41?"rock":T<.56?"spire":T<.7?"glowcap":null;E&&c(d*h+f,E,m,g,E==="spire"?.7+.6*Ke(r+53,p,y):1)}else M>2.5&&(T<.09?c(d*h+f,"glowcap",m,g):T<.15&&c(d*h+f,"pebble",m,g))}return s}};var Xs=34,Mt=(i,e)=>(i+32768)*65536+(e+32768),Ft=i=>Math.floor(i/32),bn=i=>Math.floor(i/2),Vr=class{constructor(e,t,n){this.cx=t;this.cz=n;let s=t*32,r=n*32;for(let a=0;a<Xs;a++)for(let c=0;c<Xs;c++)this.heights[a*Xs+c]=e.height(s+c-1,r+a-1);let o=(a,c)=>this.h(a-s,c-r);for(let a=0;a<32;a++)for(let c=0;c<32;c++)this.ground[a*32+c]=e.ground(s+c,r+a,o);this.props=e.props(t,n,o)}cx;cz;heights=new Float32Array(Xs*Xs);ground=new Uint8Array(1024);props;gone=new Set;pieces=new Map;occ=null;h(e,t){return this.heights[(t+1)*Xs+e+1]}},qs=class{constructor(e){this.gen=e}gen;chunks=new Map;cells=new Map;last=null;chunk(e,t){return this.chunks.get(Mt(e,t))}chunkAt(e,t){return this.chunk(Ft(e),Ft(t))}load(e,t){let n=new Vr(this.gen,e,t);this.chunks.set(Mt(e,t),n);for(let s of n.props)this.cellAt(bn(s.x),bn(s.z)).props.push(s);return n}unload(e,t){if(!this.chunks.delete(Mt(e,t)))return;this.last=null;let n=32/2;for(let s=0;s<n;s++)for(let r=0;r<n;r++)this.cells.delete(Mt(e*n+s,t*n+r))}cellAt(e,t){let n=Mt(e,t),s=this.cells.get(n);return s||this.cells.set(n,s={props:[],pieces:[]}),s}h(e,t){let n=Ft(e),s=Ft(t),r=this.last;if(!r||r.cx!==n||r.cz!==s){if(r=this.chunk(n,s)??null,!r)return this.gen.height(e,t);this.last=r}return r.h(e-n*32,t-s*32)}solid(e,t){return this.gen.caves.holds(e)&&this.heightAt(e,t)>=Ki}heightAt(e,t){return this.h(Math.floor(e),Math.floor(t))}setGone(e,t,n){n?e.gone.add(t):e.gone.delete(t),e.occ=null}addPiece(e){let t=this.chunkAt(e.x,e.z);return t?(t.pieces.set(e.id,e),t.occ=null,this.cellAt(bn(e.x),bn(e.z)).pieces.push(e),t):null}removePiece(e){let t=this.chunkAt(e.x,e.z);if(!t)return;t.pieces.delete(e.id),t.occ=null;let n=this.cellAt(bn(e.x),bn(e.z)).pieces,s=n.findIndex(r=>r.id===e.id);s>=0&&n.splice(s,1)}findPiece(e,t,n,s=6){for(let r of this.piecesNear(t,n,s))if(r.id===e)return r;return null}*piecesNear(e,t,n){for(let s=bn(e-n);s<=bn(e+n);s++)for(let r=bn(t-n);r<=bn(t+n);r++){let o=this.cells.get(Mt(s,r));o&&(yield*o.pieces)}}*propsNear(e,t,n){for(let s=bn(e-n);s<=bn(e+n);s++)for(let r=bn(t-n);r<=bn(t+n);r++){let o=this.cells.get(Mt(s,r));if(o)for(let a of o.props)this.chunk(a.cx,a.cz)?.gone.has(a.i)||(yield a)}}occluders(e){if(e.occ)return e.occ;let t={circles:[],segs:[]};for(let n of e.props){let s=bt[n.k];s.occH&&!e.gone.has(n.i)&&t.circles.push([n.x,n.z,(s.occR??s.radius)*n.s,n.y+s.occH*n.s])}for(let n of e.pieces.values())for(let[s,r,o,a,c,l]of $m(n))t.segs.push([s,r,o,a,c,l]);return e.occ=t}isUnderCover(e,t,n){let s=null;for(let r of this.piecesNear(e,n,.1)){let o=un(r.t);(o==="floor"||o==="foundation"||o==="roof")&&r.y>t+1.2&&Math.abs(r.x-e)<=1&&Math.abs(r.z-n)<=1&&(s===null||r.y<s)&&(s=r.y)}return s}whyNotPlace(e){let t=gt[e.t],n=un(e.t);if(!t||t.hidden)return"Unknown piece";if(!this.chunkAt(e.x,e.z))return"Too far away";if(t.grid&&this.gen.caves.holds(e.x))return"There is no room to build down here";let s=1/0,r=-1/0,o=t.grid?.99:.3;for(let c of[-o,0,o])for(let l of[-o,0,o]){let h=this.heightAt(e.x+c,e.z+l);s=Math.min(s,h),r=Math.max(r,h)}if(e.y<r-(t.cls==="edge"||t.cls==="free"?.6:0))return"The ground is in the way";for(let c of this.propsNear(e.x,e.z,2.5)){let l=bt[c.k].radius;if(!l||e.y>c.y+bt[c.k].occH)continue;let h=t.grid?1:t.radius??0,u=Math.max(0,Math.abs(c.x-e.x)-h),d=Math.max(0,Math.abs(c.z-e.z)-h);if(t.cls!=="edge"?Math.hypot(u,d)<l:ui(e).some(f=>c.x>f[0]-l&&c.x<f[3]+l&&c.z>f[2]-l&&c.z<f[5]+l))return bt[c.k].name+" in the way"}let a=e.y<=r+(n==="foundation"?3:.3)&&(n==="foundation"||e.y>=-.25);for(let c of this.piecesNear(e.x,e.z,3)){let l=gt[c.t],h=Math.abs(c.y-e.y)<.01;if(t.grid&&l.cls===t.cls&&h&&c.x===e.x&&c.z===e.z&&c.r===e.r||t.cls==="vol"&&l.cls==="vol"&&h&&c.x===e.x&&c.z===e.z||!t.grid&&!l.grid&&Math.abs(c.y-e.y)<1&&Math.hypot(c.x-e.x,c.z-e.z)<(t.radius||.3)+(l.radius||.3)||!t.grid&&l.cls!=="free"&&l.cls!=="slab"&&ui(c).some(u=>e.x>u[0]-.2&&e.x<u[3]+.2&&e.z>u[2]-.2&&e.z<u[5]+.2&&e.y<u[4]-.1&&e.y>u[1]-.1))return"Something is already there";l.grid&&(h||Math.abs(c.y+l.h-e.y)<.01)&&(t.grid?Math.abs(c.x-e.x)<=2&&Math.abs(c.z-e.z)<=2:l.cls==="slab"&&Math.abs(c.x-e.x)<=1&&Math.abs(c.z-e.z)<=1)&&(a=!0)}return a?null:"Needs support"}baseY(e,t){let n=Math.floor(e/2)*2+1,s=Math.floor(t/2)*2+1,r=null,o=1/0;for(let c of this.piecesNear(n,s,2.5))if(un(c.t)==="foundation"){let l=Math.abs(c.x-n)+Math.abs(c.z-s);l<o&&(o=l,r=c)}if(r&&o<=4)return r.y;let a=-1/0;for(let c of[-.99,.99])for(let l of[-.99,.99])a=Math.max(a,this.heightAt(n+c,s+l));return Math.max(a,-.25)+.25}};function $m(i){let e=un(i.t);if(gt[i.t].cls!=="edge")return[];let t=(n,s,r)=>i.r===0?[i.x+n,i.z-1,i.x+s,i.z-1,i.y,i.y+r]:[i.x-1,i.z+n,i.x-1,i.z+s,i.y,i.y+r];return e==="window"?[t(-1,-.45,2.5),t(-.45,.45,1.1),t(.45,1,2.5)]:e==="doorway"?i.open?[t(-1,-.55,2.5),t(.55,1,2.5)]:[t(-1,1,2.5)]:[t(-1,1,gt[i.t].h)]}var Ut=720,Mh=.5,ei=jt/Mh,Pi=Math.PI*2,Of=Float32Array.from({length:Ut},(i,e)=>Math.cos((e+.5)/Ut*Pi)),Bf=Float32Array.from({length:Ut},(i,e)=>Math.sin((e+.5)/Ut*Pi)),gs=jt*2+4,zf=new Float32Array(gs*gs),Hf="",Gf=null;function Vf(i,e,t,n,s){let r=Math.floor(e)-gs/2,o=Math.floor(n)-gs/2,a=r+","+o;if(a!==Hf||Gf!==i){Hf=a,Gf=i;for(let u=0,d=0;u<gs;u++)for(let f=0;f<gs;f++)zf[d++]=i.h(r+f,o+u)}let c=e-r,l=n-o;for(let u=0;u<Ut;u++){let d=Of[u],f=Bf[u],p=u*ei;for(let y=0;y<ei;y++){let m=(y+.5)*Mh;s[p+y]=(zf[(l+f*m|0)*gs+(c+d*m|0)]-t)/m}}let h=(u,d,f)=>{let p=Math.floor(d/Mh);if(p<0||p>=ei)return;let y=(u%Ut+Ut)%Ut*ei+p,m=(f-t)/Math.max(d,.2);m>s[y]&&(s[y]=m)};for(let u=Ft(e-jt);u<=Ft(e+jt);u++)for(let d=Ft(n-jt);d<=Ft(n+jt);d++){let f=i.chunk(u,d);if(!f)continue;let p=i.occluders(f);for(let[y,m,g,_]of p.circles){let T=y-e,M=m-n,E=Math.hypot(T,M);if(E>jt||E<g+.05)continue;let b=Math.atan2(M,T),x=Math.asin(g/E),v=Math.ceil((b-x)/Pi*Ut-.5),R=Math.floor((b+x)/Pi*Ut-.5);for(let A=v;A<=R;A++){let L=(A+.5)/Ut*Pi-b,N=E*Math.sin(L);h(A,E*Math.cos(L)-Math.sqrt(Math.max(0,g*g-N*N)),_)}}for(let[y,m,g,_,T,M]of p.segs){if(T>t+.3)continue;let E=y-e,b=m-n,x=g-e,v=_-n;if(Math.min(Math.hypot(E,b),Math.hypot(x,v))>jt)continue;let R=Math.atan2(b,E),A=Math.atan2(v,x);A-R>Math.PI?R+=Pi:R-A>Math.PI&&(A+=Pi),R>A&&([R,A]=[A,R]);let L=g-y,N=_-m;for(let I=Math.floor(R/Pi*Ut-.5);I<=Math.ceil(A/Pi*Ut-.5);I++){let F=(I%Ut+Ut)%Ut,V=Of[F]*N-Bf[F]*L;if(Math.abs(V)<1e-6)continue;let X=(E*N-b*L)/V;X>0&&X<jt&&h(I,X,M)}}}for(let u=0;u<Ut;u++){let d=-1e3;for(let f=0,p=u*ei;f<ei;f++,p++){let y=s[p];s[p]=d,y>d&&(d=y)}}}function aa(i,e,t,n,s,r,o){let a=s-e,c=r-t,l=o-n,h=Math.hypot(a,l);if(h>jt)return!1;let u=Math.ceil(h/.2);for(let d=1;d<u;d++){let f=d/u,p=e+a*f,y=t+c*f,m=n+l*f;if(i.h(Math.floor(p),Math.floor(m))>y)return!1;if(d%2===0)for(let g of i.propsNear(p,m,1.1)){let _=bt[g.k];if(_.occH&&y<g.y+_.occH*g.s&&Math.hypot(g.x-p,g.z-m)<(_.occR??_.radius)*g.s)return!1}for(let g of i.piecesNear(p,m,.2))if(!(g.t.startsWith("window")&&y>g.y+1.1&&y<g.y+2&&Math.abs(g.r===0?p-g.x:m-g.z)<.5)&&Km(g.t)&&ui(g).some(_=>p>_[0]&&p<_[3]&&y>_[1]&&y<_[4]&&m>_[2]&&m<_[5]))return!1}return!0}var Km=i=>/^(wall|window|doorway|fence|floor|foundation)/.test(i);se();var Wr=class{ctx=new AudioContext({sampleRate:48e3});master=this.ctx.createGain();sfx=this.ctx.createGain();music=this.ctx.createGain();amb=this.ctx.createGain();noise;wind;rainG;fireG;waterG;lx=0;lz=0;rx=1;rz=0;nextBird=3;nextDrip=1;nextCricket=1;nextNote=12;nextCrackle=0;phrase=0;constructor(){let e=this.ctx;this.master.connect(e.destination);for(let s of[this.sfx,this.music,this.amb])s.connect(this.master);this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let t=this.noise.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let n=(s,r,o)=>{let a=e.createBufferSource(),c=e.createBiquadFilter(),l=e.createGain();return a.buffer=this.noise,a.loop=!0,c.type=s,c.frequency.value=r,c.Q.value=o,l.gain.value=0,a.connect(c).connect(l).connect(this.amb),a.start(0,Math.random()*2),l};this.wind=n("lowpass",320,.4),this.rainG=n("highpass",2400,.3),this.fireG=n("lowpass",500,.7),this.waterG=n("bandpass",700,.5),this.volumes({sfx:.8,music:.6,amb:.7})}volumes(e){this.sfx.gain.value=e.sfx,this.music.gain.value=e.music*.5,this.amb.gain.value=e.amb}listener(e,t,n,s){this.lx=e,this.lz=t,this.rx=n,this.rz=s}out(e,t,n){let s=this.ctx.createGain();if(e===null)return s.gain.value=n,s.connect(this.sfx),s;let r=e-this.lx,o=t-this.lz,a=Math.hypot(r,o),c=n*Math.max(0,1-a/32)**1.6;if(c<.004)return null;let l=this.ctx.createStereoPanner();return l.pan.value=Math.max(-.8,Math.min(.8,(r*this.rx+o*this.rz)/12)),s.gain.value=c,s.connect(l).connect(this.sfx),s}hiss(e,t,n,s,r,o,a=0){let c=this.ctx,l=c.currentTime+a,h=c.createBufferSource(),u=c.createBiquadFilter(),d=c.createGain();h.buffer=this.noise,u.type=t,u.frequency.value=n,u.Q.value=s,d.gain.setValueAtTime(o,l),d.gain.exponentialRampToValueAtTime(8e-4,l+r),h.connect(u).connect(d).connect(e),h.start(l,Math.random()*2,r+.05)}tone(e,t,n,s,r,o,a=0,c=.004){let l=this.ctx,h=l.currentTime+a,u=l.createOscillator(),d=l.createGain();u.type=t,u.frequency.setValueAtTime(n,h),u.frequency.exponentialRampToValueAtTime(Math.max(20,s),h+r),d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(o,h+c),d.gain.exponentialRampToValueAtTime(8e-4,h+r),u.connect(d).connect(e),u.start(h),u.stop(h+r+.05)}play(e,t=null,n=0){let s=this.out(t,n,1);if(!s)return;let r=.92+Math.random()*.16;switch(e){case"chop":this.hiss(s,"bandpass",900*r,1.2,.09,.9),this.tone(s,"triangle",190*r,90,.12,.5);break;case"mine":this.tone(s,"square",1750*r,1300,.05,.12),this.tone(s,"triangle",2600*r,2400,.16,.12),this.hiss(s,"highpass",2500,.7,.06,.5);break;case"fell":this.hiss(s,"bandpass",420,.6,1.1,.7),this.tone(s,"sawtooth",130,45,.7,.16),this.hiss(s,"lowpass",260,.7,.5,1.4,.55),this.tone(s,"sine",85,38,.4,.9,.55);break;case"pick":this.hiss(s,"bandpass",2600*r,.8,.1,.4),this.tone(s,"sine",520*r,760,.07,.12,.03);break;case"hit":this.hiss(s,"lowpass",700,.8,.12,1.1),this.tone(s,"sine",150*r,55,.14,.7);break;case"build":for(let o of[0,.11])this.hiss(s,"bandpass",1200*r,1.6,.06,.7,o),this.tone(s,"triangle",300*r,170,.08,.4,o);break;case"raze":this.hiss(s,"bandpass",500,.7,.35,.8),this.tone(s,"triangle",160,60,.2,.4);break;case"craft":[392,494,587].forEach((o,a)=>this.tone(s,"triangle",o,o,.22,.17,a*.07)),this.hiss(s,"bandpass",1500,1,.06,.4);break;case"forge":for(let[o,a]of[[0,1],[.28,.8],[.5,1]])this.tone(s,"triangle",1480*r,1460*r,.5,.2*a,o),this.tone(s,"sine",2790*r,2770*r,.7,.13*a,o),this.tone(s,"square",620,300,.05,.12*a,o),this.hiss(s,"highpass",3e3,.7,.05,.5*a,o);break;case"eat":for(let o of[0,.16,.33])this.hiss(s,"bandpass",1100*r,1.4,.07,.45,o);break;case"shoot":this.tone(s,"triangle",420,120,.16,.4),this.hiss(s,"highpass",1800,.6,.18,.3);break;case"thud":this.hiss(s,"lowpass",600,.9,.1,.7),this.tone(s,"triangle",170,80,.09,.3);break;case"growl":this.tone(s,"sawtooth",92,62,.9,.3,0,.15),this.tone(s,"square",47,40,.9,.16,0,.15);break;case"cackle":[430,560,380,520,340].forEach((o,a)=>this.tone(s,"sawtooth",o*r,o*.72*r,.09,.12,a*.1));break;case"whisper":for(let[o,a]of[[1900,0],[2600,.35],[1500,.7],[2300,1.1]])this.hiss(s,"bandpass",o*r,5,.42,.55,a);this.tone(s,"sine",78,58,1.9,.4,0,.6),this.tone(s,"sine",82.5,60,1.9,.3,0,.6);break;case"vanish":this.hiss(s,"bandpass",700*r,.8,.9,.5),this.tone(s,"sine",330*r,60,.9,.22,0,.05);break;case"climb":for(let o of[0,.17,.34,.5])this.tone(s,"triangle",240*r,150,.07,.3,o),this.hiss(s,"bandpass",900*r,1.2,.05,.3,o);break;case"skitter":for(let o=0;o<9;o++)this.hiss(s,"bandpass",(2400+o%3*700)*r,4,.03,.7,o*.055);this.hiss(s,"highpass",3200,.8,.45,.22,.2);break;case"plop":this.tone(s,"sine",420*r,130,.13,.35),this.hiss(s,"bandpass",1100*r,.7,.16,.25);break;case"dodge":this.hiss(s,"bandpass",520*r,.6,.2,.55),this.hiss(s,"lowpass",380,.8,.12,.5,.2);break;case"dig":this.hiss(s,"lowpass",900*r,.8,.16,.9),this.tone(s,"triangle",140*r,70,.1,.35);break;case"plant":this.hiss(s,"bandpass",1500*r,.8,.1,.3),this.tone(s,"sine",440*r,560,.09,.12,.04);break;case"nibble":this.tone(s,"sine",620*r,380,.07,.16);break;case"bite":this.tone(s,"sine",300,90,.2,.6),this.hiss(s,"bandpass",800*r,.6,.35,.6),this.tone(s,"triangle",880,900,.09,.14,.05);break;case"catch":this.hiss(s,"bandpass",1e3*r,.6,.4,.55),[523,659,784].forEach((o,a)=>this.tone(s,"triangle",o,o,.2,.15,.1+a*.08));break;case"door":this.tone(s,"sawtooth",150,210,.22,.05,0,.05),this.hiss(s,"lowpass",500,.9,.12,.8,.2);break;case"step":this.hiss(s,"bandpass",640*r,.7,.07,.13);break;case"stepHard":this.hiss(s,"bandpass",1300*r,1.4,.04,.13);break;case"splash":this.hiss(s,"bandpass",900*r,.6,.18,.16);break;case"ui":this.tone(s,"triangle",660,700,.05,.08);break;case"bad":this.tone(s,"triangle",190,150,.14,.18);break}}update(e,t){if(this.ctx.state!=="running")return;let n=this.ctx.currentTime,s=(r,o)=>r.gain.setTargetAtTime(o,n,.6);if(t.cave&&(this.nextDrip-=e)<0){this.nextDrip=.8+Math.random()*4;let r=this.ctx.createStereoPanner(),o=900+Math.random()*900;r.pan.value=Math.random()*1.6-.8,r.connect(this.amb);for(let a=0;a<4;a++)this.tone(r,"sine",o,o*1.5,.07,.11*.42**a,a*.23)}if(s(this.wind,t.cave?.045+.02*Math.sin(n*.17):.1+.07*Math.sin(n*.23)+.05*Math.sin(n*.61)+t.rain*.08),s(this.rainG,t.rain*.09),s(this.fireG,t.fire*.16),s(this.waterG,t.water*.06),(this.nextBird-=e)<0&&(this.nextBird=2.5+Math.random()*7,t.night<.3&&t.rain<.4&&t.forest>.05)){let r=this.ctx.createGain(),o=this.ctx.createStereoPanner();r.gain.value=.045+Math.random()*.05,o.pan.value=Math.random()*1.6-.8,r.connect(o).connect(this.amb);let a=2100+Math.random()*1700,c=2+Math.floor(Math.random()*4);for(let l=0;l<c;l++)this.tone(r,"sine",a*(1+Math.random()*.25),a*(.8+Math.random()*.35),.09+Math.random()*.08,.8,l*.14,.02)}if((this.nextCricket-=e)<0&&(this.nextCricket=.7+Math.random()*1.3,!t.cave&&t.night>.5&&t.rain<.5)){let r=this.ctx.createGain();r.gain.value=.014,r.connect(this.amb);for(let o=0;o<4;o++)this.tone(r,"square",4300,4280,.03,.8,o*.055)}if(t.fire>.05&&(this.nextCrackle-=e)<0){this.nextCrackle=.06+Math.random()*.4;let r=this.ctx.createGain();r.gain.value=t.fire*.35,r.connect(this.amb),this.hiss(r,"highpass",1500+Math.random()*2500,1,.025,.8)}if((this.nextNote-=e)<0){let r=t.cave?[45,48,52,55,57,60]:t.night>.5?[57,60,62,64,67,69,72]:[60,62,64,67,69,72,74,76],o=this.ctx.createGain();o.gain.value=1,o.connect(this.music);let a=(h,u,d)=>{let f=440*2**((h-69)/12);this.tone(o,"sine",f,f,2.8,d,u,.008),this.tone(o,"sine",f*2.003,f*2,1.3,d*.28,u,.006),this.tone(o,"sine",f*3.01,f*3,.5,d*.1,u,.004)},c=Math.floor(Math.random()*r.length),l=0;for(let h=0,u=2+Math.floor(Math.random()*4);h<u;h++)a(r[c],l,.16+Math.random()*.08),c=Math.max(0,Math.min(r.length-1,c+Math.floor(Math.random()*5)-2)),l+=[.35,.55,.9][Math.floor(Math.random()*3)];Math.random()<.6&&a(r[0]-12,0,.16),this.nextNote=++this.phrase%5===0?35+Math.random()*40:l+3+Math.random()*7}}};se();se();var Qe={none:0,swing:1,aim:2,eat:3,hurt:4,dead:5,fish:6,dodge:7},Ii={jump:1,sprint:2,aim:4,dodge:8},Ys={opus:1,mulaw:2,upHeader:3,downHeader:19,maxPayload:1e3};var Zm=`registerProcessor('mic', class extends AudioWorkletProcessor {
  constructor(){ super(); this.b=new Float32Array(960); this.n=0; }
  process(i){ const c=i[0][0]; if(c) for(let k=0;k<c.length;k++){ this.b[this.n++]=c[k]; if(this.n===960){ this.port.postMessage(this.b.slice()); this.n=0; } } return true; }
});`,ca=class{constructor(e,t){this.ctx=e;this.send=t;this.out=e.createGain();let n=e.createDynamicsCompressor();this.out.connect(n).connect(e.destination)}ctx;send;mode="push";pressed=!1;on=!1;error="";away=!1;level=0;sent=0;encoder=null;seq=0;stream=null;hang=0;ts=0;speakers=new Map;out;opus=typeof AudioEncoder<"u"&&typeof AudioDecoder<"u";set volume(e){this.out.gain.value=e}get transmitting(){return this.on&&performance.now()<this.hang}async enable(){if(this.on)return!0;if(this.error="",!navigator.mediaDevices?.getUserMedia)return this.error="The microphone needs https (or localhost).",!1;try{this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}})}catch(s){return this.error=s.name==="NotAllowedError"?"Microphone permission was refused.":"No microphone was found.",!1}let e=URL.createObjectURL(new Blob([Zm],{type:"text/javascript"}));await this.ctx.audioWorklet.addModule(e),URL.revokeObjectURL(e);let t={codec:"opus",sampleRate:48e3,numberOfChannels:1,bitrate:24e3,opus:{frameDuration:2e4}};this.opus&&(await AudioEncoder.isConfigSupported(t).catch(()=>null))?.supported&&(this.encoder=new AudioEncoder({output:s=>{let r=new Uint8Array(s.byteLength);s.copyTo(r),this.frame(Ys.opus,r)},error:s=>{this.error="Voice encoder failed: "+s.message,this.disable()}}),this.encoder.configure(t));let n=new AudioWorkletNode(this.ctx,"mic",{numberOfOutputs:0});return n.port.onmessage=s=>this.block(s.data),this.ctx.createMediaStreamSource(this.stream).connect(n),this.on=!0,!0}disable(){this.on=!1,this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null,this.encoder?.state==="configured"&&this.encoder.close(),this.encoder=null}block(e){if(!this.on)return;let t=0;for(let s of e)t+=s*s;this.level=Math.sqrt(t/e.length);let n=performance.now();if((this.mode==="push"?this.pressed:this.level>.012)&&(this.hang=n+(this.mode==="push"?120:450)),!(n>this.hang))if(this.encoder){let s=new AudioData({format:"f32",sampleRate:48e3,numberOfFrames:960,numberOfChannels:1,timestamp:this.ts,data:e});this.ts+=2e4,this.encoder.encode(s),s.close()}else{let s=new Uint8Array(320);for(let r=0;r<320;r++)s[r]=Jm((e[r*3]+e[r*3+1]+e[r*3+2])/3);this.frame(Ys.mulaw,s)}}frame(e,t){if(t.length>Ys.maxPayload)return;let n=new Uint8Array(3+t.length);n[0]=e,n[1]=this.seq&255,n[2]=this.seq>>8&255,this.seq=this.seq+1&65535,n.set(t,3),this.sent++,this.send(n)}speaker(e){let t=this.speakers.get(e);if(t)return t;let n=this.ctx,s=new PannerNode(n,{panningModel:"HRTF",distanceModel:"linear",refDistance:2,maxDistance:Df,rolloffFactor:1}),r=new BiquadFilterNode(n,{type:"lowpass",frequency:2e4,Q:.3}),o=n.createAnalyser();return o.fftSize=1024,r.connect(s).connect(o).connect(this.out),t={decoder:null,panner:s,muffle:r,meter:o,next:0,last:0,frames:0,pos:[0,0,0]},this.speakers.set(e,t),t}receive(e){let t=new DataView(e),n=t.getUint8(0),s=t.getUint32(3,!0),r=this.speaker(s),o=new Uint8Array(e,Ys.downHeader);if(r.pos=[t.getFloat32(7,!0),t.getFloat32(11,!0),t.getFloat32(15,!0)],r.last=performance.now(),r.frames++,n===Ys.mulaw){let a=new Float32Array(o.length);for(let c=0;c<a.length;c++)a[c]=jm(o[c]);this.schedule(r,a,16e3)}else this.opus&&((!r.decoder||r.decoder.state==="closed")&&(r.decoder=new AudioDecoder({output:a=>{let c=new Float32Array(a.numberOfFrames);a.copyTo(c,{planeIndex:0,format:"f32-planar"}),this.schedule(r,c,a.sampleRate),a.close()},error:()=>{r.decoder=null}}),r.decoder.configure({codec:"opus",sampleRate:48e3,numberOfChannels:1})),r.decoder.decode(new EncodedAudioChunk({type:"key",timestamp:r.frames*2e4,data:o})));return s}schedule(e,t,n){let s=this.ctx.currentTime;if(e.next<s+.01&&(e.next=s+.07),e.next>s+.4)return;let r=this.ctx.createBuffer(1,t.length,n);r.copyToChannel(t,0);let o=this.ctx.createBufferSource();o.buffer=r,o.connect(e.muffle),o.start(e.next),e.next+=t.length/n}update(e,t,n,s,r,o){let a=this.ctx.listener,c=this.ctx.currentTime,l=(h,u)=>h.setTargetAtTime(u,c,.04);a.positionX?(l(a.positionX,e),l(a.positionY,t),l(a.positionZ,n),l(a.forwardX,s),l(a.forwardY,0),l(a.forwardZ,r)):(a.setPosition(e,t,n),a.setOrientation(s,0,r,0,1,0));for(let[h,u]of this.speakers){if(performance.now()-u.last>2e4){u.decoder?.state==="configured"&&u.decoder.close(),u.meter.disconnect(),this.speakers.delete(h);continue}l(u.panner.positionX,u.pos[0]),l(u.panner.positionY,u.pos[1]),l(u.panner.positionZ,u.pos[2]),u.muffle.frequency.setTargetAtTime(o(h,u.pos)?2e4:1100,c,.12)}}speaking(e){let t=this.speakers.get(e);return!!t&&performance.now()-t.last<260}rms(e){let t=this.speakers.get(e);if(!t)return 0;let n=new Float32Array(1024);return t.meter.getFloatTimeDomainData(n),Math.sqrt(n.reduce((s,r)=>s+r*r,0)/1024)}},Jm=i=>{let e=i<0?128:0,t=Math.log1p(255*Math.min(1,Math.abs(i)))/Math.log(256);return e|Math.round(t*127)},jm=i=>{let e=(256**((i&127)/127)-1)/255;return i&128?-e:e};se();se();se();var wp=0,iu=1,Ep=2;var Ts=1,Tp=2,Sr=3,Mi=0,mn=1,Yn=2,As=0,wr=1,su=2,ru=3,ou=4,Ap=5;var Cs=100,Cp=101,Rp=102,Pp=103,Ip=104,Lp=200,Dp=201,Np=202,kp=203,au=204,cu=205,Up=206,Fp=207,Op=208,Bp=209,zp=210,Hp=211,Gp=212,Vp=213,Wp=214,Xa=0,qa=1,Ya=2,lr=3,$a=4,Ka=5,Za=6,Ja=7,wc=0,Xp=1,qp=2,$n=0,lu=1,hu=2,uu=3,du=4,fu=5,pu=6,mu=7;var gu=300,Bi=301,rs=302,bo=303,Mo=304,hr=1e3,mi=1001,ja=1002,pt=1003,Ec=1004;var xu=1005;var Ht=1006,Yp=1007;var Rs=1008;var wn=1009,yu=1010,vu=1011,Er=1012,Tc=1013,Dn=1014,gn=1015,on=1016,Ac=1017,Cc=1018,Ps=1020,_u=35902,bu=35899,Mu=1021,Su=1022,ai=1023,xi=1026,Si=1027,Tr=1028,Rc=1029,os=1030,Pc=1031;var Ic=1033,So=33776,wo=33777,Eo=33778,To=33779,Lc=35840,Dc=35841,Nc=35842,kc=35843,Uc=36196,Fc=37492,Oc=37496,Bc=37488,zc=37489,Ao=37490,Hc=37491,Gc=37808,Vc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,$c=37814,Kc=37815,Zc=37816,Jc=37817,jc=37818,Qc=37819,el=37820,tl=37821,nl=36492,il=36494,sl=36495,rl=36283,ol=36284,Co=36285,al=36286;var jr=2300,Qa=2301,Ga=2302,$h=2303,Kh=2400,Zh=2401,Jh=2402;var $p=3200;var cl=0,Kp=1,zi="",dn="srgb",Qr="srgb-linear",eo="linear",ht="srgb";var Va=7680;var Zp=519,Jp=512,jp=513,Qp=514,wu=515,e0=516,t0=517,Eu=518,Tu=519,n0=35044,Ro=35048;var Au="300 es",Wn=2e3,ur=2001;function Qm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var eg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(eg.Float16Array=Float16Array);function tg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){let i=to("canvas");return i.style.display="block",i}var Wf={},dr=null;function Cu(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function s0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=s0(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=s0(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gi(...i){let e=i.join(" ");e in Wf||(Wf[e]=!0,Fe(...i))}function r0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var o0={[Xa]:Xa,[Ya]:Za,[$a]:$a,[lr]:Ka,[qa]:qa,[Za]:Ya,[Ja]:Ja,[Ka]:lr},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wa=Math.PI/180,ec=180/Math.PI;function Po(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function ng(i,e){return(i%e+e)%e}function Sh(i,e,t){return(1-t)*i+t*e}function ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ig(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*y;m<0&&(d=-d,f=-f,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);g=Math.sin(g*_)/T,a=Math.sin(a*_)/T,c=c*g+d*a,l=l*g+f*a,h=h*g+p*a,u=u*g+y*a}else{c=c*g+d*a,l=l*g+f*a,h=h*g+p*a,u=u*g+y*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new D,Xf=new Sn,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],_=s[1],T=s[4],M=s[7],E=s[2],b=s[5],x=s[8];return r[0]=o*y+a*_+c*E,r[3]=o*m+a*T+c*b,r[6]=o*g+a*M+c*x,r[1]=l*y+h*_+u*E,r[4]=l*m+h*T+u*b,r[7]=l*g+h*M+u*x,r[2]=d*y+f*_+p*E,r[5]=d*m+f*T+p*b,r[8]=d*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new We,qf=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:e,whitePoint:n,transfer:eo,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var st=rg();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,tc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=to("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},og=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var ag=0,Ah=new D,fn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=Ht,o=Rs,a=ai,c=wn,l=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Po(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=gu;fn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,M=(f+1)/2,E=(g+1)/2,b=(h+d)/4,x=(u+y)/4,v=(p+m)/4;return T>M&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=v/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},no=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,p,y,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,y=l*u;t[0]=d+y*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,y=l*u;t[0]=d-y*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cg,e,lg)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Zi.crossVectors(n,Rn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Zi.crossVectors(n,Rn)),Zi.normalize(),la.crossVectors(Rn,Zi),s[0]=Zi.x,s[4]=la.x,s[8]=Rn.x,s[1]=Zi.y,s[5]=la.y,s[9]=Rn.y,s[2]=Zi.z,s[6]=la.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],_=n[3],T=n[7],M=n[11],E=n[15],b=s[0],x=s[4],v=s[8],R=s[12],A=s[1],L=s[5],N=s[9],I=s[13],F=s[2],V=s[6],X=s[10],G=s[14],J=s[3],O=s[7],Z=s[11],ee=s[15];return r[0]=o*b+a*A+c*F+l*J,r[4]=o*x+a*L+c*V+l*O,r[8]=o*v+a*N+c*X+l*Z,r[12]=o*R+a*I+c*G+l*ee,r[1]=h*b+u*A+d*F+f*J,r[5]=h*x+u*L+d*V+f*O,r[9]=h*v+u*N+d*X+f*Z,r[13]=h*R+u*I+d*G+f*ee,r[2]=p*b+y*A+m*F+g*J,r[6]=p*x+y*L+m*V+g*O,r[10]=p*v+y*N+m*X+g*Z,r[14]=p*R+y*I+m*G+g*ee,r[3]=_*b+T*A+M*F+E*J,r[7]=_*x+T*L+M*V+E*O,r[11]=_*v+T*N+M*X+E*Z,r[15]=_*R+T*I+M*G+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],m=e[11],g=e[15],_=c*f-l*d,T=a*f-l*u,M=a*d-c*u,E=o*f-l*h,b=o*d-c*h,x=o*u-a*h;return t*(y*_-m*T+g*M)-n*(p*_-m*E+g*b)+s*(p*T-y*E+g*x)-r*(p*M-y*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],m=e[14],g=e[15],_=t*a-n*o,T=t*c-s*o,M=t*l-r*o,E=n*c-s*a,b=n*l-r*a,x=s*l-r*c,v=h*y-u*p,R=h*m-d*p,A=h*g-f*p,L=u*m-d*y,N=u*g-f*y,I=d*g-f*m,F=_*I-T*N+M*L+E*A-b*R+x*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(a*I-c*N+l*L)*V,e[1]=(s*N-n*I-r*L)*V,e[2]=(y*x-m*b+g*E)*V,e[3]=(d*b-u*x-f*E)*V,e[4]=(c*A-o*I-l*R)*V,e[5]=(t*I-s*A+r*R)*V,e[6]=(m*M-p*x-g*T)*V,e[7]=(h*x-d*M+f*T)*V,e[8]=(o*N-a*A+l*v)*V,e[9]=(n*A-t*N-r*v)*V,e[10]=(p*b-y*M+g*_)*V,e[11]=(u*M-h*b-f*_)*V,e[12]=(a*R-o*L-c*v)*V,e[13]=(t*L-n*R+s*v)*V,e[14]=(y*T-p*E-m*_)*V,e[15]=(h*E-u*T+d*_)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,y=o*h,m=o*u,g=a*u,_=c*l,T=c*h,M=c*u,E=n.x,b=n.y,x=n.z;return s[0]=(1-(y+g))*E,s[1]=(f+M)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+T)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),c=Ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let l=1/o,h=1/a,u=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Wn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(a===Wn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ur)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Wn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(a===Wn)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===ur)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new D,ti=new ot,cg=new D(0,0,0),lg=new D(1,1,1),Zi=new D,la=new D,Rn=new D,$f=new ot,Kf=new Sn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $f.makeRotationFromQuaternion(e),this.setFromRotationMatrix($f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,Zf=new D,Zs=new Sn,Li=new ot,ha=new D,Xr=new D,ug=new D,dg=new Sn,Jf=new D(1,0,0),jf=new D(0,1,0),Qf=new D(0,0,1),ep={type:"added"},fg={type:"removed"},Js={type:"childadded",child:null},Ch={type:"childremoved",child:null},Rh=!0,Ph=!0,rn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new In,n=new Sn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new We}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Rh,this.matrixWorldAutoUpdate=Ph,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Xr,ha,this.up):Li.lookAt(ha,Xr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Li),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ep),Js.child=e,this.dispatchEvent(Js),Js.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fg),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ep),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph=e}};rn.DEFAULT_UP=new D(0,1,0);var xt=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pg={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},a0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=ng(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ih(o,r,e+1/3),this.g=Ih(o,r,e),this.b=Ih(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=a0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return st.workingToColorSpace(nn.copy(this),e),Math.round(rt(nn.r*255,0,255))*65536+Math.round(rt(nn.g*255,0,255))*256+Math.round(rt(nn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=dn){st.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(xs),ni.s===0&&(ni.h=xs.h),xs.s===0&&(xs.h=ni.h);let n=Sh(ni.h,xs.h,t),s=Sh(ni.s,xs.s,t),r=Sh(ni.l,xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Pe;Pe.NAMES=a0;var Oi=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new D,Di=new D,Lh=new D,Ni=new D,js=new D,Qs=new D,tp=new D,Dh=new D,Nh=new D,kh=new D,Uh=new yt,Fh=new yt,Oh=new yt,mr=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Di.subVectors(n,t),Lh.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Di),c=ii.dot(Lh),l=Di.dot(Di),h=Di.dot(Lh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Uh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(e,t),Fh.fromBufferAttribute(e,n),Oh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Uh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Di.subVectors(e,t),ii.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ii.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),Dh.subVectors(e,n);let c=js.dot(Dh),l=Qs.dot(Dh);if(c<=0&&l<=0)return t.copy(n);Nh.subVectors(e,s);let h=js.dot(Nh),u=Qs.dot(Nh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(js,o);kh.subVectors(e,r);let f=js.dot(kh),p=Qs.dot(kh);if(p>=0&&f<=p)return t.copy(r);let y=f*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Qs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return tp.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(tp,a);let g=1/(m+y+d);return o=y*g,a=d*g,t.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qr),da.subVectors(this.max,qr),er.subVectors(e.a,qr),tr.subVectors(e.b,qr),nr.subVectors(e.c,qr),!Bh(mg,er,tr,nr,da)))return!1;Ji.subVectors(tr,er),ji.subVectors(nr,tr),ys.subVectors(er,nr);let t=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-ys.z,ys.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,ys.z,0,-ys.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-ys.y,ys.x,0];return Bh(t,er,tr,nr,da)?(fa.crossVectors(Ji,ji),t=[fa.x,fa.y,fa.z],Bh(t,er,tr,nr,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,ua=new vi,er=new D,tr=new D,nr=new D,Ji=new D,ji=new D,ys=new D,qr=new D,da=new D,fa=new D,vs=new D,mg=[1,0,0,0,1,0,0,0,1];function Bh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=e.dot(vs),l=t.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var zt=new D,pa=new De,gg=0,Xt=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=n0,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Ru(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ig(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sg(e,this.array)}};var gr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},xg=new vi,Yr=new D,zh=new D,Xn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(zh)),this.expandByPoint(Yr.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yg=0,Vn=new ot,Hh=new rn,ir=new D,Pn=new vi,$r=new vi,fi=new D,ma=new D,ga=new D,vt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qm(e)?xr:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,Pn.min),ga.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(ma.addVectors(Pn.min,$r.min),ga.addVectors(Pn.max,$r.max),Pn.expandByPoint(ma),Pn.expandByPoint(ga)):(Pn.expandByPoint($r.min),Pn.expandByPoint($r.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fi.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(e,l),fi.add(ir)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;let h=new D,u=new D,d=new D,f=new De,p=new De,y=new De,m=new D,g=new D;function _(R,A,L){l[R]=l[A]=l[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let N=1/(p.x*y.y-y.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(N),a[R].add(m),a[A].add(m),a[L].add(m),c[R].add(g),c[A].add(g),c[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,A=T.length;R<A;++R){let L=T[R],N=L.start,I=L.count;for(let F=N,V=Math.min(e.count,N+I);F<V;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new D,E=new D,b=new D,x=new D;function v(R){b.fromBufferAttribute(s,R),x.copy(b);let A=a[R];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,A);let N=E.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,A=n.count;R<A;++R)l[R]&&v(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new Xt(d,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new D,vg=new D,_g=new We,ri=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gh.subVectors(n,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_g.getNormalMatrix(e),s=this.coplanarPoint(Gh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bg=0,_i=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=wr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=cu,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ui=new D,Vh=new D,xa=new D,ya=new D,yr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vh.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=ya.dot(this.direction),c=-ya.dot(xa),l=ya.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(xa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,T=n.z-o.z,M=Math.abs(c),E=Math.abs(l),b=Math.abs(h),x,v,R,A,L,N,I,F,V,X,G,J;if(M>=E&&M>=b?(R=c,N=u,V=p,J=g,c>=0?(x=l,v=h,A=d,L=f,I=y,F=m,X=_,G=T):(x=h,v=l,A=f,L=d,I=m,F=y,X=T,G=_)):E>=b?(R=l,N=d,V=y,J=_,l>=0?(x=h,v=c,A=f,L=u,I=m,F=p,X=T,G=g):(x=c,v=h,A=u,L=f,I=p,F=m,X=g,G=T)):(R=h,N=f,V=m,J=T,h>=0?(x=c,v=l,A=u,L=d,I=p,F=y,X=g,G=_):(x=l,v=c,A=d,L=u,I=y,F=p,X=_,G=g)),R===0)return null;let O=x/R,Z=v/R,ee=1/R,be=A-O*N,Je=L-Z*N,Y=I-O*V,pe=F-Z*V,Se=X-O*J,Ue=G-Z*J,ge=Se*pe-Ue*Y,Ve=be*Ue-Je*Se,Pt=Y*Je-pe*be;if(s){if(ge<0||Ve<0||Pt<0)return null}else if((ge<0||Ve<0||Pt<0)&&(ge>0||Ve>0||Pt>0))return null;let Oe=ge+Ve+Pt;if(Oe===0)return null;let ft=ee*(ge*N+Ve*V+Pt*J);return(Oe>0?ft<0:ft>0)?null:this.at(ft/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sc=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},np=new ot,_s=new yr,va=new Xn,ip=new D,_a=new D,ba=new D,Ma=new D,sp=new D,rp=new D,op=new D,Sa=new De,wa=new De,Ea=new De,Wh=new yt,Ta=new yt,ap=new D,Aa=new D,ut=class extends rn{constructor(e=new vt,t=new sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Ta.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Wh.fromBufferAttribute(o[l],t),a?Ta.addScaledVector(Wh,u):Ta.addScaledVector(Wh.sub(n),u))}n.add(Ta)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(va.containsPoint(_s.origin)===!1&&(_s.intersectSphere(va,ip)===null||_s.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(r).invert(),_s.copy(e.ray).applyMatrix4(np),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,E=T;M<E;M+=3){let b=a.getX(M),x=a.getX(M+1),v=a.getX(M+2);s=Ca(this,g,e,n,l,h,u,b,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=Ca(this,o,e,n,l,h,u,_,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,E=T;M<E;M+=3){let b=M,x=M+1,v=M+2;s=Ca(this,g,e,n,l,h,u,b,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=m,T=m+1,M=m+2;s=Ca(this,o,e,n,l,h,u,_,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Mg(i,e,t,n,s,r,o,a){let c;if(e.side===mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Mi,a),c===null)return null;Aa.copy(a),Aa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Aa);return l<t.near||l>t.far?null:{distance:l,point:Aa.clone(),object:i}}function Ca(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,_a),i.getVertexAttribute("position",c,ba),i.getVertexAttribute("position",l,Ma);let h=Mg(i,e,t,n,_a,ba,Ma,ap);if(h){let u=new D;mr.getBarycoord(ap,_a,ba,Ma,u),s&&(i.getVertexAttribute("uv",a,Sa),i.getVertexAttribute("uv",c,wa),i.getVertexAttribute("uv",l,Ea),h.uv=new De().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ea,u.z)),r&&(i.getVertexAttribute("uv1",a,Sa),i.getVertexAttribute("uv1",c,wa),i.getVertexAttribute("uv1",l,Ea),h.uv1=new De().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ea,u.z)),o&&(i.getVertexAttribute("normal",a,sp),i.getVertexAttribute("normal",c,rp),i.getVertexAttribute("normal",l,op),h.normal=new D().addScaledVector(sp,u.x).addScaledVector(rp,u.y).addScaledVector(op,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};mr.getNormal(_a,ba,Ma,d.normal),h.face=d,h.barycoord=u}return h}var Ms=class extends fn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pt,h=pt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new ot,cp=new ot,Ra=[],lp=new vi,Sg=new ot,Kr=new ut,Zr=new Xn,so=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),lp.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),Zr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),cp.multiplyMatrices(n,sr),Kr.matrixWorld=cp,Kr.raycast(e,Ra);for(let o=0,a=Ra.length;o<a;o++){let c=Ra[o];c.instanceId=r,c.object=this,t.push(c)}Ra.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,Tr,gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new Xn,wg=new De(.5,.5),Pa=new D,es=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,g-p,E-_).normalize(),s[1].setComponents(l+o,f+h,g+p,E+_).normalize(),s[2].setComponents(l+a,f+u,g+y,E+T).normalize(),s[3].setComponents(l-a,f-u,g-y,E-T).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,g-m,E-M).normalize();else if(s[4].setComponents(l-c,f-d,g-m,E-M).normalize(),t===Wn)s[5].setComponents(l+c,f+d,g+m,E+M).normalize();else if(t===ur)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=wg.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new ot,rc=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vr=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oc=new D,ac=new D,up=new ot,Jr=new yr,Ia=new Xn,Xh=new D,dp=new D,cc=class extends rn{constructor(e=new vt,t=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)oc.fromBufferAttribute(t,s-1),ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=oc.distanceTo(ac);e.setAttribute("lineDistance",new Ye(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;up.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(up);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=l){let g=h.getX(y),_=h.getX(y+1),T=La(this,e,Jr,c,g,_,y);T&&t.push(T)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(f),g=La(this,e,Jr,c,y,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=l){let g=La(this,e,Jr,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=La(this,e,Jr,c,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(oc.fromBufferAttribute(a,s),ac.fromBufferAttribute(a,r),t.distanceSqToSegment(oc,ac,Xh,dp)>n)return;Xh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xh);if(!(l<e.near||l>e.far))return{distance:l,point:dp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var fp=new D,pp=new D,Ss=class extends cc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)fp.fromBufferAttribute(t,s),pp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fp.distanceTo(pp);e.setAttribute("lineDistance",new Ye(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lc=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mp=new ot,jh=new yr,Da=new Xn,Na=new D,ro=class extends rn{constructor(e=new vt,t=new lc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;mp.copy(s).invert(),jh.copy(e.ray).applyMatrix4(mp);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,y=f;p<y;p++){let m=l.getX(p);Na.fromBufferAttribute(u,m),gp(Na,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,y=f;p<y;p++)Na.fromBufferAttribute(u,p),gp(Na,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gp(i,e,t,n,s,r,o){let a=jh.distanceSqToPoint(i);if(a<t){let c=new D;jh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var oo=class extends fn{constructor(e=[],t=Bi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ao=class extends fn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends fn{constructor(e,t,n=Dn,s,r,o,a=pt,c=pt,l,h=xi,u=1){if(h!==xi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},co=class extends oi{constructor(e,t=Dn,n=Bi,s,r,o=pt,a=pt,c,l=xi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qn=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function p(y,m,g,_,T,M,E,b,x,v,R){let A=M/x,L=E/v,N=M/2,I=E/2,F=b/2,V=x+1,X=v+1,G=0,J=0,O=new D;for(let Z=0;Z<X;Z++){let ee=Z*L-I;for(let be=0;be<V;be++){let Je=be*A-N;O[y]=Je*_,O[m]=ee*T,O[g]=F,l.push(O.x,O.y,O.z),O[y]=0,O[m]=0,O[g]=b>0?1:-1,h.push(O.x,O.y,O.z),u.push(be/x),u.push(1-Z/v),G+=1}}for(let Z=0;Z<v;Z++)for(let ee=0;ee<x;ee++){let be=d+ee+V*Z,Je=d+ee+V*(Z+1),Y=d+(ee+1)+V*(Z+1),pe=d+(ee+1)+V*Z;c.push(be,Je,pe),c.push(Je,Y,pe),J+=6}a.addGroup(f,J,R),f+=J,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ts=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],m=n/2,g=0;_(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function _(){let M=new D,E=new D,b=0,x=(t-e)/n;for(let v=0;v<=r;v++){let R=[],A=v/r,L=A*(t-e)+e;for(let N=0;N<=s;N++){let I=N/s,F=I*c+a,V=Math.sin(F),X=Math.cos(F);E.x=L*V,E.y=-A*n+m,E.z=L*X,u.push(E.x,E.y,E.z),M.set(V,x,X).normalize(),d.push(M.x,M.y,M.z),f.push(I,1-A),R.push(p++)}y.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let A=y[R][v],L=y[R+1][v],N=y[R+1][v+1],I=y[R][v+1];(e>0||R!==0)&&(h.push(A,L,I),b+=3),(t>0||R!==r-1)&&(h.push(L,N,I),b+=3)}l.addGroup(g,b,0),g+=b}function T(M){let E=p,b=new De,x=new D,v=0,R=M===!0?e:t,A=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let N=0;N<=s;N++){let F=N/s*c+a,V=Math.cos(F),X=Math.sin(F);x.x=R*X,x.y=m*A,x.z=R*V,u.push(x.x,x.y,x.z),d.push(0,A,0),b.x=V*.5+.5,b.y=X*.5*A+.5,f.push(b.x,b.y),p++}for(let N=0;N<s;N++){let I=E+N,F=L+N;M===!0?h.push(F,F+1,I):h.push(F+1,F,I),v+=3}l.addGroup(g,v,M===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hc=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let T=new D,M=new D,E=new D;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],M),f(t[b+2],E),c(T,M,E,_)}function c(_,T,M,E){let b=E+1,x=[];for(let v=0;v<=b;v++){x[v]=[];let R=_.clone().lerp(M,v/b),A=T.clone().lerp(M,v/b),L=b-v;for(let N=0;N<=L;N++)N===0&&v===b?x[v][N]=R:x[v][N]=R.clone().lerp(A,N/L)}for(let v=0;v<b;v++)for(let R=0;R<2*(b-v)-1;R++){let A=Math.floor(R/2);R%2===0?(d(x[v][A+1]),d(x[v+1][A]),d(x[v][A])):(d(x[v][A+1]),d(x[v+1][A+1]),d(x[v+1][A]))}}function l(_){let T=new D;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(_),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let _=new D;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let M=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;o.push(M,1-E)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let T=o[_+0],M=o[_+2],E=o[_+4],b=Math.max(T,M,E),x=Math.min(T,M,E);b>.9&&x<.1&&(T<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let M=_*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function p(){let _=new D,T=new D,M=new D,E=new D,b=new De,x=new De,v=new De;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),b.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),v.set(o[A+4],o[A+5]),E.copy(_).add(T).add(M).divideScalar(3);let L=m(E);y(b,A+0,_,L),y(x,A+2,T,L),y(v,A+4,M,L)}}function y(_,T,M,E){E<0&&_.x===1&&(o[T]=_.x-1),M.x===0&&M.z===0&&(o[T]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ka=new D,Ua=new D,qh=new D,Fa=new mr,ho=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Wa*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:y,b:m,c:g}=Fa;if(y.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),g.fromBufferAttribute(a,l[2]),Fa.getNormal(qh),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let T=(_+1)%3,M=u[_],E=u[T],b=Fa[h[_]],x=Fa[h[T]],v=`${M}_${E}`,R=`${E}_${M}`,A=d.get(R);A?(qh.dot(A.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),d.set(R,null)):d.has(v)||d.set(v,{index0:l[_],index1:l[T],normal:qh.clone()})}}for(let p of d.values())if(p){let{index0:y,index1:m}=p;ka.fromBufferAttribute(a,y),Ua.fromBufferAttribute(a,m),f.push(ka.x,ka.y,ka.z),f.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new Ye(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var uo=class i extends hc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var fo=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let T=0;T<l;T++){let M=T*u-r;p.push(M,-_,0),y.push(0,0,1),m.push(T/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let T=_+l*g,M=_+l*(g+1),E=_+1+l*(g+1),b=_+1+l*g;f.push(T,M,b),f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xp(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function xp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Eg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var c0={clone:Is,merge:an},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=Ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uc=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var po=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_r=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fc=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=e,a=2*t-n;break;case Jh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:o=e,c=2*n-t;break;case Jh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-d*m+2*d*y-d*p,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*y+.5*p,M=f*m-f*y;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+_*o[l+E]+T*o[c+E]+M*o[u+E];return r}},pc=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},mc=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gc=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let y=o[l+p],m=o[c+p],g=f*d+p*2,_=u[g],T=u[g+1],M=e*d+p*2,E=h[M],b=h[M+1],x=Rg(n,t,_,E,s);r[p]=l0(x,y,T,b,m)}return r}};function l0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=l0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Cg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oa(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case $h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oa(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oa(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){He("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){He("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&tg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Qa;var is=class extends Ln{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=jr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};xc.prototype.ValueTypeName="color";var yc=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};yc.prototype.ValueTypeName="number";var vc=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},mo=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Ln{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=jr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};_c.prototype.ValueTypeName="vector";var bc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},h0=new bc,Mc=class{constructor(e){this.manager=e!==void 0?e:h0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},go=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yh=new ot,_p=new D,bp=new D,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ur||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ba=new D,za=new Sn,pi=new D,ws=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,za,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ba,za,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new D,Mp=new De,Sp=new De,Mn=class extends ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ec*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,Sp),t.subVectors(Sp,Mp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qh=class extends xo{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},yo=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Es=class extends ws{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends xo{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _o=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var or=-90,ar=1,Mr=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new Mn(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new Mn(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new Mn(or,ar,e,t);a.layers=this.layers,this.add(a);let c=new Mn(or,ar,e,t);c.layers=this.layers,this.add(c);let l=new Mn(or,ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Iu="\\[\\]\\.:\\/",Pg=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",Ig="[^"+Iu.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),Dg=/(WCOD+)?/.source.replace("WCOD",Ig),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),Ug=new RegExp("^"+Lg+Dg+Ng+kg+"$"),Fg=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],tu=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(e){let t=Ug.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(n)||Ha.includes(t.objectIndex)||Ha.includes(s)||Ha.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=tu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var nu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Du(i,e,t,n){let s=Og(n);switch(t){case Mu:return i*e;case Tr:return i*e/s.components*s.byteLength;case Rc:return i*e/s.components*s.byteLength;case os:return i*e*2/s.components*s.byteLength;case Pc:return i*e*2/s.components*s.byteLength;case Su:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:case kc:return Math.max(i,16)*Math.max(e,8)/4;case Lc:case Nc:return Math.max(i,8)*Math.max(e,8)/2;case Uc:case Fc:case Bc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oc:case Ao:case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Og(i){switch(i){case wn:case yu:return{byteLength:1,components:1};case Er:case vu:case on:return{byteLength:2,components:1};case Ac:case Cc:return{byteLength:2,components:4};case Dn:case Tc:case gn:return{byteLength:4,components:1};case _u:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function L0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qg(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let y=d[f],m=d[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ox=`#ifdef USE_ANISOTROPY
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
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ny=`#if defined( USE_POINTS_UV )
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
#endif`,iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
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
#endif`,ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,my=`#ifdef USE_NORMALMAP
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
#endif`,gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,by=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,My=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iy=`float getShadowMask() {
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
}`,Ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yy=`uniform sampler2D t2D;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform float backgroundBlurriness;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`#include <common>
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
}`,Qy=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,vv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Yg,alphahash_pars_fragment:$g,alphamap_fragment:Kg,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:cx,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:yx,displacementmap_vertex:vx,emissivemap_fragment:_x,emissivemap_pars_fragment:bx,colorspace_fragment:Mx,colorspace_pars_fragment:Sx,envmap_fragment:wx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Ox,envmap_vertex:Cx,fog_vertex:Rx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Fx,lights_toon_fragment:Bx,lights_toon_pars_fragment:zx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:Yx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:jx,map_fragment:Qx,map_pars_fragment:ey,map_particle_fragment:ty,map_particle_pars_fragment:ny,metalnessmap_fragment:iy,metalnessmap_pars_fragment:sy,morphinstance_vertex:ry,morphcolor_vertex:oy,morphnormal_vertex:ay,morphtarget_pars_vertex:cy,morphtarget_vertex:ly,normal_fragment_begin:hy,normal_fragment_maps:uy,normal_pars_fragment:dy,normal_pars_vertex:fy,normal_vertex:py,normalmap_pars_fragment:my,clearcoat_normal_fragment_begin:gy,clearcoat_normal_fragment_maps:xy,clearcoat_pars_fragment:yy,iridescence_pars_fragment:vy,opaque_fragment:_y,packing:by,premultiplied_alpha_fragment:My,project_vertex:Sy,dithering_fragment:wy,dithering_pars_fragment:Ey,roughnessmap_fragment:Ty,roughnessmap_pars_fragment:Ay,shadowmap_pars_fragment:Cy,shadowmap_pars_vertex:Ry,shadowmap_vertex:Py,shadowmask_pars_fragment:Iy,skinbase_vertex:Ly,skinning_pars_vertex:Dy,skinning_vertex:Ny,skinnormal_vertex:ky,specularmap_fragment:Uy,specularmap_pars_fragment:Fy,tonemapping_fragment:Oy,tonemapping_pars_fragment:By,transmission_fragment:zy,transmission_pars_fragment:Hy,uv_pars_fragment:Gy,uv_pars_vertex:Vy,uv_vertex:Wy,worldpos_vertex:Xy,background_vert:qy,background_frag:Yy,backgroundCube_vert:$y,backgroundCube_frag:Ky,cube_vert:Zy,cube_frag:Jy,depth_vert:jy,depth_frag:Qy,distance_vert:ev,distance_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:cv,meshlambert_frag:lv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:dv,meshnormal_frag:fv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:yv,meshtoon_frag:vv,points_vert:_v,points_frag:bv,shadow_vert:Mv,shadow_frag:Sv,sprite_vert:wv,sprite_frag:Ev},Do=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:As});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=Ht),new Mr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},dl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new ut(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Bi||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=u0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fl(i,e,t){return new Do(i,{minFilter:Rs,generateMipmaps:e,type:on,colorSpace:Qr,depthBuffer:t})}function Cr(i,e,t){return new pn({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:mn,blending:As,depthTest:!1,depthWrite:!1})}function u0(i){return Cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function d0(i){return Cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tv=256,f0=256,Av=512,Uu=class{constructor(e){this._cubeMapGenerator=new dl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ll(6/r),16),Tv),a=Math.min(2*o,f0),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=fl(o,!1,!1),n.texture.minFilter=Ht);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Bi||e.mapping===rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ll(s),f0),Av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Cv(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ei={basic:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:an([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:an([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:an([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:an([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:an([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:an([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:an([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:an([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:an([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:an([ve.lights,ve.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ei.physical={uniforms:an([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var hl={r:0,b:0,g:0},Rv=new ot,D0=new We;D0.set(-1,0,0,0,1,0,0,0,1);function Pv(i,e,t,n,s,r){let o=new Pe(0),a=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function y(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Bi||x===rs||x===bo||x===Mo)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=e.get(b)}return b}function m(E){let b=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let v=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==v){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Uu(i)),x.renderTarget=p.fromTexture(b,v,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function g(E){let b=!1,x=y(E);x===null?T(o,a):x&&x.isColor&&(T(x,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,b){let x=y(b);x&&x.isCubeTexture?(l===void 0&&(l=new ut(new qn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Is(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(D0),l.material.toneMapped=st.getTransfer(x.colorSpace)!==ht,(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ut(new fo(2,2),new pn({name:"BackgroundMaterial",uniforms:Is(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=st.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function T(E,b){E.getRGB(hl,Pu(i)),t.buffers.color.setClear(hl.r,hl.g,hl.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,T(o,a)},render:g,addToRenderList:_,dispose:M}}function Iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,N,I,F,V){let X=!1,G=u(L,F,I,N);r!==G&&(r=G,l(r.object)),X=f(L,F,I,V),X&&p(L,F,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(L,N,I,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,I,F){let V=F.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let G=L.isInstancedMesh===!0?L.id:0,J=X[G];J===void 0&&(J={},X[G]=J);let O=J[I.id];O===void 0&&(O={},J[I.id]=O);let Z=O[V];return Z===void 0&&(Z=d(c()),O[V]=Z),Z}function d(L){let N=[],I=[],F=[];for(let V=0;V<t;V++)N[V]=0,I[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:F,object:L,attributes:{},index:null}}function f(L,N,I,F){let V=r.attributes,X=N.attributes,G=0,J=I.getAttributes();for(let O in J)if(J[O].location>=0){let ee=V[O],be=X[O];if(be===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(be=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(be=L.instanceColor)),ee===void 0||ee.attribute!==be||be&&ee.data!==be.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function p(L,N,I,F){let V={},X=N.attributes,G=0,J=I.getAttributes();for(let O in J)if(J[O].location>=0){let ee=X[O];ee===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let be={};be.attribute=ee,ee&&ee.data&&(be.data=ee.data),V[O]=be,G++}r.attributes=V,r.attributesNum=G,r.index=F}function y(){let L=r.newAttributes;for(let N=0,I=L.length;N<I;N++)L[N]=0}function m(L){g(L,0)}function g(L,N){let I=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;I[L]=1,F[L]===0&&(i.enableVertexAttribArray(L),F[L]=1),V[L]!==N&&(i.vertexAttribDivisor(L,N),V[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let I=0,F=N.length;I<F;I++)N[I]!==L[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function T(L,N,I,F,V,X,G){G===!0?i.vertexAttribIPointer(L,N,I,V,X):i.vertexAttribPointer(L,N,I,F,V,X)}function M(L,N,I,F){y();let V=F.attributes,X=I.getAttributes(),G=N.defaultAttributeValues;for(let J in X){let O=X[J];if(O.location>=0){let Z=V[J];if(Z===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let ee=Z.normalized,be=Z.itemSize,Je=e.get(Z);if(Je===void 0)continue;let Y=Je.buffer,pe=Je.type,Se=Je.bytesPerElement,Ue=pe===i.INT||pe===i.UNSIGNED_INT||Z.gpuType===Tc;if(Z.isInterleavedBufferAttribute){let ge=Z.data,Ve=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Pt=Z.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Oe=0;Oe<O.locationSize;Oe++)g(O.location+Oe,ge.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Oe=0;Oe<O.locationSize;Oe++)m(O.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Oe=0;Oe<O.locationSize;Oe++)T(O.location+Oe,be/O.locationSize,pe,ee,Ve*Se,(Pt+be/O.locationSize*Oe)*Se,Ue)}else{if(Z.isInstancedBufferAttribute){for(let ge=0;ge<O.locationSize;ge++)g(O.location+ge,Z.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ge=0;ge<O.locationSize;ge++)m(O.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ge=0;ge<O.locationSize;ge++)T(O.location+ge,be/O.locationSize,pe,ee,be*Se,be/O.locationSize*ge*Se,Ue)}}else if(G!==void 0){let ee=G[J];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(O.location,ee);break;case 3:i.vertexAttrib3fv(O.location,ee);break;case 4:i.vertexAttrib4fv(O.location,ee);break;default:i.vertexAttrib1fv(O.location,ee)}}}}_()}function E(){R();for(let L in n){let N=n[L];for(let I in N){let F=N[I];for(let V in F){let X=F[V];for(let G in X)h(X[G].object),delete X[G];delete F[V]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let I in N){let F=N[I];for(let V in F){let X=F[V];for(let G in X)h(X[G].object),delete X[G];delete F[V]}}delete n[L.id]}function x(L){for(let N in n){let I=n[N];for(let F in I){let V=I[F];if(V[L.id]===void 0)continue;let X=V[L.id];for(let G in X)h(X[G].object),delete X[G];delete V[L.id]}}}function v(L){for(let N in n){let I=n[N],F=L.isInstancedMesh===!0?L.id:0,V=I[F];if(V!==void 0){for(let X in V){let G=V[X];for(let J in G)h(G[J].object),delete G[J];delete V[X]}delete I[F],Object.keys(I).length===0&&delete n[N]}}}function R(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Lv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ai&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===on&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==wn&&x!==gn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:b}}function Nv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ri,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,T=_*4,M=g.clippingState||null;c.value=M,M=h(p,d,T,f);for(let E=0;E!==T;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,M=f;T!==y;++T,M+=4)o.copy(u[T]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var p0=256,kv=3,Uv=20,N0=256,k0=16,Fv=3,Ov=new D,Bv=new Pe,pl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ov}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Bv));let m=new Mr(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(p0,ll(e))}_fromTexture(e,t){e.mapping===Bi||e.mapping===rs?this._setSize(e.image.length===0?p0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fl(e,!1,!1),n=Math.log2(e)-kv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zv(),this._integrationMaterial=Hv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/k0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(N0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function zv(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N0}u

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
	`)}function Hv(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:k0}},`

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
	`)}function Gv(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===bo||f===Mo)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Do(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",l),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===bo||f===Mo,y=f===Bi||f===rs;if(p||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new pl(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new pl(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===bo?d.mapping=Bi:f===Mo&&(d.mapping=rs),d}function c(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Xv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,T=m.count>=65535?xr:gr,M=new T(Math.ceil(_/3)*6,1),E=M.array;if(y!==null){let x=y.array;g=y.version;for(let v=0,R=0;v<_;v+=3){let A=x[v+0],L=x[v+1],N=x[v+2];E[R++]=A,E[R++]=L,E[R++]=L,E[R++]=N,E[R++]=N,E[R++]=A}}else{g=m.version;for(let x=0,v=0;x<_;x+=3){let R=x+0,A=x+1,L=x+2;E[v++]=R,E[v++]=A,E[v++]=A,E[v++]=L,E[v++]=L,E[v++]=R}}M.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,M)}function d(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function qv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $v(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let M=a.attributes.position.count*T,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*E*4*u),x=new no(b,M,E,u);x.type=gn,x.needsUpdate=!0;let v=T*4;for(let A=0;A<u;A++){let L=m[A],N=g[A],I=_[A],F=M*E*4*A;for(let V=0;V<L.count;V++){let X=V*v;f===!0&&(s.fromBufferAttribute(L,V),b[F+X+0]=s.x,b[F+X+1]=s.y,b[F+X+2]=s.z,b[F+X+3]=0),p===!0&&(s.fromBufferAttribute(N,V),b[F+X+4]=s.x,b[F+X+5]=s.y,b[F+X+6]=s.z,b[F+X+7]=0),y===!0&&(s.fromBufferAttribute(I,V),b[F+X+8]=s.x,b[F+X+9]=s.y,b[F+X+10]=s.z,b[F+X+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new De(M,E)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Kv(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Zv={[lu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[du]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function Jv(i,e,t,n,s,r){let o=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new vt;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let u=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ut(h,u),f=new Es(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,T=[],M=!1,E=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),c!==null&&c.setSize(b,x);for(let v=0;v<T.length;v++){let R=T[v];R.setSize&&R.setSize(b,x)}},this.setEffects=function(b){T=b,M=T.length>0&&T[0].isRenderPass===!0;let x=o.width,v=o.height;T.length>0&&a===null&&(a=new sn(x,v,{type:on,depthBuffer:!1,stencilBuffer:!1}),c=new sn(x,v,{type:on,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new oi(x,v),r===!0&&(l.format=Si,l.type=Ps)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(x,v),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(b,x){if(m||b.toneMapping===$n&&T.length===0)return!1;if(_=x,x!==null){let v=x.width,R=x.height;(o.width!==v||o.height!==R)&&this.setSize(v,R)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),v=(x-E)/1e3;E=x;let R=o,A=a;for(let L=0;L<T.length;L++){let N=T[L];N.enabled!==!1&&(N.render(b,A,R,v),N.needsSwap!==!1&&(R=A,A=A===a?c:a))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,u.defines={},st.getTransfer(p)===ht&&(u.defines.SRGB_TRANSFER="");let L=Zv[y];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var U0=new fn,F0=new oi(1,1),O0=new co(1),B0=new no,z0=new ic,H0=new oo,m0=[],g0=[],x0=new Float32Array(16),y0=new Float32Array(9),v0=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=m0[s];if(r===void 0&&(r=new Float32Array(s),m0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gl(i,e){let t=g0[e];t===void 0&&(t=new Int32Array(e),g0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;v0.set(n),i.uniformMatrix2fv(this.addr,!1,v0),Yt(t,n)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;y0.set(n),i.uniformMatrix3fv(this.addr,!1,y0),Yt(t,n)}}function s_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;x0.set(n),i.uniformMatrix4fv(this.addr,!1,x0),Yt(t,n)}}function r_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function l_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function xl(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xl(F0):r=U0,t.setTexture2D(e||r,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||z0,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xl(O0):r=H0,t.setTextureCube(e||r,s)}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||B0,s)}function x_(i){switch(i){case 5126:return jv;case 35664:return Qv;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function y_(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function __(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function b_(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function M_(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S_(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w_(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E_(i,e){i.uniform1iv(this.addr,e)}function T_(i,e){i.uniform2iv(this.addr,e)}function A_(i,e){i.uniform3iv(this.addr,e)}function C_(i,e){i.uniform4iv(this.addr,e)}function R_(i,e){i.uniform1uiv(this.addr,e)}function P_(i,e){i.uniform2uiv(this.addr,e)}function I_(i,e){i.uniform3uiv(this.addr,e)}function L_(i,e){i.uniform4uiv(this.addr,e)}function D_(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xl(F0):o=U0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function N_(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||z0,r[o])}function k_(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xl(O0):o=H0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function U_(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||B0,r[o])}function F_(i){switch(i){case 5126:return y_;case 35664:return v_;case 35665:return __;case 35666:return b_;case 35674:return M_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return C_;case 5125:return R_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return U_}}var Fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}},Ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},Bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function _0(i,e){i.seq.push(e),i.map[e.id]=e}function O_(i,e,t){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),o=Nu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_0(t,l===void 0?new Fu(a,i,e):new Ou(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Bu(a),_0(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);O_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function b0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var B_=37297,z_=0;function H_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var M0=new We;function G_(i){st._getMatrix(M0,st.workingColorSpace,i);let e=`mat3( ${M0.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case eo:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function S0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H_(i.getShaderSource(e),a)}else return r}function V_(i,e){let t=G_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[lu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[du]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function X_(i,e){let t=W_[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ul=new D;function q_(){st.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),e=ul.y.toFixed(4),t=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function $_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Lo(i){return i!==""}function w0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function E0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(i){return i.replace(Z_,J_)}function J_(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zu(t)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(i){return i.replace(j_,Q_)}function Q_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var eb={[Ts]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function tb(i){return eb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nb={[rs]:"ENVMAP_MODE_REFRACTION"};function ib(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sb={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function rb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sb[i.combine]||"ENVMAP_BLENDING_NONE"}function ob(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=tb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ib(t),u=rb(t),d=Y_(t),f=$_(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(y=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ze.tonemapping_pars_fragment:"",t.toneMapping!==$n?X_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),q_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=zu(o),o=w0(o,t),o=E0(o,t),a=zu(a),a=w0(a,t),a=E0(a,t),o=T0(o),a=T0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+o,T=g+m+a,M=b0(s,s.VERTEX_SHADER,_),E=b0(s,s.FRAGMENT_SHADER,T);s.attachShader(p,M),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(E)||"",F=L.trim(),V=N.trim(),X=I.trim(),G=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let O=S0(s,M,"vertex"),Z=S0(s,E,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+O+`
`+Z)}else F!==""?Fe("WebGLProgram: Program Info Log:",F):(V===""||X==="")&&(J=!1);J&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:V,prefix:y},fragmentShader:{log:X,prefix:m}})}s.deleteShader(M),s.deleteShader(E),x=new Ar(s,p),v=K_(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,B_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var ab=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gu(e),t.set(e,n)),n}},Gu=class{constructor(e){this.id=ab++,this.code=e,this.usedTimes=0}};function cb(i){return i===os||i===Ao||i===Co}function lb(i,e,t,n,s,r){let o=new io,a=new Hu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,v,R,A,L,N){let I=A.fog,F=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||V,X),J=d[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ee=Z!==void 0?Z.length:0,be=0;F.morphAttributes.position!==void 0&&(be=1),F.morphAttributes.normal!==void 0&&(be=2),F.morphAttributes.color!==void 0&&(be=3);let Je,Y,pe,Se;if(J){let ye=Ei[J];Je=ye.vertexShader,Y=ye.fragmentShader}else{Je=x.vertexShader,Y=x.fragmentShader;let ye=a.getVertexShaderStage(x),$e=a.getFragmentShaderStage(x);a.update(x,ye,$e),pe=ye.id,Se=$e.id}let Ue=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ve=L.isInstancedMesh===!0,Pt=L.isBatchedMesh===!0,Oe=!!x.map,ft=!!x.matcap,Et=!!G,nt=Et&&G.isPMREMTexture===!0,Kt=!!x.aoMap,It=!!x.lightMap,On=!!x.bumpMap&&x.wireframe===!1,Tt=!!x.normalMap,Jn=!!x.displacementMap,Zt=!!x.emissiveMap,Cn=!!x.metalnessMap,Bn=!!x.roughnessMap,zn=x.anisotropy>0,U=x.clearcoat>0,Hn=x.diffuseRoughness>0,At=x.dispersion>0,Ct=x.retroreflectivity>0,he=x.iridescence>0,Vt=x.sheen>0,Be=x.transmission>0,Xe=zn&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,S=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,te=Hn&&!!x.diffuseRoughnessMap,j=he&&!!x.iridescenceMap,ce=he&&!!x.iridescenceThicknessMap,ue=Vt&&!!x.sheenColorMap,$=Vt&&!!x.sheenRoughnessMap,K=!!x.specularMap,le=!!x.specularColorMap,we=!!x.specularIntensityMap,P=Be&&!!x.transmissionMap,q=Be&&!!x.thicknessMap,ne=!!x.gradientMap,oe=!!x.alphaMap,me=x.alphaTest>0,xe=!!x.alphaHash,ze=!!x.extensions,ie=$n;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ie=i.toneMapping);let qe=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Le={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:Y,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Pt,batchingColor:Pt&&L._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&L.instanceColor!==null,instancingMorph:Ve&&L.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:ft,envMap:Et,envMapMode:Et&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?qe.length-1:null,envMapSize:nt?qe[0].width:null,aoMap:Kt,lightMap:It,bumpMap:On,normalMap:Tt,displacementMap:Jn,emissiveMap:Zt,normalMapObjectSpace:Tt&&x.normalMapType===Kp,normalMapTangentSpace:Tt&&x.normalMapType===cl,packedNormalMap:Tt&&x.normalMapType===cl&&cb(x.normalMap.format),metalnessMap:Cn,roughnessMap:Bn,anisotropy:zn,anisotropyMap:Xe,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:Hn,diffuseRoughnessMap:te,dispersion:At,retroreflection:Ct,iridescence:he,iridescenceMap:j,iridescenceThicknessMap:ce,sheen:Vt,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:K,specularColorMap:le,specularIntensityMap:we,transmission:Be,transmissionMap:P,thicknessMap:q,gradientMap:ne,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:xe,combine:x.combine,mapUv:Oe&&f(x.map.channel),aoMapUv:Kt&&f(x.aoMap.channel),lightMapUv:It&&f(x.lightMap.channel),bumpMapUv:On&&f(x.bumpMap.channel),normalMapUv:Tt&&f(x.normalMap.channel),displacementMapUv:Jn&&f(x.displacementMap.channel),emissiveMapUv:Zt&&f(x.emissiveMap.channel),metalnessMapUv:Cn&&f(x.metalnessMap.channel),roughnessMapUv:Bn&&f(x.roughnessMap.channel),anisotropyMapUv:Xe&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:le&&f(x.specularColorMap.channel),specularIntensityMapUv:we&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Tt||zn),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Oe||oe),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:be,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:Zt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yn,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)v.push(R),v.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(v,x),g(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let v=d[x.type],R;if(v){let A=Ei[v];R=c0.clone(A.uniforms)}else R=x.uniforms;return R}function T(x,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new ob(i,v,x,s),l.push(R),h.set(v,R)),R}function M(x){if(--x.usedTimes===0){let v=l.indexOf(x);l[v]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:b}}function hb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ub(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function C0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function R0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,y,m,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function c(d,f,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let T=a(d,f,p,y,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function l(d,f,p,y,m,g){let _=a(d,f,p,y,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||ub),n.length>1&&n.sort(f||C0),s.length>1&&s.sort(f||C0)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function db(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new R0,i.set(n,[o])):s>=r.length?(o=new R0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function pb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mb=0;function gb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xb(i){let e=new fb,t=pb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ot,o=new ot;function a(l){let h=0,u=0,d=0,f=0,p=0,y=0,m=0,g=0,_=0,T=0,M=0,E=0,b=0,x=0,v=0,R=0;l.sort(gb);for(let L=0,N=l.length;L<N;L++){let I=l[L],F=I.color,V=I.intensity,X=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===os?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*V,u+=F.g*V,d+=F.b*V;else if(I.isSunLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,Z=t.get(I);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=G;let ee=O.getViewportCount();for(let be=0;be<ee;be++)n.sunShadowMatrix[y+be]=O.getMatrix(be),n.sunShadowCascade[y+be]=O._cascadeData[be];y+=ee,p++}n.sun[f]=J,f++}else if(I.isDirectionalLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,Z=t.get(I);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=J,m++}else if(I.isSpotLight){let J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(F).multiplyScalar(V),J.distance=X,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[_]=J;let O=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,O.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=O.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=G,x++}_++}else if(I.isRectAreaLight){let J=e.get(I);J.color.copy(F).multiplyScalar(V),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=J,T++}else if(I.isPointLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let O=I.shadow,Z=t.get(I);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,Z.shadowCameraNear=O.camera.near,Z.shadowCameraFar=O.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=J,g++}else if(I.isHemisphereLight){let J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(V),J.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[M]=J,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=v,n.version=mb++)}function c(l,h){let u=0,d=0,f=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,T=l.length;_<T;_++){let M=l[_];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function P0(i){let e=new xb(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function yb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new P0(i),e.set(s,[a])):r>=o.length?(a=new P0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_b=`uniform sampler2D shadow_pass;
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
}`,bb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Mb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],I0=new ot,Io=new D,ku=new D;function Sb(i,e,t){let n=new es,s=new De,r=new De,o=new yt,a=new _r,c=new dc,l={},h=t.maxTextureSize,u={[Mi]:mn,[mn]:Mi,[Yn]:Yn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:vb,fragmentShader:_b}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new vt;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ut(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(b,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Tp&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(As),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=b.length;F<V;F++){let X=b[F],G=X.shadow;if(G===void 0){Fe("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let J=G.getFrameExtents();s.multiply(J),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,G.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=O,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Sr){if(X.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new sn(s.x,s.y,{format:os,type:on,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new oi(s.x,s.y,gn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=xi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pt,G.map.depthTexture.magFilter=pt}else X.isPointLight?(G.map=new Do(s.x),G.map.depthTexture=new co(s.x,Dn)):(G.map=new sn(s.x,s.y),G.map.depthTexture=new oi(s.x,s.y,Dn)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=xi,this.type===Ts?(G.map.depthTexture.compareFunction=O?Eu:wu,G.map.depthTexture.minFilter=Ht,G.map.depthTexture.magFilter=Ht):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pt,G.map.depthTexture.magFilter=pt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,v);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let be=0;be<Z;be++){let Je=G.getCamera(be);if(X.isPointLight){let Y=G.camera,pe=G.matrix,Se=X.distance||Y.far;Se!==Y.far&&(Y.far=Se,Y.updateProjectionMatrix()),Io.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Io),ku.copy(Y.position),ku.add(bb[be]),Y.up.copy(Mb[be]),Y.lookAt(ku),Y.updateMatrixWorld(),pe.makeTranslation(-Io.x,-Io.y,-Io.z),I0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(I0,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,be),i.clear();else{be===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(be);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(o)}n=G.getFrustum(be),M(x,v,Je,X,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Sr&&_(G,v),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,L)};function _(b,x){let v=e.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new sn(s.x,s.y,{format:os,type:on}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,v,d,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,v,f,y,null)}function T(b,x,v,R){let A=null,L=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=v.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,I=x.uuid,F=l[N];F===void 0&&(F={},l[N]=F);let V=F[I];V===void 0&&(V=A.clone(),F[I]=V,x.addEventListener("dispose",E)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Sr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=v}return A}function M(b,x,v,R,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Sr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let F=e.update(b),V=b.material;if(Array.isArray(V)){let X=F.groups;for(let G=0,J=X.length;G<J;G++){let O=X[G],Z=V[O.materialIndex];if(Z&&Z.visible){let ee=T(b,Z,R,L);b.onBeforeShadow(i,b,x,v,F,ee,O),i.renderBufferDirect(v,null,F,ee,b,O),b.onAfterShadow(i,b,x,v,F,ee,O)}}}else if(V.visible){let X=T(b,V,R,L);b.onBeforeShadow(i,b,x,v,F,X,null),i.renderBufferDirect(v,null,F,X,b,null),b.onAfterShadow(i,b,x,v,F,X,null)}}let I=b.children;for(let F=0,V=I.length;F<V;F++)M(I[F],x,v,R,A,L)}function E(b){b.target.removeEventListener("dispose",E);for(let v in l){let R=l[v],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function wb(i,e){function t(){let P=!1,q=new yt,ne=null,oe=new yt(0,0,0,0);return{setMask:function(me){ne!==me&&!P&&(i.colorMask(me,me,me,me),ne=me)},setLocked:function(me){P=me},setClear:function(me,xe,ze,ie,qe){qe===!0&&(me*=ie,xe*=ie,ze*=ie),q.set(me,xe,ze,ie),oe.equals(q)===!1&&(i.clearColor(me,xe,ze,ie),oe.copy(q))},reset:function(){P=!1,ne=null,oe.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,ne=null,oe=null,me=null;return{setReversed:function(xe){if(q!==xe){let ze=e.get("EXT_clip_control");xe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),q=xe;let ie=me;me=null,this.setClear(ie)}},getReversed:function(){return q},setTest:function(xe){xe?ge(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(xe){ne!==xe&&!P&&(i.depthMask(xe),ne=xe)},setFunc:function(xe){if(q&&(xe=o0[xe]),oe!==xe){switch(xe){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=xe}},setLocked:function(xe){P=xe},setClear:function(xe){me!==xe&&(me=xe,q&&(xe=1-xe),i.clearDepth(xe))},reset:function(){P=!1,ne=null,oe=null,me=null,q=!1}}}function s(){let P=!1,q=null,ne=null,oe=null,me=null,xe=null,ze=null,ie=null,qe=null;return{setTest:function(Le){P||(Le?ge(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Le){q!==Le&&!P&&(i.stencilMask(Le),q=Le)},setFunc:function(Le,ye,$e){(ne!==Le||oe!==ye||me!==$e)&&(i.stencilFunc(Le,ye,$e),ne=Le,oe=ye,me=$e)},setOp:function(Le,ye,$e){(xe!==Le||ze!==ye||ie!==$e)&&(i.stencilOp(Le,ye,$e),xe=Le,ze=ye,ie=$e)},setLocked:function(Le){P=Le},setClear:function(Le){qe!==Le&&(i.clearStencil(Le),qe=Le)},reset:function(){P=!1,q=null,ne=null,oe=null,me=null,xe=null,ze=null,ie=null,qe=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,T=null,M=null,E=null,b=null,x=null,v=new Pe(0,0,0),R=0,A=!1,L=null,N=null,I=null,F=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=J>=1):O.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=J>=2);let Z=null,ee={},be=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),Y=new yt().fromArray(be),pe=new yt().fromArray(Je);function Se(P,q,ne,oe){let me=new Uint8Array(4),xe=i.createTexture();i.bindTexture(P,xe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ne;ze++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(q+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return xe}let Ue={};Ue[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(lr),Tt(!1),Jn(iu),ge(i.CULL_FACE),It(As);function ge(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ve(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Pt(P,q){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[P]===q?!1:(i.bindFramebuffer(P,q),d[P]=q,!0)}function Oe(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function ft(P,q){let ne=p,oe=!1;if(P){ne=f.get(q),ne===void 0&&(ne=[],f.set(q,ne));let me=P.textures;if(ne.length!==me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ze=me.length;xe<ze;xe++)ne[xe]=i.COLOR_ATTACHMENT0+xe;ne.length=me.length,oe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ne)}function Et(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let nt={[Cs]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};nt[Pp]=i.MIN,nt[Ip]=i.MAX;let Kt={[Lp]:i.ZERO,[Dp]:i.ONE,[Np]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Up]:i.DST_ALPHA,[kp]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[Hp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function It(P,q,ne,oe,me,xe,ze,ie,qe,Le){if(P===As){m===!0&&(Ve(i.BLEND),m=!1);return}if(m===!1&&(ge(i.BLEND),m=!0),P!==Ap){if(P!==g||Le!==A){if((_!==Cs||E!==Cs)&&(i.blendEquation(i.FUNC_ADD),_=Cs,E=Cs),Le)switch(P){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",P);break}else switch(P){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",P);break}T=null,M=null,b=null,x=null,v.set(0,0,0),R=0,g=P,A=Le}return}me=me||q,xe=xe||ne,ze=ze||oe,(q!==_||me!==E)&&(i.blendEquationSeparate(nt[q],nt[me]),_=q,E=me),(ne!==T||oe!==M||xe!==b||ze!==x)&&(i.blendFuncSeparate(Kt[ne],Kt[oe],Kt[xe],Kt[ze]),T=ne,M=oe,b=xe,x=ze),(ie.equals(v)===!1||qe!==R)&&(i.blendColor(ie.r,ie.g,ie.b,qe),v.copy(ie),R=qe),g=P,A=!1}function On(P,q){P.side===Yn?Ve(i.CULL_FACE):ge(i.CULL_FACE);let ne=P.side===mn;q&&(ne=!ne),Tt(ne),P.blending===wr&&P.transparent===!1?It(As):It(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let oe=P.stencilWrite;a.setTest(oe),oe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Cn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Jn(P){P!==wp?(ge(i.CULL_FACE),P!==N&&(P===iu?i.cullFace(i.BACK):P===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),N=P}function Zt(P){P!==I&&(G&&i.lineWidth(P),I=P)}function Cn(P,q,ne){P?(ge(i.POLYGON_OFFSET_FILL),(F!==q||V!==ne)&&(F=q,V=ne,o.getReversed()&&(q=-q,ne=-ne),i.polygonOffset(q,ne))):Ve(i.POLYGON_OFFSET_FILL)}function Bn(P){P?ge(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function zn(P){P===void 0&&(P=i.TEXTURE0+X-1),Z!==P&&(i.activeTexture(P),Z=P)}function U(P,q,ne){ne===void 0&&(Z===null?ne=i.TEXTURE0+X-1:ne=Z);let oe=ee[ne];oe===void 0&&(oe={type:void 0,texture:void 0},ee[ne]=oe),(oe.type!==P||oe.texture!==q)&&(Z!==ne&&(i.activeTexture(ne),Z=ne),i.bindTexture(P,q||Ue[P]),oe.type=P,oe.texture=q)}function Hn(){let P=ee[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function he(){try{i.texSubImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){He("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){He("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function te(){try{i.texImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function j(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ce(P,q){u[P]!==q&&(i.pixelStorei(P,q),u[P]=q)}function ue(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function $(P){pe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function K(P,q){let ne=l.get(q);ne===void 0&&(ne=new WeakMap,l.set(q,ne));let oe=ne.get(P);oe===void 0&&(oe=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,oe,oe),ne.set(P,oe))}function le(P,q,ne){let me=l.get(q).get(P);c[me]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ne),c[me]=ne)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,ee={},d={},c={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,T=null,M=null,E=null,b=null,x=null,v=new Pe(0,0,0),R=0,A=!1,L=null,N=null,I=null,F=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Ve,bindFramebuffer:Pt,getBoundFramebuffer:Oe,drawBuffers:ft,useProgram:Et,setBlending:It,setMaterial:On,setFlipSided:Tt,setCullFace:Jn,setLineWidth:Zt,setPolygonOffset:Cn,setScissorTest:Bn,activeTexture:zn,bindTexture:U,unbindTexture:Hn,compressedTexImage2D:At,compressedTexImage3D:Ct,texImage2D:B,texImage3D:te,pixelStorei:ce,getParameter:j,updateUBOMapping:K,uniformBlockBinding:le,texStorage2D:C,texStorage3D:S,texSubImage2D:he,texSubImage3D:Vt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Xe,scissor:ue,viewport:$,reset:we}}function Eb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):to("canvas")}function _(C,S,B){let te=1,j=Xe(C);if((j.width>B||j.height>B)&&(te=B/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(te*j.width),ue=Math.floor(te*j.height);d===void 0&&(d=g(ce,ue));let $=S?g(ce,ue):d;return $.width=ce,$.height=ue,$.getContext("2d").drawImage(C,0,0,ce,ue),Fe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ce+"x"+ue+")."),$}else return"data"in C&&Fe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function T(C){return C.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,S,B,te,j,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8),B===i.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),B===i.SHORT&&ue&&($=ue.R16_SNORM_EXT)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),S===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8),B===i.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),B===i.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),B===i.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let K=ce?eo:st.getTransfer(j);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=K===ht?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),B===i.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(C,S){let B;return C?S===null||S===Dn||S===Ps?B=i.DEPTH24_STENCIL8:S===gn?B=i.DEPTH32F_STENCIL8:S===Er&&(B=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Dn||S===Ps?B=i.DEPTH_COMPONENT24:S===gn?B=i.DEPTH_COMPONENT32F:S===Er&&(B=i.DEPTH_COMPONENT16),B}function v(C,S){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==pt&&C.minFilter!==Ht?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);n.get(C).__ref=S,p.add(S),y.register(C,S,S)}function A(C){let S=n.get(C).__ref;S!==void 0&&(p.delete(S),y.unregister(S))}function L(C){I(C.target)}function N(C){F(C.target)}function I(C){C.removeEventListener("dispose",L),A(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",N),A(C),J(C)}function V(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):I(S))}p.clear(),u.clear()}function X(C){let S=n.get(C);if(S.__webglInit===void 0)return;let B=C.source,te=f.get(B);if(te){let j=te[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(C),Object.keys(te).length===0&&f.delete(B)}n.remove(C)}function G(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let B=C.source,te=f.get(B);delete te[S.__cacheKey],o.memory.textures--}function J(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&I(B),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ce=0;ce<S.__webglFramebuffer[j].length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[j][ce]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let te=C.textures;for(let j=0,ce=te.length;j<ce;j++){let ue=n.get(te[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(te[j])}n.remove(C)}let O=0;function Z(){O=0}function ee(){return O}function be(C){O=C}function Je(){let C=O;return C>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function Y(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function pe(C,S){let B=n.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let te=C.image;if(te===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{It(B,C,S);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function Se(C,S){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){It(B,C,S);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function Ue(C,S){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){It(B,C,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function ge(C,S){let B=n.get(C);if(C.version>0&&B.__version!==C.version){On(B,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let Ve={[hr]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Pt={[pt]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[xu]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Yp]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},Oe={[Jp]:i.NEVER,[Tu]:i.ALWAYS,[jp]:i.LESS,[wu]:i.LEQUAL,[Qp]:i.EQUAL,[Eu]:i.GEQUAL,[e0]:i.GREATER,[t0]:i.NOTEQUAL};function ft(C,S){let B=S.magFilter,te=S.minFilter;if(S.type===gn&&S.format!==xi&&S.format!==Si&&e.has("OES_texture_float_linear")===!1&&((B!==pt||te!==pt&&te!==Ec)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=pt,te=te!==pt&&te!==Ht&&S.mipmaps.length>0?Ec:pt),i.texParameteri(C,i.TEXTURE_WRAP_S,Ve[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ve[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ve[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Pt[B]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Pt[te]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Oe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pt||S.minFilter!==xu&&S.minFilter!==Rs||S.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Et(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),R(S));let te=S.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let ce=Y(S);if(ce!==C.__cacheKey){j[ce]===void 0&&(j[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[ce].usedTimes++;let ue=j[C.__cacheKey];ue!==void 0&&(j[C.__cacheKey].usedTimes--,ue.usedTimes===0&&G(S)),C.__cacheKey=ce,C.__webglTexture=j[ce].texture}return B}function nt(C,S,B){return Math.floor(Math.floor(C/B)/S)}function Kt(C,S,B,te){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,te,S.data);else{ce.sort((we,P)=>we.start-P.start);let ue=0;for(let we=1;we<ce.length;we++){let P=ce[ue],q=ce[we],ne=P.start+P.count,oe=nt(q.start,S.width,4),me=nt(P.start,S.width,4);q.start<=ne+1&&oe===me&&nt(q.start+q.count-1,S.width,4)===oe?P.count=Math.max(P.count,q.start+q.count-P.start):(++ue,ce[ue]=q)}ce.length=ue+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let we=0,P=ce.length;we<P;we++){let q=ce[we],ne=Math.floor(q.start/4),oe=Math.ceil(q.count/4),me=ne%S.width,xe=Math.floor(ne/S.width),ze=oe,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,me,xe,ze,ie,B,te,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function It(C,S,B){let te=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=i.TEXTURE_3D);let j=Et(C,S),ce=S.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+B);let ue=n.get(ce);if(ce.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ie=st.getPrimaries(st.workingColorSpace),qe=S.colorSpace===zi?null:st.getPrimaries(S.colorSpace),Le=S.colorSpace===zi||ie===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let K=_(S.image,!1,s.maxTextureSize);K=Be(S,K);let le=r.convert(S.format,S.colorSpace),we=r.convert(S.type),P=b(S.internalFormat,le,we,S.normalized,S.colorSpace,S.isVideoTexture);ft(te,S);let q,ne=S.mipmaps,oe=S.isVideoTexture!==!0,me=ue.__version===void 0||j===!0,xe=ce.dataReady,ze=v(S,K);if(S.isDepthTexture)P=x(S.format===Si,S.type),me&&(oe?t.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,le,we,null));else if(S.isDataTexture)if(ne.length>0){oe&&me&&t.texStorage2D(i.TEXTURE_2D,ze,P,ne[0].width,ne[0].height);for(let ie=0,qe=ne.length;ie<qe;ie++)q=ne[ie],oe?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,le,we,q.data):t.texImage2D(i.TEXTURE_2D,ie,P,q.width,q.height,0,le,we,q.data);S.generateMipmaps=!1}else oe?(me&&t.texStorage2D(i.TEXTURE_2D,ze,P,K.width,K.height),xe&&Kt(S,K,le,we)):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,le,we,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,P,ne[0].width,ne[0].height,K.depth);for(let ie=0,qe=ne.length;ie<qe;ie++)if(q=ne[ie],S.format!==ai)if(le!==null)if(oe){if(xe)if(S.layerUpdates.size>0){let Le=Du(q.width,q.height,S.format,S.type);for(let ye of S.layerUpdates){let $e=q.data.subarray(ye*Le/q.data.BYTES_PER_ELEMENT,(ye+1)*Le/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ye,q.width,q.height,1,le,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,K.depth,le,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,P,q.width,q.height,K.depth,0,q.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,K.depth,le,we,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,P,q.width,q.height,K.depth,0,le,we,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(i.TEXTURE_2D,ze,P,ne[0].width,ne[0].height);for(let ie=0,qe=ne.length;ie<qe;ie++)q=ne[ie],S.format!==ai?le!==null?oe?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,le,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,P,q.width,q.height,0,q.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,le,we,q.data):t.texImage2D(i.TEXTURE_2D,ie,P,q.width,q.height,0,le,we,q.data)}else if(S.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,P,K.width,K.height,K.depth),xe)if(S.layerUpdates.size>0){let ie=Du(K.width,K.height,S.format,S.type);for(let qe of S.layerUpdates){let Le=K.data.subarray(qe*ie/K.data.BYTES_PER_ELEMENT,(qe+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,K.width,K.height,1,le,we,Le)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,we,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,le,we,K.data);else if(S.isData3DTexture)oe?(me&&t.texStorage3D(i.TEXTURE_3D,ze,P,K.width,K.height,K.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,we,K.data)):t.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,le,we,K.data);else if(S.isFramebufferTexture){if(me)if(oe)t.texStorage2D(i.TEXTURE_2D,ze,P,K.width,K.height);else{let ie=K.width,qe=K.height;for(let Le=0;Le<ze;Le++)t.texImage2D(i.TEXTURE_2D,Le,P,ie,qe,0,le,we,null),ie>>=1,qe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),u.add(S),ie.onpaint=$e=>{let Bt=$e.changedElements;for(let jn of u)Bt.includes(jn.image)&&(jn.needsUpdate=!0)},ie.requestPaint();return}let qe;try{qe=ie.getElementImageDefaultSize(K)}catch($e){if($e.name!=="InvalidStateError")throw $e;ie.requestPaint();return}let Le=Math.ceil(qe.width),ye=Math.ceil(qe.height);if(Le===0||ye===0)return;(me||C.__width!==Le||C.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Le,C.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Le,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&me){let ie=Xe(ne[0]);t.texStorage2D(i.TEXTURE_2D,ze,P,ie.width,ie.height)}for(let ie=0,qe=ne.length;ie<qe;ie++)q=ne[ie],oe?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,le,we,q):t.texImage2D(i.TEXTURE_2D,ie,P,le,we,q);S.generateMipmaps=!1}else if(oe){if(me){let ie=Xe(K);t.texStorage2D(i.TEXTURE_2D,ze,P,ie.width,ie.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,we,K)}else t.texImage2D(i.TEXTURE_2D,0,P,le,we,K);T(S)&&S.mipmapsAutoUpdate===!0&&M(te),ue.__version=ce.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function On(C,S,B){if(S.image.length!==6)return;let te=Et(C,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let ce=n.get(j);if(j.version!==ce.__version||te===!0){t.activeTexture(i.TEXTURE0+B);let ue=st.getPrimaries(st.workingColorSpace),$=S.colorSpace===zi?null:st.getPrimaries(S.colorSpace),K=S.colorSpace===zi||ue===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let le=S.isCompressedTexture||S.image[0].isCompressedTexture,we=S.image[0]&&S.image[0].isDataTexture,P=[];for(let ye=0;ye<6;ye++)!le&&!we?P[ye]=_(S.image[ye],!0,s.maxCubemapSize):P[ye]=we?S.image[ye].image:S.image[ye],P[ye]=Be(S,P[ye]);let q=P[0],ne=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),me=b(S.internalFormat,ne,oe,S.normalized,S.colorSpace),xe=S.isVideoTexture!==!0,ze=ce.__version===void 0||te===!0,ie=j.dataReady,qe=v(S,q);ft(i.TEXTURE_CUBE_MAP,S);let Le;if(S.isDepthTexture){if(me=x(S.format===Si,S.type),ze)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,q.width,q.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,q.width,q.height,0,ne,oe,null)}else if(le){xe&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,me,q.width,q.height);for(let ye=0;ye<6;ye++){Le=P[ye].mipmaps;for(let $e=0;$e<Le.length;$e++){let Bt=Le[$e];S.format!==ai?ne!==null?xe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Bt.width,Bt.height,ne,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,me,Bt.width,Bt.height,0,Bt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Bt.width,Bt.height,ne,oe,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,me,Bt.width,Bt.height,0,ne,oe,Bt.data)}}}else{if(Le=S.mipmaps,xe&&ze){Le.length>0&&qe++;let ye=Xe(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,me,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(we){xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,P[ye].width,P[ye].height,ne,oe,P[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,P[ye].width,P[ye].height,0,ne,oe,P[ye].data);for(let $e=0;$e<Le.length;$e++){let jn=Le[$e].image[ye].image;xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,jn.width,jn.height,ne,oe,jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,me,jn.width,jn.height,0,ne,oe,jn.data)}}else{xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne,oe,P[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,ne,oe,P[ye]);for(let $e=0;$e<Le.length;$e++){let Bt=Le[$e];xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,ne,oe,Bt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,me,ne,oe,Bt.image[ye])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ce.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Tt(C,S,B,te,j,ce){let ue=r.convert(B.format,B.colorSpace),$=r.convert(B.type),K=b(B.internalFormat,ue,$,B.normalized,B.colorSpace),le=n.get(S),we=n.get(B);if(we.__renderTarget=S,!le.__hasExternalTextures){let P=Math.max(1,S.width>>ce),q=Math.max(1,S.height>>ce);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ce,K,P,q,S.depth,0,ue,$,null):t.texImage2D(j,ce,K,P,q,0,ue,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,we.__webglTexture,0,Ct(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,we.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Jn(C,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let te=S.depthTexture,j=te&&te.isDepthTexture?te.type:null,ce=x(S.stencilBuffer,j),ue=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(S),ce,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(S),ce,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ce,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{let te=S.textures;for(let j=0;j<te.length;j++){let ce=te[j],ue=r.convert(ce.format,ce.colorSpace),$=r.convert(ce.type),K=b(ce.internalFormat,ue,$,ce.normalized,ce.colorSpace);he(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(S),K,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(C,S,B){let te=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(S.depthTexture);j.__renderTarget=S;let ce=te?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),te?ge(S.depthTexture,0):pe(S.depthTexture,0);let ue=j.__webglTexture,$=Ct(S),K=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,le=S.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===xi)he(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,K,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,le,K,ue,0);else if(S.depthTexture.format===Si)he(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,K,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,le,K,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(C){let S=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=te}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)Zt(S.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?Zt(S.__webglFramebuffer[0],C,0):Zt(S.__webglFramebuffer,C,0);else if(B){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=i.createRenderbuffer(),Jn(S.__webglDepthbuffer[te],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Jn(S.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bn(C,S,B){let te=n.get(C);S!==void 0&&Tt(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Cn(C)}function zn(C){let S=C.texture,B=n.get(C),te=n.get(S);C.addEventListener("dispose",N),R(C);let j=C.textures,ce=C.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=S.version,o.memory.textures++),ce){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let K=0;K<S.mipmaps.length;K++)B.__webglFramebuffer[$][K]=i.createFramebuffer()}else B.__webglFramebuffer[$]=i.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)B.__webglFramebuffer[$]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ue)for(let $=0,K=j.length;$<K;$++){let le=n.get(j[$]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&he(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let K=j[$];B.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let le=r.convert(K.format,K.colorSpace),we=r.convert(K.type),P=b(K.internalFormat,le,we,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),q=Ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,B.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Jn(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),ft(i.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Tt(B.__webglFramebuffer[$][K],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Tt(B.__webglFramebuffer[$],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let $=0,K=j.length;$<K;$++){let le=j[$],we=n.get(le),P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,we.__webglTexture),ft(P,le),Tt(B.__webglFramebuffer,C,le,i.COLOR_ATTACHMENT0+$,P,0),T(le)&&M(P)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),ft($,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Tt(B.__webglFramebuffer[K],C,S,i.COLOR_ATTACHMENT0,$,K);else Tt(B.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,$,0);T(S)?M($):S.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Cn(C)}function U(C){let S=C.textures;for(let B=0,te=S.length;B<te;B++){let j=S[B];if(T(j)&&j.mipmapsAutoUpdate===!0){let ce=E(C),ue=n.get(j).__webglTexture;t.bindTexture(ce,ue),M(ce),t.unbindTexture()}}}let Hn=[];function At(C){if(C.samples>0){if(he(C)===!1){let S=C.textures,B=C.width,te=C.height,j=i.COLOR_BUFFER_BIT,ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),$=S.length>1;if($)for(let le=0;le<S.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<S.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let we=n.get(S[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,B,te,0,0,B,te,j,i.NEAREST),c===!0&&(Hn.length=0,Hn.push(i.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Hn.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Hn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let le=0;le<S.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let we=n.get(S[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ct(C){return Math.min(s.maxSamples,C.samples)}function he(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Be(C,S){let B=C.colorSpace,te=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Qr&&B!==zi&&(st.getTransfer(B)===ht?(te!==ai||j!==wn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",B)),S}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Je,this.resetTextureUnits=Z,this.getTextureUnits=ee,this.setTextureUnits=be,this.setTexture2D=pe,this.setTexture2DArray=Se,this.setTexture3D=Ue,this.setTextureCube=ge,this.rebindTextures=Bn,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=he,this.dispose=V}function Tb(i,e){function t(n,s=zi){let r,o=st.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===vu)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Tc)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===Su)return i.RGB;if(n===ai)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Tr)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===os)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===So||n===wo||n===Eo||n===To)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Nc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Ao||n===Hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Fc)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bc)return r.COMPRESSED_R11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Kc||n===Zc||n===Jc||n===jc||n===Qc||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===ol||n===Co||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cb=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Ab,fragmentShader:Cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Vu,g={},_=t.getContextAttributes(),T=null,M=null,E=[],b=[],x=new De,v=null,R=null,A=new Mn;A.viewport=new yt;let L=new Mn;L.viewport=new yt;let N=[A,L],I=new Sc,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=E[Y];return pe===void 0&&(pe=new pr,E[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=E[Y];return pe===void 0&&(pe=new pr,E[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=E[Y];return pe===void 0&&(pe=new pr,E[Y]=pe),pe.getHandSpace()};function X(Y){let pe=b.indexOf(Y.inputSource);if(pe===-1)return;let Se=E[pe];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,l||o),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<E.length;Y++){let pe=b[Y];pe!==null&&(b[Y]=null,E[Y].disconnect(pe))}F=null,V=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ue=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?Si:xi,Ue=_.stencil?Ps:Dn);let Ve={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new sn(d.textureWidth,d.textureHeight,{format:ai,type:wn,depthTexture:new oi(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:ai,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let pe=0;pe<Y.removed.length;pe++){let Se=Y.removed[pe],Ue=b.indexOf(Se);Ue>=0&&(b[Ue]=null,E[Ue].disconnect(Se))}for(let pe=0;pe<Y.added.length;pe++){let Se=Y.added[pe],Ue=b.indexOf(Se);if(Ue===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=b.length){b.push(Se),Ue=Ve;break}else if(b[Ve]===null){b[Ve]=Se,Ue=Ve;break}if(Ue===-1)break}let ge=E[Ue];ge&&ge.connect(Se)}}function O(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let pe=Y.near,Se=Y.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),I.near=L.near=A.near=pe,I.far=L.far=A.far=Se,(F!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,V=I.far),I.layers.mask=Y.layers.mask|6,A.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let Ue=Y.parent,ge=I.cameras;O(I,Ue);for(let Ve=0;Ve<ge.length;Ve++)O(ge[Ve],Ue);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,I,Ue)};function Z(Y,pe,Se){Se===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ec*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let ee=null;function be(Y,pe){if(h=pe.getViewerPose(l||o),p=pe,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ue=!1;Se.length!==I.cameras.length&&(I.cameras.length=0,Ue=!0);for(let Oe=0;Oe<Se.length;Oe++){let ft=Se[Oe],Et=null;if(f!==null)Et=f.getViewport(ft);else{let Kt=u.getViewSubImage(d,ft);Et=Kt.viewport,Oe===0&&(e.setRenderTargetTextures(M,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(M))}let nt=N[Oe];nt===void 0&&(nt=new Mn,nt.layers.enable(Oe),nt.viewport=new yt,N[Oe]=nt),nt.matrix.fromArray(ft.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ft.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Et.x,Et.y,Et.width,Et.height),Oe===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ue===!0&&I.cameras.push(nt)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Oe=u.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Se.length;Oe++){let ft=Se[Oe].camera;if(ft){let Et=g[ft];Et||(Et=new lo,g[ft]=Et);let nt=u.getCameraImage(ft);Et.sourceTexture=nt}}}}for(let Se=0;Se<E.length;Se++){let Ue=b[Se],ge=E[Se];Ue!==null&&ge!==void 0&&ge.update(Ue,pe,l||o)}ee&&ee(Y,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let Je=new L0;Je.setAnimationLoop(be),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}},Rb=new ot,G0=new We;G0.set(-1,0,0,0,1,0,0,0,1);function Pb(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Pu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,T):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),T=_.envMap,M=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(G0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ib(i,e,t,n){let s={},r={};function o(_,T){let M=T.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,T){let M=s[_.id];M===void 0&&(p(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(_,E);let b=e.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let T=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(_){let T=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=M.length;b<x;b++){let v=M[b];if(Array.isArray(v))for(let R=0,A=v.length;R<A;R++)h(v[R],b,R,E);else h(v,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,M,E){if(d(_,T,M,E)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let v=0;for(let R=0;R<x.length;R++){let A=x[R],L=y(A,!0);u(A,_.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,T,M){typeof _=="number"||typeof _=="boolean"?T[M]=_:_.isMatrix3?(T[M]=_.elements[0],T[M+1]=_.elements[1],T[M+2]=_.elements[2],T[M+3]=0,T[M+4]=_.elements[3],T[M+5]=_.elements[4],T[M+6]=_.elements[5],T[M+7]=0,T[M+8]=_.elements[6],T[M+9]=_.elements[7],T[M+10]=_.elements[8],T[M+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-M),M):_.toArray(T,M)}function d(_,T,M,E){let b=_.value,x=T+"_"+M;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let v=E[x],R=!1;for(let A=0;A<b.length;A++)f(b[A],v,A)===!0&&(R=!0);return R}return f(b,E,x)}function f(_,T,M){if(T[M]===void 0)return typeof _=="number"||typeof _=="boolean"?T[M]=_:ArrayBuffer.isView(_)?T[M]=_.slice():T[M]=_.clone(),!0;{let E=T[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let T=_.uniforms,M=0,E=16;for(let x=0,v=T.length;x<v;x++){let R=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,L=R.length;A<L;A++){let N=R[A],I=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(T[x])||Array.isArray(N.value),V=M;for(let G=0,J=I.length;G<J;G++){let O=I[G],Z=y(O,F),ee=M%E,be=ee%Z.boundary,Je=ee+be;M+=be,Je!==0&&E-Je<Z.storage&&(M+=E-Je),G===0&&(V=M),M+=Z.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((M-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let b=M%E;return b>0&&(M+=E-b),_.__size=M,_.__cache={},this}function y(_,T){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let T=_.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Lb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Db(){return wi===null&&(wi=new Ms(Lb,16,16,os,on),wi.name="DFG_LUT",wi.minFilter=Ht,wi.magFilter=Ht,wi.wrapS=mi,wi.wrapT=mi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var ml=class{constructor(e={}){let{canvas:t=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=f,m=new Set([Ic,Pc,Rc]),g=new Set([wn,Dn,Er,Ps,Ac,Cc]),_=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],v=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,N=null,I=null,F=null,V=null;this._outputColorSpace=dn;let X=0,G=0,J=null,O=-1,Z=null,ee=new yt,be=new yt,Je=null,Y=new Pe(0),pe=0,Se=t.width,Ue=t.height,ge=1,Ve=null,Pt=null,Oe=new yt(0,0,Se,Ue),ft=new yt(0,0,Se,Ue),Et=!1,nt=new es,Kt=new rc,It=!1,On=!1,Tt=new ot,Jn=new D,Zt=new yt,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bn=!1;function zn(){return J===null?ge:1}let U=n;function Hn(w,k){return t.getContext(w,k)}let At,Ct,he,Vt,Be,Xe,C,S,B,te,j,ce,ue,$,K,le,we,P,q,ne,oe,me,xe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ye,!1),U===null){let k="webgl2";if(U=Hn(k,w),U===null)throw Hn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(w){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),He("WebGLRenderer: "+w.message),w}function ze(){At=new Wv(U),At.init(),oe=new Tb(U,At),Ct=new Dv(U,At,e,oe),he=new wb(U,At),Ct.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),I=U.createFramebuffer(),F=U.createFramebuffer(),V=U.createFramebuffer(),Vt=new Yv(U),Be=new hb,Xe=new Eb(U,At,he,Be,Ct,oe,Vt),C=new Vv(A),S=new qg(U),me=new Iv(U,S),B=new Xv(U,S,Vt,me),te=new Kv(U,B,S,me,Vt),P=new $v(U,Ct,Xe),K=new Nv(Be),j=new lb(A,C,At,Ct,me,K),ce=new Pb(A,Be),ue=new db,$=new yb(At),we=new Pv(A,C,he,te,p,c),le=new Sb(A,te,Ct),xe=new Ib(U,Vt,Ct,he),q=new Lv(U,At,Vt),ne=new qv(U,At,Vt),Vt.programs=j.programs,A.capabilities=Ct,A.extensions=At,A.properties=Be,A.renderLists=ue,A.shadowMap=le,A.state=he,A.info=Vt}y!==wn&&(R=new Jv(y,t.width,t.height,a,s,r));let ie=new Wu(A,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=At.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=At.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w===void 0||w===ge||(ge=w,this.setSize(Se,Ue,!1))},this.getSize=function(w){return w.set(Se,Ue)},this.setSize=function(w,k,W=!0){if(ie.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=w,Ue=k,t.width=Math.floor(w*ge),t.height=Math.floor(k*ge),W===!0&&(t.style.width=w+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Se*ge,Ue*ge).floor()},this.setDrawingBufferSize=function(w,k,W){Se=w,Ue=k,ge=W,t.width=Math.floor(w*W),t.height=Math.floor(k*W),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(y===wn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(Oe)},this.setViewport=function(w,k,W,z){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,k,W,z),he.viewport(ee.copy(Oe).multiplyScalar(zn()).round())},this.getScissor=function(w){return w.copy(ft)},this.setScissor=function(w,k,W,z){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,k,W,z),he.scissor(be.copy(ft).multiplyScalar(zn()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(w){he.setScissorTest(Et=w)},this.setOpaqueSort=function(w){Ve=w},this.setTransparentSort=function(w){Pt=w},this.getClearColor=function(w){return w.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,W=!0){let z=0;if(w){let H=!1;if(J!==null){let de=J.texture.format;H=m.has(de)}if(H){let de=J.texture.type,Ee=g.has(de),fe=we.getClearColor(),_e=we.getClearAlpha(),Ne=fe.r,Ge=fe.g,it=fe.b;Ee?(_[0]=Ne,_[1]=Ge,_[2]=it,_[3]=_e,U.clearBufferuiv(U.COLOR,0,_)):(T[0]=Ne,T[1]=Ge,T[2]=it,T[3]=_e,U.clearBufferiv(U.COLOR,0,T))}else z|=U.COLOR_BUFFER_BIT}k&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),R!==null&&R.dispose(),we.dispose(),ue.dispose(),$.dispose(),Xe.dispose(),Be.dispose(),C.dispose(),te.dispose(),B.dispose(),me.dispose(),xe.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",bf),ie.removeEventListener("sessionend",Mf),us.stop()};function qe(w){w.preventDefault(),Cu("WebGLRenderer: Context Lost."),L=!0}function Le(){Cu("WebGLRenderer: Context Restored."),L=!1;let w=Vt.autoReset,k=le.enabled,W=le.autoUpdate,z=le.needsUpdate,H=le.type;ze(),Vt.autoReset=w,le.enabled=k,le.autoUpdate=W,le.needsUpdate=z,le.type=H}function ye(w){He("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $e(w){let k=w.target;k.removeEventListener("dispose",$e),Bt(k)}function Bt(w){jn(w),Be.remove(w)}function jn(w){let k=Be.get(w).programs;k!==void 0&&(k.forEach(function(W){j.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,W,z,H,de){k===null&&(k=Cn);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,fe=Um(w,k,W,z,H);he.setMaterial(z,Ee);let _e=W.index,Ne=1;if(z.wireframe===!0){if(_e=B.getWireframeAttribute(W),_e===void 0)return;Ne=2}let Ge=W.drawRange,it=W.attributes.position,Re=Ge.start*Ne,je=(Ge.start+Ge.count)*Ne;de!==null&&(Re=Math.max(Re,de.start*Ne),je=Math.min(je,(de.start+de.count)*Ne)),_e!==null?(Re=Math.max(Re,0),je=Math.min(je,_e.count)):it!=null&&(Re=Math.max(Re,0),je=Math.min(je,it.count));let Lt=je-Re;if(Lt<0||Lt===1/0)return;me.setup(H,z,fe,W,_e);let _t,mt=q;if(_e!==null&&(_t=S.get(_e),mt=ne,mt.setIndex(_t)),H.isMesh)z.wireframe===!0?(he.setLineWidth(z.wireframeLinewidth*zn()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(H.isLine){let Qt=z.linewidth;Qt===void 0&&(Qt=1),he.setLineWidth(Qt*zn()),H.isLineSegments?mt.setMode(U.LINES):H.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else H.isPoints?mt.setMode(U.POINTS):H.isSprite&&mt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(At.get("WEBGL_multi_draw"))mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Qt=H._multiDrawStarts,Te=H._multiDrawCounts,hn=H._multiDrawCount,ct=_e?S.get(_e).bytesPerElement:1,ds=Be.get(z).currentProgram.getUniforms();for(let en=0;en<hn;en++)ds.setValue(U,"_gl_DrawID",en),mt.render(Qt[en]/ct,Te[en])}else if(H.isInstancedMesh)mt.renderInstances(Re,Lt,H.count);else if(W.isInstancedBufferGeometry){let Qt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Qt);mt.renderInstances(Re,Lt,Te)}else mt.render(Re,Lt)};function _f(w,k,W,z){N!==null&&w.isNodeMaterial&&N.setObject(z,w),It===!0&&K.setState(w,W,!1),w.transparent===!0&&w.side===Yn&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,Gr(w,k,z),w.side=Mi,w.needsUpdate=!0,Gr(w,k,z),w.side=Yn):Gr(w,k,z)}this.compile=function(w,k,W=null){W===null&&(W=w),N!==null&&N.renderStart(w,k,W),b=$.get(W),b.init(k),v.push(b),W.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),w!==W&&w.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),On=this.localClippingEnabled,It=K.init(this.clippingPlanes,On),It===!0&&K.setGlobalState(this.clippingPlanes,k),N!==null&&le.render(b.state.shadowsArray,W,k);let z=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){let fe=de[Ee];_f(fe,W,k,H),z.add(fe)}else _f(de,W,k,H),z.add(de)}),b=v.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(w,k,W=null){let z=this.compile(w,k,W);return new Promise(H=>{function de(){if(z.forEach(function(Ee){let _e=Be.get(Ee).currentProgram;(_e===void 0||_e.isReady())&&z.delete(Ee)}),z.size===0){H(w);return}setTimeout(de,10)}At.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let fh=null;function Nm(w){fh&&fh(w)}function bf(){us.stop()}function Mf(){us.start()}let us=new L0;us.setAnimationLoop(Nm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(w){fh=w,ie.setAnimationLoop(w),w===null?us.stop():us.start()},ie.addEventListener("sessionstart",bf),ie.addEventListener("sessionend",Mf),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(w,k);let W=ie.enabled===!0&&ie.isPresenting===!0,z=R!==null&&(J===null||W)&&R.begin(A,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(k),k=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,k,J),b=$.get(w,v.length),b.init(k),b.state.textureUnits=Xe.getTextureUnits(),v.push(b),Tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Kt.setFromArrayCamera(k):nt.setFromProjectionMatrix(Tt,Wn,k.reversedDepth),On=this.localClippingEnabled,It=K.init(this.clippingPlanes,On),E=ue.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ee=A.xr.getDepthSensingMesh();Ee!==null&&ph(Ee,k,-1/0,A.sortObjects)}ph(w,k,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(Ve,Pt),Bn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Bn&&we.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),It===!0&&K.beginShadows();let H=b.state.shadowsArray;if(le.render(H,w,k),It===!0&&K.endShadows(),(z&&R.hasRenderPass())===!1){let Ee=E.opaque,fe=E.transmissive;if(b.setupLights(),k.isArrayCamera){let _e=k.cameras;if(fe.length>0)for(let Ne=0,Ge=_e.length;Ne<Ge;Ne++){let it=_e[Ne];wf(Ee,fe,w,it)}Bn&&we.render(w);for(let Ne=0,Ge=_e.length;Ne<Ge;Ne++){let it=_e[Ne];Sf(E,w,it,it.viewport)}}else fe.length>0&&wf(Ee,fe,w,k),Bn&&we.render(w),Sf(E,w,k)}J!==null&&G===0&&(Xe.updateMultisampleRenderTarget(J),Xe.updateRenderTargetMipmap(J)),z&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,k),me.resetDefaultState(),O=-1,Z=null,v.pop(),v.length>0?(b=v[v.length-1],Xe.setTextureUnits(b.state.textureUnits),It===!0&&K.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,N!==null&&N.renderEnd()};function ph(w,k,W,z){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Ee=k.isArrayCamera?Kt:nt;if(!w.frustumCulled||w.intersectsFrustum(Ee)){z&&Zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);let fe=te.update(w),_e=w.material;_e.visible&&E.push(w,fe,_e,W,Zt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Ee=k.isArrayCamera?Kt:nt;if(!w.frustumCulled||w.intersectsFrustum(Ee)){let fe=te.update(w),_e=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Zt.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Zt.copy(fe.boundingSphere.center)),Zt.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(_e)){let Ne=fe.groups;for(let Ge=0,it=Ne.length;Ge<it;Ge++){let Re=Ne[Ge],je=_e[Re.materialIndex];je&&je.visible&&E.push(w,fe,je,W,Zt.z,Re,k)}}else _e.visible&&E.push(w,fe,_e,W,Zt.z,null,k)}}}let de=w.children;for(let Ee=0,fe=de.length;Ee<fe;Ee++)ph(de[Ee],k,W,z)}function Sf(w,k,W,z){let{opaque:H,transmissive:de,transparent:Ee}=w;b.setupLightsView(W),It===!0&&K.setGlobalState(A.clippingPlanes,W),z&&he.viewport(ee.copy(z)),H.length>0&&Qo(H,k,W),de.length>0&&Qo(de,k,W),Ee.length>0&&Qo(Ee,k,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function wf(w,k,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Re=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new sn(1,1,{generateMipmaps:!0,type:Re?on:wn,minFilter:Rs,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let de=b.state.transmissionRenderTarget[z.id],Ee=z.viewport||ee;de.setSize(Ee.z*A.transmissionResolutionScale,Ee.w*A.transmissionResolutionScale);let fe=A.getRenderTarget(),_e=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(de),A.getClearColor(Y),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),Bn&&we.render(W);let Ge=A.toneMapping;A.toneMapping=$n;let it=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),It===!0&&K.setGlobalState(A.clippingPlanes,z),Qo(w,W,z),Xe.updateMultisampleRenderTarget(de),Xe.updateRenderTargetMipmap(de),At.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let je=0,Lt=k.length;je<Lt;je++){let _t=k[je],{object:mt,geometry:Qt,material:Te,group:hn}=_t;if(Te.side===Yn&&mt.layers.test(z.layers)){let ct=Te.side;Te.side=mn,Te.needsUpdate=!0,Ef(mt,W,z,Qt,Te,hn),Te.side=ct,Te.needsUpdate=!0,Re=!0}}Re===!0&&(Xe.updateMultisampleRenderTarget(de),Xe.updateRenderTargetMipmap(de))}A.setRenderTarget(fe,_e,Ne),A.setClearColor(Y,pe),it!==void 0&&(z.viewport=it),A.toneMapping=Ge}function Qo(w,k,W){let z=k.isScene===!0?k.overrideMaterial:null;for(let H=0,de=w.length;H<de;H++){let Ee=w[H],{object:fe,geometry:_e,group:Ne}=Ee,Ge=Ee.material;Ge.allowOverride===!0&&z!==null&&(Ge=z),fe.layers.test(W.layers)&&Ef(fe,k,W,_e,Ge,Ne)}}function Ef(w,k,W,z,H,de){N!==null&&H.isNodeMaterial&&N.setObject(w,H),w.onBeforeRender(A,k,W,z,H,de),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(A,k,W,z,w,de),H.transparent===!0&&H.side===Yn&&H.forceSinglePass===!1?(H.side=mn,H.needsUpdate=!0,A.renderBufferDirect(W,k,z,H,w,de),H.side=Mi,H.needsUpdate=!0,A.renderBufferDirect(W,k,z,H,w,de),H.side=Yn):A.renderBufferDirect(W,k,z,H,w,de),w.onAfterRender(A,k,W,z,H,de)}function Tf(w){let k=0;for(let W of w)W.texture!==null&&k++;return k}function Gr(w,k,W){k.isScene!==!0&&(k=Cn);let z=Be.get(w),H=b.state.lights,de=b.state.shadowsArray,Ee=H.state.version,fe=j.getParameters(w,H.state,de,k,W,b.state.lightProbeGridArray),_e=j.getProgramCacheKey(fe),Ne=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,z.fog=k.fog;let Ge=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=C.get(w.envMap||z.environment,Ge),z.envMapRotation=z.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",$e),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let it=Ne.get(_e);if(it!==void 0){if(z.currentProgram===it&&z.lightsStateVersion===Ee)return Cf(w,fe),it}else fe.uniforms=j.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,W,fe),w.onBeforeCompile(fe,A),it=j.acquireProgram(fe,_e),Ne.set(_e,it),z.uniforms=fe.uniforms;let Re=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=K.uniform),Cf(w,fe),z.needsLights=Om(w),z.lightsStateVersion=Ee,z.needsLights&&(Re.ambientLightColor.value=H.state.ambient,Re.sunLights.value=H.state.sun,Re.sunLightShadows.value=H.state.sunShadow,Re.directionalLights.value=H.state.directional,Re.directionalLightShadows.value=H.state.directionalShadow,Re.spotLights.value=H.state.spot,Re.spotLightShadows.value=H.state.spotShadow,Re.rectAreaLights.value=H.state.rectArea,Re.ltc_1.value=H.state.rectAreaLTC1,Re.ltc_2.value=H.state.rectAreaLTC2,Re.pointLights.value=H.state.point,Re.pointLightShadows.value=H.state.pointShadow,Re.hemisphereLights.value=H.state.hemi,Re.sunShadowMatrix.value=H.state.sunShadowMatrix,Re.sunShadowCascade.value=H.state.sunShadowCascade,Re.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Re.spotLightMatrix.value=H.state.spotLightMatrix,Re.spotLightMap.value=H.state.spotLightMap,Re.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Tf(b.state.lightProbeGridArray),z.currentProgram=it,z.uniformsList=null,it}function km(w,k,W,z,H){let de=Be.get(w),Ee=de.currentProgram.id+","+z+","+H,fe=de.programVariants.get(Ee);return fe===void 0?(fe=Gr(w,k,W),de.programVariants.set(Ee,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=H),fe}function Af(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Ar.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Cf(w,k){let W=Be.get(w);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Um(w,k,W,z,H){k.isScene!==!0&&(k=Cn),Xe.resetTextureUnits();let de=k.fog,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?k.environment:null,fe=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:st.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=C.get(z.envMap||Ee,_e),Ge=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,it=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,Lt=!!W.morphAttributes.color,_t=$n;z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_t=A.toneMapping);let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qt=mt!==void 0?mt.length:0,Te=Be.get(z),hn=b.state.lights;if(It===!0&&(On===!0||w!==Z)){let St=w===Z&&z.id===O;K.setState(z,w,St)}let ct=!1,ds=!1;z.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==hn.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Ne||z.fog===!0&&Te.fog!==de||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==Ge||Te.vertexTangents!==it||Te.morphTargets!==Re||Te.morphNormals!==je||Te.morphColors!==Lt||Te.morphTargetsCount!==Qt||Te.numLightProbeGrids!==Tf(b.state.lightProbeGridArray)?ct=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==_t)&&(ds=!0):(ct=!0,Te.__version=z.version);let en=Te.currentProgram;(ct===!0||ds===!0)&&(en=ds===!0?km(z,k,H,fe,_t):Gr(z,k,H),N&&z.isNodeMaterial&&N.onUpdateProgram(z,en,Te));let ea=!1,Yi=!1,fs=!1,at=en.getUniforms(),$t=Te.uniforms;if(he.useProgram(en.program)&&(ea=!0,Yi=!0,fs=!0),z.id!==O&&(O=z.id,Yi=!0),ea||Z!==w){he.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(U,"projectionMatrix",w.projectionMatrix),at.setValue(U,"viewMatrix",w.matrixWorldInverse);let Wt=at.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,Jn.setFromMatrixPosition(w.matrixWorld)),Ct.logarithmicDepthBuffer&&at.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&at.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Yi=!0,fs=!0)}if(Te.needsLights&&(hn.state.sunShadowMap.length>0&&at.setValue(U,"sunShadowMap",hn.state.sunShadowMap,Xe),hn.state.directionalShadowMap.length>0&&at.setValue(U,"directionalShadowMap",hn.state.directionalShadowMap,Xe),hn.state.spotShadowMap.length>0&&at.setValue(U,"spotShadowMap",hn.state.spotShadowMap,Xe),hn.state.pointShadowMap.length>0&&at.setValue(U,"pointShadowMap",hn.state.pointShadowMap,Xe)),H.isSkinnedMesh){at.setOptional(U,H,"bindMatrix"),at.setOptional(U,H,"bindMatrixInverse");let St=H.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),at.setValue(U,"boneTexture",St.boneTexture,Xe))}H.isBatchedMesh&&(at.setOptional(U,H,"batchingTexture"),at.setValue(U,"batchingTexture",H._matricesTexture,Xe),at.setOptional(U,H,"batchingIdTexture"),at.setValue(U,"batchingIdTexture",H._indirectTexture,Xe),at.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&at.setValue(U,"batchingColorTexture",H._colorsTexture,Xe));let Qn=W.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&P.update(H,W,en),(Yi||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,at.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&k.environment!==null&&($t.envMapIntensity.value=k.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=Db()),Yi){if(at.setValue(U,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&Fm($t,fs),de&&z.fog===!0&&ce.refreshFogUniforms($t,de),ce.refreshMaterialUniforms($t,z,ge,Ue,b.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){let St=M,Wt=0;for(let hi of b.state.lightProbeGridArray)hi.texture!==null&&(St.textures[Wt]=hi.texture,St.min[Wt]=hi.boundingBox.min,St.max[Wt]=hi.boundingBox.max,St.resolution[Wt]=hi.resolution,St.intensity[Wt]=hi.intensity,Wt++);for(let hi in St)St[hi].length=Wt;$t.probesSH.value=St.textures,$t.probesMin.value=St.min,$t.probesMax.value=St.max,$t.probesResolution.value=St.resolution,$t.probesIntensity.value=St.intensity}Ar.upload(U,Af(Te),$t,Xe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ar.upload(U,Af(Te),$t,Xe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&at.setValue(U,"center",H.center),at.setValue(U,"modelViewMatrix",H.modelViewMatrix),at.setValue(U,"normalMatrix",H.normalMatrix),at.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let St=z.uniformsGroups;for(let Wt=0,hi=St.length;Wt<hi;Wt++){let Pf=St[Wt];xe.update(Pf,en),xe.bind(Pf,en)}}return en}function Fm(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Om(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,k,W){let z=Be.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Be.get(w.texture).__webglTexture=k,Be.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let W=Be.get(w);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,W=0){J=w,X=k,G=W;let z=null,H=!1,de=!1;if(w){let fe=Be.get(w);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),ee.copy(w.viewport),be.copy(w.scissor),Je=w.scissorTest,he.viewport(ee),he.scissor(be),he.setScissorTest(Je),O=-1;return}else if(fe.__webglFramebuffer===void 0)Xe.setupRenderTarget(w);else if(fe.__hasExternalTextures)Xe.rebindTextures(w,Be.get(w.texture).__webglTexture,Be.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ge=w.depthTexture;if(fe.__boundDepthTexture!==Ge){if(Ge!==null&&Be.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(w)}}let _e=w.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(de=!0);let Ne=Be.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?z=Ne[k][W]:z=Ne[k],H=!0):w.samples>0&&Xe.useMultisampledRTT(w)===!1?z=Be.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[W]:z=Ne,ee.copy(w.viewport),be.copy(w.scissor),Je=w.scissorTest}else ee.copy(Oe).multiplyScalar(ge).round(),be.copy(ft).multiplyScalar(ge).round(),Je=Et;if(W!==0&&(z=I),he.bindFramebuffer(U.FRAMEBUFFER,z)&&he.drawBuffers(w,z),he.viewport(ee),he.scissor(be),he.setScissorTest(Je),H){let fe=Be.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,W)}else if(de){let fe=k;for(let _e=0;_e<w.textures.length;_e++){let Ne=Be.get(w.textures[_e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_e,Ne.__webglTexture,W,fe)}}else if(w!==null&&W!==0){let fe=Be.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,W)}O=-1};function Rf(w){let k=Be.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Ct.textureFormatReadable(w.format),k.__typeReadable=Ct.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,W,z,H,de,Ee,fe=0){if(!(w&&w.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee]),Array.isArray(_e)&&(_e=_e[0]),_e){let Ne=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,_e);try{let Ge=w.textures[fe],it=Ge.format,Re=Ge.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let je=Rf(Ge);if(je.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-z&&W>=0&&W<=w.height-H&&U.readPixels(k,W,z,H,oe.convert(it),oe.convert(Re),de)}finally{he.bindFramebuffer(U.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,k,W,z,H,de,Ee,fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee]),Array.isArray(_e)&&(_e=_e[0]),_e)if(k>=0&&k<=w.width-z&&W>=0&&W<=w.height-H){let Ne=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,_e);let Ge=w.textures[fe],it=Ge.format,Re=Ge.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let je=Rf(Ge);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(k,W,z,H,oe.convert(it),oe.convert(Re),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(U.READ_FRAMEBUFFER,Ne);let _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await r0(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Lt),U.deleteSync(_t),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,W=0){let z=Math.pow(2,-W),H=Math.floor(w.image.width*z),de=Math.floor(w.image.height*z),Ee=k!==null?k.x:0,fe=k!==null?k.y:0;Xe.setTexture2D(w,0),he.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Ee,fe,H,de),he.unbindTexture()},this.copyTextureToTexture=function(w,k,W=null,z=null,H=0,de=0){let Ee,fe,_e,Ne,Ge,it,Re,je,Lt,_t=w.isCompressedTexture?w.mipmaps[de]:w.image;if(W!==null)Ee=W.max.x-W.min.x,fe=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Ne=W.min.x,Ge=W.min.y,it=W.isBox3?W.min.z:0;else{let at=Math.pow(2,-H);Ee=Math.floor(w.width*at),fe=Math.floor(w.height*at),w.isDataArrayTexture?_e=_t.depth:w.isData3DTexture?_e=Math.floor(_t.depth*at):_e=1,Ne=0,Ge=0,it=0}z!==null?(Re=z.x,je=z.y,Lt=z.z):(Re=0,je=0,Lt=0);let mt=oe.convert(k.format),Qt=oe.convert(k.type),Te;k.isData3DTexture?(Xe.setTexture3D(k,0),Te=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xe.setTexture2DArray(k,0),Te=U.TEXTURE_2D_ARRAY):(Xe.setTexture2D(k,0),Te=U.TEXTURE_2D),he.activeTexture(U.TEXTURE0),he.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),he.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),he.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let hn=he.getParameter(U.UNPACK_ROW_LENGTH),ct=he.getParameter(U.UNPACK_IMAGE_HEIGHT),ds=he.getParameter(U.UNPACK_SKIP_PIXELS),en=he.getParameter(U.UNPACK_SKIP_ROWS),ea=he.getParameter(U.UNPACK_SKIP_IMAGES);he.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),he.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),he.pixelStorei(U.UNPACK_SKIP_ROWS,Ge),he.pixelStorei(U.UNPACK_SKIP_IMAGES,it);let Yi=w.isDataArrayTexture||w.isData3DTexture,fs=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let at=Be.get(w),$t=Be.get(k),Qn=Be.get(at.__renderTarget),St=Be.get($t.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,Qn.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Wt=0;Wt<_e;Wt++)Yi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(w).__webglTexture,H,it+Wt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(k).__webglTexture,de,Lt+Wt)),U.blitFramebuffer(Ne,Ge,Ne+Ee,Ge+fe,Re,je,Re+Ee,je+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Be.has(w)){let at=Be.get(w),$t=Be.get(k);he.bindFramebuffer(U.READ_FRAMEBUFFER,F),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Qn=0;Qn<_e;Qn++)Yi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.__webglTexture,H,it+Qn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,at.__webglTexture,H),fs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.__webglTexture,de,Lt+Qn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$t.__webglTexture,de),H!==0?U.blitFramebuffer(Ne,Ge,Ne+Ee,Ge+fe,Re,je,Re+Ee,je+fe,U.COLOR_BUFFER_BIT,U.NEAREST):fs?U.copyTexSubImage3D(Te,de,Re,je,Lt+Qn,Ne,Ge,Ee,fe):U.copyTexSubImage2D(Te,de,Re,je,Ne,Ge,Ee,fe);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fs?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Te,de,Re,je,Lt,Ee,fe,_e,mt,Qt,_t.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,de,Re,je,Lt,_t.width,_t.height,_e,mt,_t.data):U.texSubImage3D(Te,de,Re,je,Lt,Ee,fe,_e,mt,Qt,_t):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Re,je,Ee,fe,mt,Qt,_t.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Re,je,_t.width,_t.height,mt,_t.data):U.texSubImage2D(U.TEXTURE_2D,de,Re,je,Ee,fe,mt,Qt,_t);he.pixelStorei(U.UNPACK_ROW_LENGTH,hn),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct),he.pixelStorei(U.UNPACK_SKIP_PIXELS,ds),he.pixelStorei(U.UNPACK_SKIP_ROWS,en),he.pixelStorei(U.UNPACK_SKIP_IMAGES,ea),de===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Te),he.unbindTexture()},this.initRenderTarget=function(w){Be.get(w).__webglFramebuffer===void 0&&Xe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xe.setTextureCube(w,0):w.isData3DTexture?Xe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xe.setTexture2DArray(w,0):Xe.setTexture2D(w,0),he.unbindTexture()},this.resetState=function(){X=0,G=0,J=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};se();se();var tt={grass:0,forest:1,sand:2,stone:3,moss:4,cave:5,rock:6},yl=96,Pr=class{constructor(e,t){this.seed=e;this.size=t;this.caves=new oa(this)}seed;size;ruins=new Map;caves;ruinNear(e,t,n){return this.ruinsNear(e,t).some(s=>Math.hypot(s.x-e,s.z-t)<n)}height(e,t){if(this.caves.holds(e))return this.caves.height(e,t);let n=e+.5,s=t+.5,r=this.seed,o=2.8+Vs(r,n/85,s/85,4)*5,a=Gn(.02,.45,Vs(r+1,n/210+50,s/210,3));o+=a*(13+5*kt(r+2,n/50,s/50));let c=o/2,l=Math.floor(c);o=di(o,(l+Gn(.3,.7,c-l))*2,Gn(-.1,.25,kt(r+3,n/60,s/60)));let h=Math.abs(kt(r+4,n/150+17.3,s/150-4.1)+.1*kt(r+5,n/38,s/38));o=di(o,-1.7,1-Gn(.035,.15,h)),o=di(2,o,Gn(9,30,Math.hypot(n,s)));let u=Math.hypot(n,s)/(this.size/2)+.05*kt(r+6,n/70,s/70);return o=di(o,-6,Gn(.82,.97,u)),Math.round(o/.5)*.5}forest(e,t){return this.caves.holds(e)?0:Gn(-.32,.3,Vs(this.seed+20,e/75,t/75,3))*Gn(8,22,Math.hypot(e,t))}ground(e,t,n){let s=n(e,t);if(this.caves.holds(e))return s>=Ki?tt.rock:tt.cave;if(s<=.5)return tt.sand;if(Math.max(Math.abs(n(e+1,t)-s),Math.abs(n(e-1,t)-s),Math.abs(n(e,t+1)-s),Math.abs(n(e,t-1)-s))>=1.5||s>15+2*kt(this.seed+21,e/9,t/9))return tt.stone;let o=this.forest(e,t)+.18*kt(this.seed+22,e/7,t/7);return o>.72?tt.forest:o>.55&&Ke(this.seed+23,e>>1,t>>1)<.5?tt.moss:tt.grass}ruinIn(e,t){let n=e+","+t,s=this.ruins.get(n);return s!==void 0||(s=null,e===0&&t===0?s={x:40,z:34,y:0,id:0}:Ke(this.seed+30,e,t)<.6&&(s={x:(e+.25+.5*Ke(this.seed+31,e,t))*yl,z:(t+.25+.5*Ke(this.seed+32,e,t))*yl,y:0,id:0}),s&&(s.y=this.height(Math.floor(s.x),Math.floor(s.z)),s.id=Math.floor(Ke(this.seed+33,e,t)*1e6),s.y<.5&&(s=null)),this.ruins.set(n,s)),s}ruinsNear(e,t){let n=Math.floor(e/yl),s=Math.floor(t/yl),r=[];for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let c=this.ruinIn(n+o,s+a);c&&r.push(c)}return r}props(e,t,n){if(this.caves.holds(e*32))return this.caves.props(e,t,n);let s=[],r=this.seed,o=e*32,a=t*32,c=this.ruinsNear(o+32/2,a+32/2),l=this.caves.mouthsNear(o+32/2,a+32/2,32),h=(m,g,_)=>c.some(T=>Math.hypot(T.x-m,T.z-g)<_)||l.some(T=>Math.hypot(T.x-m,T.z-g)<4),u=(m,g,_,T,M=1)=>{if(_<o||T<a||_>=o+32||T>=a+32)return;let E=n(Math.floor(_),Math.floor(T));if(E<.25)return;let b=m+e*7919+t*104729;s.push({i:m,cx:e,cz:t,k:g,x:_,y:E,z:T,s:M*(.85+.35*Ke(r+41,b,m)),r:Ke(r+42,b,m)*6.283,v:Ke(r+43,b,m)})},d=10,f=32/d;for(let m=0;m<d;m++)for(let g=0;g<d;g++){let _=e*d+m,T=t*d+g,M=o+(m+.2+.6*Ke(r+50,_,T))*f,E=a+(g+.2+.6*Ke(r+51,_,T))*f;if(Math.hypot(M,E)<8||h(M,E,8))continue;let b=Ke(r+52,_,T),x=Ke(r+53,_,T),v=this.forest(M,E),R=n(Math.floor(M),Math.floor(E)),A=Gn(5,11,R);if(b<.02+.56*v*(1-.55*A)){let L=R/14+kt(r+54,M/60,E/60)*.7;u(m*d+g,L>.5?"pine":x<.28+.4*kt(r+55,M/40,E/40)?"birch":"oak",M,E)}else b>.972-.09*A&&u(m*d+g,x<.2+.18*A?"iron":x<.5?"coal":"rock",M,E)}let p=8,y=32/p;for(let m=0;m<p;m++)for(let g=0;g<p;g++){let _=e*p+m,T=t*p+g,M=o+(m+.1+.8*Ke(r+60,_,T))*y,E=a+(g+.1+.8*Ke(r+61,_,T))*y,b=Ke(r+62,_,T),x=this.forest(M,E),v=b<.07?"berry":b<.07+.09*x?"mushroom":b<.28?"branch":b<.38?"pebble":b<.55-.08*x?"reed":null;v&&!l.some(R=>Math.hypot(R.x-M,R.z-E)<2.5)&&!s.some(R=>bt[R.k].radius&&Math.hypot(R.x-M,R.z-E)<1.1)&&u(100+m*p+g,v,M,E)}for(let m of l)u(220,"cave_mouth",m.x,m.z);for(let m of c){for(let _=0;_<7;_++){let T=_/7*6.283+m.id,M=5.2;Ke(m.id,_,1)<.85&&u(200+_,"pillar",m.x+Math.cos(T)*M,m.z+Math.sin(T)*M,.55+.6*Ke(m.id,_,2))}u(210,"monolith",m.x,m.z),u(211,"cache",m.x+1.9,m.z+1.2)}return s}};var No={carrot:{name:"carrots",grow:600,drops:[["carrot",2,4],["carrot_seed",1,2]]},wheat:{name:"wheat",grow:900,drops:[["wheat",3,5],["wheat_seed",1,2]]},berry:{name:"berries",grow:1200,drops:[["berries",4,7]],again:.5}},Xu=3.4;var qu=(i,e)=>i.crop?Math.max(0,Math.min(1,(e-(i.at??0))/No[i.crop].grow)):0,Yu=(i,e)=>Math.floor(qu(i,e)*3);function V0(i,e,t){for(let n of i.piecesNear(e,t,.01))if(n.t==="soil"&&Math.floor(n.x)===Math.floor(e)&&Math.floor(n.z)===Math.floor(t))return n;return null}function W0(i,e,t,n){let s=Math.floor(t)+.5,r=Math.floor(n)+.5,o=i.chunkAt(s,r),a=i.heightAt(s,r);if(!o||Math.hypot(s-e.x,r-e.z)>Xu||Math.abs(a-e.y)>1.6)return"Too far away";for(let l of i.piecesNear(s,r,2)){let h=Math.abs(l.x-s),u=Math.abs(l.z-r);if(l.t==="soil"&&h<.1&&u<.1)return"Already dug. Plant something here.";if(l.t!=="soil"&&l.t!=="satchel"&&(/^(foundation|stairs)/.test(l.t)?h<1.2&&u<1.2:!/_/.test(l.t)&&Math.hypot(h,u)<.95)&&Math.abs(l.y-a)<2)return"Something is in the way"}let c=o.ground[(Math.floor(r)-o.cz*32)*32+Math.floor(s)-o.cx*32];if(c===tt.sand)return"Nothing grows in sand";if(c===tt.stone||c>=tt.cave)return"Too rocky to dig";for(let l of i.propsNear(s,r,2))if(bt[l.k].radius&&Math.hypot(l.x-s,l.z-r)<bt[l.k].radius+.6)return bt[l.k].name+" in the way";return null}se();var Nb=1.5,kb=12,Ub=-1;function $u(i,e,t,n){let s=Math.hypot(t-e.x,n-e.z),r=i.heightAt(t,n);return e.y<-.25-.3?"Stand on the bank to fish":!i.chunkAt(t,n)||r>=-.25?"Cast into water":s>kb?"Too far to cast":r>Ub||s<Nb?"Too shallow here":null}se();var xn={wood:{name:"Wood",desc:"Sturdy timber. The start of everything.",stack:100},stone:{name:"Stone",desc:"Rough fieldstone.",stack:100},fibre:{name:"Plant fibre",desc:"Twists into decent cord.",stack:100},hide:{name:"Hide",desc:"Warm, tough, slightly smelly.",stack:50},coal:{name:"Coal",desc:"Burns hot enough to melt iron.",stack:50},iron_ore:{name:"Iron ore",desc:"Needs a furnace.",stack:50},iron:{name:"Iron ingot",desc:"Ready for the smith. An anvil works it into fine gear.",stack:50},steel:{name:"Steel ingot",desc:"From a blast furnace. An anvil works it into crude steel gear.",stack:50},berries:{name:"Berries",desc:"Sweet and sharp. Can be planted.",stack:30,food:8,crop:"berry"},mushroom:{name:"Mushroom",desc:"Probably the good kind.",stack:30,food:6},crystal:{name:"Crystal",desc:"Cold, and never quite dark. Makes a lamp that needs no fire.",stack:50},glowcap:{name:"Glowcap",desc:"Grows in caves. Tastes of rain.",stack:30,food:9,heal:3},raw_meat:{name:"Raw meat",desc:"Better cooked.",stack:20,food:6},cooked_meat:{name:"Roast meat",desc:"Smells of woodsmoke.",stack:20,food:32,heal:5},perch:{name:"Perch",desc:"Small and bony. Better cooked.",stack:20,food:5},trout:{name:"Trout",desc:"Rises at dusk, at dawn and in the rain.",stack:20,food:8},pike:{name:"Pike",desc:"A big one, from deep water.",stack:10,food:12},cooked_fish:{name:"Grilled fish",desc:"Crisp skin, a little smoke.",stack:20,food:26,heal:5},stew:{name:"Forest stew",desc:"The best thing out here.",stack:10,food:60,heal:20},bandage:{name:"Bandage",desc:"Restores health.",stack:10,heal:35},arrow:{name:"Arrow",desc:"Ammunition for a bow.",stack:50},torch:{name:"Torch",desc:"Hold it, or wear it in the off hand.",stack:1,slot:"off",light:!0,damage:4,cooldown:.6},hammer:{name:"Builder's hammer",desc:"Hold it to build. Refunds what you take down.",stack:1,tool:"hammer",damage:4,cooldown:.6},hoe:{name:"Hoe",desc:"Click grass to dig soil, then click the soil with seeds.",stack:1,tool:"hoe",damage:5,cooldown:.4},wheat_seed:{name:"Wheat seeds",desc:"Plant in soil dug with a hoe.",stack:50,crop:"wheat"},carrot_seed:{name:"Carrot seeds",desc:"Plant in soil dug with a hoe.",stack:50,crop:"carrot"},wheat:{name:"Wheat",desc:"Three make a loaf.",stack:50},carrot:{name:"Carrot",desc:"Crunchy.",stack:30,food:12},bread:{name:"Bread",desc:"Keeps you going.",stack:20,food:38,heal:5},fish_stew:{name:"Fisher's stew",desc:"River and garden in one bowl.",stack:10,food:65,heal:30},rod:{name:"Fishing rod",desc:"Click deep water to cast, and again when the float goes under.",stack:1,tool:"rod",damage:3,cooldown:.6},stone_axe:{name:"Stone axe",desc:"Fells trees.",stack:1,tool:"axe",power:2,damage:8,cooldown:.6},stone_pick:{name:"Stone pick",desc:"Breaks rock and ore.",stack:1,tool:"pick",power:2,damage:7,cooldown:.6},spear:{name:"Wooden spear",desc:"Keeps teeth at a distance.",stack:1,damage:14,cooldown:.65},bow:{name:"Hunting bow",desc:"Hold right mouse to aim, left to loose.",stack:1,tool:"bow",damage:22,cooldown:.9},iron_axe:{name:"Crude iron axe",desc:"Lumpy, but trees still fall quickly.",stack:1,tool:"axe",power:4,damage:14,cooldown:.55},iron_pick:{name:"Crude iron pick",desc:"A bit bent. Makes short work of stone.",stack:1,tool:"pick",power:4,damage:11,cooldown:.55},iron_sword:{name:"Crude iron sword",desc:"Not quite straight. Sharp enough.",stack:1,damage:26,cooldown:.5},club:{name:"Goblin club",desc:"Crude, heavy, and chewed at one end.",stack:1,damage:18,cooldown:.7},hood:{name:"Hide hood",desc:"Keeps the rain off.",stack:1,slot:"head",armor:.06},tunic:{name:"Hide tunic",desc:"Light protection.",stack:1,slot:"body",armor:.14},iron_helm:{name:"Crude iron helm",desc:"Dented before you even wore it.",stack:1,slot:"head",armor:.14},iron_mail:{name:"Crude iron mail",desc:"Heavy, scratchy, and better than nothing.",stack:1,slot:"body",armor:.28},fine_axe:{name:"Fine iron axe",desc:"Ground sharp, and the head stays on.",stack:1,tool:"axe",power:5,damage:17,cooldown:.52},fine_pick:{name:"Fine iron pick",desc:"Straight, for once.",stack:1,tool:"pick",power:5,damage:13,cooldown:.52},fine_sword:{name:"Fine iron sword",desc:"A plain, honest blade.",stack:1,damage:31,cooldown:.48},fine_helm:{name:"Fine iron helm",desc:"All the dents hammered out.",stack:1,slot:"head",armor:.17},fine_mail:{name:"Fine iron mail",desc:"Heavy and reassuring.",stack:1,slot:"body",armor:.32},steel_axe:{name:"Crude steel axe",desc:"A rough lump of very good metal.",stack:1,tool:"axe",power:6,damage:19,cooldown:.5},steel_pick:{name:"Crude steel pick",desc:"Uneven, but nothing chips it.",stack:1,tool:"pick",power:6,damage:15,cooldown:.5},steel_sword:{name:"Crude steel sword",desc:"Hard to forge well. Harder to break.",stack:1,damage:36,cooldown:.45},steel_helm:{name:"Crude steel helm",desc:"Lopsided. Rings when struck.",stack:1,slot:"head",armor:.19},steel_mail:{name:"Crude steel mail",desc:"Rough plates that turn a blade.",stack:1,slot:"body",armor:.36},shield:{name:"Round shield",desc:"Off-hand protection.",stack:1,slot:"off",armor:.12}};var et=(i,e,t,n,s=i)=>({id:s,out:i,n:e,cost:t,at:n}),X0=[et("stone_axe",1,[["wood",2],["stone",2],["fibre",1]]),et("stone_pick",1,[["wood",2],["stone",3],["fibre",1]]),et("hammer",1,[["wood",3],["stone",1]]),et("torch",1,[["wood",1],["fibre",2]]),et("spear",1,[["wood",4],["stone",1],["fibre",2]]),et("rod",1,[["wood",4],["fibre",6]]),et("hoe",1,[["wood",3],["stone",2],["fibre",1]]),et("bandage",1,[["fibre",4]]),et("cooked_meat",1,[["raw_meat",1]],"campfire"),et("cooked_fish",1,[["perch",1]],"campfire"),et("cooked_fish",2,[["trout",1]],"campfire","cooked_trout"),et("cooked_fish",3,[["pike",1]],"campfire","cooked_pike"),et("bread",1,[["wheat",3]],"campfire"),et("fish_stew",1,[["cooked_fish",1],["carrot",2],["mushroom",1]],"campfire"),et("stew",1,[["raw_meat",1],["mushroom",2],["berries",2]],"campfire"),et("bow",1,[["wood",6],["fibre",6]],"workbench"),et("arrow",6,[["wood",2],["stone",1],["fibre",1]],"workbench"),et("hood",1,[["hide",2],["fibre",2]],"workbench"),et("tunic",1,[["hide",4],["fibre",3]],"workbench"),et("shield",1,[["wood",8],["hide",1]],"workbench"),et("coal",2,[["wood",4]],"furnace"),et("iron",1,[["iron_ore",2],["coal",1]],"furnace"),et("iron_axe",1,[["iron",3],["wood",3]],"workbench"),et("iron_pick",1,[["iron",3],["wood",3]],"workbench"),et("iron_sword",1,[["iron",4],["wood",1],["hide",1]],"workbench"),et("iron_helm",1,[["iron",3],["hide",1]],"workbench"),et("iron_mail",1,[["iron",6],["hide",2]],"workbench"),et("steel",1,[["iron",2],["coal",2]],"blast_furnace"),et("fine_axe",1,[["iron",5],["wood",3]],"anvil"),et("fine_pick",1,[["iron",5],["wood",3]],"anvil"),et("fine_sword",1,[["iron",7],["wood",1],["hide",1]],"anvil"),et("fine_helm",1,[["iron",5],["hide",1]],"anvil"),et("fine_mail",1,[["iron",10],["hide",2]],"anvil"),et("steel_axe",1,[["steel",4],["wood",3]],"anvil"),et("steel_pick",1,[["steel",4],["wood",3]],"anvil"),et("steel_sword",1,[["steel",6],["wood",1],["hide",1]],"anvil"),et("steel_helm",1,[["steel",4],["hide",1]],"anvil"),et("steel_mail",1,[["steel",8],["hide",2]],"anvil")],Hi=(i,e)=>i.reduce((t,n)=>t+(n?.id===e?n.n:0),0),ko=(i,e)=>e.every(([t,n])=>Hi(i,t)>=n);se();var Ku=.28,Zu=.56,Fb=22,Ob=7.2,_l=(i,e,t)=>({x:i,y:e,z:t,vy:0,grounded:!0,stamina:100,winded:!1,fall:0,dodge:0,dx:0,dz:0}),Bb=7,vl=15,q0=20,zb=3.1;function Hb(i,e,t,n,s=Ku){let r=-1/0,o=n+Zu;for(let a=Math.floor(e-s);a<=Math.floor(e+s);a++)for(let c=Math.floor(t-s);c<=Math.floor(t+s);c++){let l=i.h(a,c);l<=o&&l>r&&(r=l)}for(let a of i.piecesNear(e,t,s+.3)){let c=_h(a,e,t);if(c!==null){c<=o&&c>r&&(r=c);continue}for(let l of ui(a))l[4]<=o&&l[4]>r&&e>l[0]-s&&e<l[3]+s&&t>l[2]-s&&t<l[5]+s&&(r=l[4])}return Math.max(r,-.25-.95)}function Ir(i,e,t,n,s=Ku){let r=n+Zu;for(let o=Math.floor(e-s);o<=Math.floor(e+s);o++)for(let a=Math.floor(t-s);a<=Math.floor(t+s);a++)if(i.h(o,a)>r)return!0;for(let o of i.piecesNear(e,t,s+.3)){let a=_h(o,e,t);if(a!==null&&a>r&&o.y<n+1.5)return!0;for(let c of ui(o))if(c[4]>r&&c[1]<n+1.6&&e>c[0]-s&&e<c[3]+s&&t>c[2]-s&&t<c[5]+s)return!0}return!1}var Ju=i=>i.y<-.25-.8;function Uo(i,e,t,n=3.7){let{mx:s,mz:r}=t,o=Math.hypot(s,r);o>1&&(s/=o,r/=o);let a=Ju(e),c=o>.05;if(e.dodge>0)e.dodge--;else if(t.dodge&&c&&e.grounded&&!a&&!e.winded&&e.stamina>=q0){let m=Math.hypot(s,r);e.dodge=Bb+vl,e.dx=s/m,e.dz=r/m,e.stamina-=q0}let l=e.dodge>vl;l&&(s=e.dx,r=e.dz);let h=!l&&t.sprint&&c&&!e.winded&&!t.slow&&!a;e.stamina=Math.min(100,Math.max(0,e.stamina+(l?0:h?-11:16)*Jt)),e.stamina<=0?e.winded=!0:e.stamina>30&&(e.winded=!1);let u=n*(l?zb:a?.55:h?1.6:t.slow?.5:1)*Jt,d=e.x+s*u,f=e.z+r*u;for(let m of i.propsNear(d,f,2)){let g=bt[m.k].radius*m.s;if(!g||e.y>m.y+bt[m.k].occH*m.s)continue;let _=d-m.x,T=f-m.z,M=Math.hypot(_,T),E=g+Ku;if(M<E){let b=M>1e-4?E/M:0;d=m.x+(b?_*b:E),f=m.z+T*b}}Ir(i,e.x,e.z,e.y)||!Ir(i,d,f,e.y)?(e.x=d,e.z=f):Ir(i,d,e.z,e.y)?Ir(i,e.x,f,e.y)||(e.z=f):e.x=d;let y=Hb(i,e.x,e.z,e.y);e.fall=0,e.grounded&&t.jump&&!a&&(e.vy=Ob,e.grounded=!1),e.grounded&&(e.y-y>Zu?(e.grounded=!1,e.vy=0):e.y=y),e.grounded||(e.vy-=Fb*Jt,e.y+=e.vy*Jt,e.y<=y&&e.vy<=0&&(e.fall=y<-.25-.5?0:-e.vy,e.y=y,e.vy=0,e.grounded=!0))}se();se();var ju=new Uint16Array(Ut*ei),Ml=new Ms(ju,ei,Ut,Tr,on);Ml.minFilter=Ml.magFilter=Ht;Ml.wrapT=hr;var ke={uTime:{value:0},uHorizon:{value:Ml},uEye:{value:new D},uFeet:{value:new D},uSight:{value:jt},uSightOn:{value:0},uInk:{value:new Pe(329228)},uCloud:{value:.5},uBand:{value:.17},uWet:{value:0},uWind:{value:1},uCamR:{value:new D(1,0,0)},uCamU:{value:new D(0,1,0)},uPlayerV:{value:new D},uCutY:{value:1e4},uCutFront:{value:0},uCave:{value:0},uToCam:{value:new De(0,1)},uSky:{value:new Pe(8961023)},uAtlas:{value:null}},Qu=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float bayer(vec2 p){ ivec2 q=ivec2(p)&3; int i=q.x+q.y*4;
  int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i])+.5)/16.; }`,Sl=`
uniform sampler2D uHorizon; uniform vec3 uEye; uniform float uSight,uSightOn; uniform vec3 uInk;
float sight(vec3 p){
  if(uSightOn<.5) return 1.;
  vec2 d=p.xz-uEye.xz; float r=length(d);
  if(r<1.1) return 1.;
  float h=texture2D(uHorizon,vec2(r/${jt.toFixed(1)},atan(d.y,d.x)/6.2831853)).r;
  return smoothstep(-.4,.1,p.y-(uEye.y+h*r))*smoothstep(uSight,uSight*.82,r);
}`,Gb={leaf:`{ float s=length(iM[0].xyz); float w=sin(uTime*1.3+wPos4.x*.35+wPos4.z*.3)*.05+sin(uTime*2.9+position.x*4.+wPos4.z)*.03;
    wPos4.xyz+=(uCamR*aCorner.x+uCamU*aCorner.y)*s+vec3(w,w*.3,w*.6)*uWind*smoothstep(.5,4.,position.y); vUv2=aUv; }`,grass:`{ vec3 base=aOff.xyz; float s=aOff.w; vec2 c=aCorner;
    float w=(sin(uTime*1.6+base.x*.5+base.z*.35)+.5*sin(uTime*3.7+base.x*1.7))*.07*uWind;
    vec2 away=base.xz-uFeet.xz; float pd=length(away); vec2 push=pd<.8?normalize(away+.001)*(.8-pd)*.5:vec2(0.);
    wPos4=vec4(base+uCamR*c.x*s+vec3(w+push.x,0.,w*.5+push.y)*c.y+vec3(0.,c.y*s*1.15,0.),1.);
    origin=base; vUv2=vec2((aCorner.x+.5+aKind)/8.,.5+aCorner.y*.5); }`},bl=i=>`if(vVP.z>uPlayerV.z+.7){ float q=length((vVP.xy-uPlayerV.xy)*vec2(1.,.85)); if(bayer(gl_FragCoord.xy)>smoothstep(${i},q)) discard; }`,Vb={leaf:`if(texture2D(uAtlas,vUv2).a<.5) discard; ${bl(".9,2.5")}`,grass:"{ vec4 t=texture2D(uAtlas,vUv2); if(t.a<.5) discard; if(t.r+t.g+t.b<2.9) diffuseColor.rgb=t.rgb; else diffuseColor.rgb*=.86+.3*(vUv2.y-.5)*2.; }",prop:bl(".6,1.7"),struct:`if(vW.y>uCutY) discard; if(!gl_FrontFacing) diffuseColor.rgb*=.3;      // cut walls read as solid
    if(uCutFront>.5){ vec2 q=vW.xz-uFeet.xz; if(dot(q,uToCam)>.3&&vW.y>uFeet.y+.8&&length(q)<16.) discard; }
    else ${bl(".7,1.9")}`,terrain:`if(uCave>.5&&vW.y>uFeet.y+.45){ ${bl(".9,2.4")} }
    { vec2 p=floor(vW.xz*14.)/14.; float n=vnoise(p*.33)+.5*vnoise(p*1.3);
    float tone=n<.55?.9:n<.95?1.:1.09;
    if(vSide.x<.5){ float f=h21(p*14.); diffuseColor.rgb*=tone*(f>.985?1.16:f<.02?.86:1.); }
    else { float along=floor((vW.x+vW.z)*14.)/14.; float lip=.1+.2*vnoise(vec2(along*2.6,3.))+.08*h21(vec2(along,1.));
      if(vSide.y>lip){ float y=floor(vW.y*14.)/14.; float band=vnoise(vec2(along*.9,y*3.2)); float d=vSide.y;
        vec3 rock=mix(vec3(.19,.115,.06),vec3(.21,.2,.2),smoothstep(.5,1.1,d+band*.5+vSide.x-1.));
        rock*=band<.35?.74:band<.7?1.:1.22; if(d<lip+.1) rock*=.6; diffuseColor.rgb=rock; } } }`,water:`{ float depth=vSide.y; vec2 p=floor(vW.xz*10.)/10.; float n=vnoise(p*1.1+vec2(uTime*.32,uTime*.18))+vnoise(p*1.9-vec2(uTime*.27,-uTime*.21));
    vec3 c=mix(vec3(.08,.33,.36),vec3(.02,.09,.18),smoothstep(.1,1.9,depth)); c=mix(c,uSky*.55,.32);
    if(n>1.42) c+=uSky*.3; float shore=depth+.16*sin(uTime*1.1+n*3.); if(shore<.14) c=mix(c,vec3(.75,.88,.86),.75);
    diffuseColor.rgb=c; diffuseColor.a=mix(.62,.93,smoothstep(0.,1.6,depth)); }`},Wb={terrain:"float vis=sight(vW+vec3(0.,.3,0.));",water:"float vis=sight(vW+vec3(0.,.3,0.));",grass:"float vis=sight(vO+vec3(0.,.35,0.)); if(vis<.04) discard;",prop:"vec2 tw=uEye.xz-vO.xz; float vis=sight(vec3(vO.x,vW.y+.3,vO.z)+vec3(tw.x,0.,tw.y)/max(length(tw),1.)*1.1); if(vis<.04) discard;",leaf:"vec2 tw=uEye.xz-vO.xz; float vis=sight(vec3(vO.x,vW.y+.5,vO.z)+vec3(tw.x,0.,tw.y)/max(length(tw),1.)*1.3); if(vis<.04) discard;",struct:"vec2 tw=uEye.xz-vW.xz; float vis=sight(vW+vec3(tw.x,0.,tw.y)/max(length(tw),1.)*.3+vec3(0.,.25,0.)); if(vis<.04) discard;",ent:"float vis=sight(vW+vec3(0.,.8,0.)); if(vis<.3) discard;",self:"float vis=1.;",ghost:"float vis=1.;"};function Y0(i,e){return i.replace("#include <common>",`#include <common>
      uniform float uTime,uWind; uniform vec3 uCamR,uCamU,uFeet; varying vec3 vW,vVP,vO;
      ${e==="leaf"?"attribute vec2 aCorner,aUv; varying vec2 vUv2;":""}
      ${e==="grass"?"attribute vec4 aOff; attribute vec2 aCorner; attribute float aKind; varying vec2 vUv2;":""}
      ${e==="terrain"||e==="water"?"attribute vec2 aSide; varying vec2 vSide;":""}`).replace("#include <project_vertex>",`mat4 iM=modelMatrix;
      #ifdef USE_INSTANCING
        iM=modelMatrix*instanceMatrix;
      #endif
      vec4 wPos4=iM*vec4(transformed,1.); vec3 origin=iM[3].xyz;
      ${Gb[e]??""}
      ${e==="terrain"||e==="water"?"vSide=aSide;":""}
      vW=wPos4.xyz; vO=origin; vec4 mvPosition=viewMatrix*wPos4; vVP=mvPosition.xyz; gl_Position=projectionMatrix*mvPosition;`).replace("#include <worldpos_vertex>","vec4 worldPosition=wPos4;")}function Rt(i,e={}){let t=new po({vertexColors:!0,...e});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,ke),n.vertexShader=Y0(n.vertexShader,i),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime,uCloud,uBand,uWet,uCutY,uCutFront,uCave; uniform vec3 uPlayerV,uFeet,uSky; uniform vec2 uToCam; uniform sampler2D uAtlas;
        varying vec3 vW,vVP,vO; ${i==="leaf"||i==="grass"?"varying vec2 vUv2;":""} ${i==="terrain"||i==="water"?"varying vec2 vSide;":""}
        ${Qu}${Sl}`).replace("#include <color_fragment>",`#include <color_fragment>
        ${Vb[i]??""} ${Wb[i]}`).replace("#include <opaque_fragment>",`{
        vec3 alb=max(diffuseColor.rgb,vec3(.004)), dl=reflectedLight.directDiffuse/alb; float L=max(dl.r,max(dl.g,dl.b));
        float q=uBand, b=(floor(L/q+(bayer(gl_FragCoord.xy)-.5)*.35+.5))*q; dl*=b/max(L,1e-4);
        vec2 cp=floor(vW.xz*4.)/4.; float cl=vnoise(cp*.045+uTime*.022)*.65+vnoise(cp*.11+uTime*.03)*.35;
        dl*=mix(1.,smoothstep(.36,.52,cl)*.65+.35,uCloud);
        outgoingLight=alb*(1.-uWet*.22)*dl+reflectedLight.indirectDiffuse+totalEmissiveRadiance;
        outgoingLight=mix(uInk,outgoingLight,${i==="terrain"||i==="water"?"floor(vis*5.+bayer(gl_FragCoord.xy)*.9)/5.":"vis"}); }
        ${i==="water"?"diffuseColor.a=mix(1.,diffuseColor.a,vis);":""}
        #include <opaque_fragment>
        ${i==="grass"||i==="leaf"?"gl_FragColor.a=0.;":""}`)},t.customProgramCacheKey=()=>"pix-"+i,t}function $0(){let i=new _r;return i.onBeforeCompile=e=>{Object.assign(e.uniforms,ke),e.vertexShader=Y0(e.vertexShader,"leaf"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uAtlas; varying vec2 vUv2;`).replace("#include <map_fragment>","if(texture2D(uAtlas,vUv2).a<.5) discard;")},i.customProgramCacheKey=()=>"pix-leaf-depth",i}function wl(){let e=document.createElement("canvas");e.width=128,e.height=32;let t=e.getContext("2d"),n=(h,u,d)=>{t.fillStyle=d,t.fillRect(h,u,1,1)},s=7,r=()=>(s=s*16807%2147483647)/2147483647,o=(h,u,d,f,p="#fff")=>{for(let y=0;y<d;y++){let m=Math.round(u+f*(y/d)**2);m>=0&&m<16&&(n(h*16+m,15-y,p),y<d*.4&&m+1<16&&n(h*16+m+1,15-y,p))}};for(let h=0;h<3;h++)for(let u=0;u<6;u++)o(h,2+u*2.2,5+r()*(h===2?10:7),(r()-.5)*7);let a=(h,u,d)=>{for(let[f,p]of[[4,8],[11,11]]){o(h,f,p,0,"#4f7d33");let y=15-p;for(let[m,g]of[[0,-1],[0,1],[-1,0],[1,0]])n(h*16+f+m,y+g,u);n(h*16+f,y,d)}};a(3,"#f7f3e4","#f2c14e"),a(4,"#7b8fe8","#e9ecff"),a(5,"#e8705a","#ffd58a"),a(6,"#f0cf52","#b5762a");for(let h=0;h<7;h++)o(7,8,10,(h-3)*3.4);let c=(h,u,d,f,p)=>{for(let y=0;y<u;y++){let m=r()*6.28,g=Math.sqrt(r())*p,_=8+Math.cos(m)*g-d/2,T=8+Math.sin(m)*g*.85-f/2;t.fillStyle="#fff",t.fillRect(h*16+Math.round(_),16+Math.max(0,Math.round(T)),d,f)}};c(0,17,3,2,6),c(1,15,2,3,6),c(2,12,2,2,6);for(let h=0;h<13;h++){let u=1+h*.52;for(let d=-u;d<=u;d++)((d+h*2)%3!==0||h<4)&&n(56+Math.round(d),17+h,"#fff")}let l=new ao(e);return l.magFilter=l.minFilter=pt,l.generateMipmaps=!1,l.colorSpace=dn,l}se();se();se();function Z0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new vt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=K0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let p=K0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function K0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?gn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Xt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);a.setComponent(d+u,p,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Xb=new Float64Array(1),bT=new Int32Array(Xb.buffer);var Ie=class{parts=[];add(e,t,n=0,s=0,r=0,o=0,a=0,c=0){let l=e.index?e.toNonIndexed():e;l.deleteAttribute("uv"),l.applyMatrix4(new ot().compose(new D(n,s,r),new Sn().setFromEuler(new In(o,a,c)),new D(1,1,1))),l.computeVertexNormals();let h=new Pe(t),u=new Float32Array(l.attributes.position.count*3);for(let d=0;d<u.length;d+=3)u[d]=h.r,u[d+1]=h.g,u[d+2]=h.b;return l.setAttribute("color",new Xt(u,3)),this.parts.push(l),this}box(e,t,n,s,r=0,o=0,a=0,c=0,l=0,h=0){return this.add(new qn(e,t,n),s,r,o,a,c,l,h)}cyl(e,t,n,s,r,o=0,a=0,c=0,l=0,h=0,u=0){return this.add(new ts(e,t,n,s),r,o,a,c,l,h,u)}ball(e,t,n=0,s=0,r=0,o=1,a=1,c=1,l=1){let h=new uo(e,l);return h.scale(o,a,c),this.add(h,t,n,s,r)}rough(e,t=1){for(let n of this.parts){let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=a=>{let c=Math.sin(Math.round(s.getX(r)*50)*12.9+Math.round(s.getY(r)*50)*78.2+Math.round(s.getZ(r)*50)*37.7+t*9.1+a)*43758.5;return(c-Math.floor(c)-.5)*2*e};s.setXYZ(r,s.getX(r)+o(1),s.getY(r)+o(2),s.getZ(r)+o(3))}n.computeVertexNormals()}return this}done(){let e=Z0(this.parts,!1);return this.parts=[],e.computeBoundingSphere(),e}},Gi=class{constructor(e,t,n,s=!0,r,o=32){this.scene=e;this.geo=t;this.mat=n;this.shadow=s;this.depth=r;this.mesh=this.make(o)}scene;geo;mat;shadow;depth;mesh;make(e){let t=new so(this.geo,this.mat,e);return t.frustumCulled=!1,t.castShadow=this.shadow,t.receiveShadow=!0,t.count=0,this.depth&&(t.customDepthMaterial=this.depth),this.scene.add(t),t}fill(e,t){e.length>this.mesh.instanceMatrix.count&&(this.scene.remove(this.mesh),this.mesh.dispose(),this.mesh=this.make(Math.ceil(e.length*1.5))),e.forEach((n,s)=>{this.mesh.setMatrixAt(s,n),t&&this.mesh.setColorAt(s,t[s])}),this.mesh.count=e.length,this.mesh.visible=e.length>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}};var En=[10122055,9135936,10911312,8346937],vn=6637612,yn=[10263960,9211531,11119009,8356480],qb=[12886098,11833157,13676128],Yb=[6122364,5398641,6846346];function El(i,e,t){for(let[n,s,r,o]of t)if(e){let a=Math.max(1,Math.round((o-s)/.42)),c=(o-s)/a;for(let l=0;l<a;l++){let h=Math.max(1,Math.round((r-n)/.62)),u=(r-n)/h,d=l%2&&h>1?u/2:0;for(let f=0;f<h+(d?1:0);f++){let p=Math.max(n,n+f*u-d),y=Math.min(r,n+(f+1)*u-d);y-p>.02&&i.box(y-p-.02,c-.02,.26+(f+l)%3*.015,yn[(f*3+l*5)%4],(p+y)/2,s+(l+.5)*c,0)}}}else{let a=Math.max(1,Math.round((r-n)/.25)),c=(r-n)/a;for(let l=0;l<a;l++)i.box(c-.015,o-s,.13+l%2*.02,En[(l*5+Math.round(n*7+20))%4],n+(l+.5)*c,(s+o)/2,0)}}function ed(i){for(let e of[-.94,.94])i.box(.13,2.5,.22,vn,e,2.5/2,0);i.box(2,.14,.22,vn,0,2.5-.07,0).box(2,.12,.22,vn,0,.06,0)}function $b(i,e){let t=new Ie,n=vh(i),s=2.5,r=n?yn:En;switch(un(i)){case"foundation":if(n)for(let o=0;o<3;o++)for(let a=0;a<3;a++)t.box(.65,.2,.65,r[(o*2+a*3)%4],-.667+o*.667,-.1,-.667+a*.667);else for(let o=0;o<7;o++)t.box(.275,.1,2,r[o*3%4],-.857+o*.2857,-.05,0);return t.box(1.98,3.9,1.98,n?7303534:5915177,0,-2.06,0).done();case"floor":if(n)for(let o=0;o<3;o++)for(let a=0;a<3;a++)t.box(.65,.2,.65,r[(o*2+a*3)%4],-.667+o*.667,-.1,-.667+a*.667);else{for(let o=0;o<7;o++)t.box(.275,.08,2,r[o*3%4],-.857+o*.2857,-.04,0);for(let o of[-.7,.7])t.box(2,.12,.14,vn,0,-.14,o)}return t.done();case"wall":return El(t,n,[[-1,0,1,s]]),n||ed(t),t.done();case"window":return El(t,n,[[-1,0,1,1.05],[-1,1.05,-.45,1.95],[.45,1.05,1,1.95],[-1,1.95,1,s]]),n||ed(t),t.box(1.02,.09,.3,vn,0,1.06,0).box(1.02,.09,.3,vn,0,1.94,0).box(.06,.85,.08,vn,0,1.5,0).done();case"doorway":El(t,n,[[-1,0,-.55,s],[.55,0,1,s],[-.55,2.05,.55,s]]),n||ed(t),t.box(.1,2.1,.3,vn,-.55,1.05,0).box(.1,2.1,.3,vn,.55,1.05,0).box(1.2,.1,.3,vn,0,2.08,0);{let a=e?-1.45:0,c=Math.cos(a),l=Math.sin(a);for(let h=0;h<4;h++){let u=.125+h*.25;t.box(.24,2,.08,En[(h*3+1)%4],-.5+c*u,1.02,-l*u,0,a,0)}for(let h of[.45,1.6])t.box(.96,.1,.12,4869973,-.5+c*.5,h,-l*.5,0,a,0);t.box(.08,.1,.16,14266970,-.5+c*.88,1.02,-l*.88,0,a,0)}return t.done();case"fence":if(n){El(t,!0,[[-1,0,1,.62]]);for(let o of[-.72,.28])t.box(.55,.38,.3,yn[1],o,.81,0)}else{for(let o of[-.92,0,.92])t.box(.13,1,.13,vn,o,.5,0);for(let o of[.4,.8])t.box(2,.12,.08,En[0],0,o,0)}return t.done();case"stairs":for(let o=0;o<8;o++)t.box(1.9,n?s*(o+1)/8:.1,.27,r[o*3%4],0,n?s*(o+1)/16:s*(o+1)/8-.05,.875-o*.25);if(!n)for(let o of[-.9,.9])t.box(.1,.24,3.15,vn,o,s/2-.08,0,Math.atan2(s,2),0,0);return t.done();case"roof":{let o=Math.atan2(1.25,2),a=n?Yb:qb;t.box(2.02,.1,2.36,vn,0,.6,0,o,0,0);for(let c=0;c<6;c++)for(let l=0;l<4;l++){let h=-.95+c*.4;t.box(.5,.09,.42,a[(c*2+l)%3],-.75+l*.5,.68+h*.625,-h,o+.09,0,0)}return t.done()}case"pillar":if(n)for(let o=0;o<6;o++)t.box(.42-o%2*.03,s/6,.42-o%2*.03,yn[o%4],0,(o+.5)*s/6,0);else t.box(.26,s,.26,vn,0,s/2,0).box(.36,.16,.36,En[0],0,.08,0).box(.36,.16,.36,En[0],0,s-.08,0);return t.done();case"campfire":for(let o=0;o<8;o++){let a=o*.785;t.ball(.13,yn[o%4],Math.cos(a)*.42,.07,Math.sin(a)*.42,1,.8,1,0)}for(let o=0;o<4;o++)t.cyl(.05,.06,.6,5,o%2?4863268:6966320,Math.cos(o*1.57)*.12,.2,Math.sin(o*1.57)*.12,Math.sin(o*1.57)*.7,0,Math.cos(o*1.57)*.7);return t.done();case"workbench":t.box(1.3,.12,.7,En[2],0,.82,0);for(let o of[-.52,.52])for(let a of[-.25,.25])t.box(.12,.78,.12,vn,o,.39,a);return t.box(1.1,.06,.5,En[1],0,.28,0).box(.36,.05,.12,12107460,.3,.91,.1,0,.5,0).box(.06,.06,.4,8084540,-.3,.91,0,0,.4,0).box(.18,.12,.1,7699845,-.2,.94,.17,0,.4,0).done();case"anvil":return t.cyl(.34,.38,.42,9,En[2],0,.21,0).cyl(.35,.35,.05,9,4869973,0,.32,0).box(.4,.1,.3,4869456,0,.47,0).box(.22,.14,.18,5527643,0,.58,0).box(.56,.17,.3,6251623,.04,.73,0).box(.54,.02,.27,10857648,.04,.825,0).cyl(.03,.11,.3,6,6251623,-.38,.75,0,0,0,1.57).box(.1,.1,.24,8225151,.14,.89,.02,0,.5).box(.05,.05,.4,8084540,0,.87,-.02,0,1.9).done();case"furnace":return t.box(1.15,.5,1.05,yn[1],0,.25,0).box(1.02,.5,.95,yn[0],0,.75,0).box(.8,.35,.75,yn[3],0,1.15,0).box(.45,.5,.45,yn[2],0,1.5,0).box(.5,.42,.1,1774615,0,.42,.5),t.rough(.025).box(.4,.2,.06,16747056,0,.32,.54).done();case"blast_furnace":{t.box(1.4,.35,1.3,yn[1],0,.175,0).box(1.22,.6,1.12,yn[2],0,.62,0).box(1.02,.55,.94,yn[1],0,1.18,0).box(.84,.5,.78,yn[2],0,1.69,0);for(let[o,a,c,l]of[[0,.3,.8,.16],[0,-.3,.8,.16],[.32,0,.16,.5],[-.32,0,.16,.5]])t.box(c,.36,l,yn[1],o,2.1,a);return t.box(.62,.62,.12,1774615,0,.5,.55).rough(.025),t.box(1.08,.08,1,4869973,0,.95,0).box(.9,.07,.84,4869973,0,1.47,0).box(.1,.72,.1,6054504,-.35,.52,.6).box(.1,.72,.1,6054504,.35,.52,.6).box(.8,.1,.1,6054504,0,.87,.6),t.box(.52,.3,.06,16747056,0,.34,.6).box(.3,.14,.07,16765040,0,.27,.605).box(.48,.05,.36,16742948,0,2.02,0),t.box(.2,.08,.5,En[1],.76,.62,0,0,0,.25).box(.16,.2,.42,5913386,.74,.5,0).box(.2,.08,.5,En[1],.74,.38,0).done()}case"chest":return t.box(.85,.42,.55,En[0],0,.21,0).box(.9,.2,.6,En[1],0,.53,0).box(.1,.66,.62,4869973,-.28,.32,0).box(.1,.66,.62,4869973,.28,.32,0).box(.14,.16,.06,14266970,0,.42,.31).done();case"bed":return t.box(.8,.12,1.8,9071436,0,.07,0).box(.74,.1,1.25,6126234,0,.16,.24).box(.6,.14,.32,15129796,0,.19,-.68).done();case"lamp":return t.cyl(.05,.07,1.5,6,6637612,0,.75,0).cyl(.13,.08,.2,7,4869973,0,1.52,0).done();case"crystal_lamp":return t.cyl(.2,.26,.1,8,4869973,0,.05,0).cyl(.06,.09,.4,6,6054504,0,.28,0).cyl(.2,.1,.12,8,4869973,0,.52,0).done();case"soil":t.box(.98,.1,.98,5913896,0,.01,0);for(let o of[-.32,0,.32])t.box(.2,.08,.94,7294515,o,.07,0);return t.rough(.012).done();default:return t.ball(.26,10254926,0,.2,0,1,.85,.9).box(.12,.16,.12,8348224,0,.42,0).box(.2,.05,.2,13742202,0,.38,0).done()}}function Kb(i,e){let t=new Ie,n=[8368202,6986818,5934923],s=(o,a)=>Math.sin(o*12.9+a*78.2)*43758.5%1*.06;if(i==="berry"){let o=[.12,.22,.32,.36][e];if(t.ball(o,n[1],0,.08+o*.8,0,1.1,.9,1.1).ball(o*.7,n[0],o*.5,.1+o,o*.3).ball(o*.6,n[2],-o*.5,.1+o*.9,-o*.4),e===3)for(let a=0;a<9;a++){let c=a*2.4;t.box(.08,.08,.08,a%2?14168650:15223390,Math.cos(c)*.36,.22+a%4*.11,Math.sin(c)*.36)}return t.done()}let r=0;for(let o of[-.32,0,.32])for(let a of i==="wheat"?[-.36,-.12,.12,.36]:[-.3,0,.3]){r++;let c=o+s(r,1),l=a+s(r,2),h=s(r,3)*2;if(i==="wheat"){let u=[.14,.36,.62,.7][e],d=e===3?14266442:e===2?11120714:n[r%3];t.box(.045,u,.045,d,c,.1+u/2,l,h,0,h).box(.045,u*.8,.045,d,c+.07,.1+u*.4,l+.05,-h,0,-.12),e>=2&&t.box(.09,.2,.09,e===3?15780962:12566618,c,.14+u,l,h,0,h).box(.08,.17,.08,e===3?14858574:11711826,c+.11,.1+u*.85,l+.05,0,0,-.12)}else{let u=[.1,.18,.28,.34][e];for(let d of[0,1,2])t.box(.045,u,.045,n[(r+d)%3],c+Math.cos(d*2.1)*u*.25,.1+u/2,l+Math.sin(d*2.1)*u*.25,Math.sin(d*2.1)*.45,0,-Math.cos(d*2.1)*.45);e===3&&t.cyl(.075,.06,.12,6,15237423,c,.13,l)}}return t.done()}function J0(i,e){let t=new Ie,n=i?yn:En;for(let s=0;s<8;s++){let r=1.25*(s+.5)/8;t.box(i?.24:.13,r,.24,n[s*3%4],e?-.98:.98,r/2,.875-s*.25)}return t.done()}var Zb=()=>new Ie().cyl(.02,.12,.2,5,14219263,0,1.08,0).cyl(.12,.13,.42,5,8376565,0,.78,0).cyl(.02,.07,.4,5,11068671,.12,.74,.05,0,0,-.3).cyl(.02,.07,.36,5,11068671,-.11,.72,.06,.1,0,.32).done(),j0=new Map;function td(i,e=!1){let t=i+(e?"!":""),n=j0.get(t);return n||j0.set(t,n=$b(i,e)),n}function nd(i,e=new ot){let t=gt[i.t];return t.cls==="edge"?(e.makeRotationY(i.r===0?0:Math.PI/2),e.setPosition(i.r===0?i.x:i.x-1,i.y,i.r===0?i.z-1:i.z)):(e.makeRotationY(t.grid?-i.r*Math.PI/2:i.r),e.setPosition(i.x,i.y,i.z)),e}var Tl=class{constructor(e,t){this.scene=e;this.w=t}scene;w;pools=new Map;dirty=!0;mat=Rt("struct",{side:Yn,shadowSide:Mi});lit=Rt("struct",{emissive:4169680,emissiveIntensity:.9});fires=[];crops=[];grow(e){this.clock=e,this.crops.some(t=>Yu(t.p,e)!==t.s)&&(this.dirty=!0)}clock=0;pool(e,t){let n=this.pools.get(e);return n||this.pools.set(e,n=new Gi(this.scene,t(),e==="lamp-glow"?this.lit:this.mat,e!=="lamp-glow")),n}update(){if(!this.dirty)return;this.dirty=!1,this.fires=[],this.crops=[];let e=new Map,t=new Map,n=(r,o,a)=>{let c=e.get(r);c||(e.set(r,c=[]),t.set(r,a)),c.push(o)},s=new Set;for(let r of this.w.chunks.values())for(let o of r.pieces.values())un(o.t)==="roof"&&s.add([o.x,o.y,o.z,o.r].join());for(let r of this.w.chunks.values())for(let o of r.pieces.values()){let a=nd(o);if(n(o.t+(o.open?"!":""),a,()=>td(o.t,o.open)),o.crop){let c=o.crop,l=Yu(o,this.clock);this.crops.push({p:o,s:l}),n(`crop-${c}-${l}`,a,()=>Kb(c,l))}if(o.t==="crystal_lamp"&&n("lamp-glow",a,Zb),gt[o.t].light&&this.fires.push(o),un(o.t)==="roof"){let[c,l]=[[1,0],[0,1],[-1,0],[0,-1]][o.r],h=vh(o.t);s.has([o.x-c*2,o.y,o.z-l*2,o.r].join())||n("gl"+h,a,()=>J0(h,!0)),s.has([o.x+c*2,o.y,o.z+l*2,o.r].join())||n("gr"+h,a,()=>J0(h,!1))}}for(let[r,o]of e)this.pool(r,t.get(r)).fill(o);for(let[r,o]of this.pools)e.has(r)||o.fill([])}};se();var Ot="#8f6a42",dt="#6b4c2e",Nn="#a2a5a1",sd="#c9d4de",Jb="#8e9ba8",as="#a87f50",id="#7f5c38",jb="#c4a052",Wi="#747572",Vi="#575755",Ls="#8f5a3c",Ds="#9aa1a6",Ns="#c3cacf",Ti="#9fb9d3",ci="#6b84a0",Lr="#dcecfa",Al=(i,e,t,n,s=5)=>i.d(7,8,s,e,n).d(7,9.5,s-1,t,n-1.8).l(12,8,14,5,e,2).l(12,8,14,11,e,2).r(7-s+2,7,1,1,"#1c1618"),Qb={wood:i=>i.l(3,11,12,6,Ot,3).l(3,8,12,11,dt,3).d(12,6,1.6,"#d9b27c").d(12,11,1.6,"#d9b27c"),stone:i=>i.d(7,9,4.5,Nn,3.6).d(11,11,2.6,"#858985").r(5,7,3,1,"#c5c8c3"),fibre:i=>i.l(5,13,3,4,"#9aa84f").l(7,13,7,2,"#b9bd62").l(9,13,11,3,"#9aa84f").l(8,13,13,6,"#c9c870").r(5,9,6,2,id),hide:i=>i.d(8,8,4.6,as,5).r(3,4,2,2,as).r(11,4,2,2,as).r(3,11,2,2,as).r(11,11,2,2,as).d(8,8,2,"#c49a68"),coal:i=>i.d(7,9,4,"#34343d").d(11,11,2.4,"#26262e").r(5,7,2,1,"#6b6b7a").r(8,9,1,1,"#6b6b7a"),iron_ore:i=>i.d(8,9,4.8,"#7a7574",4).r(5,7,2,2,"#d98a55").r(9,9,2,2,"#d98a55").r(8,5,1,1,"#eeb68a").r(6,11,2,1,"#d98a55"),iron:i=>i.r(3,8,10,4,"#6f767b").r(4,6,8,3,Ds).r(5,6,5,1,Ns),berries:i=>i.d(6,10,2.4,"#d8324a").d(10,9,2.4,"#c2264a").d(8,12,2,"#e84a5e").l(8,7,9,3,"#5a8f4b").r(9,3,3,2,"#6ea043"),mushroom:i=>i.r(6,8,4,5,"#eee3cf").d(8,6,4.8,"#c9583f",3).r(5,5,2,1,"#f3d9c7").r(9,4,2,1,"#f3d9c7"),raw_meat:i=>i.d(7,8,4.2,"#cf5f5b",3.6).d(6,8,1.6,"#eda39a").l(10,10,13,13,"#f1e8d6",2),cooked_meat:i=>i.d(7,8,4.2,"#8f5532",3.6).r(4,6,4,1,"#c98a55").l(10,10,13,13,"#f1e8d6",2),stew:i=>i.d(8,9,5,"#6b4c2e",3.6).d(8,7,4.4,"#c9783d",1.6).r(6,6,2,1,"#d8324a").r(9,7,2,1,"#6ea043").l(6,3,7,1,"#dfe6ea").l(9,4,10,2,"#dfe6ea"),bandage:i=>i.d(7,8,4,"#efe7d3").d(7,8,1.4,"#cbbd9d").r(9,10,5,3,"#efe7d3").r(10,11,2,1,"#d8324a"),arrow:i=>i.l(3,13,11,5,Ot,1).l(11,5,13,3,sd,2).l(3,11,4,13,"#f0ead8").l(2,12,5,13,"#d8324a"),torch:i=>i.l(6,14,8,7,Ot,2).d(9,5,2.6,"#f08a2c").d(9,4,1.3,"#ffe08a").r(9,1,1,2,"#f0b23c"),hammer:i=>i.l(4,13,9,7,Ot,2).l(7,3,13,8,"#7d817f",4).l(8,3,12,6,"#a9ada9",1),stone_axe:i=>i.l(4,14,10,4,Ot,2).d(11,5,2.8,Nn).r(12,4,2,4,"#c5c8c3"),stone_pick:i=>i.l(4,14,10,5,Ot,2).l(5,3,9,3,Nn,2).l(9,3,13,8,Nn,2),spear:i=>i.l(2,14,11,5,Ot,1).l(3,14,11,6,dt,1).l(11,5,13,2,Nn,2),bow:i=>i.l(5,2,11,5,Ot,2).l(11,5,11,10,Ot,2).l(11,10,5,14,Ot,2).l(5,2,5,14,"#efe7d3",1),iron_axe:i=>i.l(4,14,10,4,dt,2).d(11,5,2.9,Wi).r(13,3,1,4,"#8b8c88").r(10,4,1,2,Ls).r(12,7,1,1,Vi),iron_pick:i=>i.l(4,14,10,5,dt,2).l(5,4,9,3,Wi,2).l(9,3,13,8,Wi,2).r(5,4,1,1,Ls).r(12,6,1,1,Ls).r(9,4,1,1,Vi),iron_sword:i=>i.l(5,11,9,7,Wi,2).l(9,6,13,3,Wi,2).r(8,7,1,1,"#8b8c88").r(11,4,1,1,"#8b8c88").r(9,7,1,1,Ls).r(12,4,1,1,Vi).l(4,9,7,12,Vi,1).l(2,14,4,12,dt,2),steel:i=>i.r(3,8,10,4,ci).r(4,6,8,3,Ti).r(5,6,5,1,Lr).r(3,11,10,1,"#4f6680"),fine_axe:i=>i.l(4,14,10,4,dt,2).d(11,5,3,Ds).r(13,3,1,5,Ns),fine_pick:i=>i.l(4,14,10,5,dt,2).l(4,3,9,3,Ds,2).l(9,3,13,9,Ds,2).r(4,3,4,1,Ns),fine_sword:i=>i.l(5,11,13,3,Ds,2).l(6,10,13,3,Ns,1).l(3,9,7,13,"#6f767b",1).l(2,14,4,12,dt,2),fine_helm:i=>i.d(8,7,5,Ds,5).r(3,8,10,4,"#6f767b").r(5,8,2,2,"#2a2a33").r(9,8,2,2,"#2a2a33").r(7,3,2,9,Ns),fine_mail:i=>i.r(5,3,6,11,Ds).r(2,3,3,4,Ns).r(11,3,3,4,Ns).r(6,6,4,1,"#6f767b").r(6,8,4,1,"#6f767b").r(6,10,4,1,"#6f767b").r(5,12,6,1,dt),steel_axe:i=>i.l(4,14,10,4,dt,2).d(11,5,3.4,Ti).r(13,2,2,5,Lr).r(10,5,1,2,ci).r(12,8,1,1,ci),steel_pick:i=>i.l(4,14,10,5,dt,2).l(4,4,9,3,Ti,3).l(9,3,13,9,Ti,2).r(4,3,3,1,Lr).r(9,5,1,1,ci).r(12,7,1,1,ci),steel_sword:i=>i.l(5,11,9,7,Ti,3).l(9,7,13,3,Ti,2).l(7,9,13,3,Lr,1).r(9,8,1,1,ci).l(3,9,7,13,ci,2).l(2,14,4,12,dt,2),steel_helm:i=>i.d(8,7,5,Ti,4.8).r(2,9,12,2,ci).r(5,9,2,2,"#2a2a33").r(9,9,2,2,"#2a2a33").r(7,4,2,8,Lr).r(11,11,2,2,Ti).r(5,5,1,1,ci),steel_mail:i=>i.r(5,3,6,11,"#4e3a2b").r(2,3,3,4,Ti).r(11,4,3,3,ci).r(5,4,6,4,Ti).r(6,9,5,2,ci).r(7,4,1,6,Lr).r(5,12,6,1,dt),club:i=>i.l(3,14,8,8,dt,2).l(8,8,12,4,Ot,5).r(9,3,1,1,Nn).r(13,5,1,1,Nn).r(11,8,1,1,Nn),rod:i=>i.l(2,14,12,3,Ot,1).l(2,13,6,9,dt,2).l(12,3,13,9,"#efe7d3",1).d(13,11,1.2,"#d8324a").d(5,11,1,Jb),hoe:i=>i.l(4,14,11,4,Ot,2).l(6,3,11,3,Nn,2).r(5,3,2,4,"#c5c8c3"),wheat_seed:i=>i.d(5,9,1.4,"#d9b75a",2).d(9,7,1.4,"#c49a3e",2).d(11,11,1.4,"#d9b75a",2).d(7,12,1.2,"#c49a3e",1.6),carrot_seed:i=>i.d(5,8,1.3,"#8a6a3c").d(9,6,1.3,"#a58049").d(11,10,1.3,"#8a6a3c").d(7,12,1.3,"#a58049"),wheat:i=>i.l(7,14,4,5,"#c49a3e").l(8,14,8,4,"#d9b75a").l(9,14,12,5,"#c49a3e").d(4,4,1.4,"#e8c96a",2.4).d(8,3,1.4,"#e8c96a",2.4).d(12,4,1.4,"#e8c96a",2.4).r(6,10,5,1,dt),carrot:i=>i.l(4,13,10,6,"#e07b2c",3).l(3,14,4,13,"#e07b2c").r(8,8,2,1,"#f5a45a").l(10,5,12,1,"#5a8f4b",2).l(11,5,14,4,"#6ea043",2),bread:i=>i.d(8,9,5.6,"#b9763a",3.6).d(8,8,4.6,"#d99a5a",2.4).l(5,7,6,9,"#8f5532").l(8,6,9,9,"#8f5532").l(11,7,12,9,"#8f5532"),fish_stew:i=>i.d(8,9,5,"#6b4c2e",3.6).d(8,7,4.4,"#d9b27c",1.6).r(5,6,3,1,"#8e9ba8").r(9,7,2,1,"#e07b2c").r(10,6,1,1,"#6ea043").l(6,3,7,1,"#dfe6ea").l(9,4,10,2,"#dfe6ea"),perch:i=>Al(i,"#8a9a4e","#d8a04a",3),trout:i=>Al(i,"#a98f86","#e08a7a",3.4).r(6,7,1,1,"#5a4a4a").r(9,6,1,1,"#5a4a4a"),pike:i=>Al(i,"#5f7d55","#c9cf9a",2.8,6).r(5,7,1,1,"#c9cf9a").r(8,6,1,1,"#c9cf9a").r(10,7,1,1,"#c9cf9a"),cooked_fish:i=>Al(i,"#a8673a","#d99a5a",3.2).l(6,6,7,10,"#6b3d22").l(9,6,10,9,"#6b3d22"),crystal:i=>i.l(8,13,8,3,"#7fd0f5",3).l(5,13,3,7,"#4f9fd0",2).l(11,13,13,6,"#4f9fd0",2).r(8,3,1,8,"#e2f8ff"),glowcap:i=>i.r(5,9,2,5,"#cfe0d6").r(10,10,2,4,"#cfe0d6").d(6,7,4,"#3fc9a0",2.6).d(11,9,2.6,"#2fa88a",1.8).r(5,6,2,1,"#c8ffe6").r(10,8,1,1,"#c8ffe6"),hood:i=>i.d(8,8,5,as,5.4).d(8,10,3,"#3a2a20",3.4),tunic:i=>i.r(5,3,6,11,as).r(2,4,3,5,id).r(11,4,3,5,id).r(5,9,6,1,dt).r(6,3,4,1,"#e6dcc4"),iron_helm:i=>i.d(8,8,5,Wi,4.6).r(2,10,12,2,Vi).r(3,12,9,1,Vi).r(9,6,3,3,"#8b8c88").r(5,5,2,1,Ls).r(4,8,1,2,Ls),iron_mail:i=>i.r(5,3,6,11,"#6b4f38").r(2,3,3,4,Vi).r(11,4,3,3,"#5a3f2b").r(5,5,3,3,Wi).r(8,4,3,3,"#8b8c88").r(6,9,4,2,Vi).r(5,7,1,1,Ls).r(5,12,6,1,dt),shield:i=>i.d(8,8,5.6,Ot).d(8,8,4.4,"#a87f50").d(8,8,1.7,sd).r(7,3,1,3,dt).r(7,11,1,3,dt)},rd={foundation:(i,e,t)=>i.r(2,7,12,3,e).r(2,10,12,4,t).r(6,7,1,3,t).r(10,7,1,3,t),floor:(i,e,t)=>i.r(2,7,12,3,e).r(6,7,1,3,t).r(10,7,1,3,t),wall:(i,e,t)=>i.r(3,2,10,12,e).r(6,3,1,10,t).r(9,3,1,10,t).r(3,2,10,1,t),window:(i,e,t)=>i.r(3,2,10,12,e).r(5,5,6,5,"#7fc3e8").r(8,5,1,5,t).r(3,2,10,1,t),doorway:(i,e,t)=>i.r(3,2,10,12,e).r(5,5,6,9,dt).r(9,9,1,1,"#d9b25a").r(3,2,10,1,t),fence:(i,e,t)=>i.r(2,7,12,2,e).r(2,11,12,1,e).r(3,5,2,9,t).r(11,5,2,9,t),stairs:(i,e,t)=>{for(let n=0;n<4;n++)i.r(2+n*3,11-n*3,12-n*3,3,n%2?t:e)},roof:(i,e)=>{let t=e===Ot?jb:"#5d6b7c";for(let n=0;n<6;n++)i.r(7-n,3+n*2,2+n*2,2,n%2?t:e===Ot?"#a8863c":"#4c5868")},pillar:(i,e,t)=>i.r(6,2,4,12,e).r(5,2,6,2,t).r(5,12,6,2,t),campfire:i=>i.l(4,13,12,11,Ot,2).l(4,11,12,13,dt,2).d(8,8,2.8,"#f08a2c",3.6).d(8,9,1.4,"#ffe08a",2),workbench:i=>i.r(2,6,12,2,Ot).r(3,8,2,6,dt).r(11,8,2,6,dt).l(5,5,9,3,sd),furnace:i=>i.r(3,5,10,9,Nn).r(6,2,4,3,"#7f8280").r(6,9,4,4,"#241a1c").r(7,11,2,2,"#ff8a30"),blast_furnace:i=>i.r(2,9,12,6,Nn).r(3,5,10,4,"#7f8280").r(4,2,8,3,Nn).r(5,1,6,1,"#ff8a30").r(3,8,10,1,"#4a4f55").r(4,4,8,1,"#4a4f55").r(5,10,6,5,"#241a1c").r(6,12,4,3,"#ff8a30").r(7,13,2,2,"#ffd070"),anvil:i=>i.r(4,11,8,3,dt).r(6,8,4,3,Vi).r(4,5,9,3,Wi).r(1,5,3,2,Wi).r(4,5,9,1,"#a9adac"),chest:i=>i.r(2,5,12,8,Ot).r(2,8,12,1,dt).r(7,7,2,3,"#d9b25a").r(4,5,1,8,"#4a4f55").r(11,5,1,8,"#4a4f55"),crystal_lamp:i=>i.r(5,12,6,2,"#4a4f55").r(7,10,2,2,"#4a4f55").l(8,10,8,3,"#7fd0f5",3).l(5,9,5,6,"#4f9fd0",2).r(8,3,1,6,"#e2f8ff"),soil:i=>i.r(2,6,12,8,"#6b4a30").r(2,8,12,1,"#4e3524").r(2,11,12,1,"#4e3524"),bed:i=>i.r(2,8,12,5,"#5d7a9a").r(2,7,4,4,"#e6dcc4").r(2,13,12,1,dt),lamp:i=>i.r(7,7,2,7,dt).r(6,6,4,2,"#4a4f55").d(8,4,2,"#f08a2c").d(8,4,1,"#ffe08a"),satchel:i=>i.d(8,10,4.4,as)};function Cl(i){let e=document.createElement("canvas");e.width=e.height=16;let t=e.getContext("2d"),n={r(a,c,l,h,u){return t.fillStyle=u,t.fillRect(a,c,l,h),n},d(a,c,l,h,u=l){t.fillStyle=h;for(let d=0;d<16;d++)for(let f=0;f<16;f++)((f-a)/(l+.2))**2+((d-c)/(u+.2))**2<=1&&t.fillRect(f,d,1,1);return n},l(a,c,l,h,u,d=1){t.fillStyle=u;let f=Math.max(Math.abs(l-a),Math.abs(h-c));for(let p=0;p<=f;p++)t.fillRect(Math.round(a+(l-a)*p/f)-(d>>1),Math.round(c+(h-c)*p/f)-(d>>1),d,d);return n}};i(n);let s=t.getImageData(0,0,16,16),r=s.data.slice(),o=(a,c)=>a>=0&&c>=0&&a<16&&c<16&&r[(c*16+a)*4+3]>0;for(let a=0;a<16;a++)for(let c=0;c<16;c++){let l=(a*16+c)*4;if(o(c,a)){let h=!o(c,a+1)||!o(c+1,a)?.76:!o(c,a-1)||!o(c-1,a)?1.16:1;for(let u=0;u<3;u++)s.data[l+u]=Math.min(255,r[l+u]*h)}else(o(c-1,a)||o(c+1,a)||o(c,a-1)||o(c,a+1))&&s.data.set([28,20,26,255],l)}return t.putImageData(s,0,0),e.toDataURL()}var li={};for(let[i,e]of Object.entries(Qb))li[i]=Cl(e);for(let i of ps)li[i+"_wood"]=Cl(e=>rd[i](e,Ot,dt)),li[i+"_stone"]=Cl(e=>rd[i](e,Nn,"#7a7e7b"));for(let i of[...sa,"satchel","soil"])li[i]=Cl(e=>rd[i](e,Ot,dt));se();var Ce=i=>document.getElementById(i);function ae(i,e={},...t){let n=Object.assign(document.createElement(i),e);return n.append(...t),n}var Ai=document.body.classList.contains("solo"),Q0=i=>{Ai=i,document.body.classList.toggle("solo",i)},kn={code:"",link:"",state:""},Tn={sfx:.8,music:.6,amb:.7,voice:1,openMic:!1,tilt:!0,minimap:!0,...JSON.parse(Me.getItem("settings")??"{}")},Rl=class{constructor(e,t,n,s,r){this.send=e;this.stations=t;this.sound=n;this.changed=s;this.micToggle=r;addEventListener("pointermove",o=>{this.drag&&(this.drag.ghost.style.left=o.clientX-20+"px",this.drag.ghost.style.top=o.clientY-20+"px"),this.tip(o)}),addEventListener("pointerup",o=>this.dropAt(o)),Ce("rise").onclick=()=>e({t:"respawn"})}send;stations;sound;changed;micToggle;inv=[];eq={head:null,body:null,off:null};sel=0;box=null;people=new Map;reports=[];drag=null;get open(){return!Ce("pack").hidden||!Ce("menu").hidden||!Ce("people").hidden||!Ce("map").hidden}get packOpen(){return!Ce("pack").hidden}closeAll(){this.box&&this.send({t:"close"}),this.box=null;for(let e of["pack","menu","people","map"])Ce(e).hidden=!0;Ce("tip").hidden=!0}toggle(e){let t=Ce(e).hidden;this.closeAll(),t&&(Ce(e).hidden=!1,this.sound("ui"),e==="pack"?this.pack():e==="menu"?this.menu():e==="people"&&this.folk())}slot(e,t,n,s){let r=ae("button",{className:"slot"+(e==="inv"&&t===this.sel?" sel":""),type:"button"});return r.dataset.c=e,r.dataset.i=String(t),r.setAttribute("aria-label",n?`${xn[n.id].name}, ${n.n}`:"Empty slot"),s&&r.append(ae("em",{textContent:s})),n&&(r.dataset.item=n.id,r.append(ae("img",{src:li[n.id],alt:"",draggable:!1})),n.n>1&&r.append(ae("span",{textContent:String(n.n)}))),r.onpointerdown=o=>{if(n){if(o.preventDefault(),o.shiftKey){this.send({t:"quick",a:e,i:t});return}r.classList.add("lift"),this.drag={c:e,i:t,half:o.button===2,x:o.clientX,y:o.clientY,ghost:ae("img",{id:"ghost",src:li[n.id],alt:""})},this.drag.ghost.style.left=o.clientX-20+"px",this.drag.ghost.style.top=o.clientY-20+"px",document.body.append(this.drag.ghost)}},r.oncontextmenu=o=>o.preventDefault(),r}slotsOf(e){return e==="inv"?this.inv:e==="box"?this.box?.slots??[]:yh.map(t=>this.eq[t])}dropAt(e){let t=this.drag;if(!t)return;this.drag=null,t.ghost.remove(),document.querySelector(".lift")?.classList.remove("lift");let n=this.slotsOf(t.c)[t.i],s=e.target.closest?.(".slot[data-c]");if(n){if(s&&s.dataset.c===t.c&&Number(s.dataset.i)===t.i){t.c==="inv"&&!this.packOpen&&t.i<zs?this.select(t.i):t.half&&t.c==="inv"&&(xn[n.id].food||xn[n.id].heal)&&this.send({t:"eat",i:t.i});return}s?(this.send({t:"move",a:t.c,i:t.i,b:s.dataset.c,j:Number(s.dataset.i),n:t.half?Math.ceil(n.n/2):void 0}),this.sound("ui")):!e.target.closest?.(".panel, #hud button")&&t.c!=="box"&&this.packOpen&&this.send({t:"drop",a:t.c,i:t.i})}}tip(e){let t=e.target.closest?.("[data-item],[data-tip]"),n=Ce("tip");if(!t||this.drag){n.hidden=!0;return}if(t.dataset.tip)n.textContent=t.dataset.tip;else{let s=xn[t.dataset.item],r=[];s.damage&&r.push(`${s.damage} damage`),s.armor&&r.push(`${Math.round(s.armor*100)}% protection`),s.food&&r.push(`+${s.food} hunger`),s.heal&&r.push(`+${s.heal} health`),n.replaceChildren(ae("b",{textContent:s.name}),ae("div",{textContent:s.desc}),ae("div",{textContent:r.join(", ")}))}n.hidden=!1,n.style.left=Math.min(innerWidth-260,e.clientX+16)+"px",n.style.top=Math.min(innerHeight-90,e.clientY+16)+"px"}select(e){this.sel=e,this.send({t:"sel",i:e}),this.hotbar(),this.changed()}setInv(e,t){this.inv=e,this.eq=t,this.refresh(),this.changed()}refresh(){this.hotbar(),this.packOpen&&this.pack()}hotbar(){Ce("hotbar").replaceChildren(...this.inv.slice(0,zs).map((e,t)=>this.slot("inv",t,e,String(t+1))))}pack(){let e=document.querySelector(".craft")?.scrollTop??0,t=this.stations(),n=ae("div");this.box?n.append(ae("h2",{textContent:this.box.name}),ae("div",{className:"grid"},...this.box.slots.map((c,l)=>this.slot("box",l,c))),ae("h3",{textContent:"Your pack"})):n.append(ae("h2",{textContent:"Pack"})),n.append(ae("div",{className:"grid"},...this.inv.slice(zs).map((c,l)=>this.slot("inv",l+zs,c))),ae("h3",{textContent:"Belt"}),ae("div",{className:"grid"},...this.inv.slice(0,zs).map((c,l)=>this.slot("inv",l,c,String(l+1)))));let s=ae("div",{className:"grid"});yh.forEach((c,l)=>{let h=this.slot("eq",l,this.eq[c]);this.eq[c]||h.append(ae("em",{textContent:{head:"Head",body:"Body",off:"Off"}[c]})),s.append(h)}),n.append(ae("h3",{textContent:"Worn"}),s,ae("h3",{textContent:"Shift-click moves quickly. Right-drag splits. Right-click eats. Drag out to drop."}));let r=[...this.inv,...Object.values(this.eq)],o=ae("div",{className:"craft"}),a=c=>ko(r,c.cost)?0:1;this.nearKey=[...t].sort().join();for(let c of X0.filter(l=>!l.at||t.has(l.at)).sort((l,h)=>a(l)-a(h))){let l=ae("button",{type:"button",disabled:!ko(r,c.cost),onclick:()=>this.send({t:"craft",id:c.id})},ae("img",{src:li[c.out],alt:""})),h=ae("small");c.cost.forEach(([u,d],f)=>{let p=Hi(r,u);h.append(f?", ":"",ae("span",{className:p>=d?"yes":"no",textContent:`${Math.min(p,999)}/${d} ${xn[u].name.toLowerCase()}`}))}),l.append(ae("div",{},xn[c.out].name+(c.n>1?` x${c.n}`:""),h)),l.dataset.item=c.out,l.dataset.recipe=c.id,o.append(l)}Ce("pack").replaceChildren(ae("div",{className:"cols"},n,ae("div",{},ae("h2",{textContent:"Craft"}),o))),o.scrollTop=e}nearKey="";moved(){this.packOpen&&[...this.stations()].sort().join()!==this.nearKey&&this.pack()}onSettings=()=>{};renew(){let e=document.getElementById("partystate");e&&(e.textContent=kn.state),Ce("people").hidden||this.folk()}invite(){let e=ae("button",{type:"button",textContent:"Copy invite link",onclick:()=>navigator.clipboard.writeText(kn.link).then(()=>{e.textContent="Copied"},()=>{e.textContent="Copying was blocked. Read out the code instead"})});return ae("div",{id:"invite"},ae("h2",{textContent:"Play with friends"}),ae("p",{},"Your code is ",ae("b",{textContent:kn.code})),e,ae("p",{id:"partystate",textContent:kn.state}),ae("p",{textContent:"Keep this window open: the world runs here, and closes when you leave."}))}menu(){let e=(r,o)=>ae("label",{},o,ae("input",{type:"range",min:"0",max:"1",step:"0.05",value:String(Tn[r]),oninput:a=>{Tn[r]=Number(a.target.value),this.saveSettings()}})),t=(r,o)=>ae("label",{},o,ae("input",{type:"checkbox",checked:Tn[r],onchange:a=>{Tn[r]=a.target.checked,this.saveSettings()}})),n=[["WASD","Walk"],["Shift / Space","Sprint / jump"],["Double-tap WASD","Dodge that way, or tap two keys for a diagonal. Blows miss you while you roll. Keep holding to come out sprinting"],["Left click","Gather, open chests, chop, mine, strike, eat, build"],["Right click","Or Control-click. Open or close a door. Bow: start or stop aiming. With the hammer: dismantle (Shift for doors)"],["Arrows / Q / F","Turn and tilt the camera"],["Wheel","Zoom"],["E","Pack and crafting"],["M","Map"],...Ai?[]:[["V","Hold to talk to those nearby"],["Enter","Local text chat"],["P","People you have met: mute, block, report"]],["R / T / X / Z / C","Hammer: rotate, material, storey up, storey down, building camera"]],s=ae("table");for(let[r,o]of n)s.append(ae("tr",{},ae("td",{},ae("kbd",{textContent:r})),ae("td",{textContent:o})));Ce("menu").replaceChildren(...kn.code?[this.invite()]:[],ae("h2",{textContent:Ai?"Paused":"Settings"}),e("sfx","Effects"),e("music","Music"),e("amb","Ambience"),...Ai?[]:[e("voice","Voices"),t("openMic","Open microphone (otherwise hold V)")],t("tilt","Soft focus at screen edges"),t("minimap","Small map in the corner"),...Ai?[]:[ae("button",{type:"button",textContent:"Turn microphone on or off",onclick:()=>this.micToggle()})],ae("h2",{textContent:"Controls",style:"margin-top:16px"}),s,ae("button",{type:"button",textContent:"Back to the world",onclick:()=>this.closeAll()}))}saveSettings(){Me.setItem("settings",JSON.stringify(Tn)),this.onSettings()}folk(){let e=Ce("people");e.replaceChildren(ae("h2",{textContent:"People you have met"})),this.people.size||e.append(ae("p",{textContent:"Nobody yet. You will know when you find someone."}));for(let t of this.reports)e.append(ae("p",{className:"report",textContent:`${t.by} reported ${t.who}: ${t.why||"no reason given"}`}));for(let t of[...this.people.values()].reverse()){let n=r=>()=>{this.send({t:"social",op:r,id:t.id}),r.endsWith("mute")?t.muted=r==="mute":t.blocked=r==="block",this.folk()},s=ae("div",{className:"p"},ae("span",{textContent:t.name+(t.blocked?" (blocked)":t.muted?" (muted)":"")}),ae("button",{type:"button",textContent:t.muted?"Unmute":"Mute",onclick:n(t.muted?"unmute":"mute")}),ae("button",{type:"button",textContent:t.blocked?"Unblock":"Block",onclick:n(t.blocked?"unblock":"block")}));kn.code&&s.append(ae("button",{type:"button",textContent:"Remove",title:"Send them out of your world",onclick:r=>{this.send({t:"kick",id:t.id});let o=r.target;o.textContent="Removed",o.disabled=!0}})),s.append(ae("button",{type:"button",textContent:"Report",onclick:()=>{if(s.querySelector("form"))return;let r=ae("input",{placeholder:"What happened?",maxLength:300,required:!0});s.append(ae("form",{onsubmit:o=>{o.preventDefault(),this.send({t:"social",op:"report",id:t.id,why:r.value}),o.target.remove()}},r,ae("button",{textContent:"Send"}))),r.focus()}})),e.append(s)}}meet(e,t,n=!1){let s=this.people.get(e);s?t&&(s.name=t):this.people.set(e,{id:e,name:t??"Unseen voice",muted:!1,blocked:n})}silenced(e){let t=this.people.get(e);return!!t&&(t.muted||t.blocked)}note(e,t=!1){let n=ae("div",{textContent:e,className:t?"bad":""}),s=Ce("notes");for(;s.children.length>2;)s.firstChild.remove();s.append(n),setTimeout(()=>n.remove(),3400),t&&this.sound("bad")}got(e,t){let n=ae("div",{},ae("img",{src:li[e],alt:""}),`+${t} ${xn[e].name}`),s=Ce("gains");for(;s.children.length>5;)s.firstChild.remove();s.append(n),setTimeout(()=>n.remove(),2800)}chat(e,t){let n=Ce("log");for(n.append(ae("div",{},ae("b",{textContent:e+" "}),t));n.children.length>7;)n.firstChild.remove();let s=n.lastElementChild;setTimeout(()=>s.remove(),4e4)}vitals(e,t,n,s){let r=(o,a,c)=>{let l=document.querySelector("."+o);l.firstElementChild.style.transform=`scaleX(${Math.max(0,a)/100})`,l.classList.toggle("low",c)};r("hp",e,e<30),r("food",t,t<20),r("stam",n,!1),document.querySelector(".stam").classList.toggle("winded",s)}lastDial=-1;dial(e,t){let n=Math.floor(e);if(n===this.lastDial)return;this.lastDial=n;let s=Ce("dial").getContext("2d"),r=Hs(e),o=r>.25&&r<.75,a=(r-.25+1)%1%.5*2*Math.PI;s.clearRect(0,0,48,26),s.fillStyle="#efe3c866";for(let h=0;h<=24;h++){let u=h/24*Math.PI;s.fillRect(Math.round(24-Math.cos(u)*20),Math.round(24-Math.sin(u)*19),1,1)}let c=Math.round(24-Math.cos(a)*20),l=Math.round(24-Math.sin(a)*19);s.fillStyle=o?"#f6cf5b":"#cfd9ff",s.fillRect(c-2,l-3,5,7),s.fillRect(c-3,l-2,7,5),o||s.clearRect(c,l-3,4,4),Ce("daytext").textContent=`Day ${Math.floor(e/Bs)+1}, ${{clear:"clear",cloudy:"overcast",rain:"rain",mist:"mist",cave:"underground"}[t]??""}`}hint(e,t){let n=e+t.map(r=>typeof r=="string"?r:r.textContent).join(""),s=Ce("hint");s.dataset.k!==n&&(s.dataset.k=n,s.replaceChildren(...e?[ae("small",{textContent:e}),...t]:[]))}},od=i=>ae("kbd",{textContent:i});var Pl=class{constructor(e,t,n){this.w=t;this.pipe=n;this.ghost.renderOrder=8,this.outline.renderOrder=9,this.ghost.matrixAutoUpdate=!1,e.add(this.ghost,this.outline)}w;pipe;active=!1;shape="foundation";stone=!1;rot=0;level=0;topDown=!0;why=null;piece=null;target=null;ghost=new ut(new vt,Rt("ghost",{transparent:!0,opacity:.62,depthWrite:!1}));outline=new Ss(new ho(new qn(1,1,1)),new vr({color:16743004,depthTest:!1}));get type(){return ps.includes(this.shape)?`${this.shape}_${this.stone?"stone":"wood"}`:this.shape}key(e,t){if(e==="KeyR")this.rot=(this.rot+1)%4;else if(e==="KeyT")this.stone=!this.stone;else if(e==="KeyX")this.level=Math.min(12,this.level+1);else if(e==="KeyZ")this.level=Math.max(0,this.level-1);else if(e==="KeyC")this.topDown=!this.topDown;else return!1;return this.palette(t),!0}palette(e){let t=Ce("palette");if(t.hidden=!this.active,!this.active)return;let n=o=>{let a=ps.includes(o)?`${o}_${this.stone?"stone":"wood"}`:o,c=gt[a],l=ae("button",{className:"slot"+(o===this.shape?" sel":"")+(ko(e,c.cost)?"":" poor"),type:"button",onclick:()=>{this.shape=o,this.palette(e)}},ae("img",{src:li[a],alt:c.name}));return l.dataset.tip=`${c.name}: ${c.cost.map(([h,u])=>`${u} ${xn[h].name.toLowerCase()}`).join(", ")}`,l.dataset.shape=o,l},s=gt[this.type],r=s.cost.map(([o,a])=>`${Hi(e,o)}/${a} ${xn[o].name.toLowerCase()}`).join(", ");t.replaceChildren(ae("div",{className:"row"},...ps.map(n),ae("button",{className:"mat",type:"button",textContent:this.stone?"Stone (T)":"Timber (T)",onclick:()=>{this.stone=!this.stone,this.palette(e)}})),ae("div",{className:"row"},...sa.map(n),ae("p",{textContent:`${s.name}: ${r}`})),ae("p",{textContent:`Storey ${this.level+1} (Z/X)   Rotate (R)   Camera (C)   Right-click dismantles (Shift for doors)`}))}update(e,t,n){if(this.ghost.visible=this.outline.visible=!1,this.piece=this.target=null,this.why=null,!this.active)return;let s=this.pipe.forward,r=this.w.baseY(t.x,t.z),o=gt[this.type],a=n,c=this.level+(this.shape==="roof"||this.shape==="floor"?1:0);if(c>0||!a){let f=(r+(this.shape==="floor"?Math.max(1,this.level):c)*2.5-e.y)/s.y;a=e.clone().addScaledVector(s,f)}let l=this.w.baseY(a.x,a.z)+this.level*2.5,h=this.rot;if(o.cls==="edge"){let f=a.x/2-Math.floor(a.x/2),p=a.z/2-Math.floor(a.z/2),y=[p,1-f,1-p,f];h=y.indexOf(Math.min(...y))}if(o.cls==="slab"&&this.level===0&&this.shape==="floor"&&(l=this.w.baseY(a.x,a.z)+2.5),this.shape==="roof"&&(l=this.roofY(a.x,a.z,l+2.5,h)),!o.grid){let f=-1/0;for(let p of this.w.piecesNear(a.x,a.z,1.5))gt[p.t].cls==="slab"&&Math.abs(p.x-a.x)<=1&&Math.abs(p.z-a.z)<=1&&p.y<t.y+1.5+this.level*2.5&&p.y>f&&(f=p.y);l=Math.max(f,this.w.heightAt(a.x,a.z)),h=this.pipe.yaw+h*Math.PI/2,h=Math.round(h/(Math.PI/12))*(Math.PI/12)}let u=Uf({id:0,t:this.type,x:a.x,y:l,z:a.z,r:h});this.piece=u,this.why=Math.hypot(u.x-t.x,u.z-t.z)>xh?"Too far away":this.w.whyNotPlace(u),this.ghost.geometry=td(u.t),nd(u,this.ghost.matrix),this.ghost.matrixWorldNeedsUpdate=!0,this.ghost.visible=!0;let d=this.ghost.material;if(d.color.set(this.why?16738901:12124096),d.emissive.set(this.why?5901573:1002012),this.target=this.pick(e,s,t,l),this.target){let f=em(this.target);this.outline.position.set((f[0]+f[3])/2,(f[1]+f[4])/2,(f[2]+f[5])/2),this.outline.scale.set(f[3]-f[0]+.06,f[4]-f[1]+.06,f[5]-f[2]+.06),this.outline.visible=this.why==="Something is already there"||!o.grid}}roofY(e,t,n,s){let r=Math.floor(e/2)*2+1,o=Math.floor(t/2)*2+1,[a,c]=[[0,-1],[1,0],[0,1],[-1,0]][s];for(let l of this.w.piecesNear(r,o,3))if(un(l.t)==="roof"&&Math.abs(l.y-n)<6&&l.y>=n-.1){if(l.r===s&&l.x===r-a*2&&l.z===o-c*2)return l.y+1.25;if(l.r===(s+2)%4&&l.x===r+a*2&&l.z===o+c*2||l.r===s&&Math.abs(l.x-r)+Math.abs(l.z-o)===2)return l.y}return n}pick(e,t,n,s){let r=null,o=1/0;for(let a of this.w.piecesNear(n.x,n.z,xh)){if(gt[a.t].hidden||a.y>s+2.6)continue;let c=e1(e,t,em(a));c!==null&&c<o&&(o=c,r=a)}return r}};function em(i){let e=un(i.t),t=gt[i.t].h;return gt[i.t].cls==="vol"?[i.x-1,i.y,i.z-1,i.x+1,i.y+t,i.z+1]:e==="foundation"||e==="floor"?[i.x-1,i.y-.2,i.z-1,i.x+1,i.y,i.z+1]:gt[i.t].cls==="edge"?i.r===0?[i.x-1,i.y,i.z-1.13,i.x+1,i.y+t,i.z-.87]:[i.x-1.13,i.y,i.z-1,i.x-.87,i.y+t,i.z+1]:ui(i)[0]??[i.x-.5,i.y,i.z-.5,i.x+.5,i.y+t,i.z+.5]}function e1(i,e,t){let n=-1/0,s=1/0;for(let[r,o]of[["x",0],["y",1],["z",2]]){let a=(t[o]-i[r])/e[r],c=(t[o+3]-i[r])/e[r];n=Math.max(n,Math.min(a,c)),s=Math.min(s,Math.max(a,c))}return s>=Math.max(n,0)?n:null}se();var Oo=[4160908,11028543,6130245,12618293,7034262,4022174,10116986,5988971],md=[4861986,9067052,13212235,2827561,10111532,12038308,13201551,3358810],nm=i=>[...i].reduce((e,t)=>e*31+t.charCodeAt(0)>>>0,7),gd=i=>{let e=(nm(i)>>3)%8;return e<0?5:e===6?0:e},t1=[15250572,13209190,10118468,15779232,8015157],Ci=Rt("ent"),n1=Rt("self"),Un=(i,e)=>{let t=new ut(i instanceof Ie?i.done():i,e);return t.castShadow=t.receiveShadow=!0,t};function i1(i){let e=new Ie,t=8084540,n=10132632,s=13226714,r=7105899,o=5658196,a=8355964,c=8606522,l=10133668,h=7633792,u=12173251,d=10729935,f=7637408,p=13886707,y=m=>e.cyl(.028,.032,m,5,t,0,m/2-.12,0);switch(i){case"stone_axe":return y(.72),e.box(.07,.24,.3,n,0,.5,.12).box(.05,.3,.07,12040626,0,.5,.29).done();case"iron_axe":return y(.72),e.box(.1,.17,.14,o,0,.5,.01).box(.07,.24,.16,r,0,.49,.14,.08).box(.05,.32,.08,a,0,.48,.25,.14).box(.075,.07,.1,c,0,.56,.12).box(.08,.04,.09,9402958,0,.38,0,.2).rough(.014).done();case"stone_pick":return y(.74),e.box(.07,.1,.34,n,0,.56,.17,.25).box(.07,.1,.34,n,0,.56,-.17,-.25).done();case"iron_pick":return y(.74),e.box(.1,.13,.14,o,0,.56,0).box(.075,.1,.2,r,0,.555,.13,.2).box(.05,.07,.16,a,0,.49,.28,.55).box(.08,.1,.22,r,0,.55,-.14,-.12).box(.08,.08,.06,c,0,.53,-.26,-.3).box(.08,.04,.09,9402958,0,.45,0,-.2).rough(.013).done();case"fine_axe":return y(.73),e.box(.09,.15,.12,h,0,.51,0).box(.06,.22,.2,l,0,.51,.13).box(.045,.33,.07,u,0,.51,.25).box(.08,.04,.08,5913386,0,.41,0).done();case"fine_pick":return y(.75),e.box(.09,.13,.13,h,0,.57,0).box(.06,.09,.26,l,0,.56,.17,.22).box(.045,.06,.13,u,0,.5,.33,.5).box(.06,.09,.26,l,0,.56,-.17,-.22).box(.045,.06,.13,u,0,.5,-.33,-.5).box(.08,.04,.08,5913386,0,.47,0).done();case"fine_sword":return e.cyl(.03,.03,.2,5,5913386,0,0,0).box(.06,.06,.06,h,0,-.12,0).box(.06,.05,.26,h,0,.11,0).box(.03,.68,.09,l,0,.47,0).box(.032,.66,.03,u,0,.47,0).box(.028,.07,.05,u,0,.83,0).done();case"fine_helm":e.box(.5,.09,.5,h,0,.345,-.01).box(.485,.12,.485,l,0,.44,-.01).box(.41,.07,.41,l,0,.53,-.01).box(.28,.04,.28,u,0,.58,-.01).box(.06,.05,.43,h,0,.55,-.01).box(.06,.1,.5,h,0,.47,-.01).box(.06,.18,.04,h,0,.26,.235);for(let m of[-1,1])e.box(.04,.18,.15,l,m*.24,.21,.05);return e.box(.46,.08,.05,l,0,.27,-.25,.25).done();case"fine_mail":return e.box(.52,.56,.35,l,0,.27,0).box(.2,.15,.36,u,-.29,.5,0).box(.2,.15,.36,u,.29,.5,0).box(.4,.03,.02,h,0,.42,.18).box(.4,.03,.02,h,0,.3,.18).box(.4,.03,.02,h,0,.18,.18).box(.54,.08,.37,7031344,0,.06,0).done();case"steel_axe":return y(.74),e.box(.11,.18,.15,f,0,.51,.01).box(.08,.27,.18,d,0,.5,.15,.07).box(.055,.38,.09,p,0,.49,.27,.1).box(.085,.07,.07,f,0,.58,.14,.3).box(.08,.05,.09,5125412,0,.38,0,.15).rough(.013).done();case"steel_pick":return y(.76),e.box(.11,.15,.15,f,0,.57,0).box(.085,.11,.24,d,0,.565,.16,.2).box(.055,.075,.16,p,0,.5,.32,.5).box(.085,.11,.22,d,0,.56,-.15,-.15).box(.06,.08,.13,p,0,.51,-.29,-.4).box(.08,.05,.09,5125412,0,.45,0,-.15).rough(.012).done();case"steel_sword":return e.cyl(.034,.032,.2,5,5125412,0,0,0).box(.07,.07,.07,f,0,-.12,0,.3).box(.065,.065,.28,f,0,.115,0,.06).box(.04,.33,.125,d,0,.3,.003,.02).box(.036,.3,.115,d,0,.59,.002,-.03).box(.042,.55,.03,p,0,.42,0,0).box(.032,.11,.075,p,0,.77,-.008,-.12).box(.044,.05,.05,f,0,.5,.045,.5).rough(.006).done();case"steel_helm":return e.box(.51,.11,.51,f,0,.35,-.01,.02,0,-.03).box(.485,.13,.485,d,0,.445,-.01).box(.4,.07,.4,d,-.01,.535,-.01,0,0,.04).box(.12,.05,.46,p,0,.56,-.01,0,.06).box(.075,.18,.045,p,.005,.26,.24,0,0,.08).box(.045,.2,.18,d,.245,.21,.04,0,0,.05).box(.045,.14,.15,f,-.245,.24,.03,0,0,-.06).box(.03,.03,.02,p,-.17,.35,.25).box(.03,.03,.02,p,.17,.35,.25).rough(.011).done();case"steel_mail":return e.box(.52,.56,.35,5126699,0,.27,0).box(.45,.24,.03,d,0,.39,.185,0,0,.03).box(.4,.17,.035,f,.01,.2,.185,0,0,-.03).box(.05,.3,.02,p,.01,.36,.205,0,0,.03).box(.44,.42,.03,d,0,.31,-.185,0,0,.02).box(.22,.16,.37,d,-.29,.5,0,0,0,.1).box(.2,.14,.35,f,.29,.5,0,0,0,-.06).box(.54,.08,.37,3352351,0,.06,0).rough(.01).done();case"hammer":return y(.55),e.box(.14,.15,.32,8224637,0,.42,0).done();case"club":return e.cyl(.035,.03,.4,5,5914408,0,.08,0).cyl(.1,.05,.4,6,8084540,0,.44,0).box(.05,.05,.26,n,0,.52,0).box(.26,.05,.05,n,0,.42,0).done();case"spear":return e.cyl(.025,.028,1.7,5,t,0,.35,0).cyl(0,.07,.26,4,n,0,1.3,0).done();case"iron_sword":return e.cyl(.032,.03,.2,5,5913386,0,0,0).box(.05,.05,.14,o,0,.11,.06,-.18).box(.05,.05,.12,o,0,.115,-.055,.1).box(.034,.28,.105,r,0,.27,.004,.03).box(.032,.25,.095,a,0,.51,.008,-.04).box(.03,.2,.08,r,0,.71,-.006,-.08).box(.028,.06,.045,o,0,.82,-.022,-.3).box(.037,.07,.05,c,0,.36,-.03).box(.035,.05,.04,c,0,.6,.03).box(.036,.03,.03,o,0,.45,.05,.6).done();case"bow":for(let m=-3;m<=3;m++)e.box(.045,.2,.05,m?t:5191718,0,m*.17,-(Math.abs(m)**1.6)*.035,-m*.17);return e.box(.012,1.1,.012,15327951,0,0,-.2).done();case"hoe":return y(.8),e.box(.24,.05,.2,n,0,.64,.1,.35).done();case"carrot":return e.cyl(.055,.015,.26,6,14711596,0,.02,0).box(.05,.14,.05,5934923,0,.21,0).done();case"rod":return e.cyl(.035,.035,.42,5,5191718,0,.02,0).cyl(.012,.028,1.6,5,10911312,0,1,0).box(.09,.09,.06,9345960,0,.3,.05).done();case"perch":case"trout":case"pike":case"cooked_fish":{let m={perch:9083470,trout:11569792,pike:6258005,cooked_fish:11036474}[i],g=i==="pike"?1.5:1;return e.ball(.13,m,0,.12*g,0,.5,1.5*g,.8,0).box(.04,.12,.2,m,0,-.12,0).done()}case"torch":return e.cyl(.035,.028,.5,5,t,0,.12,0).cyl(.07,.05,.14,6,3877408,0,.42,0).done();case"shield":return e.cyl(.36,.36,.06,10,9069368,.1,0,0,0,0,1.57).cyl(.12,.14,.09,8,s,.14,0,0,0,0,1.57).done();case"hood":return e.box(.51,.14,.5,9070660,0,.44,-.02).box(.41,.06,.4,10122832,0,.535,-.04).box(.52,.05,.04,7031344,0,.385,.225).box(.5,.4,.07,8018490,0,.16,-.265).box(.06,.36,.34,8018490,-.255,.16,-.1).box(.06,.36,.34,8018490,.255,.16,-.1).done();case"iron_helm":return e.box(.5,.1,.5,o,0,.35,-.01,.03,0,.03).box(.48,.13,.48,r,0,.44,-.01).box(.39,.06,.4,r,.01,.525,-.02,0,0,-.05).box(.17,.12,.02,a,.1,.435,.238,0,0,.12).box(.02,.12,.18,c,-.245,.42,-.07,.1).box(.14,.02,.12,c,-.08,.552,.05,0,.3,-.05).rough(.013).done();case"tunic":return e.box(.51,.56,.34,10122313,0,.27,0).box(.54,.08,.37,5125412,0,.06,0).box(.54,.14,.37,14272419,0,.5,0).done();case"iron_mail":return e.box(.51,.56,.34,7032632,0,.27,0).box(.26,.24,.03,r,-.1,.37,.18,0,0,.06).box(.21,.2,.03,a,.13,.36,.185,0,0,-.08).box(.3,.16,.03,o,.03,.19,.18,0,0,.04).box(.38,.38,.03,r,0,.32,-.18,0,0,-.03).box(.09,.07,.035,c,-.13,.29,.185).box(.1,.09,.035,c,.08,.42,-.185).box(.2,.13,.35,o,-.29,.5,0,0,0,.12).box(.15,.08,.3,5914411,.28,.51,0,0,0,-.1).box(.54,.07,.37,5125412,0,.06,0).rough(.01).done();default:return e.box(.16,.16,.16,{wood:10122055,stone:10132632,coal:2236966,iron:10133668,steel:10729935,iron_ore:13072970,berries:14168650,raw_meat:13658719,cooked_meat:9393458,fibre:12170076,hide:10122313,wheat:15255914,bread:13208138,wheat_seed:14268250,carrot_seed:9071164}[i]??14272419,0,.06,.03).done()}}var tm=["hips","torso","head","armL","armR","foreL","foreR","legL","legR","shinL","shinR"],ad=1.45,Xi=(i,e,t)=>i+(e-i)*t,Fo=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)},Dr=class{constructor(e){this.self=e;let t=(n,s,r,o,a)=>{let c=new xt;c.position.set(r,o,a),s.add(c),this.bone[n]=c,this.rot[n]=new D};t("hips",this.root,0,.78,0),t("torso",this.bone.hips,0,0,0),t("head",this.bone.torso,0,.58,0),t("armL",this.bone.torso,.31,.5,0),t("armR",this.bone.torso,-.31,.5,0),t("foreL",this.bone.armL,0,-.27,0),t("foreR",this.bone.armR,0,-.27,0),t("legL",this.bone.hips,.13,0,0),t("legR",this.bone.hips,-.13,0,0),t("shinL",this.bone.legL,0,-.38,0),t("shinR",this.bone.legR,0,-.38,0)}self;root=new xt;bone={};rot={};gear=new Map;base=[];phase=0;swingT=9;lastN=-1;crouch=0;roll=0;tumble=9;light=!1;bow=!1;rod=!1;swingAct=Qe.none;wrist=ad;lightBone="foreL";lookKey="";dress(e){let t=JSON.stringify(e);if(t===this.lookKey)return;this.lookKey=t;let n=this.self?n1:Ci;for(let o of[...this.base,...this.gear.values()])o.removeFromParent(),o.geometry.dispose();this.base=[],this.gear.clear(),this.flesh(e,(o,a)=>{let c=Un(a,n);return this.bone[o].add(c),this.base.push(c),c});let s=(o,a,c,l,h=0)=>{if(!a)return;let u=Un(i1(a),n);u.position.y=l,u.rotation.x=h,this.bone[c].add(u),this.gear.set(o,u)};this.rod=e.hand==="rod",this.bow=e.hand==="bow",s("hand",e.hand,this.bow?"foreL":"foreR",-.24,1.45),s("off",e.eq.off,this.bow?"foreR":"foreL",e.eq.off==="shield"?-.12:-.24,e.eq.off==="shield"?0:1.2),s("head",e.eq.head,"head",0),s("body",e.eq.body,"torso",0);let r=e.eq.off==="shield"&&this.gear.get("off");r&&(r.position.x=.01),r&&this.bow&&(this.bone.torso.add(r),r.position.set(0,.3,-.13),r.rotation.set(0,Math.PI/2,0)),this.light=e.hand==="torch"||e.eq.off==="torch",this.lightBone=e.hand==="torch"||this.bow?"foreR":"foreL"}hair;flesh(e,t){let n=nm(e.name),s=Oo[e.hue],r=new Pe(s).multiplyScalar(.6).getHex(),o=t1[n%5],a=md[e.hair??gd(e.name)];t("torso",new Ie().box(.46,.54,.3,s,0,.28,0).box(.5,.2,.34,r,0,-.05,0).box(.49,.07,.33,5913386,0,.07,0).box(.1,.1,.05,14266970,0,.07,.17).box(.36,.08,.32,15129796,0,.54,0)),t("head",new Ie().box(.38,.38,.36,o,0,.2,0).box(.06,.09,.02,2760740,-.09,.19,.185).box(.06,.09,.02,2760740,.09,.19,.185).box(.06,.05,.05,o,0,.13,.19)),this.hair=t("head",new Ie().box(.44,.16,.42,a,0,.38,-.02).box(.44,.34,.12,a,0,.24,-.18).box(.07,.2,.3,a,-.2,.29,-.03).box(.07,.2,.3,a,.2,.29,-.03).box(.24,.08,.06,a,.06,.33,.19));for(let c of["L","R"])t("arm"+c,new Ie().box(.15,.32,.17,s,0,-.12,0)),t("fore"+c,new Ie().box(.12,.2,.13,15129796,0,-.08,0).box(.13,.12,.14,o,0,-.23,0)),t("leg"+c,new Ie().box(.19,.42,.2,5982780,0,-.18,0)),t("shin"+c,new Ie().box(.17,.34,.18,4404010,0,-.17,0).box(.19,.12,.29,3352351,0,-.34,.05))}torchPos(e){return this.light?(this.bone[this.lightBone].localToWorld(e.set(0,-.08,.48)),!0):!1}rodTip(e){let t=this.gear.get("hand");return!this.rod||!t?!1:(t.localToWorld(e.set(0,1.78,0)),!0)}update(e,t,n){n.actN!==this.lastN&&(this.lastN>=0&&(n.act===Qe.swing||n.act===Qe.eat)&&(this.swingT=0,this.swingAct=n.act),this.lastN>=0&&n.act===Qe.dodge&&(this.tumble=0),this.lastN=n.actN),this.tumble+=e,this.swingT+=e;let s=n.act===Qe.aim||this.bow&&n.act===Qe.swing,r=Math.min(1,n.speed/3.4),o=Math.max(0,Math.min(1,(n.speed-4)/2)),a=!n.grounded&&!n.swim;this.phase+=e*(n.speed>.2?5.2+n.speed*1.55:0);let c=Math.sin(this.phase),l=Math.cos(this.phase),h=Math.sin(t*2.1),u={hips:[0,0,0],torso:[.1*r+.22*o,c*.12*r,0],head:[-.06*r-.12*o+h*.015,0,0],armL:[-c*(.75+.35*o)*r+h*.03,0,-.08-.05*r],armR:[c*(.75+.35*o)*r-h*.03,0,.08+.05*r],foreL:[-.2-.5*r-.5*o,0,0],foreR:[-.2-.5*r-.5*o,0,0],legL:[c*.8*r,0,0],legR:[-c*.8*r,0,0],shinL:[Math.max(0,l)*1.15*r,0,0],shinR:[Math.max(0,-l)*1.15*r,0,0]};if(this.light){let b=this.lightBone==="foreL"?"L":"R";u["arm"+b]=[-.75+c*.06*r,0,b==="L"?-.12:.12],u["fore"+b]=[-.55,0,0]}this.gear.has("off")&&!this.light&&!this.bow&&(u.armL=[-.35+u.armL[0]*.3,0,-.15],u.foreL=[-.8,0,0]);let d=this.gear.has("hand")&&(this.bow||this.lightBone!=="foreR");this.bow?(u.armL=[-c*.35*r+h*.03,0,-.12-.12*r],u.foreL=[-.2-.25*r,0,0]):d&&(u.armR=[c*.35*r-h*.03,0,.12+.12*r],u.foreR=[-.2-.25*r,0,0]);let f=this.gear.get("off");f&&(f.visible=!(this.light&&this.bow&&s));let p=0,y=1-Math.exp(-e*16);if(a){let b=n.vy>0?1:0;u.legL=[-.5,0,0],u.legR=[.35,0,0],u.shinL=[.8,0,0],u.shinR=[.6,0,0],u.armL=[-.5*b,0,-.7],u.armR=[-.5*b,0,.7]}if(n.swim){let b=Math.sin(t*5);u.torso=[.75,0,0],u.head=[-.6,0,0],u.armL=[-2.2+b*.7,0,-.5],u.armR=[-2.2-b*.7,0,.5],u.legL=[.5+b*.4,0,0],u.legR=[.5-b*.4,0,0]}s&&(u.torso=[0,.75,0],u.head=[0,-.7,0],u.armL=[-1.55,0,-.35],u.foreL=[0,0,0],u.armR=[-1.5,0,.45],u.foreR=[0,0,-2.3]);let m=ad+(d&&!s?.25*r:0)+(n.swim&&!s?1.1:0),g=y;if(this.rod&&!n.swim&&(n.act===Qe.fish&&(u.armR=[-1+h*.03,0,.1],u.foreR=[-.4,0,0],u.armL=[-.8,0,.35],u.foreL=[-.7,0,0]),m=(n.act===Qe.fish?.8:.4)-u.torso[0]-u.armR[0]-u.foreR[0]),this.swingT<.75&&(g=1-Math.exp(-e*7)),this.swingT<.44&&!s)if(this.swingAct===Qe.eat)u.armR=[-1.1,-.5,0],u.foreR=[-1.6,0,0];else if(this.rod){let b=this.swingT/.44,x=Fo(b/.35),v=Fo((b-.35)/.3);u.armR=[Xi(-1.9*x,-1,v),0,.12],u.foreR=[Xi(-1.2*x,-.3,v),0,0],m=Xi(2.4,2.2,v),y=g=1-Math.exp(-e*26)}else{let b=this.swingT/.44,x=Fo(b/.2),v=Fo((b-.2)/.4);u.armR=[Xi(-1.5*x,-.62,v),0,Xi(1.35*x,-1.2,v)],u.foreR=[Xi(-.3,-.1,v),0,0],u.torso=[.06+.12*v,Xi(.45*x,-.65,v),0],u.head=[0,-.7*u.torso[1],0],m=Xi(Xi(ad,2.75,x),3,v),y=g=1-Math.exp(-e*34)}this.wrist+=(m-this.wrist)*g;let _=this.gear.get("hand");_&&(_.rotation.x=this.wrist),n.act===Qe.hurt&&(u.torso[0]-=.3,u.head[0]-=.3);let T=this.tumble/.34,M=T<1?Math.sin(T*Math.PI):0;T<1&&(u.torso=[1.15*M,0,0],u.head=[.75*M,0,0],u.armL=[-1.1*M,0,.2],u.armR=[-1.1*M,0,-.2],u.foreL=u.foreR=[-1.3*M,0,0],u.legL=u.legR=[-1.7*M,0,0],u.shinL=u.shinR=[1.9*M,0,0],y=1-Math.exp(-e*30));let E=n.act===Qe.dead;if(E){for(let b of tm)u[b]=[0,0,0];u.armL=[-.4,0,-.9],u.armR=[-.2,0,.9]}r>.1&&!a&&(p=Math.abs(l)*.05*r-.02);for(let b of tm){let x=this.rot[b],v=u[b];x.x+=(v[0]-x.x)*y,x.y+=(v[1]-x.y)*y,x.z+=(v[2]-x.z)*y,this.bone[b].rotation.set(x.x,-x.y,-x.z)}if(this.crouch+=(p-this.crouch)*y,this.roll+=((E?-1.5:0)-this.roll)*Math.min(1,e*7),this.bone.hips.position.y=.78-this.crouch+(E?-.62*Math.min(1,-this.roll/1.5):0),this.bone.hips.rotation.x+=this.roll,T<1){let b=Fo(T)*Math.PI*2;this.bone.hips.rotation.x+=b,this.bone.hips.position.y+=.1*(1-Math.cos(b))-.3*Math.abs(Math.sin(b))}}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof ut&&e.geometry.dispose()})}},s1={deer:{body:[.4,.44,1],leg:.72,coat:11565640,belly:14928804,head:[.24,.25,.4],neck:.5,tail:"puff",extra:"antlers"},rabbit:{body:[.24,.24,.4],leg:.12,coat:10849650,belly:15260870,head:[.2,.2,.22],neck:.08,tail:"puff",extra:"ears",hop:!0},boar:{body:[.5,.54,.98],leg:.36,coat:5850426,belly:7297098,head:[.34,.34,.46],neck:0,tail:"none",extra:"tusks"},wolf:{body:[.36,.4,.95],leg:.52,coat:6186098,belly:10133931,head:[.27,.26,.42],neck:.18,tail:"brush",extra:"wolf"}},cd=class{root=new xt;body=new xt;head=new xt;legs=[];phase=0;lunge=9;lastN=-1;s;constructor(e){let t=this.s=s1[e],[n,s,r]=t.body,o=new Pe(t.coat).multiplyScalar(.55).getHex();this.root.add(this.body),this.body.position.y=t.leg;let a=new Ie().box(n,s,r,t.coat,0,s/2,0).box(n*.8,s*.3,r*.86,t.belly,0,.03,0);e==="boar"&&a.box(.14,.14,r*.9,o,0,s+.03,0),e==="wolf"&&a.box(n*1.12,s*.8,.34,4935773,0,s*.6,r*.36),t.tail==="puff"&&a.box(n*.34,.14,.12,15986402,0,s*.8,-r/2-.04),t.tail==="brush"&&a.box(.13,.13,.5,4935773,0,s*.6,-r/2-.2,.6),t.neck>.3&&a.box(n*.55,t.neck,.24,t.coat,0,s+t.neck*.3,r*.46,.45),this.body.add(Un(a,Ci));let[c,l,h]=t.head,u=new Ie().box(c,l,h*.6,t.coat,0,0,0).box(c*.66,l*.62,h*.5,t.extra==="wolf"?10133931:t.coat,0,-l*.14,h*.5).box(c*.4,l*.24,.05,2366494,0,-l*.03,h*.76);for(let d of[-1,1])u.box(.05,.07,.05,e==="wolf"?15909198:1840664,d*c*.48,l*.12,h*.18),t.extra==="ears"?u.box(.06,.28,.05,t.coat,d*.055,.22,-.03,-.2):u.box(.08,.13,.05,o,d*c*.42,l*.62,-h*.12),t.extra==="antlers"&&u.box(.04,.34,.04,15062709,d*.12,.28,-.04,0,0,-d*.45).box(.04,.22,.04,15062709,d*.24,.42,.04,.5).box(.04,.2,.04,15062709,d*.18,.36,-.12,-.6),t.extra==="tusks"&&u.box(.05,.15,.05,15985362,d*.13,-.05,h*.64,.3);this.head.position.set(0,s*.75+t.neck*.85,r/2+(t.neck>.3?.14:h*.18)),this.head.add(Un(u,Ci)),this.body.add(this.head);for(let[d,f]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let p=new xt;p.position.set(d*n*.34,.06,f*r*.38),p.add(Un(new Ie().box(n*.24,t.leg,n*.26,t.coat,0,-t.leg/2,0).box(n*.27,.09,n*.32,o,0,-t.leg-.01,.01),Ci)),this.body.add(p),this.legs.push(p)}}update(e,t,n){n.actN!==this.lastN&&(this.lastN>=0&&(this.lunge=0),this.lastN=n.actN),this.lunge+=e;let s=Math.min(1,n.speed/3),r=n.speed>3;this.phase+=e*(3+n.speed*2.1)*(n.speed>.1?1:0),this.legs.forEach((l,h)=>{let u=r||this.s.hop?h<2?0:2.2:h===0||h===3?0:Math.PI;l.rotation.x=Math.sin(this.phase+u)*(.45+.35*s)*Math.min(1,n.speed*2)});let o=this.s.hop||r?Math.abs(Math.sin(this.phase*.5))*(this.s.hop?.22:.1)*s:0,a=this.lunge<.35?Math.sin(this.lunge/.35*Math.PI):0;this.body.position.y=this.s.leg+o,this.body.position.z=n.act===Qe.swing?a*.35:0,this.body.rotation.x=n.act===Qe.hurt?-.2*a:r?Math.sin(this.phase)*.07:0;let c=n.speed<.1&&Math.sin(t*.35+this.root.id)>.45?.75:0;this.head.rotation.x+=(c-this.head.rotation.x)*Math.min(1,e*3),this.head.rotation.y=n.speed<.1?Math.sin(t*.6+this.root.id)*.35:0}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof ut&&e.geometry.dispose()})}},ld=class extends Dr{constructor(t){super(!1);this.slings=t;this.root.scale.setScalar(.72),this.dress({name:"",hue:0,hand:t?"stone":"club",eq:{head:null,body:null,off:null}})}slings;flesh(t,n){let s=this.slings?9411134:7313983,r=this.slings?6844971:5075504,o=this.slings?6967194:10500652,a=4861986,c=16767050;n("torso",new Ie().box(.44,.46,.32,s,0,.28,0).box(.48,.4,.36,o,0,.2,0).box(.5,.1,.38,a,0,.03,0).box(.46,.14,.34,o,0,-.08,0).box(.1,.1,.04,15985362,0,.42,.17));let l=new Ie().box(.5,.36,.42,s,0,.17,.03).box(.53,.12,.45,o,0,.35,.01).box(.36,.12,.34,o,0,.45,-.03).box(.2,.12,.22,o,0,.53,-.1).box(.1,.1,.24,r,0,.15,.32,.3).box(.28,.04,.03,2759196,0,.045,.245);for(let h of[-1,1])l.box(.36,.13,.06,s,h*.4,.24,-.02,0,h*.35,h*.35).box(.2,.06,.03,r,h*.38,.23,.02,0,h*.35,h*.35).box(.11,.09,.03,c,h*.13,.21,.245).box(.04,.07,.02,1840664,h*.12,.2,.262).box(.15,.04,.05,r,h*.13,.28,.25,0,0,h*.3).box(.035,.08,.03,15985362,h*.1,.08,.25);n("head",l);for(let h of["L","R"])n("arm"+h,new Ie().box(.13,.32,.14,s,0,-.12,0)),n("fore"+h,new Ie().box(.13,.22,.14,s,0,-.08,0).box(.15,.06,.16,o,0,-.12,0).box(.16,.13,.16,r,0,-.24,0)),n("leg"+h,new Ie().box(.17,.42,.18,r,0,-.18,0)),n("shin"+h,new Ie().box(.14,.34,.15,s,0,-.17,0).box(.2,.1,.34,r,0,-.35,.08))}},r1=Rt("ent",{vertexColors:!1,color:0,emissive:16734780,emissiveIntensity:1.6}),o1=Rt("ent",{emissive:722710}),a1=Rt("ent",{vertexColors:!1,color:0,emissive:12946431,emissiveIntensity:2.4,transparent:!0,depthTest:!1}),hd=class{root=new xt;body=new xt;head=new xt;arms=[];rags=[];born=0;reach=0;slash=9;lastN=-1;constructor(){let e=(s,r,o=o1)=>{let a=Un(r,o);return a.castShadow=!1,s.add(a),a};this.root.add(this.body),e(this.body,new Ie().cyl(.2,.34,1.1,7,1380383,0,.95,0).box(.66,.24,.3,2497592,0,1.46,0).box(.5,.2,.26,1380383,0,1.6,-.03).rough(.03));for(let s=0;s<7;s++){let r=s/7*6.283,o=e(this.body,new Ie().box(.17,.55+s%3*.13,.05,s%2?1380383:2497592,0,-.26,0));o.position.set(Math.sin(r)*.27,.62,Math.cos(r)*.27),o.rotation.order="YXZ",o.rotation.y=r,this.rags.push(o)}this.head.position.set(0,1.68,.06),this.body.add(this.head),e(this.head,new Ie().box(.32,.4,.32,1380383,0,.18,0).box(.4,.22,.38,2497592,0,.36,-.05).box(.2,.2,.2,2497592,0,.5,-.16,-.5)),e(this.head,new Ie().box(.1,.07,.03,16777215,-.085,.2,.17,0,0,-.3).box(.1,.07,.03,16777215,.085,.2,.17,0,0,.3),a1).renderOrder=9;for(let s of[-1,1]){let r=new xt;r.position.set(s*.34,1.5,0);let o=new Ie().box(.1,.8,.1,1380383,0,-.38,0);for(let a of[-1,0,1])o.box(.03,.26,.04,2497592,a*.05,-.88,.03,-.25,0,a*.18);e(r,o),this.body.add(r),this.arms.push(r)}}update(e,t,n){n.actN!==this.lastN&&(this.lastN>=0&&n.act===Qe.swing&&(this.slash=0),this.lastN=n.actN),this.slash+=e,this.born=Math.min(1,this.born+e/1.4);let s=Math.min(1,n.speed/3),r=this.root.id,o=this.slash<.5?Math.sin(this.slash/.5*Math.PI):0,a=Math.min(1,e*5);this.reach+=(s-this.reach)*a,this.head.children[1].visible=this.born>.8&&Math.cos(this.root.rotation.y-Math.atan2(ke.uToCam.value.x,ke.uToCam.value.y))>-.25,this.body.position.y=-2.2*(1-this.born)**2+Math.sin(t*1.6+r)*.06+.08,this.body.rotation.x=.28*this.reach+.25*o+(n.act===Qe.hurt?-.4:0),this.head.rotation.x=-.24*this.reach,this.head.rotation.z=Math.sin(t*.7+r)*.14,this.arms.forEach((c,l)=>{let h=l?1:-1;c.rotation.x=-.15-1.15*this.reach-1.5*o+Math.sin(t*1.9+l*2)*.07,c.rotation.z=h*(.12+.3*o)}),this.rags.forEach((c,l)=>{c.rotation.x=-.12-.12*Math.sin(t*2.6+l*1.7+r)-.3*this.reach*Math.max(0,-Math.cos(l/7*6.283))})}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof ut&&e.geometry.dispose()})}},ud=class{root=new xt;body=new xt;legs=[];phase=0;lunge=9;lastN=-1;constructor(){this.root.add(this.body),this.body.position.y=.36,this.body.add(Un(new Ie().ball(.34,4010816,0,.08,-.36,1,.85,1.15).box(.36,.07,.1,9067082,0,.35,-.3,.1).box(.3,.07,.1,9067082,0,.3,-.52,.5).ball(.22,2761261,0,.02,.06,1,.8,1.1).box(.26,.18,.18,4010816,0,.03,.28).box(.05,.14,.05,14207400,-.07,-.1,.36,.3).box(.05,.14,.05,14207400,.07,-.1,.36,.3),Ci)),this.body.add(Un(new Ie().box(.06,.06,.03,16777215,-.06,.07,.38).box(.06,.06,.03,16777215,.06,.07,.38).box(.035,.035,.03,16777215,-.11,.12,.36).box(.035,.035,.03,16777215,.11,.12,.36),r1));for(let s=0;s<8;s++){let r=s<4?-1:1,o=(.55-s%4*.42)*r,a=new xt;a.position.set(r*.14,0,.12-s%4*.08),a.add(Un(new Ie().box(.46,.07,.07,4010816,r*.21,.11,0,0,0,r*.55).box(.5,.055,.055,2761261,r*.52,-.05,0,0,0,-r*1.05),Ci)),this.body.add(a),this.legs.push({g:a,a:-o,s:r})}}update(e,t,n){n.actN!==this.lastN&&(this.lastN>=0&&(this.lunge=0),this.lastN=n.actN),this.lunge+=e,this.phase+=e*(n.speed>.1?6+n.speed*4:0);let s=Math.min(1,n.speed),r=this.lunge<.35?Math.sin(this.lunge/.35*Math.PI):0,o=n.act===Qe.swing?r:0;this.legs.forEach(({g:a,a:c,s:l},h)=>{let u=this.phase+(h%2===(h<4?0:1)?0:Math.PI);a.rotation.set(0,c+Math.sin(u)*.32*s,l*(Math.max(0,Math.cos(u))*.35*s+(h%4===0?o*.9:0)))}),this.body.position.set(0,.36+Math.sin(t*2.2+this.root.id)*.015+o*.12,o*.35-(n.act===Qe.hurt?r*.2:0)),this.body.rotation.x=-o*.35}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof ut&&e.geometry.dispose()})}},dd=class{root=new xt;rock=Un(new Ie().ball(.12,10132632,0,0,0,1,.85,1.1,0),Ci);constructor(){this.root.add(this.rock)}update(e){this.rock.rotation.x+=e*14}dispose(){this.root.removeFromParent(),this.rock.geometry.dispose()}},fd=class{root=new xt;constructor(){this.root.add(Un(new Ie().box(.03,.03,.75,13279338,0,0,0).box(.05,.05,.12,13226714,0,0,.4).box(.1,.1,.12,15788760,0,0,-.34),Ci))}update(){}dispose(){this.root.removeFromParent()}},pd=class{root=new xt;float=new xt;bits=[];dip=0;to=new D;a=new D;b=new D;constructor(){this.float.add(Un(new Ie().ball(.1,14168650,0,.05,0).ball(.092,15986402,0,-.02,0).cyl(.014,.014,.16,4,15986402,0,.18,0),Ci)),this.root.add(this.float);for(let e=0;e<10;e++){let t=Un(new Ie().box(.034,.034,1,15986402),Ci);t.castShadow=!1,t.visible=!1,this.bits.push(t),this.root.add(t)}}update(e,t,n){let s=n.act===Qe.swing,r=s?.2+.07*Math.sin(t*26):n.act===Qe.eat?.09:0;this.dip+=(r-this.dip)*(1-Math.exp(-e*20)),this.float.position.set(s?Math.sin(t*17)*.06:0,Math.sin(t*2.2)*.025-this.dip,s?Math.cos(t*13)*.06:0),this.float.rotation.z=Math.sin(t*1.7)*.12+this.dip*1.5}line(e){this.root.rotation.y=0;let t=Math.max(0,.5-this.dip*3),n=this.bits.length,s=this.float.position;e&&this.to.copy(e).sub(this.root.position);let r=(o,a)=>(a.set(s.x,s.y+.24,s.z).lerp(this.to,o),a.y=Math.max(a.y-Math.sin(o*Math.PI)*t,-.25-this.root.position.y+.02),a);this.bits.forEach((o,a)=>{o.visible=!!e,e&&(r(a/n,this.a),r((a+1)/n,this.b),o.position.copy(this.a).add(this.b).multiplyScalar(.5),o.scale.z=this.a.distanceTo(this.b),o.lookAt(this.b.add(this.root.position)))})}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof ut&&e.geometry.dispose()})}},Il=i=>i==="player"?new Dr(!1):i==="arrow"?new fd:i==="rock"?new dd:i==="bobber"?new pd:i==="goblin"||i==="slinger"?new ld(i==="slinger"):i==="shade"?new hd:i==="spider"?new ud:new cd(i);se();var c1={[tt.grass]:[118,158,78],[tt.forest]:[86,124,66],[tt.sand]:[214,193,140],[tt.stone]:[143,141,138],[tt.moss]:[101,142,74],[tt.cave]:[128,119,130]},l1={oak:[52,92,46],birch:[122,150,52],pine:[36,78,60],rock:[104,103,104],iron:[176,112,78],coal:[58,58,64],crystal:[120,205,245]},Ll=class{constructor(e,t,n){this.world=e;this.size=t;this.land.width=this.land.height=this.deep.width=this.deep.height=t,this.g=this.land.getContext("2d"),this.seen=new Set(n),this.paint=new Set(n);let s=Ce("chart"),r=null;s.onpointerdown=o=>{r=[o.clientX,o.clientY],s.setPointerCapture(o.pointerId)},s.onpointerup=s.onpointercancel=()=>{r=null},s.onpointermove=o=>{r&&(this.pan[0]+=o.clientX-r[0],this.pan[1]+=o.clientY-r[1],r=[o.clientX,o.clientY])},s.onwheel=o=>{o.preventDefault();let a=this.scale;this.scale=Math.max(1,Math.min(8,a*(o.deltaY<0?1.15:1/1.15))),this.pan=this.pan.map(c=>c*this.scale/a)}}world;size;land=document.createElement("canvas");g;deep=document.createElement("canvas");seen;paint=new Set;gone=new Map;home=null;fell=null;scale=2.4;pan=[0,0];at=-1;mini=0;touch(e,t){let n=Mt(e,t);this.seen.has(n)&&this.paint.add(n)}recentre(){this.pan=[0,0]}get explored(){return this.seen.size}explore(e,t){let n=Ft(e),s=Ft(t),r=Mt(n,s);if(r!==this.at){this.at=r;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let c=Mt(n+o,s+a);if(!this.seen.has(c)){this.seen.add(c);for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){let u=Mt(n+o+l,s+a+h);this.seen.has(u)&&this.paint.add(u)}}}}}draw(e){let t=Math.floor(e/65536)-32768,n=e%65536-32768,s=this.world.chunk(t,n)??this.gone.get(e)??new Vr(this.world.gen,t,n),r=this.g.createImageData(32,32),o=r.data;this.gone.set(e,s);let a=(h,u)=>this.seen.has(Mt(t+h,n+u)),c=(h,u,[d,f,p],y=1)=>{if(h<0||u<0||h>=32||u>=32)return;let m=(u*32+h)*4;o[m]=d*y,o[m+1]=f*y,o[m+2]=p*y,o[m+3]=255};for(let h=0;h<32;h++)for(let u=0;u<32;u++){let d=s.h(u,h);if(s.ground[h*32+u]!==tt.rock){if(d<-.25){c(u,h,d<-.25-1?[52,98,138]:[78,138,168]);continue}c(u,h,c1[s.ground[h*32+u]],Math.max(.66,Math.min(1.22,1+(d-s.h(u-1,h-1))*.13))*(.94+Math.min(.12,d*.008)))}}for(let h of s.props){let u=l1[h.k];if(!u||s.gone.has(h.i))continue;let d=Math.floor(h.x)-t*32,f=Math.floor(h.z)-n*32;c(d,f,u,1.12),c(d+1,f,u),h.k in{oak:1,pine:1,birch:1}&&(c(d,f+1,u),c(d+1,f+1,u,.8))}for(let h of s.pieces.values()){let u=h.t.endsWith("_stone"),d=Math.floor(h.x)-t*32,f=Math.floor(h.z)-n*32;if(/^(foundation|floor|roof|stairs)/.test(h.t))for(let[p,y]of[[-1,-1],[0,-1],[-1,0],[0,0]])c(d+p,f+y,u?[176,176,180]:[150,98,56]);else h.t==="soil"?c(d,f,h.crop?[150,138,62]:[112,78,50]):h.t==="campfire"&&c(d,f,[255,160,60])}for(let h=0;h<32;h++)for(let u=0;u<32;u++){let d=9;if(a(-1,0)||(d=Math.min(d,u)),a(1,0)||(d=Math.min(d,31-u)),a(0,-1)||(d=Math.min(d,h)),a(0,1)||(d=Math.min(d,31-h)),a(-1,-1)||(d=Math.min(d,Math.max(u,h))),a(1,1)||(d=Math.min(d,31-Math.min(u,h))),a(1,-1)||(d=Math.min(d,Math.max(31-u,h))),a(-1,1)||(d=Math.min(d,Math.max(u,31-h))),d<9){let f=Math.sin((u+t*32)*12.99+(h+n*32)*78.23)*43758.5;(f-Math.floor(f))*8>d&&(o[(h*32+u)*4+3]=0)}}let l=this.world.gen.caves;(l.holds(t*32)?this.deep.getContext("2d"):this.g).putImageData(r,l.flat(t*32)+this.size/2,n*32+this.size/2)}update(e,t,n,s,r){this.explore(e.x,e.z);let o=Mt(Ft(e.x),Ft(e.z)),a=this.paint.has(o)?o:this.paint.values().next().value;a!==void 0&&(this.paint.delete(a),this.draw(a));let c=Ce("minimap");c.hidden=!r,r&&++this.mini%3===0&&this.view(c,1.5,[0,0],e,t,n,s,!1),Ce("map").hidden||this.view(Ce("chart"),this.scale,this.pan,e,t,n,s,!0)}view(e,t,n,s,r,o,a,c){let l=this.world.gen.caves,h=l.holds(s.x),u=O=>l.flat(O);s={x:u(s.x),z:s.z};let d=e.getContext("2d"),f=e.width,p=e.height,y=Math.sin(o),m=Math.cos(o),g=f/(e.clientWidth||f),_=f/2+n[0]*g,T=p/2+n[1]*g;t*=g;let M=(O,Z)=>{let ee=u(O)-s.x,be=Z-s.z;return[_+(m*ee-y*be)*t,T+(y*ee+m*be)*t]};d.setTransform(1,0,0,1,0,0),d.fillStyle="#1b1722",d.fillRect(0,0,f,p),d.imageSmoothingEnabled=!1,d.setTransform(m*t,y*t,-y*t,m*t,_,T),d.drawImage(h?this.deep:this.land,-this.size/2-s.x,-this.size/2-s.z),d.setTransform(1,0,0,1,0,0);let E=c?3:2,b=8*E,x=(O,Z,ee,be,Je=!1)=>{let[Y,pe]=M(O,Z);Je&&(Y=Math.max(b,Math.min(f-b,Y)),pe=Math.max(b,Math.min(p-b,pe)));let Se=ee[0].length;Y=Math.round(Y-Se*E/2),pe=Math.round(pe-ee.length*E/2),ee.forEach((Ue,ge)=>[...Ue].forEach((Ve,Pt)=>{be[Ve]&&(d.fillStyle=be[Ve],d.fillRect(Y+Pt*E,pe+ge*E,E,E))}))};for(let O of l.mouths())this.seen.has(Mt(Ft(O.x+(h?l.dx:0)),Ft(O.z)))&&x(O.x,O.z,h?u1:h1,{o:"#1c141a",x:"#a9a6a0",k:"#0b0910",w:"#e2b657"});let v=96;if(!h)for(let O=Math.floor(-this.size/2/v);O<=this.size/2/v;O++)for(let Z=Math.floor(-this.size/2/v);Z<=this.size/2/v;Z++){let ee=this.world.gen.ruinIn(O,Z);ee&&this.seen.has(Mt(Ft(ee.x),Ft(ee.z)))&&x(ee.x,ee.z,p1,{o:"#1c141a",x:"#d8d4cc",c:"#5fe0e0"})}this.home&&x(...this.home,d1,{o:"#1c141a",x:"#e2b657",d:"#7a4a2c"},!0),this.fell&&x(...this.fell,f1,{o:"#1c141a",x:"#e8574a"},!0);for(let O of a)if(x(O.x,O.z,m1,{o:"#1c141a",x:O.hue}),c&&O.name){let[Z,ee]=M(O.x,O.z);d.font='15px "Pixelify Sans", sans-serif',d.textAlign="center",d.fillStyle="#1c141a",d.fillText(O.name,Z+1,ee-11),d.fillStyle="#efe3c8",d.fillText(O.name,Z,ee-12)}let[R,A]=M(s.x,s.z),L=Math.sin(r),N=Math.cos(r),I=m*L-y*N,F=y*L+m*N,V=c?11:7;for(let[O,Z]of[[2.5,"#1c141a"],[0,"#fff6dc"]]){let ee=V+O;d.fillStyle=Z,d.beginPath(),d.moveTo(R+I*ee*1.2,A+F*ee*1.2),d.lineTo(R-I*ee*.7-F*ee*.75,A-F*ee*.7+I*ee*.75),d.lineTo(R-I*ee*.25,A-F*ee*.25),d.lineTo(R-I*ee*.7+F*ee*.75,A-F*ee*.7-I*ee*.75),d.fill()}let X=Math.min(f,p)/2-(c?18:11),G=f/2+y*X,J=p/2-m*X;d.font=(c?20:14)+'px "Pixelify Sans", sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillStyle="#1c141a",d.fillText("N",G+1.5,J+1.5),d.fillStyle="#e2b657",d.fillText("N",G,J),d.textBaseline="alphabetic"}},h1=["..ooooo..",".oxxxxxo.","oxxkkkxxo","oxkkkkkxo","oxkkkkkxo","ooooooooo"],u1=["oo...oo","owooowo","owwwwwo","owooowo","owwwwwo","owooowo","oo...oo"],d1=["...ooo...","..oxxxo..",".oxxxxxo.","oxxxxxxxo","ooxxxxxoo",".oxdddxo.",".oxdddxo.",".ooooooo."],f1=["oo...oo","oxo.oxo",".oxoxo.","..oxo..",".oxoxo.","oxo.oxo","oo...oo"],p1=["ooo.ooo","oxo.oxo","oxocoxo","oxocoxo","oxocoxo","ooooooo"],m1=[".ooo.","oxxxo","oxxxo","oxxxo",".ooo."];se();var Fn=1800,Nr=class{pos=new Float32Array(Fn*3);col=new Float32Array(Fn*4);size=new Float32Array(Fn);vel=new Float32Array(Fn*3);life=new Float32Array(Fn);max=new Float32Array(Fn);grav=new Float32Array(Fn);drag=new Float32Array(Fn);c1=new Float32Array(Fn*3);c2=new Float32Array(Fn*3);flick=new Uint8Array(Fn);next=0;geo=new vt;tmp=new Pe;rain;rainMat;constructor(e){this.geo.setAttribute("position",new Xt(this.pos,3).setUsage(Ro)),this.geo.setAttribute("aCol",new Xt(this.col,4).setUsage(Ro)),this.geo.setAttribute("aSize",new Xt(this.size,1).setUsage(Ro));let t=new ro(this.geo,new pn({uniforms:ke,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; varying vec3 vW; void main(){ vC=aCol; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); gl_PointSize=aSize; }",fragmentShader:`precision highp float; varying vec4 vC; varying vec3 vW; ${Qu}${Sl} void main(){ if(vC.a<=0.||sight(vW+vec3(0.,.5,0.))<.4||bayer(gl_FragCoord.xy)>vC.a) discard; gl_FragColor=vec4(vC.rgb,1.); }`}));t.frustumCulled=!1,t.renderOrder=5,e.add(t);let n=700,s=[];for(let o=0;o<n;o++){let a=Math.random(),c=Math.random(),l=Math.random();s.push(a,c,l,a,c,l)}let r=new vt;r.setAttribute("position",new Ye(s,3)),r.setAttribute("aEnd",new Ye(Array.from({length:n*2},(o,a)=>a%2),1)),this.rainMat=new pn({uniforms:{...ke,uAmt:{value:0},uC:{value:new D}},transparent:!0,depthWrite:!1,vertexShader:"attribute float aEnd; uniform float uTime; uniform vec3 uC; varying vec3 vW; varying float vI; void main(){ vec3 b=vec3(44.,16.,44.); vec3 q=position*b; q.y-=uTime*21.; q.x+=uTime*3.; vec3 o=uC-b*.5; vec3 w=o+mod(q-o,b); w+=vec3(-.09,.62,0.)*aEnd; vW=w; vI=position.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`precision highp float; uniform float uAmt; uniform vec3 uSky; varying vec3 vW; varying float vI; ${Sl} void main(){ if(fract(vI*37.)>uAmt||sight(vec3(vW.x,max(vW.y,uEye.y),vW.z))<.4) discard; gl_FragColor=vec4(uSky*.6+.12,.5); }`}),this.rain=new Ss(r,this.rainMat),this.rain.frustumCulled=!1,this.rain.renderOrder=6,e.add(this.rain)}emit(e,t,n,s,r,o,a,c,l,h,u=0,d=0,f=1,p=!1){let y=this.next;this.next=(y+1)%Fn,this.pos.set([e,t,n],y*3),this.vel.set([s,r,o],y*3),this.life[y]=this.max[y]=h,this.grav[y]=u,this.drag[y]=d,this.size[y]=l,this.flick[y]=p?1:0,this.tmp.set(a).multiplyScalar(f),this.c1.set([this.tmp.r,this.tmp.g,this.tmp.b],y*3),this.tmp.set(c).multiplyScalar(f),this.c2.set([this.tmp.r,this.tmp.g,this.tmp.b],y*3)}burst(e,t,n,s,r,o=2.4,a=2.2,c=2,l=.6){for(let h=0;h<s;h++){let u=Math.random()*6.28,d=o*(.3+Math.random()*.7),f=r[Math.floor(Math.random()*r.length)];this.emit(e+Math.cos(u)*.1,t,n+Math.sin(u)*.1,Math.cos(u)*d,a*(.4+Math.random()),Math.sin(u)*d,f,f,1+Math.floor(Math.random()*c),l*(.6+Math.random()*.8),9,.5)}}leaves(e,t,n,s){for(let r=0;r<s;r++)this.emit(e+(Math.random()-.5)*2.4,t+Math.random()*1.6,n+(Math.random()-.5)*2.4,(Math.random()-.5)*.8,-.3,(Math.random()-.5)*.8,[7249987,8562240,5934923][r%3],7174712,2,1.4+Math.random()*1.3,.7,.8)}fire(e,t,n,s,r){let o=34*s*r;for(let a=0;a<o+(Math.random()<o%1?0:-1)+1e-4;a++){let c=Math.random()*6.28,l=Math.random()*.17*s;this.emit(e+Math.cos(c)*l,t,n+Math.sin(c)*l,(Math.random()-.5)*.25,.9+Math.random()*.9*s,(Math.random()-.5)*.25,Math.random()<.35?16771488:16756800,13909274,Math.random()<.5*s?3:2,.32+Math.random()*.36,-.5,.6,2.4)}Math.random()<2.2*r*s&&this.emit(e,t+.3,n,(Math.random()-.5)*.8,1.6+Math.random(),(Math.random()-.5)*.8,16760928,16732192,1,1.5,-.2,.2,2.6),Math.random()<5*r*s&&this.emit(e+(Math.random()-.5)*.2,t+.8*s,n,.25,.85,.1,5920096,3618111,3,2.2,-.1,.15,.6)}update(e,t,n){for(let s=0;s<Fn;s++){if(this.life[s]<=0){this.col[s*4+3]=0;continue}this.life[s]-=e;let r=s*3,o=Math.max(0,this.life[s]/this.max[s]),a=Math.exp(-this.drag[s]*e);this.vel[r+1]-=this.grav[s]*e;for(let c=0;c<3;c++)this.vel[r+c]*=a,this.pos[r+c]+=this.vel[r+c]*e,this.col[s*4+c]=this.c2[r+c]+(this.c1[r+c]-this.c2[r+c])*o;this.col[s*4+3]=this.flick[s]?Math.max(0,Math.sin(o*3.14)*(Math.sin(this.life[s]*5+s)>-.2?1:0)):Math.min(1,o*2.5)}for(let s of["position","aCol","aSize"])this.geo.attributes[s].needsUpdate=!0;this.rain.visible=n>.02,this.rainMat.uniforms.uAmt.value=n,this.rainMat.uniforms.uC.value.set(t.x,t.y+4,t.z)}};se();var rm=new vt;rm.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));var om={value:new De(1,1)},Dl=(i,e)=>new pn({uniforms:{...e,sub:om},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; varying vec2 vUv; uniform vec2 sub; vec4 S(sampler2D t,vec2 uv){ return texture2D(t,clamp(uv,0.,1.)*sub); }"+i}),im=13,sm=37,kr=class{constructor(e){this.canvas=e;this.renderer=new ml({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ts,this.renderer.toneMapping=$n,this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.scene3.depthTexture=new oi(4,4,Dn),this.edge.uniforms.tD.value=this.scene3.depthTexture,this.resize(),addEventListener("resize",this.resized)}canvas;renderer;cam=new Es(-1,1,1,-1,.1,160);width=0;height=0;scale=1;span=16;yaw=Math.PI/4;pitch=.66;tilt=1;shake=0;alloc=new De(4,4);lines=340;off=new De;view=new De(1,1);scene3=new sn(4,4,{type:on,minFilter:pt,magFilter:pt});inked=new sn(4,4,{type:on,minFilter:Ht,magFilter:Ht,depthBuffer:!1});bloomA=this.inked.clone();bloomB=this.inked.clone();quad=new ut(rm);quadScene=new Oi;quadCam=new ws;edge=Dl(`uniform sampler2D tC,tD; uniform vec2 px; uniform float range;
    float z(vec2 o){ return S(tD,vUv+o*px).r*range; }
    void main(){ vec4 c=S(tC,vUv); float d=z(vec2(0.)),l=z(vec2(-1,0)),r=z(vec2(1,0)),u=z(vec2(0,1)),b=z(vec2(0,-1));
      float far=max(max(l-d,r-d),max(u-d,b-d)); float sil=smoothstep(.55,1.1,far);
      float cx=l+r-2.*d, cy=u+b-2.*d; float ridge=c.a*(1.-sil)*smoothstep(.035,.09,max(cx,cy))*(1.-smoothstep(.45,.6,max(cx,cy)));
      vec3 o=c.rgb*(1.-.42*sil*step(.5,c.a)-.16*sil*(1.-step(.5,c.a)))*(1.+.22*ridge); gl_FragColor=vec4(o,1.); }`,{tC:{value:this.scene3.texture},tD:{value:null},px:{value:new De},range:{value:160}});bright=Dl("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=max(S(t,vUv+vec2(x,y)*px).rgb-.72,0.); gl_FragColor=vec4(c/9.,1.); }",{t:{value:this.inked.texture},px:{value:new De}});blur=Dl("uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=S(t,vUv).rgb*.227; c+=(S(t,vUv+d*1.38).rgb+S(t,vUv-d*1.38).rgb)*.316; c+=(S(t,vUv+d*3.23).rgb+S(t,vUv-d*3.23).rgb)*.07; gl_FragColor=vec4(c,1.); }",{t:{value:null},d:{value:new De}});final=Dl(`uniform sampler2D tC,tB; uniform vec2 lo,off,view; uniform float up,soft,tilt,sat,hurt; uniform vec3 tint;
    void main(){ vec2 t=vUv*view+off+(lo-view)*.5, p=t/lo;
      // Flat texels whose borders are blended over one screen pixel, so uneven enlargements neither shimmer nor blur.
      vec2 h=fract(t)-.5; float rr=.5-.5/up; vec2 n=(floor(t)+.5+(h-clamp(h,-rr,rr))*up)/lo; vec3 c=S(tC,n).rgb;
      float e=smoothstep(.27,.52,abs(vUv.y-.5))*tilt; if(e>.01){ vec3 b=vec3(0.); float w=0.; for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){ float k=1./(1.+float(x*x+y*y)*.5); b+=S(tC,p+vec2(x,y)*1.15*soft*e/lo).rgb*k; w+=k; } c=mix(c,b/w,min(1.,e*1.6)); }
      c+=S(tB,p).rgb*1.15; c*=tint; float g=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(g),c,sat),0.);
      c=c*(1.+c*.12)/(1.+c*.42)*1.16;
      vec2 q=vUv-.5; float v=dot(q,q); c*=1.-v*.55; c=mix(c,vec3(.45,.02,.02),hurt*smoothstep(.12,.5,v)*.7);
      c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c,1.); }`,{tC:{value:this.inked.texture},tB:{value:this.bloomA.texture},lo:{value:new De},off:{value:new De},view:{value:new De},up:{value:1},soft:{value:1},tilt:{value:1},sat:{value:1.12},hurt:{value:0},tint:{value:new Pe(1,1,1)}});resized=()=>this.resize();dispose(){removeEventListener("resize",this.resized),this.renderer.dispose(),this.renderer.forceContextLoss()}resize(){let e=devicePixelRatio||1,t=Math.max(2,Math.round(innerWidth*e)),n=Math.max(2,Math.round(innerHeight*e));this.scale=Math.max(1,Math.round(n/340)),this.lines=n/this.scale,this.renderer.setPixelRatio(1),this.renderer.setSize(t,n,!1);let s=Math.min(n,this.lines*sm/im);this.alloc.set(this.pad(s*t/n),this.pad(s));let{x:r,y:o}=this.alloc;this.scene3.setSize(r,o),this.inked.setSize(r,o),this.bloomA.setSize(r/2,o/2),this.bloomB.setSize(r/2,o/2),this.fit()}pad(e){return 2*Math.ceil(e/2)+4}fit(){let e=this.canvas.width,t=this.canvas.height,n=Math.min(t,this.lines*Math.max(1,Math.min(sm,this.span)/im)),s=n*e/t;this.view.set(s,n);let r=this.width=Math.min(this.alloc.x,this.pad(s)),o=this.height=Math.min(this.alloc.y,this.pad(n));for(let c of[this.scene3,this.inked])c.viewport.set(0,0,r,o);for(let c of[this.bloomA,this.bloomB])c.viewport.set(0,0,r/2,o/2);om.value.set(r/this.alloc.x,o/this.alloc.y),this.edge.uniforms.px.value.set(1/r,1/o),this.bright.uniforms.px.value.set(1/r,1/o);let a=this.final.uniforms;a.lo.value.set(r,o),a.view.value.copy(this.view),a.up.value=t/n,a.soft.value=n/this.lines}r=new D;u=new D;f=new D;aim(e){this.fit();let t=Math.cos(this.pitch),n=Math.sin(this.pitch),s=Math.sin(this.yaw),r=Math.cos(this.yaw);this.f.set(-s*t,-n,-r*t),this.r.set(r,0,-s),this.u.crossVectors(this.r,this.f);let o=this.span/this.view.y,a=e.dot(this.r),c=e.dot(this.u),l=Math.floor(a/o)*o,h=Math.floor(c/o)*o;this.off.set((a-l)/o,(c-h)/o),this.final.uniforms.off.value.copy(this.off);let u=this.cam;u.position.copy(e).addScaledVector(this.r,l-a).addScaledVector(this.u,h-c).addScaledVector(this.f,-70),u.up.set(0,1,0),u.lookAt(u.position.x+this.f.x,u.position.y+this.f.y,u.position.z+this.f.z),u.top=o*this.height/2,u.bottom=-u.top,u.right=o*this.width/2,u.left=-u.right,u.updateProjectionMatrix(),u.updateMatrixWorld()}get right(){return this.r}get up(){return this.u}get forward(){return this.f}ray(e,t,n){let s=this.view,r=this.off;return n.set(((e/innerWidth-.5)*s.x+r.x)*2/this.width,((.5-t/innerHeight)*s.y+r.y)*2/this.height,-1).unproject(this.cam)}toScreen(e){let t=e.clone().project(this.cam),n=this.view,s=this.off;return{x:((t.x*this.width/2-s.x)/n.x+.5)*innerWidth,y:(.5-(t.y*this.height/2-s.y)/n.y)*innerHeight}}blit(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.quadCam)}render(e){this.renderer.setRenderTarget(this.scene3),this.renderer.render(e,this.cam),this.blit(this.edge,this.inked),this.blit(this.bright,this.bloomA);for(let t=1;t<=2;t++)this.blur.uniforms.t.value=this.bloomA.texture,this.blur.uniforms.d.value.set(t*2/this.width,0),this.blit(this.blur,this.bloomB),this.blur.uniforms.t.value=this.bloomB.texture,this.blur.uniforms.d.value.set(0,t*2/this.height),this.blit(this.blur,this.bloomA);this.final.uniforms.tilt.value=this.tilt,this.blit(this.final,null)}};se();function Nl(i,e,t,n,s,r=!1){let o=bh(i),a=[],c=[],l=[],h=[],u=[],d=[],f=e.reduce((m,g)=>m+g[3]**2,0),p=e.reduce((m,g)=>m+g[1],0)/e.length;for(let[m,g,_,T]of e)for(let M=0,E=Math.round(t*T**2/f);M<E;M++){let b=o()*6.283,x=r?-.2+o()*.5:o()*1.75-.75,v=Math.sqrt(1-x*x),R=T*(.72+.28*o()),A=Math.cos(b)*v,L=x,N=Math.sin(b)*v,I=m+A*R,F=g+L*R*(r?.7:.82),V=_+N*R,X=a.length/3,G=n*(.8+.45*o()),J=new D(A+m*.35,L+.45+(F-p)*.22,N+_*.35).normalize(),O=.88+.24*o();for(let[Z,ee]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])a.push(I,F,V),c.push(J.x,J.y,J.z),l.push(O,O,O),h.push(Z*G,ee*G),u.push((s+.5+Z)/8,(.5+ee)*.5);d.push(X,X+1,X+2,X,X+2,X+3)}let y=new vt;return y.setAttribute("position",new Ye(a,3)),y.setAttribute("normal",new Ye(c,3)),y.setAttribute("color",new Ye(l,3)),y.setAttribute("aCorner",new Ye(h,2)),y.setAttribute("aUv",new Ye(u,2)),y.setIndex(d),y}var xd=(i,e,t,n,s,r=.1)=>{let o=new Ie().cyl(i*.8,i,t*.5,7,n,0,t*.25,0).cyl(e,i*.8,t*.5,7,s,r*.5,t*.75,0,0,0,-r*.4);for(let a=0;a<4;a++){let c=a*1.57+.4;o.box(i*.7,.28,i*1.1,n,Math.cos(c)*i*.95,.08,Math.sin(c)*i*.95,.5,-c+1.57,0)}return o},yd={oak:[0,1,2].map(i=>({solid:xd(.3,.16,3.4,6112817,7033401,.15*(i-1)).cyl(.06,.12,1.5,5,7033401,.5,2.7,.1,0,0,-.9).cyl(.05,.11,1.3,5,6112817,-.45,2.9,-.15,0,0,.9).done(),leaf:Nl(11+i,[[0,4.4,0,1.45],[1.05,3.6,.35,1.05],[-1,3.75,-.3,1.1],[.1+i*.2,3.5,-1,.95],[-.2,3.45,1.05,.95]],230,.95,0),tints:[6263872,7249987,5211716,8562240,5934923]})),birch:[0,1].map(i=>({solid:(()=>{let e=xd(.19,.1,4.2,14276296,15131606,.2*(i-.5));for(let t=0;t<7;t++)e.box(.2,.05,.12,4012598,.07*Math.cos(t*2.4),.5+t*.47,.12*Math.sin(t*2.4)+.06);return e.done()})(),leaf:Nl(31+i,[[0,5,0,1],[.45,4.1,.2,.85],[-.45,3.9,-.2,.85],[0,3.2,.3,.65]],130,.75,1),tints:[10336843,11779918,8826959,13677893]})),pine:[0,1].map(i=>({solid:xd(.27,.07,6.2,5061164,5784111,0).done(),leaf:Nl(51+i,[[0,1.9,0,1.75],[0,2.8,0,1.5],[0,3.7,0,1.22],[0,4.6,0,.95],[0,5.4,0,.66],[0,6.1,0,.36]],210,.95,3,!0),tints:[3959628,4485714,3498064,5143116]})),berry:[{solid:(()=>{let i=new Ie,e=bh(5);for(let t=0;t<13;t++){let n=e()*6.28,s=.42+e()*.1;i.ball(.065,14168650,Math.cos(n)*s,.3+e()*.45,Math.sin(n)*s,1,1,1,0)}return i.done()})(),leaf:Nl(71,[[0,.42,0,.5]],34,.5,2),tints:[5016133,6001735]}],mushroom:[{solid:new Ie().cyl(.05,.07,.2,6,15655887,0,.1,0).cyl(.03,.17,.13,8,13195327,0,.25,0).cyl(.035,.05,.13,6,15655887,.2,.06,.08).cyl(.02,.11,.09,8,14184525,.2,.16,.08).cyl(.03,.04,.09,6,15655887,-.13,.05,.14).cyl(.02,.09,.07,8,13195327,-.13,.12,.14).done()}],rock:[0,1].map(i=>({solid:new Ie().ball(.8,9145738,0,.35,0,1,.8,.9).ball(.45,8159102,.6,.18,.35-i*.7,1,.8,1).box(.5,.06,.4,7049032,-.05,.98,0,.1).rough(.09,i+2).done()})),iron:[{solid:(()=>{let i=new Ie().ball(.82,7236201,0,.4,0,1,.9,.9).ball(.4,6446686,-.6,.2,.35);for(let e=0;e<9;e++)i.box(.2,.16,.2,e%3?13072970:14721136,Math.cos(e*2.4)*.66,.35+e%4*.2,Math.sin(e*2.4)*.62,e,e,0);return i.rough(.05).done()})()}],coal:[{solid:(()=>{let i=new Ie().ball(.8,8027002,0,.35,0,1,.85,.9).ball(.4,7171694,.6,.2,.3);for(let e=0;e<9;e++)i.box(.24,.2,.24,1907746,Math.cos(e*2.4)*.6,.35+e%4*.18,Math.sin(e*2.4)*.58,e,e,0);return i.rough(.05).done()})()}],branch:[{solid:new Ie().cyl(.05,.07,.95,5,8084540,0,.07,0,0,0,1.57).cyl(.03,.04,.45,5,9071175,.15,.09,.16,0,.8,1.5).cyl(.03,.04,.35,5,8084540,-.2,.09,-.12,0,-.9,1.5).done()}],pebble:[{solid:new Ie().ball(.15,10724511,0,.08,0,1.2,.8,1,0).ball(.11,9343116,.23,.06,.08,1,.8,1,0).ball(.09,11842732,-.12,.05,.2,1,.8,1,0).done()}],reed:[{solid:(()=>{let i=new Ie;for(let e=0;e<9;e++){let t=e*2.4,n=.05+e%3*.07;i.box(.045,.75+e%4*.12,.045,e%2?12170076:9413197,Math.cos(t)*n,.42,Math.sin(t)*n,Math.sin(t)*.22,0,-Math.cos(t)*.22),e%2&&i.box(.08,.17,.08,14271098,Math.cos(t)*(n+.1),.86+e%4*.06,Math.sin(t)*(n+.1))}return i.done()})()}],pillar:[{solid:new Ie().box(1,.3,1,8816767,0,.12,0).cyl(.36,.42,2.3,8,10592919,0,1.4,0).box(.8,.2,.8,9606282,.05,2.55,0,.06).box(.5,.07,.5,7180108,.05,2.68,0).rough(.05).done()}],monolith:[{solid:new Ie().box(1.15,4.1,.7,4936288,0,1.95,0,0,0,.03).box(1.7,.35,1.3,8224889,0,.12,0).rough(.06).done()}],cache:[{solid:new Ie().box(.75,.4,.5,6970175,0,.2,0).box(.79,.16,.54,8351049,0,.47,0).box(.09,.6,.57,6056818,-.25,.28,0).box(.09,.6,.57,6056818,.25,.28,0).box(.12,.14,.05,14266970,0,.38,.28).done()}],cave_mouth:[{solid:(()=>{let i=new Ie;for(let e=0;e<11;e++){let t=1.5350000000000001+e/10*4.78,n=1-Math.abs(e-5)/5,s=1.15;i.ball(.42+.2*n,[9145738,8159102,9606287][e%3],Math.sin(t)*s,.2+.35*n,Math.cos(t)*s,1,.9+.7*n,1),e%3===1&&i.box(.5,.07,.4,7049032,Math.sin(t)*s,.62+.9*n,Math.cos(t)*s,.1,t)}i.rough(.08,5).cyl(1.05,1.05,.06,12,723216,0,.05,0);for(let e of[-.26,.26])i.box(.08,1.3,.08,8084540,e*.707+.1,.45,-e*.707+.1,.3,.785);for(let e of[.35,.75])i.box(.56,.07,.07,10122055,.1+e*.12,e,.1+e*.12,0,.785);return i.done()})()}],ladder:[{solid:(()=>{let i=new Ie;for(let e of[-.3,.3])i.box(.1,4.6,.1,8084540,e*.707,2.25,-e*.707);for(let e=0;e<9;e++)i.box(.62,.08,.08,e%2?10122055:9071175,0,.35+e*.5,0,0,.785);for(let e=0;e<6;e++){let t=e*1.05+.3;i.ball(.16+e%3*.05,8159102,Math.cos(t)*.62,.08,Math.sin(t)*.62,1,.8,1,0)}return i.done()})()}],crystal:[0,1].map(i=>({solid:new Ie().ball(.5,6117732,0,.12,0,1.2,.6,1).rough(.06,i+3).done(),glow:(()=>{let e=new Ie;for(let t=0;t<6;t++){let n=t*1.05+i,s=t?.55+(t*7+i*3)%5*.09:1.15,r=t?.42:.06,o=t?.26:0;e.add(new ts(.02,.09,s*.35,5).translate(0,s*.82,0),12578815,Math.cos(n)*o,.18,Math.sin(n)*o,Math.sin(n)*r,0,-Math.cos(n)*r).add(new ts(.09,.12,s*.65,5).translate(0,s*.33,0),7324910,Math.cos(n)*o,.18,Math.sin(n)*o,Math.sin(n)*r,0,-Math.cos(n)*r)}return e.done()})()})),spire:[0,1].map(i=>({solid:new Ie().cyl(.03,.34,1.9,7,7696250,0,.92,0,.04,0,i?.06:-.05).cyl(.02,.2,.9,6,6775404,.34,.42,.12).cyl(.02,.17,.6,6,8354180,-.28,.28,.2-i*.4).rough(.05,i+7).done()})),glowcap:[{solid:new Ie().cyl(.035,.05,.3,6,13623510,0,.15,0).cyl(.03,.04,.18,6,13623510,.2,.09,.1).cyl(.025,.035,.13,6,13623510,-.16,.07,.13).done(),glow:new Ie().cyl(.04,.2,.14,8,5628080,0,.34,0).cyl(.03,.13,.1,8,4575144,.2,.2,.1).cyl(.02,.1,.08,8,5628080,-.16,.15,.13).done()}],hoard:[{solid:new Ie().box(.95,.46,.6,4863268,0,.23,0).box(.99,.2,.64,5915184,0,.55,0).box(1.01,.08,.66,8226704,0,.44,0).box(.1,.68,.67,8226704,-.34,.33,0).box(.1,.68,.67,8226704,.34,.33,0).box(.18,.2,.06,14857815,0,.42,.34).box(.05,.08,.07,2365980,0,.4,.35).done()}]},Ur=class{constructor(e,t){this.w=t;let n=Rt("prop"),s=Rt("leaf"),r=$0();for(let c of Object.keys(yd))yd[c].forEach((l,h)=>{l.solid&&this.pools.set(`${c}${h}s`,new Gi(e,l.solid,n)),l.glow&&this.pools.set(`${c}${h}g`,new Gi(e,l.glow,this.glow[c==="glowcap"?1:0],!1)),l.leaf&&this.pools.set(`${c}${h}l`,new Gi(e,l.leaf,s,!0,r))});let o=new Ie;for(let c=0;c<5;c++)o.box(.32-c%2*.14,.07,.03,6750176,(c%3-1)*.1,.9+c*.5,.39).box(.07,.3,.03,6750176,((c+1)%3-1)*.16,1.1+c*.5,.39);let a=Rt("prop",{emissive:3797200,emissiveIntensity:1});this.pools.set("runes",new Gi(e,o.done(),a,!1)),this.runes=this.pools.get("runes").mesh,this.runeMat=a}w;pools=new Map;glow=[Rt("prop",{emissive:3114680,emissiveIntensity:.8}),Rt("prop",{emissive:2072440,emissiveIntensity:.8})];shakes=new Map;dirty=!0;runes;runeMat;shake(e,t){this.shakes.set(e.join(),t),this.dirty=!0}update(e){for(let[c,l]of this.shakes)e-l>.4&&this.shakes.delete(c);if(!this.dirty&&!this.shakes.size)return;this.dirty=!1;let t=new Map,n=new Map,s=(c,l,h)=>{let u=t.get(c);u||(t.set(c,u=[]),n.set(c,[])),u.push(l),n.get(c).push(h)},r=new Pe(1,1,1),o=new Sn,a=new In;for(let c of this.w.chunks.values())for(let l of c.props){if(c.gone.has(l.i))continue;let h=yd[l.k],u=Math.floor(l.v*.999*h.length),d=h[u],f=this.shakes.get(`${l.cx},${l.cz},${l.i}`),p=f===void 0?0:Math.sin((e-f)*45)*.045*(1-(e-f)/.4),y=new ot().compose(new D(l.x,l.y-.04,l.z),o.setFromEuler(a.set(p,l.k==="monolith"?l.r*.1:l.k==="cave_mouth"?0:l.r,p)),new D(l.s,l.s,l.s));d.solid&&s(`${l.k}${u}s`,y,r),d.glow&&s(`${l.k}${u}g`,y,r),d.leaf&&s(`${l.k}${u}l`,y,new Pe(d.tints[Math.floor(l.v*97%1*d.tints.length)])),l.k==="monolith"&&s("runes",y,r)}for(let[c,l]of this.pools)l.fill(t.get(c)??[],n.get(c)??[])}*near(e,t,n,s){for(let r of this.w.propsNear(t,n,s))r.k===e&&(yield r)}};se();var Zn=i=>new Pe(i),vd={noon:Zn(16773330),low:Zn(16751182),moon:Zn(8365055)},_d={day:Zn(10404846),low:Zn(10849208),night:Zn(3297423)},bd={day:Zn(9225458),low:Zn(15771516),night:Zn(1320264)},Fr=class{sun=new vo(16777215,3);hemi=new go(16777215,7039557,1);pool=[];cave=!1;rain=0;grey=0;mist=0;night=0;constructor(e){let t=this.sun.shadow;this.sun.castShadow=!0,t.mapSize.set(2048,2048),t.camera.near=1,t.camera.far=150,t.bias=-6e-4,t.normalBias=.035,e.add(this.sun,this.sun.target,this.hemi);for(let n=0;n<7;n++){let s=new yo(16751690,0,11,1.5);this.pool.push(s),e.add(s)}}update(e,t,n,s,r,o,a){let c=(x,v)=>x+(v-x)*Math.min(1,e*.35);this.rain=c(this.rain,s==="rain"?1:0),this.grey=c(this.grey,s==="clear"?0:s==="cloudy"?.6:1),this.mist=c(this.mist,s==="mist"?1:s==="rain"?.25:0);let l=Hs(n),h=-Math.cos(l*Math.PI*2),u=this.night=Gs(n),d=Gn(.62,.12,h)*(1-u),f=1-this.grey*.62,p=(l-.25)*Math.PI*2,y=h>.02,m=y?Math.max(.3,Math.min(1.12,h*1.25)):.95,g=y?-.9+p*.55:.9;this.sun.position.set(Math.cos(g)*Math.cos(m),Math.sin(m),Math.sin(g)*Math.cos(m)).multiplyScalar(70);let _=o.span*1.55+8,T=this.sun.shadow.camera;Math.abs(T.right-_)>1.5&&(T.left=T.bottom=-_,T.right=T.top=_,T.updateProjectionMatrix());let M=_*2/512;this.sun.target.position.set(Math.round(r.x/M)*M,r.y,Math.round(r.z/M)*M),this.sun.position.add(this.sun.target.position);let E=Math.min(1,Math.abs(h-.02)/.1);this.sun.color.copy(vd.noon).lerp(vd.low,d).lerp(vd.moon,y?0:1),this.sun.intensity=(y?3.5-d*.6:.95)*f*E,this.hemi.color.copy(_d.day).lerp(_d.low,d*.8).lerp(_d.night,u),this.hemi.groundColor.set(7303240).lerp(Zn(1712960),u),this.hemi.intensity=1.5-u*.72+this.grey*.15*(1-u),ke.uSky.value.copy(bd.day).lerp(bd.low,d).lerp(bd.night,u).lerp(Zn(8227220),this.grey*.5*(1-u)),ke.uCloud.value=(.6-this.grey*.5)*(1-u*.7),ke.uBand.value=.17-u*.115,ke.uWet.value=this.rain,ke.uWind.value=1+this.rain*1.3,ke.uSight.value=jt*(1-this.mist*.52),ke.uInk.value.set(395021).lerp(Zn(5858156),this.mist*.5*(1-u));let b=o.final.uniforms;b.sat.value=1.03-this.grey*.22,b.tint.value.setRGB(1+d*.05-u*.08,1-d*.02,1-d*.08+u*.1),this.cave&&(this.rain=this.mist=0,this.sun.intensity=0,this.hemi.color.set(5925526),this.hemi.groundColor.set(2761779),this.hemi.intensity=.42,ke.uSky.value.set(1846336),ke.uCloud.value=0,ke.uBand.value=.055,ke.uWet.value=0,ke.uWind.value=.3,ke.uSight.value=jt,ke.uInk.value.set(328713),b.sat.value=1.03,b.tint.value.setRGB(.95,1,1.07)),a.sort((x,v)=>Math.hypot(x.x-r.x,x.z-r.z)-Math.hypot(v.x-r.x,v.z-r.z)),this.pool.forEach((x,v)=>{let R=a[v];if(!R||Math.hypot(R.x-r.x,R.z-r.z)>40){x.intensity=0;return}x.position.set(R.x,R.y,R.z),x.color.set(R.color??16751690),x.intensity=R.power*(.3+.7*Math.max(this.cave?1:u,this.grey*.4,d*.6))*(R.color?.85+.15*Math.sin(t*1.3):.9+.1*Math.sin(t*11+v*3)*Math.sin(t*7.3+v))})}};se();var g1=Rt("terrain"),x1=Rt("water",{transparent:!0,depthWrite:!1}),y1=Rt("grass"),qi=i=>new Pe(i),v1={[tt.grass]:qi(7576140),[tt.forest]:qi(7304248),[tt.sand]:qi(14206092),[tt.stone]:qi(9277323),[tt.moss]:qi(6064704),[tt.cave]:qi(7038320),[tt.rock]:qi(1578268)},_1=qi(11117655),b1=qi(5082214),kl=new Pe;function M1(i,e,t,n){let s=i.chunkAt(e,t),r=s?s.ground[(t-s.cz*32)*32+e-s.cx*32]:i.gen.ground(e,t,(o,a)=>i.h(o,a));if(n.copy(v1[r]),r===tt.grass||r===tt.moss){let o=Vs(i.gen.seed+70,e/45,t/45,2);n.lerp(o>0?_1:b1,Math.min(.6,Math.abs(o)*1.2))}return n}var Or=class{constructor(e,t){this.w=e;this.c=t;this.group.add(this.ground());let n=this.water();n&&this.group.add(n),this.regrass()}w;c;group=new xt;grass=null;corners(){let e=33,t=this.c.cx*32,n=this.c.cz*32,s=[],r=new Float32Array(e*e*3),o=(a,c)=>s[(c+1)*34+a+1];for(let a=-1;a<=32;a++)for(let c=-1;c<=32;c++)s.push(M1(this.w,t+c,n+a,new Pe));for(let a=0;a<e;a++)for(let c=0;c<e;c++)kl.copy(o(c,a)).add(o(c-1,a)).add(o(c,a-1)).add(o(c-1,a-1)).multiplyScalar(.25),r.set([kl.r,kl.g,kl.b],(a*e+c)*3);return r}col;tops(){let{c:e}=this,t=34,n=new Float32Array(t*t),s=this.w.gen.caves,r=s.holds(e.cx*32);for(let o=-1;o<=32;o++)for(let a=-1;a<=32;a++){let c=e.h(a,o);n[(o+1)*t+a+1]=r&&c>=Ki?s.shown(e.cx*32+a,e.cz*32+o):c}return(o,a)=>n[(a+1)*t+o+1]}ground(){let{c:e}=this,t=e.cx*32,n=e.cz*32,s=33,r=[],o=[],a=[],c=[],l=[];this.col=this.corners();let h=this.tops(),u=(f,p,y)=>{let m=r.length/3;for(let[g,_,T,M,E,b]of f){r.push(t+g,_,n+T),o.push(...p);let x=(E*s+M)*3;a.push(this.col[x],this.col[x+1],this.col[x+2]),c.push(b<0?0:1+y,Math.max(b,0))}l.push(m,m+1,m+2,m,m+2,m+3)};for(let f=0;f<32;f++)for(let p=0;p<32;p++){let y=h(p,f),m=e.ground[f*32+p],g=m===tt.stone||m>=tt.cave?1:0;u([[p,y,f,p,f,-1],[p,y,f+1,p,f+1,-1],[p+1,y,f+1,p+1,f+1,-1],[p+1,y,f,p+1,f,-1]],[0,1,0],g);let _=(T,M,E,b,x,v)=>{T<y&&u([[M,y,E,M,E,0],[M,T,E,M,E,y-T],[b,T,x,b,x,y-T],[b,y,x,b,x,0]],v,g)};_(h(p,f+1),p,f+1,p+1,f+1,[0,0,1]),_(h(p,f-1),p+1,f,p,f,[0,0,-1]),_(h(p+1,f),p+1,f+1,p+1,f,[1,0,0]),_(h(p-1,f),p,f,p,f+1,[-1,0,0])}let d=new ut(am(r,o,a,c,l),g1);return d.castShadow=d.receiveShadow=!0,d}water(){let{c:e}=this,t=e.cx*32,n=e.cz*32,s=[],r=[],o=[],a=[],c=[],l=(u,d)=>{let f=0;for(let[p,y]of[[0,0],[-1,0],[0,-1],[-1,-1]])f+=Math.max(0,-.25-e.h(Math.max(-1,u+p),Math.max(-1,d+y)));return f/4};for(let u=0;u<32;u++)for(let d=0;d<32;d++){if(e.h(d,u)>=-.25)continue;let f=s.length/3;for(let[p,y]of[[0,0],[0,1],[1,1],[1,0]])s.push(t+d+p,-.25,n+u+y),r.push(0,1,0),o.push(1,1,1),a.push(0,l(d+p,u+y));c.push(f,f+1,f+2,f,f+2,f+3)}if(!c.length)return null;let h=new ut(am(s,r,o,a,c),x1);return h.receiveShadow=!0,h.renderOrder=2,h}regrass(){this.grass&&(this.group.remove(this.grass),this.grass.geometry.dispose());let{c:e,w:t}=this,n=t.gen.seed,s=e.cx*32,r=e.cz*32,o=33,a=new Set;for(let d of e.pieces.values())if(un(d.t)==="foundation")for(let f=-1;f<1;f++)for(let p=-1;p<1;p++)a.add((d.z+p-r)*32+d.x+f-s);else d.t==="soil"&&a.add((Math.floor(d.z)-r)*32+Math.floor(d.x)-s);for(let d of e.props)if(d.k==="cave_mouth")for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++){let y=Math.floor(d.x)+f-s,m=Math.floor(d.z)+p-r;y>=0&&m>=0&&y<32&&m<32&&a.add(m*32+y)}let c=[],l=[],h=[];for(let d=0;d<32;d++)for(let f=0;f<32;f++){let p=e.ground[d*32+f];if(p===tt.sand||p===tt.stone||p>=tt.cave||a.has(d*32+f))continue;let y=s+f,m=r+d,g=e.h(f,d),_=kt(n+80,y/11,m/11),T=p===tt.forest?1.6+_*2:4+_*2.4;for(let M=0;M<T;M++){let E=Ke(n+81+M,y,m),b=Ke(n+91+M,y,m),x=Ke(n+101+M,y,m),v=(d*o+f)*3,R=F=>(this.col[v+F]*(1-E)+this.col[v+3+F]*E)*(1-b)+(this.col[v+o*3+F]*(1-E)+this.col[v+o*3+3+F]*E)*b,A=kt(n+110,y/14,m/14),L=Math.floor(x*2.99),N=.34+.24*x+.1*_;p!==tt.forest&&A>.12&&x<.05+A*.14?(L=3+Math.floor(((kt(n+111,y/20,m/20)+1)*2+E)%4),N=.5):p!==tt.grass&&x>.86&&(L=7,N=.7);let I=.95+.16*Ke(n+120,y+M,m);c.push(y+E,g,m+b,N),l.push(R(0)*I,R(1)*I,R(2)*I),h.push(L)}}if(!h.length){this.grass=null;return}let u=new _o;u.setAttribute("position",new Ye(new Float32Array(12),3)),u.setAttribute("normal",new Ye([0,1,0,0,1,0,0,1,0,0,1,0],3)),u.setAttribute("aCorner",new Ye([-.5,0,.5,0,.5,1,-.5,1],2)),u.setIndex([0,1,2,0,2,3]),u.setAttribute("aOff",new bi(new Float32Array(c),4)),u.setAttribute("color",new bi(new Float32Array(l),3)),u.setAttribute("aKind",new bi(new Float32Array(h),1)),u.instanceCount=h.length,u.boundingSphere=new Xn(new D(s+32/2,e.h(32/2,32/2),r+32/2),32),this.grass=new ut(u,y1),this.grass.receiveShadow=!0,this.group.add(this.grass)}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{e instanceof ut&&e.geometry.dispose()})}};function am(i,e,t,n,s){let r=new vt;return r.setAttribute("position",new Ye(i,3)),r.setAttribute("normal",new Ye(e,3)),r.setAttribute("color",new Ye(t,3)),r.setAttribute("aSide",new Ye(n,2)),r.setIndex(s),r.computeBoundingSphere(),r}var Md=.64,S1=.2,cm=1.4,w1=new Set(["KeyW","KeyA","KeyS","KeyD"]),lm=new Set(["arrow","rock","bobber"]),Ul=(i,e)=>((i-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,Fl=class{constructor(e,t,n,s,r,o,a){this.net=e;this.sound=n;this.id=t.id,ke.uSightOn.value=t.sight?1:0,this.world=new qs(new Pr(t.seed,t.size)),this.clock=t.clock,this.weather=t.weather,this.voice=a,this.map=new Ll(this.world,t.size,t.seen),this.map.home=t.home,this.map.fell=t.fell,ke.uAtlas.value=wl(),this.pipe=new kr(Ce("view")),this.scene.background=ke.uInk.value,this.scene.matrixWorldAutoUpdate=!0,this.props=new Ur(this.scene,this.world),this.structs=new Tl(this.scene,this.world),this.sky=new Fr(this.scene),this.parts=new Nr(this.scene),this.builder=new Pl(this.scene,this.world,this.pipe),this.look={name:s,hue:r,hair:o,hand:null,eq:{head:null,body:null,off:null}},this.avatar.dress(this.look),this.scene.add(this.avatar.root,this.tile),this.tile.visible=!1,this.tile.renderOrder=8,Ce("labels").append(this.prompt,this.meLabel),this.ui=new Rl(c=>e.send(c),()=>this.stations(),c=>n.play(c),()=>this.relook(),()=>this.toggleMic()),this.ui.onSettings=()=>this.applySettings(),this.applySettings();for(let c of t.blocked)this.ui.meet(c,"Blocked player",!0);this.bindInput()}net;sound;world;pipe;scene=new Oi;ui;voice;views=new Map;queue=[];props;structs;sky;parts;builder;me=_l(0,0,0);prev=new D;err=new D;pos=new D;yaw=0;started=!1;seq=0;pending=[];acc=0;ents=new Map;clockOff=null;avatar=new Dr(!0);look;myAct=0;myActN=0;myActUntil=0;mySay=null;clock=400;weather="clear";stats={hp:100,food:100,dead:!1};hurt=0;keys=new Set;mouse={x:innerWidth/2,y:innerHeight/2,l:!1,m:!1};aimOn=!1;paused=!1;focus=new D;camYaw=Math.PI/4;zoom=Number(Me.getItem("zoom")??13);smoothY=0;horizon=new Float32Array(Ut*ei);horizonKey="";version=0;nextUse=0;ground=null;target=null;hovered=!1;prompt=ae("div",{className:"label under"},ae("div"));meLabel=ae("div",{className:"label"},ae("div"));aiming=!1;stepAcc=0;forest=0;left=!1;perf={fps:0,ms:0,frames:0,t:0,work:0};id;map;idleLimit=5*6e4;active=performance.now();micLost=!1;applySettings(){this.sound.volumes(Tn),this.voice.volume=Tn.voice,this.voice.mode=Tn.openMic?"open":"push"}idle(){(this.keys.size||this.voice.pressed)&&(this.active=performance.now()),!(performance.now()-this.active<this.idleLimit)&&(this.voice.away=!0,this.voice.on&&(this.voice.disable(),this.micLost=!0),this.micStatus())}stir(){this.active=performance.now(),this.voice.away&&(this.voice.away=!1,this.micLost&&this.ui.note("Welcome back. You can hear people again. Press V to turn your microphone back on."),this.micLost=!1)}async toggleMic(){this.voice.on?this.voice.disable():await this.voice.enable(),this.voice.error&&this.ui.note(this.voice.error,!0)}handlers(){let e=t=>t;return{chunk:e(t=>{let n=this.world.chunk(t.cx,t.cz)??this.world.load(t.cx,t.cz);n.gone=new Set(t.gone);for(let s of t.pieces)this.world.addPiece(s);this.queue.push({cx:t.cx,cz:t.cz}),this.map.touch(t.cx,t.cz),this.touched()}),marks:e(t=>{this.map.home=t.home,this.map.fell=t.fell}),unchunk:e(t=>{let n=Mt(t.cx,t.cz);this.views.get(n)?.dispose(),this.views.delete(n),this.queue=this.queue.filter(s=>s.cx!==t.cx||s.cz!==t.cz),this.world.unload(t.cx,t.cz),this.touched()}),prop:e(t=>{let n=this.world.chunk(t.cx,t.cz);n&&(this.world.setGone(n,t.i,t.gone),this.map.touch(t.cx,t.cz),this.touched())}),piece:e(t=>{let n=this.world.findPiece(t.p.id,t.p.x,t.p.z,1);n&&this.world.removePiece(n),this.world.addPiece(t.p),this.pieceChanged(t.p)}),unpiece:e(t=>{let n=this.world.findPiece(t.id,t.x,t.z,1);n&&(this.world.removePiece(n),this.pieceChanged(n))}),ent:e(t=>{let n=this.ents.get(t.id);n||(n={id:t.id,kind:t.k,by:t.by,actor:Il(t.k),buf:[],act:0,actN:0,pos:new D,yaw:0,speed:0,stepAt:0},n.actor.root.visible=!1,this.scene.add(n.actor.root),this.ents.set(t.id,n)),t.look&&(n.look=t.look,n.actor.dress?.(t.look),this.ui.meet(t.id,t.look.name),n.label||Ce("labels").append(n.label=ae("div",{className:"label"},ae("div"))))}),snap:e(t=>this.snapshot(t)),inv:e(t=>{this.ui.sel=t.sel,this.ui.setInv(t.inv,t.eq)}),box:e(t=>{this.ui.box=t,this.ui.packOpen||(Ce("pack").hidden=!1,this.sound.play("door")),this.ui.pack()}),unbox:e(()=>{this.ui.box=null,this.ui.packOpen&&this.ui.pack()}),stats:e(t=>{t.s.hp<this.stats.hp-2&&(this.hurt=1),this.stats=t.s,Ce("fallen").hidden=!t.s.dead,t.s.dead&&this.ui.closeAll()}),fx:e(t=>this.effect(t)),note:e(t=>this.ui.note(t.m,t.bad)),report:e(t=>{t.id!==this.id&&this.ui.meet(t.id,t.who),this.ui.reports.push(t),this.ui.note(`${t.by} reported ${t.who}. Press P to see why.`),this.ui.renew()}),got:e(t=>this.ui.got(t.id,t.n)),chat:e(t=>{if(t.id===this.id){this.ui.chat("You",t.m),this.mySay={text:t.m,until:performance.now()+7e3};return}let n=this.ents.get(t.id);this.ui.meet(t.id,n?.look?.name??null),n&&(n.say={text:t.m,until:performance.now()+7e3}),this.ui.chat(n?.look?.name??"Someone unseen",t.m)}),env:e(t=>{this.clock=t.clock,this.weather=t.weather})}}heard(e){this.ui.meet(e,this.ents.get(e)?.look?.name??null)}lost(){this.left=!0}touched(){this.props.dirty=this.structs.dirty=!0,this.version++}pieceChanged(e){this.map.touch(Math.floor(e.x/32),Math.floor(e.z/32)),this.structs.dirty=!0,this.version++,(e.t.startsWith("foundation")||e.t==="soil")&&this.views.get(Mt(Math.floor(e.x/32),Math.floor(e.z/32)))?.regrass(),this.ui.packOpen&&this.ui.pack()}snapshot(e){let[t,n,s,r,o,a,c,l,h,u]=e.me,d=this.me,f=d.x,p=d.y,y=d.z;if(Object.assign(d,{x:t,y:n,z:s,vy:r,grounded:!!o,stamina:a,winded:!!c,dodge:l,dx:h,dz:u}),this.pending=this.pending.filter(E=>E.s>e.ack),this.world.chunkAt(t,s))for(let E of this.pending)this.applyInput(E);let m=f-d.x,g=p-d.y,_=y-d.z;!this.started||Math.hypot(m,g,_)>3?(this.started=!0,this.prev.set(d.x,d.y,d.z),this.err.set(0,0,0),this.smoothY=d.y,this.focus.set(d.x,d.y+.9,d.z)):(this.prev.x-=m,this.prev.y-=g,this.prev.z-=_,this.err.x+=m,this.err.y+=g,this.err.z+=_);let T=e.c-performance.now()/1e3;this.clockOff=this.clockOff===null||Math.abs(T-this.clockOff)>.6?T:this.clockOff+(T-this.clockOff)*.08;for(let E of e.g)this.drop(E);let M=new Map(e.e.map(E=>[E[0],E]));for(let E of this.ents.values()){let b=M.get(E.id),x=E.buf[E.buf.length-1];b?(E.buf.push({c:e.c,x:b[1]/100,y:b[2]/100,z:b[3]/100,w:b[4]/100}),E.act=b[5],E.actN=b[6]):x&&E.buf.push({...x,c:e.c}),E.buf.length>20&&E.buf.shift()}}trip=0;landed=!1;below=!1;travel(e){let t=this.world.gen.caves.holds(this.me.x);if(t!==this.below&&(this.below=t,this.landed=!0,this.trip||=e,this.sky.cave=t,ke.uCave.value=t?1:0,this.map.recentre()),this.trip){let n=Math.floor(this.me.x/32),s=Math.floor(this.me.z/32),r=[-1,0,1].every(a=>[-1,0,1].every(c=>this.views.has(Mt(n+a,s+c)))),o=e-this.trip;(this.landed?r&&o>.3||o>8:o>2)&&(this.trip=0,this.landed=!1)}Ce("dark").classList.toggle("on",this.trip>0)}drop(e){let t=this.ents.get(e);t&&(t.actor.dispose(),t.label?.remove(),this.ents.delete(e))}whoosh(e,t,n){this.sound.play("dodge",e,n),this.parts.burst(e,t+.08,n,12,[13221266,12168580,10272597],1.6,.9,2,.45)}effect(e){if(e.k==="dodge"){e.who!==this.id&&this.whoosh(e.x,e.y,e.z);return}this.sound.play(e.k,e.x,e.z);let t=this.parts,{x:n,y:s,z:r}=e;if(e.prop&&this.props.shake(e.prop,ke.uTime.value),e.k==="chop"||e.k==="fell")t.burst(n,s,r,9,[14267004,10122055,7033401]),e.prop&&t.leaves(n,s+2.6,r,e.k==="fell"?60:5);else if(e.k==="mine")t.burst(n,s,r,11,[12961987,9145738,16769696]);else if(e.k==="hit")t.burst(n,s,r,8,[13784138,10366773],2,1.6);else if(e.k==="build"||e.k==="raze")t.burst(n,s,r,14,[13218956,10127980],2.4,1.2,3);else if(e.k==="pick")t.burst(n,s+.3,r,7,[10272597,14205562],1.4,1.8);else if(e.k==="thud")t.burst(n,s,r,5,[13218956],1.2,1);else if(e.k==="plop"||e.k==="nibble")t.burst(n,s+.05,r,e.k==="plop"?9:4,[12575726,8369868],1.1,e.k==="plop"?1.5:.7);else if(e.k==="bite"||e.k==="catch")t.burst(n,s+.05,r,e.k==="bite"?16:26,[15267835,12575726,8369868],1.7,2.4);else if(e.k==="forge")for(let o of[0,280,500])setTimeout(()=>{for(let a=0;a<16;a++){let c=Math.random()*6.283,l=1+Math.random()*2.2;t.emit(n,s,r,Math.cos(c)*l,1.2+Math.random()*2,Math.sin(c)*l,16769162,16738848,1,.5+Math.random()*.4,7,.1,2.6)}},o);else e.k==="vanish"?t.burst(n,s,r,26,[1380383,276e4,4863344],1.6,1.8,3,1):e.k==="dig"||e.k==="plant"?t.burst(n,s,r,e.k==="dig"?14:5,[7294515,5913896,9071176],1.5,1.7):e.k==="craft"&&t.burst(n,s+.4,r,10,[16769162,16169034],1.3,2)}relook(){let e=this.ui.inv[this.ui.sel]?.id??null;this.look={...this.look,hand:e,eq:{head:this.ui.eq.head?.id??null,body:this.ui.eq.body?.id??null,off:this.ui.eq.off?.id??null}},this.avatar.dress(this.look),this.builder.active=e==="hammer",this.builder.palette(this.ui.inv)}get typing(){return document.activeElement instanceof HTMLInputElement&&document.activeElement.type!=="range"&&document.activeElement.type!=="checkbox"}bindInput(){let e=Ce("say"),t=Ce("view");if(addEventListener("keydown",n=>{if(this.typing){n.code==="Escape"&&(e.classList.remove("open"),document.activeElement.blur());return}if(n.metaKey||n.ctrlKey||(["Tab","Space"].includes(n.code)&&n.preventDefault(),n.repeat))return;this.keys.add(n.code),this.tap(n.code);let s=n.code.match(/^Digit([1-8])$/);if(s)this.ui.select(Number(s[1])-1);else if(n.code==="KeyE"||n.code==="Tab")this.ui.toggle("pack");else if(n.code==="KeyM")this.map.recentre(),this.ui.toggle("map");else if(n.code==="Escape")this.ui.open?this.ui.closeAll():this.ui.toggle("menu");else{if(Ai&&["KeyP","Enter","KeyV"].includes(n.code))return;if(n.code==="KeyP")this.ui.toggle("people");else if(n.code==="Enter")n.preventDefault(),e.classList.add("open"),e.focus();else if(n.code==="KeyV")this.voice.pressed=!0,this.voice.on||this.toggleMic();else{if(this.stats.dead)return;this.builder.active&&this.builder.key(n.code,this.ui.inv)?this.sound.play("ui"):n.code==="KeyQ"?this.camYaw-=Math.PI/4:n.code==="KeyF"&&(this.camYaw+=Math.PI/4)}}}),!Ai){for(let n of["keydown","pointerdown","wheel"])addEventListener(n,()=>this.stir(),{capture:!0,passive:!0});addEventListener("pointermove",n=>{(n.clientX!==this.mouse.x||n.clientY!==this.mouse.y)&&this.stir()},!0),setInterval(()=>this.idle(),1e3)}addEventListener("keyup",n=>{this.keys.delete(n.code),n.code==="KeyV"&&(this.voice.pressed=!1)}),addEventListener("blur",()=>{this.keys.clear(),this.voice.pressed=!1,this.mouse.l=this.mouse.m=!1}),e.onkeydown=n=>{n.key==="Enter"&&(n.stopPropagation(),e.value.trim()&&this.net.send({t:"chat",m:e.value}),e.value="",e.classList.remove("open"),e.blur())},t.addEventListener("mousedown",n=>{if(this.typing&&document.activeElement.blur(),this.ui.open){this.ui.closeAll();return}let s=n.button===0&&n.ctrlKey?2:n.button;s===0&&(this.mouse.l=!0,this.primary(!0)),s===2&&(n.shiftKey&&this.builder.active||!this.openDoor())&&(this.aimOn=!this.aimOn,this.builder.active&&this.builder.target&&this.net.send({t:"raze",id:this.builder.target.id})),n.button===1&&(n.preventDefault(),this.mouse.m=!0)}),addEventListener("mouseup",n=>{n.button===0&&(this.mouse.l=!1),n.button===1&&(this.mouse.m=!1)}),addEventListener("pointermove",n=>{this.mouse.m&&(this.camYaw-=n.movementX*.006,this.tiltBy(n.movementY*.003)),this.mouse.x=n.clientX,this.mouse.y=n.clientY}),document.addEventListener("visibilitychange",()=>{Ai&&document.hidden&&!this.left&&(this.paused=!0,this.net.send({t:"pause",on:!0}))}),addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("wheel",n=>{n.preventDefault(),this.zoom=Math.max(9,Math.min(23,this.zoom*(1+Math.sign(n.deltaY)*.07))),Me.setItem("zoom",this.zoom.toFixed(1))},{passive:!1})}pitchAdj=0;tiltBy(e){this.pitchAdj=Math.max(S1-Md,Math.min(cm-Md,this.pitchAdj+e))}facing(){return this.ground?Math.atan2(this.ground.x-this.me.x,this.ground.z-this.me.z):this.yaw}get door(){let e=this.target;return this.hovered&&e?.kind==="piece"&&e.piece.t.startsWith("doorway")?e.piece:null}openDoor(){let e=this.door,t=performance.now()/1e3;return!e||this.stats.dead||this.aiming?!1:(this.yaw=Math.atan2(e.x-this.me.x,e.z-this.me.z),this.myAct=Qe.eat,this.myActN++,this.myActUntil=t+.3,this.net.send({t:"act",piece:e.id}),!0)}primary(e=!1){let t=performance.now()/1e3;if(t<this.nextUse||this.stats.dead)return;let n=this.ui.inv[this.ui.sel],s=n?xn[n.id]:null,r=(u,d)=>{this.myAct=u,this.myActN++,this.myActUntil=t+d},o=this.target,a=o?.kind==="prop"?o.prop:null,c=o?.kind==="piece"?this.door?null:o.piece:a;if(c&&!(a&&bt[a.k].hp)&&!this.aiming&&(!this.builder.active||this.hovered&&this.builder.why)){if(!e)return;this.nextUse=t+.25,this.yaw=Math.atan2(c.x-this.me.x,c.z-this.me.z),r(Qe.eat,.3),a&&bt[a.k].way&&!this.trip&&(this.trip=t,this.landed=!1),this.net.send(a?{t:"act",prop:[a.cx,a.cz,a.i]}:{t:"act",piece:c.id});return}if(this.builder.active){if(!e&&this.builder.why)return;this.nextUse=t+.18;let u=this.builder.piece;if(!u)return;if(this.builder.why)this.ui.note(this.builder.why,!0);else{let{id:d,...f}=u;this.net.send({t:"build",p:f}),r(Qe.swing,.3),this.yaw=this.facing()}return}if(n?.id==="rod"){if(!e)return;this.nextUse=t+.5;let u=this.ground;if(this.line){this.net.send({t:"reel"}),r(Qe.swing,.45);return}let d=u?$u(this.world,this.me,u.x,u.z):"Cast into water";if(d)return this.ui.note(d,!0);this.yaw=this.facing(),r(Qe.swing,.45),this.net.send({t:"cast",x:u.x,z:u.z});return}let l=this.plot;if(l?.ok){if(!e)return;this.nextUse=t+.35,this.yaw=this.facing(),r(l.dig?Qe.swing:Qe.eat,.3),this.net.send({t:"farm",x:l.x,z:l.z});return}if(s?.tool==="hoe"&&l){e&&this.ui.note(l.text,!0);return}if(s?.crop&&!s.food){e&&this.ui.note("Dig soil with a hoe, then click it to plant.",!0);return}if(n&&s&&(s.food||s.heal)){if(!e)return;this.nextUse=t+.75,this.net.send({t:"eat",i:this.ui.sel}),r(Qe.eat,.6);return}if(n?.id==="bow"){if(!this.aiming){e&&this.ui.note("Right click to aim, then left click to shoot.");return}this.nextUse=t+s.cooldown;let u=this.ground;this.net.send({t:"shoot",w:this.facing(),d:u?Math.hypot(u.x-this.me.x,u.z-this.me.z):20,h:u?u.y-this.me.y:0});return}this.nextUse=t+(s?.cooldown??.5);let h=a;this.yaw=h?Math.atan2(h.x-this.me.x,h.z-this.me.z):this.facing(),this.net.send({t:"use",w:this.yaw,prop:h?[h.cx,h.cz,h.i]:void 0}),r(Qe.swing,.3)}applyInput(e){this.world.chunkAt(this.me.x+e.x,this.me.z+e.z)&&Uo(this.world,this.me,{mx:e.x,mz:e.z,jump:!!(e.b&Ii.jump),sprint:!!(e.b&Ii.sprint),slow:!!(e.b&Ii.aim),dodge:!!(e.b&Ii.dodge)})}taps=new Map;tapped=new Set;dodgeAt=0;rush=!1;tap(e){if(!w1.has(e))return;let t=performance.now(),n=t-(this.taps.get(e)??-1e9)<260;this.taps.set(e,n?-1e9:t),n&&(this.tapped.size||(this.dodgeAt=t+45),this.tapped.add(e))}tick(){let e=this.tapped.size>0&&performance.now()>=this.dodgeAt,t=f=>this.keys.has(f)||e&&this.tapped.has(f)?1:0,n=this.typing;if(e)for(let[f,p]of[["KeyA","KeyD"],["KeyW","KeyS"]])this.tapped.has(f)?this.keys.delete(p):this.tapped.has(p)&&this.keys.delete(f);let s=n?0:t("KeyD")-t("KeyA"),r=n?0:t("KeyW")-t("KeyS"),o=Math.sin(this.pipe.yaw),a=Math.cos(this.pipe.yaw),c=a*s-o*r,l=-o*s-a*r,h=Math.hypot(c,l);h>1&&(c/=h,l/=h),this.aiming?this.yaw=this.facing():h>.1&&performance.now()/1e3>this.myActUntil&&(this.yaw+=Ul(Math.atan2(c,l),this.yaw)*.35),(h<.1&&this.me.dodge<=vl||this.me.winded||this.stats.dead)&&(this.rush=!1);let u={s:++this.seq,x:Math.round(c*1e3)/1e3,z:Math.round(l*1e3)/1e3,b:(!n&&t("Space")?Ii.jump:0)|(this.rush||t("ShiftLeft")||t("ShiftRight")?Ii.sprint:0)|(this.aiming?Ii.aim:0)|(e&&!n?Ii.dodge:0)},d=this.me.dodge;e&&this.tapped.clear(),this.prev.set(this.me.x,this.me.y,this.me.z),this.stats.dead||(this.applyInput(u),this.pending.push(u),this.pending.length>90&&this.pending.shift()),this.me.dodge>d&&(this.rush=!0,this.aiming||(this.yaw=Math.atan2(this.me.dx,this.me.dz)),this.myAct=Qe.dodge,this.myActN++,this.myActUntil=performance.now()/1e3+.35,this.whoosh(this.me.x,this.me.y,this.me.z)),this.net.send({t:"in",s:u.s,x:u.x,z:u.z,b:u.b,w:Math.round(this.yaw*100)/100})}stations(){let e=new Set;for(let t of this.world.piecesNear(this.me.x,this.me.z,4)){let n=gt[t.t].station;n&&Math.hypot(t.x-this.me.x,t.z-this.me.z)<4&&e.add(n)}return e}pickGround(e){let t=this.pipe.forward,n=e.clone(),s=Math.min(this.me.y-14,-.25-1);for(n.addScaledVector(t,(this.me.y+18-n.y)/t.y);n.y>s;){n.addScaledVector(t,.12);let r=Math.max(this.world.solid(n.x,n.z)?this.me.y:this.world.heightAt(n.x,n.z),-.25);if(n.y<this.me.y+1.5&&n.y>this.me.y-1)for(let o of this.world.piecesNear(n.x,n.z,.1))gt[o.t].cls==="slab"&&o.y<this.me.y+.6&&Math.abs(o.x-n.x)<=1&&Math.abs(o.z-n.z)<=1&&(r=Math.max(r,o.y));if(n.y<=r)return n}return null}hover(e,t,n,s){let r=this.pipe.toScreen(new D(e,t,n)),o=this.pipe.toScreen(new D(e,t+s,n)),a=o.x-r.x,c=o.y-r.y,l=Math.max(0,Math.min(1,((this.mouse.x-r.x)*a+(this.mouse.y-r.y)*c)/(a*a+c*c||1)));return Math.hypot(this.mouse.x-r.x-a*l,this.mouse.y-r.y-c*l)*this.pipe.span/innerHeight}plot=null;tile=new ut(new qn(.96,.1,.96).deleteAttribute("uv"),Rt("ghost",{transparent:!0,opacity:.4,depthWrite:!1,vertexColors:!1,color:12124096,emissive:3111484}));get line(){for(let e of this.ents.values())if(e.kind==="bobber"&&e.by===this.id)return e;return null}findTargets(){let{x:e,y:t,z:n}=this.me,s=this.ground??this.pos,r=this.ui.inv[this.ui.sel],o=r?xn[r.id]:null,a=!o||o.tool==="axe"||o.tool==="pick"||!(o.food||o.heal||o.damage),c=null,l=1,h=null,u=1/0,d=!1;for(let g of this.world.propsNear(e,n,na+1)){let _=bt[g.k],T=Math.hypot(g.x-e,g.z-n),M=_.tool==="axe";if(_.fixed&&!_.way||Math.abs(g.y-t)>2||T>(_.hp||_.way?na+_.radius-.3:2.6))continue;let E=this.hover(g.x,g.y,g.z,M?4.5*g.s:g.k==="ladder"?3:_.hp||_.way?1:.7)/(M?1.1:_.way?1.2:_.hp?.95:.75),b=Math.hypot(g.x-s.x,g.z-s.z)*.6+T;E<l&&(l=E,c={kind:"prop",prop:g}),!_.way&&(_.hp||a)&&o?.tool!=="rod"&&o?.tool!=="hoe"&&!o?.crop&&b<u&&(u=b,h={kind:"prop",prop:g})}for(let g of this.world.piecesNear(e,n,na+1)){let _=g.t.startsWith("doorway"),T=g.t==="bed";if(!(_||T||gt[g.t].slots)||Math.abs(g.y-t)>1.8)continue;let M=_&&g.r===3?g.x-1:g.x,E=_&&g.r===0?g.z-1:g.z;if(Math.hypot(M-e,E-n)>2.8)continue;let b=this.hover(M,g.y,E,_?2:T?.2:.7)/(T?1:.75);b<l&&(l=b,c={kind:"piece",piece:g})}for(let g of this.ents.values()){if(lm.has(g.kind)||Math.hypot(g.pos.x-e,g.pos.z-n)>3.3)continue;let _=this.hover(g.pos.x,g.pos.y,g.pos.z,g.kind==="player"||g.kind==="shade"?1.6:g.kind==="goblin"||g.kind==="slinger"?1.15:.8)/.75;_<l&&(l=_,c=null,d=!0),Math.hypot(g.pos.x-s.x,g.pos.z-s.z)<1.5&&(h=null)}this.plot=null;let f=V0(this.world,s.x,s.z),p=Math.hypot(s.x-e,s.z-n)<Xu;if(!c&&!d&&this.ground&&p){let g=Math.floor(s.x)+.5,_=Math.floor(s.z)+.5;if(f?.crop){let T=qu(f,this.clock),M=No[f.crop];T>=1?c={kind:"piece",piece:f}:this.plot={x:g,z:_,ok:!1,dig:!1,text:`Growing ${M.name}: ${Math.floor(T*100)}%`}}else if(o?.tool==="hoe"){let T=W0(this.world,this.me,s.x,s.z);this.plot={x:g,z:_,ok:!T,dig:!0,text:T??"Dig here"}}else o?.crop&&f?this.plot={x:g,z:_,ok:!0,dig:!1,text:"Plant "+No[o.crop].name}:f&&(this.plot={x:g,z:_,ok:!1,dig:!1,text:"Bare soil. Hold seeds to plant."})}let y=this.tile,m=this.plot;y.visible=!!m&&m.ok&&!this.stats.dead,m&&y.visible&&y.position.set(m.x,this.world.heightAt(m.x,m.z)+.07,m.z),this.hovered=!!c,this.target=c??(d?null:h)}showPrompt(){let e=this.prompt.firstChild,t=null,n="",s="",r=this.target;if(r&&!this.stats.dead&&!this.ui.open&&!this.aiming&&(!this.builder.active||this.door||this.hovered&&this.builder.why&&!(r.kind==="prop"&&bt[r.prop.k].hp)))if(n=this.door?"Right click":"Click",r.kind==="piece"){let l=r.piece,h=l.t.startsWith("doorway");t=new D(h&&l.r===3?l.x-1:l.x,l.y,h&&l.r===0?l.z-1:l.z),s=h?l.open?"Close door":"Open door":l.crop?`Harvest ${No[l.crop].name}`:l.t==="bed"?"Sleep here from now on":`Open ${gt[l.t].name.toLowerCase()}`}else{let l=r.prop,h=bt[l.k];if(t=new D(l.x,l.y,l.z),h.way)s=h.way==="down"?"Climb down into the cave":"Climb up to the surface";else if(!h.hp)s=l.k==="hoard"?"Open the lost strongbox":l.k==="cache"?"Open the forgotten cache":`Gather ${h.name.toLowerCase()}`;else{let u=xn[this.ui.inv[this.ui.sel]?.id??"wood"],d=u.tool===h.tool,f=d&&(u.power??1)<(h.hardness??0);s=(h.tool==="axe"?"Chop ":"Mine ")+h.name.toLowerCase()+(f?" (needs a stronger pick)":d?"":h.hardness?" (needs a pick)":h.tool==="axe"?" (slow without an axe)":" (slow without a pick)")}}let o=this.line,a=this.ui.inv[this.ui.sel]?.id==="rod"&&!this.stats.dead&&!this.ui.open,c=!!o&&o.act===Qe.swing;if(a&&o)t=o.pos,n="Click",s=c?"Reel it in!":"Reel in";else if(a&&!t&&this.ground&&!$u(this.world,this.me,this.ground.x,this.ground.z))t=this.ground,n="Click",s="Cast here";else if(!t&&this.plot&&!this.stats.dead&&!this.ui.open&&!this.aiming){let l=this.plot;t=new D(l.x,this.world.heightAt(l.x,l.z),l.z),n=l.ok?"Click":"",s=l.text}this.prompt.classList.toggle("now",c),this.prompt.hidden=!t,t&&(e.dataset.k!==n+s&&(e.dataset.k=n+s,e.replaceChildren(ae("span",{className:"prompt"},...n?[od(n)," "+s]:[s]))),this.place(this.prompt,t))}place(e,t){let n=this.pipe.toScreen(t);e.style.transform=`translate(${Math.round(n.x)}px,${Math.round(n.y)}px)`}guide(){let e=this.ui.inv,t=(...o)=>e.some(a=>a&&o.includes(a.id)),n=od;if(Me.getItem("guided")==="1"||this.stats.dead)return this.ui.hint("",[]);let r=this.stations();t("stone_axe","iron_axe","fine_axe","steel_axe")?t("hammer")?!r.has("campfire")&&![...this.structs.fires].length?this.ui.hint("Before dark",["Hold the hammer, choose the campfire and click to place it. Wolves keep away from fire."]):[...this.world.chunks.values()].some(o=>[...o.pieces.values()].some(a=>a.t.startsWith("roof")))?(Me.setItem("guided","1"),this.ui.note("The rest is yours to find.")):this.ui.hint("Shelter",["Lay a foundation, raise walls and a doorway, then a roof. ",n("R")," rotates, ",n("X")," goes up a storey."]):this.ui.hint("Timber",["Hold the axe (",n("1"),"-",n("8"),") and click a tree to fell it. Then craft a builder's hammer."]):Hi(e,"wood")<2||Hi(e,"stone")<2||Hi(e,"fibre")<1?this.ui.hint("First light",["Walk up to fallen branches, loose stones and tall fibre, and ",n("click")," to gather them. You need 2 wood, 2 stone and 1 fibre for an axe."]):this.ui.hint("Hands remember",["Open your pack with ",n("E")," and craft a stone axe."])}last=performance.now();start(){Ce("hud").hidden=!1;let e=()=>{requestAnimationFrame(e);let t=performance.now(),n=Math.min(.1,(t-this.last)/1e3);this.last=t,this.started&&this.frame(n);let s=performance.now()-t;this.perf.work+=s,this.perf.frames++,t-this.perf.t>1e3&&(this.perf.fps=this.perf.frames*1e3/(t-this.perf.t),this.perf.ms=this.perf.work/this.perf.frames,this.perf.frames=this.perf.work=0,this.perf.t=t,this.net.send({t:"ping",c:t}),this.structs.grow(this.clock),this.guide())};e()}frame(e){let t=ke.uTime.value+=e,n=performance.now()/1e3,s=this.me,r=Ai&&!Ce("menu").hidden;for(r!==this.paused&&(this.paused=r,this.net.send({t:"pause",on:r})),r||(this.clock+=e,this.left||(this.acc+=e)),this.acc=Math.min(this.acc,.2);this.acc>=Jt;)this.tick(),this.acc-=Jt;this.travel(n);for(let v=this.trip?3:1;v>0&&this.queue.length;v--){this.queue.sort((N,I)=>Math.hypot((N.cx+.5)*32-s.x,(N.cz+.5)*32-s.z)-Math.hypot((I.cx+.5)*32-s.x,(I.cz+.5)*32-s.z));let R=this.queue.shift(),A=this.world.chunk(R.cx,R.cz),L=Mt(R.cx,R.cz);if(A&&!this.views.has(L)){let N=new Or(this.world,A);this.views.set(L,N),this.scene.add(N.group)}}this.err.multiplyScalar(Math.exp(-e*12));let o=this.acc/Jt;if(this.pos.set(this.prev.x+(s.x-this.prev.x)*o,this.prev.y+(s.y-this.prev.y)*o,this.prev.z+(s.z-this.prev.z)*o).add(this.err),this.smoothY+=(this.pos.y-this.smoothY)*(s.grounded?1-Math.exp(-e*18):1),this.pos.y=this.smoothY,(this.ui.inv[this.ui.sel]?.id!=="bow"||this.stats.dead||this.ui.open)&&(this.aimOn=!1),this.aiming=this.aimOn,!this.typing&&!this.ui.open){let v=R=>this.keys.has(R)?1:0;this.camYaw+=(v("ArrowRight")-v("ArrowLeft"))*e*2,this.tiltBy((v("ArrowUp")-v("ArrowDown"))*e*.8)}let c=this.pipe,l=this.builder.active&&this.builder.topDown,h=1-Math.exp(-e*7);c.yaw+=(this.camYaw-c.yaw)*h,c.pitch+=(Math.max(this.below?.55:0,Math.asin(Math.min(1,c.span/78)),Math.min(cm,(l?.98:Md)+this.pitchAdj))-c.pitch)*h,c.span+=((this.aiming?Math.max(26,this.zoom*1.6):l?Math.max(this.zoom,19):this.zoom)-c.span)*h,c.tilt+=((Tn.tilt&&!this.aiming&&!l?1:0)-c.tilt)*h;let u=new D(this.pos.x,this.pos.y+.95,this.pos.z);if(this.aiming){let v=(this.mouse.x/innerWidth-.5)*9,R=(.5-this.mouse.y/innerHeight)*9,A=-ke.uToCam.value.x,L=-ke.uToCam.value.y;u.x+=c.right.x*v+A*R,u.z+=c.right.z*v+L*R}this.focus.lerp(u,1-Math.exp(-e*10)),c.aim(this.focus),ke.uCamR.value.copy(c.right),ke.uCamU.value.copy(c.up),ke.uFeet.value.copy(this.pos),ke.uPlayerV.value.copy(this.pos).setY(this.pos.y+.9).applyMatrix4(c.cam.matrixWorldInverse),ke.uToCam.value.set(-c.forward.x,-c.forward.z).normalize();let d=this.world.isUnderCover(s.x,s.y,s.z);ke.uCutY.value=this.builder.active?this.world.baseY(s.x,s.z)+(this.builder.level+1)*2.5+(this.builder.shape==="roof"?4:.05):d!==null?d-.22:1e4,ke.uCutFront.value=d!==null&&!this.builder.active?1:0;let f=this.pos.x,p=this.pos.y+Lf,y=this.pos.z,m=`${f.toFixed(2)},${p.toFixed(2)},${y.toFixed(2)},${this.version}`;if(ke.uSightOn.value&&m!==this.horizonKey){this.horizonKey=m,Vf(this.world,f,p,y,this.horizon);for(let v=0;v<this.horizon.length;v++)ju[v]=T1(this.horizon[v]);ke.uHorizon.value.needsUpdate=!0,ke.uEye.value.set(f,p,y)}let g=c.ray(this.mouse.x,this.mouse.y,new D);this.ground=this.pickGround(g),this.builder.update(g,s,this.ground),this.ui.moved(),this.ui.open||this.findTargets(),this.mouse.l&&!this.ui.open&&this.primary();let _=Math.hypot(s.x-this.prev.x,s.z-this.prev.z)/Jt,T=Ju(s);this.myAct&&n>this.myActUntil&&(this.myAct=0),this.avatar.root.position.copy(this.pos),this.avatar.root.rotation.y+=Ul(this.yaw,this.avatar.root.rotation.y)*(1-Math.exp(-e*20)),this.avatar.update(e,t,{speed:_,grounded:s.grounded,swim:T,vy:s.vy,act:this.stats.dead?Qe.dead:this.aiming&&this.myAct!==Qe.dodge?Qe.aim:this.myAct||(this.line?Qe.fish:0),actN:this.myActN}),_>.5&&s.grounded&&(this.stepAcc+=_*e)>1.7&&(this.stepAcc=0,this.footstep(this.pos.x,this.pos.y,this.pos.z));let M=[],E=new D;this.avatar.torchPos(E)&&(this.parts.fire(E.x,E.y,E.z,.34,e),M.push({x:E.x,y:E.y+.25,z:E.z,power:13}));let b=n+(this.clockOff??0)-.14;for(let v of this.ents.values()){let R=v.buf;if(!R.length)continue;let A=R.length-1;for(;A>0&&R[A-1].c>=b;)A--;let L=R[A],N=R[Math.max(0,A-1)],I=L===N?1:Math.max(0,Math.min(1,(b-N.c)/(L.c-N.c||1))),F=v.pos.x,V=v.pos.z,X=!v.actor.root.visible;v.pos.set(N.x+(L.x-N.x)*I,N.y+(L.y-N.y)*I,N.z+(L.z-N.z)*I);let G=X?0:Math.hypot(v.pos.x-F,v.pos.z-V)/Math.max(e,.001);v.speed+=(G-v.speed)*Math.min(1,e*12),v.yaw=N.w+Ul(L.w,N.w)*I;let J=v.actor.root;J.visible=!0,J.position.copy(v.pos),J.rotation.y=X?v.yaw:J.rotation.y+Ul(v.yaw,J.rotation.y)*(1-Math.exp(-e*14));let O=this.world.heightAt(v.pos.x,v.pos.z);v.kind==="shade"&&v.actor.root.visible&&Math.random()<e*14&&this.parts.emit(v.pos.x+(Math.random()-.5)*.6,v.pos.y+.2+Math.random()*1.6,v.pos.z+(Math.random()-.5)*.6,(Math.random()-.5)*.3,.35,(Math.random()-.5)*.3,276e4,854294,2,1.1,-.05,.2),v.actor.update(e,t,{speed:v.speed,grounded:v.pos.y-O<.4||Math.abs(L.y-N.y)<.02,swim:v.pos.y<-.25-.8,vy:L.y-N.y,act:v.act,actN:v.actN}),v.speed>.6&&(v.stepAt+=v.speed*e)>1.8&&(v.stepAt=0,!lm.has(v.kind)&&v.kind!=="shade"&&this.footstep(v.pos.x,v.pos.y,v.pos.z)),v.actor.torchPos?.(E)&&(this.parts.fire(E.x,E.y,E.z,.34,e),M.push({x:E.x,y:E.y+.25,z:E.z,power:13})),v.label&&this.tag(v.label,v.pos,v.look.name,v.say,this.voice.speaking(v.id)&&!this.ui.silenced(v.id))}for(let v of this.ents.values())if(v.actor.line&&v.actor.root.visible){let R=v.by===this.id?this.avatar:this.ents.get(v.by)?.actor;v.actor.line(R?.root.visible&&R.rodTip?.(E)?E:null)}this.mySay&&performance.now()>this.mySay.until&&(this.mySay=null),this.meLabel.hidden=!this.mySay,this.mySay&&this.tag(this.meLabel,this.pos,"",this.mySay,!1);let x=0;for(let v of this.structs.fires){let R=Math.hypot(v.x-s.x,v.z-s.z);if(R>34)continue;if(v.t==="crystal_lamp"){M.push({x:v.x,y:v.y+1.25,z:v.z,power:17,color:10476799});continue}let A=v.t==="lamp",L=v.t==="blast_furnace",N=L||v.t==="furnace",I=N?v.x+Math.sin(v.r)*(L?.62:.5):v.x,F=N?v.z+Math.cos(v.r)*(L?.62:.5):v.z,V=v.y+(A?1.6:.25);this.parts.fire(I,V,F,A?.4:L?.6:N?.45:1.15,e),L&&this.parts.fire(v.x,v.y+2.1,v.z,.6,e),M.push({x:N?v.x+Math.sin(v.r)*.9:I,y:V+.55,z:N?v.z+Math.cos(v.r)*.9:F,power:A?14:L?15:N?9:24}),x=Math.max(x,1-R/9)}for(let v of this.props.near("monolith",s.x,s.z,34))M.push({x:v.x+Math.sin(v.r*.1)*.9,y:v.y+1.7,z:v.z+Math.cos(v.r*.1)*.9,power:8,color:3797200});if(this.props.runeMat.emissiveIntensity=.75+.45*Math.sin(t*.9)+this.sky.night*1.1,this.below)for(let v of this.world.propsNear(s.x,s.z,18))v.k==="crystal"?M.push({x:v.x,y:v.y+1.2,z:v.z,power:6,color:7325951}):v.k==="glowcap"?M.push({x:v.x,y:v.y+.6,z:v.z,power:2.5,color:5234864}):v.k==="ladder"&&M.push({x:v.x,y:v.y+3,z:v.z,power:7+9*(1-this.sky.night),color:this.sky.night>.5?10467583:16772299});if(this.props.update(t),this.structs.update(),this.sky.update(e,t,this.clock,this.weather,this.focus,c,M),this.atmosphere(e),this.parts.update(e,this.focus,this.sky.rain),this.hurt=Math.max(0,this.hurt-e*2),c.final.uniforms.hurt.value=Math.max(this.hurt,this.stats.hp<25?.45+.15*Math.sin(t*4):0),Math.random()<e*2){let v=0;for(let A of this.world.propsNear(s.x,s.z,12))bt[A.k].tool==="axe"&&v++;this.forest=Math.min(1,v/14);let R=0;for(let A=0;A<12;A++)this.world.heightAt(s.x+Math.cos(A*.52)*7,s.z+Math.sin(A*.52)*7)<-.25&&R++;this.water=R/12}this.sound.listener(this.pos.x,this.pos.z,c.right.x,c.right.z),this.sound.update(e,{night:Nf(this.clock)&&this.forest>.35?.45:Gs(this.clock),rain:this.sky.rain,forest:this.forest,fire:Math.max(0,x),water:this.water,cave:this.below}),this.voice.update(f,p,y,c.forward.x,c.forward.z,(v,R)=>aa(this.world,f,p,y,R[0],R[1],R[2])),this.ui.vitals(this.stats.hp,this.stats.food,s.stamina,s.winded),this.ui.dial(this.clock,this.below?"cave":this.weather),this.micStatus(),this.showPrompt(),this.map.update(s,this.yaw,c.yaw,[...this.ents.values()].filter(v=>v.kind==="player"&&v.actor.root.visible).map(v=>({x:v.pos.x,z:v.pos.z,hue:"#"+Oo[v.look?.hue??0].toString(16).padStart(6,"0"),name:v.look?.name})),Tn.minimap),c.render(this.scene)}water=0;tag(e,t,n,s,r){let o=e.firstChild,a=s&&performance.now()<s.until?s.text:"",c=n+"|"+a+r;o.dataset.k!==c&&(o.dataset.k=c,o.replaceChildren(...a?[ae("span",{className:"say",textContent:a})]:[],...n?[ae("span",{className:r?"talk":"",textContent:r?n+" (speaking)":n})]:[])),this.place(e,new D(t.x,t.y+2.15,t.z))}footstep(e,t,n){if(t<-.25){this.sound.play("splash",e,n),this.parts.burst(e,-.25,n,6,[12575718,9422544],1.3,1.6);return}let s=t-this.world.heightAt(e,n)>.1;this.sound.play(s?"stepHard":"step",e,n),!s&&Math.random()<.5&&this.parts.burst(e,t+.05,n,2,this.below?[9077906,6117478]:[12168580,10272597],.7,.8,1,.35)}atmosphere(e){let t=this.sky.night,n=()=>(Math.random()-.5)*26,s=this.focus.x+n(),r=this.focus.z+n(),o=this.world.heightAt(s,r);if(this.below){!this.world.solid(s,r)&&Math.random()<e*7&&this.parts.emit(s,o+.4+Math.random()*2.2,r,.08,.04,.05,9407132,4867670,1,4,0,0,.8);for(let a of this.world.propsNear(this.me.x,this.me.z,14))a.k==="ladder"&&this.sky.night<.5&&Math.random()<e*9&&this.parts.emit(a.x+(Math.random()-.5)*1.4,a.y+1+Math.random()*3,a.z+(Math.random()-.5)*1.4,.03,-.12,.02,16773324,16769696,1,3,0,0,1.3);return}t>.5&&this.sky.rain<.3&&Math.random()<e*12&&o>0&&this.parts.emit(s,o+.4+Math.random()*1.3,r,(Math.random()-.5)*.5,.1,(Math.random()-.5)*.5,14221178,10149978,1,3+Math.random()*3,0,0,2.6,!0),t<.4&&this.sky.rain<.3&&Math.random()<e*9&&this.parts.emit(s,o+.5+Math.random()*2.5,r,.25,.05,.12,16774084,16771488,1,4+Math.random()*3,0,0,1.1,!0),this.forest>.1&&Math.random()<e*5*this.forest&&this.parts.emit(s,o+4,r,.5,-.5,.25,12173390,9076538,2,5,.1,.3),this.sky.rain>.3&&Math.random()<e*60*this.sky.rain&&this.parts.emit(s,Math.max(o,-.25)+.05,r,0,.7,0,12572390,10467014,1,.16,5)}micKey="";micStatus(){let e=this.voice,t=[...e.speakers.keys()].filter(r=>e.speaking(r)&&!this.ents.has(r)&&!this.ui.silenced(r)).length,n=e.away?"Away: voice chat is off":t?"You hear a voice, out of sight":e.transmitting?"Speaking":e.on?Tn.openMic?"Microphone open":"Hold V to talk":"V to talk nearby";if(n===this.micKey)return;this.micKey=n;let s=Ce("mic");s.textContent=n,s.classList.toggle("live",e.transmitting||t>0)}},hm=new Float32Array(1),E1=new Uint32Array(hm.buffer);function T1(i){hm[0]=i;let e=E1[0],t=e>>>16&32768,n=(e>>>23&255)-112;return n<=0?t:n>=31?t|31743:t|n<<10|e>>>13&1023}se();se();se();se();var Sd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return A1(e).buffer}};function A1(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Td(i){return new wd(i).unpack()}function Ad(i){let e=new Ed,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var wd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Ed=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Sd,this._textEncoder=new TextEncoder}};se();se();se();var dm=!0,fm=!0;function Br(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Ri(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Bo("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function pm(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(dm=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function mm(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(fm=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Bo(){if(typeof window=="object"){if(dm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function zr(i,e){fm&&console.warn(i+" is deprecated, please use "+e+" instead.")}function gm(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Br(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Br(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Br(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Br(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function um(i){return Object.prototype.toString.call(i)==="[object Object]"}function Rd(i){return um(i)?Object.keys(i).reduce(function(e,t){let n=um(i[t]),s=n?Rd(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Cd(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Cd(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Cd(i,i.get(s),t)})}))}function Pd(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Cd(i,a,s)})}),s}var zl={};ta(zl,{fixNegotiationNeeded:()=>Ud,shimAddTrackRemoveTrack:()=>kd,shimAddTrackRemoveTrackWithNative:()=>ym,shimGetSendersWithDtmf:()=>Dd,shimGetUserMedia:()=>Ol,shimMediaStream:()=>Id,shimOnTrack:()=>Ld,shimPeerConnection:()=>Bl,shimSenderReceiverGetStats:()=>Nd});se();se();var xm=Bo;function Ol(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(p=>p.kind==="videoinput");let f=d.find(p=>u.some(y=>p.label.toLowerCase().includes(y)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),xm("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return xm("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Id(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Ld(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ri(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Dd(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Nd(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Pd(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ri(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Pd(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function ym(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function kd(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return ym(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(y=>y===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let p=this._streams[u.id];if(p)p.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new i.MediaStream([h]);this._streams[u.id]=y,this._reverseStreams[y.id]=u,this.addStream(y)}return this.getSenders().find(y=>y.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],p=l._streams[f.id];u=u.replace(new RegExp(p.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],p=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),p.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[p=>{let y=r(this,p);d[0].apply(null,[y])},p=>{d[1]&&d[1].apply(null,p)},arguments[2]]):h.apply(this,arguments).then(p=>r(this,p))}};i.RTCPeerConnection.prototype[l]=u[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(y=>h.track===y)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Bl(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Ud(i,e){e.version>102||Ri(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var Vl={};ta(Vl,{shimAddTransceiver:()=>Vd,shimCreateAnswer:()=>qd,shimCreateOffer:()=>Xd,shimGetDisplayMedia:()=>vm,shimGetParameters:()=>Wd,shimGetStats:()=>Od,shimGetUserMedia:()=>Hl,shimOnTrack:()=>Fd,shimPeerConnection:()=>Gl,shimRTCDataChannel:()=>Gd,shimReceiverGetStats:()=>zd,shimRemoveStream:()=>Hd,shimSenderGetStats:()=>Bd});se();se();function Hl(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){zr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}se();function vm(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Fd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Gl(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function Od(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Bd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function zd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Ri(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Hd(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){zr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Gd(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Vd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Wd(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Xd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function qd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Wl={};ta(Wl,{shimAudioContext:()=>ef,shimCallbacksAPI:()=>Kd,shimConstraints:()=>_m,shimCreateOfferLegacy:()=>Qd,shimGetUserMedia:()=>Zd,shimLocalStreamsAPI:()=>Yd,shimRTCIceServerUrls:()=>Jd,shimRemoteStreamsAPI:()=>$d,shimTrackEventTransceiver:()=>jd});se();function Yd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function $d(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function Kd(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function Zd(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(_m(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function _m(i){return i&&i.video!==void 0?Object.assign({},i,{video:Rd(i.video)}):i}function Jd(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(zr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function jd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Qd(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function ef(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var sf={};ta(sf,{removeExtmapAllowMixed:()=>Yl,shimAddIceCandidateNullOrEmpty:()=>Vo,shimConnectionState:()=>ql,shimMaxMessageSize:()=>Ho,shimParameterlessSetLocalDescription:()=>Wo,shimRTCIceCandidate:()=>zo,shimRTCIceCandidateRelayProtocol:()=>Xl,shimSendThrowTypeError:()=>Go});se();var Hr=If(nf());function zo(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=Hr.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Ri(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Xl(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Ri(i,"icecandidate",e=>{if(e.candidate){let t=Hr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Ho(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=Hr.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=Hr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=Hr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function Go(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},Ri(i,"datachannel",s=>(t(s.channel,s.target),s))}function ql(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Yl(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Vo(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Wo(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var C1=If(nf());function bm({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Bo,n=gm(i),s={browserDetails:n,commonShim:sf,extractVersion:Br,disableLog:pm,disableWarnings:mm,sdp:C1};switch(n.browser){case"chrome":if(!zl||!Bl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=zl,Vo(i,n),Wo(i,n),Ol(i,n),Id(i,n),Bl(i,n),Ld(i,n),kd(i,n),Dd(i,n),Nd(i,n),Ud(i,n),zo(i,n),Xl(i,n),ql(i,n),Ho(i,n),Go(i,n),Yl(i,n);break;case"firefox":if(!Vl||!Gl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Vl,Vo(i,n),Wo(i,n),Hl(i,n),Gl(i,n),Od(i,n),Fd(i,n),Hd(i,n),Bd(i,n),zd(i,n),Gd(i,n),Vd(i,n),Wd(i,n),Xd(i,n),qd(i,n),zo(i,n),ql(i,n),Ho(i,n),Go(i,n);break;case"safari":if(!Wl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Wl,Vo(i,n),Wo(i,n),Jd(i,n),Qd(i,n),Kd(i,n),Yd(i,n),$d(i,n),jd(i,n),Zd(i,n),ef(i,n),zo(i,n),Xl(i,n),Ho(i,n),Go(i,n),Yl(i,n);break;default:t("Unsupported browser!");break}return s}var R1=bm({window:typeof window>"u"?void 0:window}),rf=R1;function Us(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var Kl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function P1(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var of=rf.default||rf,Xo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return of.browserDetails.browser}getVersion(){return of.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=of.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},I1=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Sm=()=>Math.random().toString(36).slice(2),Mm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},af=class extends Kl{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Mm,this.browser=Xo.getBrowser(),this.browserVersion=Xo.getVersion(),this.pack=Ad,this.unpack=Td,this.supports=(function(){let t={browser:Xo.isBrowserSupported(),webRTC:Xo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(Mm),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Xo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=I1,this.randomToken=Sm}},An=new af,L1="PeerJS: ";var cf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[L1,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Ae=new cf,mf={},D1=Object.prototype.hasOwnProperty,_n="~";function Yo(){}Object.create&&(Yo.prototype=Object.create(null),new Yo().__proto__||(_n=!1));function N1(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function wm(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new N1(t,n||i,s),o=_n?_n+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function $l(i,e){--i._eventsCount===0?i._events=new Yo:delete i._events[e]}function ln(){this._events=new Yo,this._eventsCount=0}ln.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)D1.call(t,n)&&e.push(_n?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};ln.prototype.listeners=function(e){var t=_n?_n+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};ln.prototype.listenerCount=function(e){var t=_n?_n+e:e,n=this._events[t];return n?n.fn?1:n.length:0};ln.prototype.emit=function(e,t,n,s,r,o){var a=_n?_n+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};ln.prototype.on=function(e,t,n){return wm(this,e,t,n,!1)};ln.prototype.once=function(e,t,n){return wm(this,e,t,n,!0)};ln.prototype.removeListener=function(e,t,n,s){var r=_n?_n+e:e;if(!this._events[r])return this;if(!t)return $l(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&$l(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:$l(this,r)}return this};ln.prototype.removeAllListeners=function(e){var t;return e?(t=_n?_n+e:e,this._events[t]&&$l(this,t)):(this._events=new Yo,this._eventsCount=0),this};ln.prototype.off=ln.prototype.removeListener;ln.prototype.addListener=ln.prototype.on;ln.prefixed=_n;ln.EventEmitter=ln;mf=ln;var Fs={};Us(Fs,"ConnectionType",()=>ls);Us(Fs,"PeerErrorType",()=>Gt);Us(Fs,"BaseConnectionErrorType",()=>lf);Us(Fs,"DataConnectionErrorType",()=>gf);Us(Fs,"SerializationType",()=>th);Us(Fs,"SocketEventType",()=>cs);Us(Fs,"ServerMessageType",()=>cn);var ls=(function(i){return i.Data="data",i.Media="media",i})({}),Gt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),lf=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),gf=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),th=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),cs=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),cn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Em="1.5.5",hf=class extends mf.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Em),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ae.log("Server message received:",r)}catch{Ae.log("Invalid server message",s.data);return}this.emit(cs.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ae.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(cs.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ae.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ae.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:cn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(cs.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Zl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===ls.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ae.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ae.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ae.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:cn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ae.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(lf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ae.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(lf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ae.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ae.log("Listening for data channel"),e.ondatachannel=o=>{Ae.log("Received data channel");let a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Ae.log("Listening for remote stream"),e.ontrack=o=>{Ae.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,n);if(c.type===ls.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ae.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Ae.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ae.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ls.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:cn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Gt.WebRTC,s),Ae.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(Gt.WebRTC,n),Ae.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Ae.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ae.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:cn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Gt.WebRTC,s),Ae.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(Gt.WebRTC,n),Ae.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;Ae.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),Ae.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Gt.WebRTC,o),Ae.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ae.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ae.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Gt.WebRTC,t),Ae.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ae.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ae.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ae.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Jl=class extends mf.EventEmitter{emitError(e,t){Ae.error("Error:",t),this.emit("error",new uf(`${e}`,t))}},uf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},jl=class extends Jl{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Ql=class i extends jl{static#e=this.ID_PREFIX="mc_";get type(){return ls.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||i.ID_PREFIX+An.randomToken(),this._negotiator=new Zl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ae.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ae.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ae.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case cn.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case cn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ae.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ae.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},df=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Em),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ae.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==An.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===An.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ae.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},eh=class i extends jl{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ls.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||i.ID_PREFIX+Sm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Zl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ae.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ae.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ae.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(gf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case cn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case cn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ae.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},$o=class extends eh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>eh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ae.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},qo=class extends $o{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new Kl,this.serialization=th.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Td(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=P1(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=Ad(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ae.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},ff=class extends $o{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=th.None}},pf=class extends $o{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=An.chunkedMTU){this.emitError(gf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=th.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Ko=class i extends Jl{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:ff,json:pf,binary:qo,"binary-utf8":qo,default:qo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:An.CLOUD_HOST,port:An.CLOUD_PORT,path:"/",key:i.DEFAULT_KEY,token:An.randomToken(),config:An.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==An.CLOUD_HOST?this._options.secure=An.isSecure():this._options.host==An.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ae.setLogFunction(this._options.logFunction),Ae.logLevel=this._options.debug||0,this._api=new df(t),this._socket=this._createServerConnection(),!An.supports.audioVideo&&!An.supports.data){this._delayedAbort(Gt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!An.validateId(n)){this._delayedAbort(Gt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Gt.ServerError,s))}_createServerConnection(){let e=new hf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(cs.Message,t=>{this._handleMessage(t)}),e.on(cs.Error,t=>{this._abort(Gt.SocketError,t)}),e.on(cs.Disconnected,()=>{this.disconnected||(this.emitError(Gt.Network,"Lost connection to server."),this.disconnect())}),e.on(cs.Close,()=>{this.disconnected||this._abort(Gt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case cn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case cn.Error:this._abort(Gt.ServerError,n.msg);break;case cn.IdTaken:this._abort(Gt.UnavailableID,`ID "${this.id}" is taken`);break;case cn.InvalidKey:this._abort(Gt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case cn.Leave:Ae.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case cn.Expire:this.emitError(Gt.PeerUnavailable,`Could not connect to peer ${s}`);break;case cn.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Ae.warn(`Offer received for existing Connection ID:${r}`)),n.type===ls.Media){let c=new Ql(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===ls.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ae.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!n){Ae.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ae.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ae.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Gt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ae.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Gt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ae.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Ql(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ae.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ae.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ae.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ae.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ae.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ae.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Gt.ServerError,t))}};var nh="whint-v1-",Tm="wss://api.schappistudios.com/relay",k1=4e3,U1=16e3,Zo=5e4,F1=32768,Am=4<<20,ah=i=>(/join=([a-z0-9]+)/i.exec(i)?.[1]??i).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),Cm=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>"ACDEFHJKMNPQRTUVWXY3479"[i%23]).join(""),ih=class{onopen=()=>{};onmessage=()=>{};onclose=()=>{};opened=!1;closed=!1;heard=performance.now();limit=8<<20;partial="";send(e){if(!this.opened||this.closed)return;let t=[];for(let n of e){if(typeof n!="string"||n.length<=Zo){t.push(n);continue}for(let s=0;s<n.length;s+=Zo)t.push((s+Zo<n.length?"+":".")+n.slice(s,s+Zo))}this.put(t)}up(){this.closed||this.opened||(this.opened=!0,this.heard=performance.now(),this.onopen())}take(e){if(!this.closed){if(this.heard=performance.now(),e instanceof ArrayBuffer&&(e=new Uint8Array(e)),e instanceof Uint8Array){e.length<=this.limit&&this.onmessage(e);return}if(typeof e=="string"){if(e.length+this.partial.length>this.limit)return this.close();if(e[0]==="+")this.partial+=e.slice(1);else if(e[0]==="."){let t=this.partial+e.slice(1);this.partial="",this.onmessage(t)}else this.onmessage(e)}}}close(){this.closed||(this.closed=!0,this.end(),this.onclose())}},sh=class extends ih{constructor(t){super();this.c=t;t.on("open",()=>this.up()),t.on("data",n=>this.take(n)),t.on("close",()=>this.close()),t.on("error",()=>this.close())}c;via="direct";put(t){let n=this.c.dataChannel?.bufferedAmount??0;if(n>Am)return this.close();for(let s of t)(typeof s=="string"||n<F1)&&this.c.send(s)}end(){setTimeout(()=>this.c.close(),400)}},rh=class extends ih{constructor(t,n,s){super();this.out=t;this.stop=n;this.gap=s}out;stop;gap;via="relay";queue=[];last=0;timer=0;ready(){this.up()}got(t){if(Array.isArray(t))for(let n of t)if(typeof n=="string"&&n[0]==="v")try{this.take(Uint8Array.from(atob(n.slice(1)),s=>s.charCodeAt(0)))}catch{}else this.take(n)}put(t){for(let s of t)this.queue.push(s);let n=this.last+this.gap-performance.now();n<=0?this.flush():this.timer||=window.setTimeout(()=>this.flush(),n)}flush(){clearTimeout(this.timer),this.timer=0,this.last=performance.now();let t=[],n=0;for(let s of this.queue){let r=typeof s=="string"?s:"v"+btoa(String.fromCharCode(...s));n&&n+r.length>Zo*4&&(this.out(t),t=[],n=0),t.push(r),n+=r.length}this.queue=[],t.length&&!this.out(t)&&this.close()}end(){this.queue.length&&this.flush(),this.stop()}},oh=class{constructor(e,t,n,s){this.code=e;this.key=t;this.arrive=n;this.changed=s;this.openPeer(),this.openRelay(),addEventListener("pagehide",()=>this.close()),setInterval(()=>{for(let r of this.links)performance.now()-r.heard>75e3&&r.close()},5e3)}code;key;arrive;changed;peer=null;ws=null;done=!1;links=new Set;relayFails=0;direct=!1;relay=!1;get open(){return this.direct||this.relay}set(e,t){this[e]!==t&&(this[e]=t,this.changed())}accept(e){if(this.done||this.links.size>=24)return e.close();e.limit=4096,this.links.add(e),this.arrive(e);let t=e.onclose;e.onclose=()=>{this.links.delete(e),t()}}openPeer(){if(this.done)return;let e=this.peer=new Ko(nh+this.code,{debug:0}),t=!1,n=()=>{this.peer!==e||t||(t=!0,this.set("direct",!1),e.destroy(),setTimeout(()=>this.openPeer(),3e3))};e.on("open",()=>this.set("direct",!0)),e.on("connection",s=>{if(s.serialization!=="raw")return s.close();this.accept(new sh(s))}),e.on("disconnected",()=>{this.set("direct",!1),setTimeout(()=>{this.peer===e&&!e.destroyed&&e.disconnected&&e.reconnect()},2e3)}),e.on("error",s=>{(s.type==="unavailable-id"||e.destroyed)&&n()}),e.on("close",n)}openRelay(){if(this.done)return;let e=this.ws=new WebSocket(Tm),t=new Map,n=s=>e.readyState!==1||e.bufferedAmount>Am?!1:(e.send(JSON.stringify(s)),!0);e.onopen=()=>n({c:"host",room:nh+this.code,key:this.key}),e.onmessage=s=>{let r;try{r=JSON.parse(s.data)}catch{return}if(r.c==="hosting")this.relayFails=0,this.set("relay",!0);else if(r.c==="open"){let o=new rh(a=>n({c:"to",id:r.id,d:a}),()=>n({c:"kick",id:r.id}),30);t.set(r.id,o),this.accept(o),o.ready()}else r.c==="msg"?t.get(r.id)?.got(r.d):r.c==="close"&&(t.get(r.id)?.close(),t.delete(r.id))},e.onclose=()=>{this.set("relay",!1);for(let s of t.values())s.close();setTimeout(()=>this.openRelay(),Math.min(3e4,2e3*2**this.relayFails++))}}close(){this.done||(this.done=!0,this.peer?.destroy(),this.ws?.close())}};function Rm(i,e){return new Promise((t,n)=>{let s=new Ko({debug:0}),r=[],o=!1,a=!1,c=2,l=!1,h=g=>{if(!o){o=!0,clearTimeout(y),clearTimeout(m);for(let _ of r)_!==g&&_.close();g?.via!=="direct"&&s.destroy(),g?t(g):n(new Error(l?`No world is open with the code ${i}. Your friend needs to be playing for you to join.`:"Could not connect to your friend. Check that both of you are online, then try again."))}},u=g=>{r.push(g),g.onopen=()=>h(g),g.onclose=()=>f(g.via)},d=new Set,f=g=>{o||d.has(g)||(d.add(g),g==="direct"&&p(),--c||h(null))},p=()=>{if(a||o)return;a=!0,e("Trying another way in...");let g=new WebSocket(Tm),_=new rh(T=>g.readyState!==1?!1:(g.send(JSON.stringify({d:T})),!0),()=>g.close(),45);u(_),g.onopen=()=>g.send(JSON.stringify({c:"join",room:nh+i})),g.onclose=()=>_.close(),g.onmessage=T=>{let M;try{M=JSON.parse(T.data)}catch{return}M.c==="joined"?_.ready():M.c==="nohost"?l=!0:"d"in M&&_.got(M.d)}},y=setTimeout(p,k1),m=setTimeout(()=>h(null),U1);s.on("open",()=>{o||u(new sh(s.connect(nh+i,{reliable:!0,serialization:"raw"})))}),s.on("error",g=>{g.type==="peer-unavailable"&&(l=!0),f("direct")}),addEventListener("pagehide",()=>{s.destroy();for(let g of r)g.close()})})}var hs=!0,ch=class{readyState=0;bufferedAmount=0;binaryType="";why="";onopen=null;onclose=null;onmessage=null},lh=class extends ch{w=new Worker(new URL("worker-2QNQZYOA.js",import.meta.url),{type:"module"});links=new Map;next=1;constructor(e){super(),this.w.onerror=()=>this.close(),this.post({open:e}),this.w.onmessage=t=>{let n=t.data;if(n.c){let s=this.links.get(n.c);"m"in n?s?.send(n.m):s?.close();return}if("closed"in n)this.close();else for(let s of n.m)this.onmessage?.({data:s})},setTimeout(()=>{this.readyState=1,this.onopen?.()})}post(e){this.w.postMessage(e)}guest(e){let t=this.next++;this.links.set(t,e),e.onmessage=n=>this.post({c:t,m:n}),e.onclose=()=>{this.links.delete(t),this.post({c:t,gone:!0})}}send(e){this.post({c:0,m:e})}close(){if(this.readyState!==3){this.readyState=3,this.w.terminate();for(let e of[...this.links.values()])e.close();this.onclose?.()}}},Jo=class extends ch{link=null;beat=0;constructor(e,t){super(),Rm(e,t).then(n=>{this.link=n,n.onmessage=s=>this.onmessage?.({data:s}),n.onclose=()=>this.close(),this.readyState=1,this.onopen?.(),this.beat=window.setInterval(()=>{performance.now()-n.heard>12e3?this.close():this.send(JSON.stringify({t:"ping",c:performance.now()}))},3e3)},n=>{this.why=n.message,this.close()})}send(e){this.link?.send([e])}close(){this.readyState!==3&&(this.readyState=3,clearInterval(this.beat),this.link?.close(),this.onclose?.())}get via(){return this.link?.via??""}},hh=class{constructor(e,t,n,s,r,o=()=>{}){this.on=t;this.ws=e.kind==="server"?new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host):e.kind==="join"?new Jo(e.code,o):new lh(e.kind),this.ws.binaryType="arraybuffer",this.ws.onopen=n,this.ws.onclose=s,this.ws.onmessage=a=>{let c=a.data;if(typeof c!="string")return this.bytesIn+=c.byteLength,r(c instanceof Uint8Array?c.slice().buffer:c);this.bytesIn+=c.length;let l=JSON.parse(c);if(l.t==="pong"){this.rtt=performance.now()-l.c;return}this.on[l.t]?.(l)}}on;ws;rtt=0;bytesIn=0;get why(){return this.ws instanceof Jo?this.ws.why:""}get via(){return this.ws instanceof Jo?this.ws.via:""}guest(e){this.ws instanceof lh&&this.ws.guest(e)}send(e){this.ws.readyState===1&&this.ws.send(JSON.stringify(e))}voice(e){this.ws.readyState===1&&this.ws.bufferedAmount<16384&&this.ws.send(e)}close(){this.ws.close()}};se();se();var O1=20260,B1=512,uh=2,Pm=11,Im=40,dh=class{constructor(e,t,n){this.canvas=e;this.sound=t;this.still=n;this.pipe=new kr(e),ke.uAtlas.value=wl(),ke.uSightOn.value=0,ke.uCutY.value=1e4,ke.uCutFront.value=0,ke.uFeet.value.set(1e5,0,1e5),ke.uPlayerV.value.set(0,0,1e6),this.scene.background=ke.uInk.value,this.props=new Ur(this.scene,this.world),this.sky=new Fr(this.scene),this.parts=new Nr(this.scene),this.at=this.find("ruin"),this.todo=this.around(this.at),this.build=[...this.todo],this.pipe.span=17,this.pipe.pitch=.5,this.loop()}canvas;sound;still;pipe;scene=new Oi;world=new qs(new Pr(O1,B1));props;sky;parts;todo=[];build=[];animals=[];at;next=null;bag=[];views=new Map;left=Im;dark=0;focus=new D;clock=Bs*(.3+Math.random()*.36);last=performance.now();acc=0;over=!1;forest=0;water=0;ready=!1;side=0;sway=0;around(e){let t=Ft(e.x),n=Ft(e.z),s=[];for(let r=-uh;r<=uh;r++)for(let o=-uh;o<=uh;o++)s.push([t+r,n+o]);return s.sort((r,o)=>Math.hypot(o[0]-t,o[1]-n)-Math.hypot(r[0]-t,r[1]-n))}find(e){let t=this.world.gen,n=(r,o)=>!this.at||Math.hypot(r-this.at.x,o-this.at.z)>30;if(e!=="ruin")for(let r=0;r<500;r++){let o=Math.floor((Math.random()-.5)*300)+.5,a=Math.floor((Math.random()-.5)*300)+.5,c=t.height(Math.floor(o),Math.floor(a));if(c<0||!n(o,a))continue;let l=0,h=0;for(let d=0;d<16;d++){let f=t.height(Math.floor(o+Math.cos(d*.3927)*8),Math.floor(a+Math.sin(d*.3927)*8));f<-.25&&l++,h=Math.max(h,Math.abs(f-c))}let u=t.forest(o,a);if(e==="shore"?l>=5&&l<=9&&c<2:!l&&h<2.5&&(e==="woods"?u>.5:u<.2))return{kind:e,x:o,y:c,z:a}}let s=[];for(let r=-2;r<=1;r++)for(let o=-2;o<=1;o++){let a=t.ruinIn(r,o);a&&Math.hypot(a.x,a.z)<150&&n(a.x,a.z)&&s.push({kind:"ruin",x:a.x,y:a.y,z:a.z})}return s[Math.floor(Math.random()*s.length)]??this.at}travel(e){this.left-=e;let t=this.world;if(!this.next&&this.left<8){this.bag.length||(this.bag=["shore","ruin","woods","ruin","meadow","ruin"].slice());let s=this.bag.shift();this.next=this.find(s),this.todo=this.around(this.next).filter(([r,o])=>!t.chunk(r,o)),this.build=this.around(this.next).filter(([r,o])=>!this.views.has(Mt(r,o)))}if(this.next&&this.todo.length&&(this.tick++&7)===0){let[s,r]=this.todo.pop();t.load(s,r)}if(!this.next||this.todo.length||this.left>0||(this.canvas.classList.add("dim"),(this.dark+=e)<1.1))return;if(this.animals.length){for(let s of this.animals)s.actor.dispose();this.animals=[]}if(this.build.length){let[s,r]=this.build.pop();this.show(s,r);return}this.at=this.next;let n=new Set(this.around(this.at).map(([s,r])=>Mt(s,r)));for(let s of[...t.chunks.values()]){let r=Mt(s.cx,s.cz);n.has(r)||(this.views.get(r)?.dispose(),this.views.delete(r),t.unload(s.cx,s.cz))}this.next=null,this.dark=0,this.left=Im,this.sway=0,this.settle(),this.canvas.classList.remove("dim")}tick=0;show(e,t){let n=new Or(this.world,this.world.chunk(e,t));this.views.set(Mt(e,t),n),this.scene.add(n.group)}stop(){this.over||(this.over=!0,this.pipe.dispose(),this.canvas.remove())}loop=()=>{if(this.over)return;requestAnimationFrame(this.loop);let e=performance.now(),t=Math.min(.1,(e-this.last)/1e3);if(this.last=e,!this.ready&&this.todo.length){let[n,s]=this.todo.pop();this.world.load(n,s);return}if(!this.ready&&this.build.length){let[n,s]=this.build.pop();this.show(n,s),this.build.length||this.settle();return}this.travel(t),this.frame(t),this.ready||(this.ready=!0,this.canvas.classList.add("on"))};settle(){this.props.dirty=!0;let e=this.world,t=this.at;for(let[a,c]of[["deer",1.2],["deer",1.2],["deer",1.2],["rabbit",1.6],["rabbit",1.6],["rabbit",1.6],["boar",1.1]])for(let l=0;l<40;l++){let h=Math.random()*6.283,u=3+Math.random()*(Pm-3),d=t.x+Math.cos(h)*u,f=t.z+Math.sin(h)*u,p=e.heightAt(d,f);if(p<0||Math.abs(p-t.y)>4||Ir(e,d,f,p,.6))continue;let y=Il(a);this.scene.add(y.root),this.animals.push({kind:a,m:_l(d,p,f),was:new D(d,p,f),yaw:Math.random()*6.283,until:Math.random()*6,walking:!1,speed:c,pace:0,actor:y,step:0});break}let n=1e9,s=Math.random()*6.283;for(let a=0;a<16;a++){let c=s+a*.3927,l=Math.sin(c),h=Math.cos(c),u=0;for(let d of e.propsNear(t.x,t.z,26))if(bt[d.k].tool==="axe"){let f=d.x-t.x,p=d.z-t.z,y=f*l+p*h,m=Math.abs(f*h-p*l);y>1&&y<20&&m<9&&(u+=y<12&&m<6?2:1)}u<n&&(n=u,this.side=c)}let r=0,o=0;for(let a of e.propsNear(t.x,t.z,14))bt[a.k].tool==="axe"&&r++;for(let a=0;a<24;a++)e.heightAt(t.x+Math.cos(a*.26)*13,t.z+Math.sin(a*.26)*13)<-.25&&o++;this.forest=Math.min(1,.35+r/14),this.water=Math.min(1,o/12)}think(e){e.was.set(e.m.x,e.m.y,e.m.z);let t=this.at,n=this.world,s=e.m;if((e.until-=Jt)<0){e.walking=!e.walking,e.until=e.walking?1.5+Math.random()*4:3+Math.random()*8;let a=Math.hypot(s.x-t.x,s.z-t.z)>Pm;e.yaw=a?Math.atan2(t.x-s.x,t.z-s.z)+(Math.random()-.5):e.yaw+(Math.random()-.5)*2.6}let r=0,o=0;if(e.walking){r=Math.sin(e.yaw),o=Math.cos(e.yaw);let a=n.heightAt(s.x+r,s.z+o);if(a<-.25-.3||Math.abs(a-s.y)>1.1)e.yaw+=1.3,r=o=0;else{Uo(n,s,{mx:r,mz:o,jump:a>s.y+.6,sprint:!1,slow:!1},e.speed),Math.hypot(s.x-e.was.x,s.z-e.was.z)<e.speed*Jt*.3&&(e.yaw+=.9);return}}Uo(n,s,{mx:0,mz:0,jump:!1,sprint:!1,slow:!1})}frame(e){let t=ke.uTime.value+=e,n=this.pipe,s=this.at,r=this.sound();for(this.clock+=e*5,this.still()||(this.sway+=e*.05),n.yaw=this.side+Math.sin(this.sway)*.55,this.acc+=e;this.acc>=Jt;){for(let d of this.animals)this.think(d);this.acc-=Jt}let o=innerWidth>900?n.span*innerWidth/innerHeight*.17:0;this.focus.set(s.x-Math.cos(n.yaw)*o,s.y+1.2,s.z+Math.sin(n.yaw)*o),n.aim(this.focus),ke.uCamR.value.copy(n.right),ke.uCamU.value.copy(n.up),ke.uToCam.value.set(-n.forward.x,-n.forward.z).normalize();let a=this.acc/Jt;for(let d of this.animals){let f=d.actor.root,p=Math.hypot(d.m.x-d.was.x,d.m.z-d.was.z)/Jt;d.pace+=(p-d.pace)*Math.min(1,e*8),f.position.set(d.was.x+(d.m.x-d.was.x)*a,d.was.y+(d.m.y-d.was.y)*a,d.was.z+(d.m.z-d.was.z)*a),f.rotation.y+=(((d.yaw-f.rotation.y+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*(1-Math.exp(-e*4)),d.actor.update(e,t,{speed:d.pace,grounded:d.m.grounded,swim:!1,vy:d.m.vy,act:Qe.none,actN:0}),(d.step+=d.pace*e)>1.8&&(d.step=0,r?.play("step",d.m.x,d.m.z))}let c=[];for(let d of this.props.near("monolith",s.x,s.z,34))c.push({x:d.x+Math.sin(d.r*.1)*.9,y:d.y+1.7,z:d.z+Math.cos(d.r*.1)*.9,power:8,color:3797200});this.props.runeMat.emissiveIntensity=.75+.45*Math.sin(t*.9)+this.sky.night*1.1,this.props.update(t),this.sky.update(e,t,this.clock,"clear",this.focus,n,c);let l=s.x+(Math.random()-.5)*30,h=s.z+(Math.random()-.5)*30,u=this.world.heightAt(l,h);u>0&&(this.sky.night>.5?Math.random()<e*14&&this.parts.emit(l,u+.4+Math.random()*1.3,h,(Math.random()-.5)*.5,.1,(Math.random()-.5)*.5,14221178,10149978,1,3+Math.random()*3,0,0,2.6,!0):Math.random()<e*10&&this.parts.emit(l,u+.5+Math.random()*2.5,h,.25,.05,.12,16774084,16771488,1,4+Math.random()*3,0,0,1.1,!0)),this.parts.update(e,this.focus,0),r&&(r.listener(s.x,s.z,n.right.x,n.right.z),r.update(e,{night:Gs(this.clock),rain:0,forest:this.forest,fire:0,water:this.water})),n.render(this.scene)}};function z1(i){let e=Ce("hush"),t=matchMedia("(prefers-reduced-motion: reduce)"),n=ae("canvas",{id:"scenery"}),s=null,r=null,o=Me.getItem("menuquiet")==="1",a=!1;Ce("title").prepend(n);try{s=new dh(n,()=>o?null:r,()=>t.matches),new URLSearchParams(location.search).has("debug")&&Object.assign(window,{scenery:s})}catch(h){console.warn("no living background:",h),n.remove()}let c=()=>{e.hidden=!s,e.textContent=o?"Sound: off":"Sound: on"},l=()=>{!s||a||(r??=i(),r.ctx.resume(),r.volumes(Tn),r.master.gain.value=o?0:1)};e.onclick=()=>{o=!o,Me.setItem("menuquiet",o?"1":"0"),l(),c()},c();for(let h of["pointerdown","keydown"])addEventListener(h,l);return document.addEventListener("visibilitychange",()=>{!a&&r&&(document.hidden?r.ctx.suspend():r.ctx.resume())}),()=>{a=!0,s?.stop(),s=null,r&&(r.master.gain.value=1),Ce("backdrop").hidden=!0}}function Lm(i,e){let t=z1(e),n=Ce("name");n.value=Me.getItem("name")??"";let s=(d,f,p,y)=>{let m=p.map((_,T)=>{let M=ae("button",{type:"button",onclick:()=>g(T)});return M.style.background="#"+_.toString(16).padStart(6,"0"),M.setAttribute("aria-label",`${f} colour ${T+1}`),M}),g=_=>{y=_,m.forEach((T,M)=>T.setAttribute("aria-pressed",String(M===_)))};return g(y),Ce(d).replaceChildren(...m),()=>y},r=()=>Math.floor(Math.random()*8),o=s("hues","Tunic",Oo,Number(Me.getItem("hue")??r())),a=s("hairs","Hair",md,Number(Me.getItem("hair")??(n.value?gd(n.value):r()))),c=Ce("join"),l=Ce("code"),h=d=>{c.reportValidity()&&(Me.setItem("name",n.value.trim()),Me.setItem("hue",String(o())),Me.setItem("hair",String(a())),Ce("joinmsg").textContent=d.kind==="join"?"Looking for your friend...":"Finding the path...",c.inert=!0,i(n.value.trim(),o(),a(),Ce("pass").value,d))},u=()=>{let d=l.value=ah(l.value);if(d.length!==6){Ce("joinmsg").textContent="Type the six-letter code your friend sees.",l.focus();return}history.replaceState(null,"","#join="+d),h({kind:"join",code:d})};return c.onsubmit=d=>{d.preventDefault(),h({kind:hs?"alone":"server"})},Ce("hostworld").onclick=()=>h({kind:"host"}),Ce("visit").onclick=u,l.onkeydown=d=>{d.key==="Enter"&&(d.preventDefault(),u())},n.focus(),{say:d=>{c.inert=!1,Ce("joinmsg").textContent=d},leave:t}}var vf=i=>Array.from(i,e=>e.toString(16).padStart(2,"0")).join("");function xf(i,e){let t=Me.getItem(i);return t||(t=e(),Me.setItem(i,t)),t}var Dm=()=>xf("token",()=>vf(crypto.getRandomValues(new Uint8Array(24)))),G1=async i=>vf(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(Dm()+":"+i)))),jo=null,{say:yf,leave:V1}=Lm((i,e,t,n,s)=>{hs&&Q0(s.kind==="alone"),jo??=new Wr,jo.ctx.resume(),hs&&s.kind!=="join"&&navigator.storage?.persist?.().catch(()=>{});let r=null,o="",a={welcome:u=>{V1(),r=new Fl(l,u,jo,i,e,t,h),Object.assign(a,r.handlers()),Ce("title").hidden=!0,r.start(),s.kind==="host"&&W1(r,l),new URLSearchParams(location.search).has("debug")&&Object.assign(window,{game:r,lineOfSight:aa})},deny:u=>{o=u.why}},c=u=>l.send({t:"hello",v:11,token:u,name:i,hue:e,hair:t,pass:n}),l=new hh(s,a,()=>{s.kind==="join"?G1(s.code).then(c):c(Dm())},()=>{if(!r){yf(o||l.why||(s.kind==="join"?"The connection to your friend was lost. Try again.":hs?"The world could not be opened.":"Could not reach the world. Is the server running?"));return}r.lost(),Ce("title").hidden=!1,Ce("friends").remove(),yf(o||(s.kind==="join"?"Your friend's world closed, or the connection was lost. Your character is saved there.":hs?"The game stopped unexpectedly. Your last save is safe.":"The connection was lost. Your progress is saved on the server."));let u=Ce("join");u.onsubmit=d=>{d.preventDefault(),location.reload()},u.querySelector("button:not([type])").textContent="Return"},u=>{if(h.away)return;let d=h.receive(u);r?.heard(d)},u=>{Ce("joinmsg").textContent=u}),h=new ca(jo.ctx,u=>l.voice(u))},()=>jo??=new Wr);function W1(i,e){kn.code=xf("code",Cm),kn.link=location.origin+location.pathname+"#join="+kn.code,kn.state="Opening your world...";let t=new oh(kn.code,xf("hostkey",()=>vf(crypto.getRandomValues(new Uint8Array(16)))),n=>e.guest(n),()=>{kn.state=t.open?"Open. Friends can join while you play.":"Friends cannot get in right now. Trying again...",i.ui.renew()});i.ui.toggle("menu")}if(hs){let i=ah(/join=/.test(location.hash)?location.hash:"");i&&(Ce("code").value=i,yf("A friend has invited you. Choose a name, then press Join."))}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
