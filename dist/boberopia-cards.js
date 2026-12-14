const Ot=globalThis,ki=Ot.ShadowRoot&&(Ot.ShadyCSS===void 0||Ot.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,vi=Symbol(),Un=new WeakMap;let Qn=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==vi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(ki&&t===void 0){const i=e!==void 0&&e.length===1;i&&(t=Un.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Un.set(e,t))}return t}toString(){return this.cssText}};const C=t=>new Qn(typeof t=="string"?t:t+"",void 0,vi),M=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((n,r,o)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[o+1],t[0]);return new Qn(i,t,vi)},Za=(t,e)=>{if(ki)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const n=document.createElement("style"),r=Ot.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=i.cssText,t.appendChild(n)}},Gn=ki?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const n of e.cssRules)i+=n.cssText;return C(i)})(t):t;const{is:Ya,defineProperty:Va,getOwnPropertyDescriptor:Wa,getOwnPropertyNames:Ra,getOwnPropertySymbols:Ka,getPrototypeOf:Xa}=Object,_e=globalThis,Zn=_e.trustedTypes,Ja=Zn?Zn.emptyScript:"",Yn=_e.reactiveElementPolyfillSupport,dt=(t,e)=>t,Ci={toAttribute(t,e){switch(e){case Boolean:t=t?Ja:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},Vn=(t,e)=>!Ya(t,e),Wn={attribute:!0,type:String,converter:Ci,reflect:!1,useDefault:!1,hasChanged:Vn};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),_e.litPropertyMetadata??(_e.litPropertyMetadata=new WeakMap);let et=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Wn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Va(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:r}=Wa(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:n,set(o){const s=n==null?void 0:n.call(this);r==null||r.call(this,o),this.requestUpdate(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Wn}static _$Ei(){if(this.hasOwnProperty(dt("elementProperties")))return;const t=Xa(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(dt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(dt("properties"))){const e=this.properties,i=[...Ra(e),...Ka(e)];for(const n of i)this.createProperty(n,e[n])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(const[e,i]of this.elementProperties){const n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const n of i)e.unshift(Gn(n))}else t!==void 0&&e.push(Gn(t));return e}static _$Eu(t,e){const i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(e=>e(this))}addController(t){var e;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((e=t.hostConnected)==null||e.call(t))}removeController(t){var e;(e=this._$EO)==null||e.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Za(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(e=>{var i;return(i=e.hostConnected)==null?void 0:i.call(e)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(e=>{var i;return(i=e.hostDisconnected)==null?void 0:i.call(e)})}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){var i;const n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){const o=(((i=n.converter)==null?void 0:i.toAttribute)!==void 0?n.converter:Ci).toAttribute(e,n.type);this._$Em=t,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(t,e){var i,n;const r=this.constructor,o=r._$Eh.get(t);if(o!==void 0&&this._$Em!==o){const s=r.getPropertyOptions(o),a=typeof s.converter=="function"?{fromAttribute:s.converter}:((i=s.converter)==null?void 0:i.fromAttribute)!==void 0?s.converter:Ci;this._$Em=o;const c=a.fromAttribute(e,s.type);this[o]=c??((n=this._$Ej)==null?void 0:n.get(o))??c,this._$Em=null}}requestUpdate(t,e,i,n=!1,r){var o;if(t!==void 0){const s=this.constructor;if(n===!1&&(r=this[t]),i??(i=s.getPropertyOptions(t)),!((i.hasChanged??Vn)(r,e)||i.useDefault&&i.reflect&&r===((o=this._$Ej)==null?void 0:o.get(t))&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:r},o){i&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var t;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[r,o]of n){const{wrapped:s}=o,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,o,a)}}let e=!1;const i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),(t=this._$EO)==null||t.forEach(n=>{var r;return(r=n.hostUpdate)==null?void 0:r.call(n)}),this.update(i)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(i)}willUpdate(t){}_$AE(t){var e;(e=this._$EO)==null||e.forEach(i=>{var n;return(n=i.hostUpdated)==null?void 0:n.call(i)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};et.elementStyles=[],et.shadowRootOptions={mode:"open"},et[dt("elementProperties")]=new Map,et[dt("finalized")]=new Map,Yn==null||Yn({ReactiveElement:et}),(_e.reactiveElementVersions??(_e.reactiveElementVersions=[])).push("2.1.2");const Dt=globalThis,Rn=t=>t,jt=Dt.trustedTypes,Kn=jt?jt.createPolicy("lit-html",{createHTML:t=>t}):void 0,Xn="$lit$",je=`lit$${Math.random().toFixed(9).slice(2)}$`,Jn="?"+je,_a=`<${Jn}>`,Ge=document,pt=()=>Ge.createComment(""),ut=t=>t===null||typeof t!="object"&&typeof t!="function",Ai=Array.isArray,el=t=>Ai(t)||typeof(t==null?void 0:t[Symbol.iterator])=="function",Mi=`[ 	
\f\r]`,ht=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_n=/-->/g,er=/>/g,Ze=RegExp(`>|${Mi}(?:([^\\s"'>=/]+)(${Mi}*=${Mi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),tr=/'/g,ir=/"/g,nr=/^(?:script|style|textarea|title)$/i,rr=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),m=rr(1),u=rr(2),ve=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),or=new WeakMap,Ye=Ge.createTreeWalker(Ge,129);function sr(t,e){if(!Ai(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Kn!==void 0?Kn.createHTML(e):e}const tl=(t,e)=>{const i=t.length-1,n=[];let r,o=e===2?"<svg>":e===3?"<math>":"",s=ht;for(let a=0;a<i;a++){const c=t[a];let h,f,b=-1,w=0;for(;w<c.length&&(s.lastIndex=w,f=s.exec(c),f!==null);)w=s.lastIndex,s===ht?f[1]==="!--"?s=_n:f[1]!==void 0?s=er:f[2]!==void 0?(nr.test(f[2])&&(r=RegExp("</"+f[2],"g")),s=Ze):f[3]!==void 0&&(s=Ze):s===Ze?f[0]===">"?(s=r??ht,b=-1):f[1]===void 0?b=-2:(b=s.lastIndex-f[2].length,h=f[1],s=f[3]===void 0?Ze:f[3]==='"'?ir:tr):s===ir||s===tr?s=Ze:s===_n||s===er?s=ht:(s=Ze,r=void 0);const g=s===Ze&&t[a+1].startsWith("/>")?" ":"";o+=s===ht?c+_a:b>=0?(n.push(h),c.slice(0,b)+Xn+c.slice(b)+je+g):c+je+(b===-2?a:g)}return[sr(t,o+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]};class Nt{constructor({strings:e,_$litType$:i},n){let r;this.parts=[];let o=0,s=0;const a=e.length-1,c=this.parts,[h,f]=tl(e,i);if(this.el=Nt.createElement(h,n),Ye.currentNode=this.el.content,i===2||i===3){const b=this.el.content.firstChild;b.replaceWith(...b.childNodes)}for(;(r=Ye.nextNode())!==null&&c.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(const b of r.getAttributeNames())if(b.endsWith(Xn)){const w=f[s++],g=r.getAttribute(b).split(je),k=/([.?@])?(.*)/.exec(w);c.push({type:1,index:o,name:k[2],strings:g,ctor:k[1]==="."?nl:k[1]==="?"?rl:k[1]==="@"?ol:It}),r.removeAttribute(b)}else b.startsWith(je)&&(c.push({type:6,index:o}),r.removeAttribute(b));if(nr.test(r.tagName)){const b=r.textContent.split(je),w=b.length-1;if(w>0){r.textContent=jt?jt.emptyScript:"";for(let g=0;g<w;g++)r.append(b[g],pt()),Ye.nextNode(),c.push({type:2,index:++o});r.append(b[w],pt())}}}else if(r.nodeType===8)if(r.data===Jn)c.push({type:2,index:o});else{let b=-1;for(;(b=r.data.indexOf(je,b+1))!==-1;)c.push({type:7,index:o}),b+=je.length-1}o++}}static createElement(e,i){const n=Ge.createElement("template");return n.innerHTML=e,n}}function tt(t,e,i=t,n){var r,o;if(e===ve)return e;let s=n!==void 0?(r=i._$Co)==null?void 0:r[n]:i._$Cl;const a=ut(e)?void 0:e._$litDirective$;return(s==null?void 0:s.constructor)!==a&&((o=s==null?void 0:s._$AO)==null||o.call(s,!1),a===void 0?s=void 0:(s=new a(t),s._$AT(t,i,n)),n!==void 0?(i._$Co??(i._$Co=[]))[n]=s:i._$Cl=s),s!==void 0&&(e=tt(t,s._$AS(t,e.values),s,n)),e}class il{constructor(e,i){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:i},parts:n}=this._$AD,r=((e==null?void 0:e.creationScope)??Ge).importNode(i,!0);Ye.currentNode=r;let o=Ye.nextNode(),s=0,a=0,c=n[0];for(;c!==void 0;){if(s===c.index){let h;c.type===2?h=new ct(o,o.nextSibling,this,e):c.type===1?h=new c.ctor(o,c.name,c.strings,this,e):c.type===6&&(h=new sl(o,this,e)),this._$AV.push(h),c=n[++a]}s!==(c==null?void 0:c.index)&&(o=Ye.nextNode(),s++)}return Ye.currentNode=Ge,r}p(e){let i=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,i),i+=n.strings.length-2):n._$AI(e[i])),i++}}class ct{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,i,n,r){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=n,this.options=r,this._$Cv=(r==null?void 0:r.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=tt(this,e,i),ut(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==ve&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):el(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&ut(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ge.createTextNode(e)),this._$AH=e}$(e){var i;const{values:n,_$litType$:r}=e,o=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=Nt.createElement(sr(r.h,r.h[0]),this.options)),r);if(((i=this._$AH)==null?void 0:i._$AD)===o)this._$AH.p(n);else{const s=new il(o,this),a=s.u(this.options);s.p(n),this.T(a),this._$AH=s}}_$AC(e){let i=or.get(e.strings);return i===void 0&&or.set(e.strings,i=new Nt(e)),i}k(e){Ai(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let n,r=0;for(const o of e)r===i.length?i.push(n=new ct(this.O(pt()),this.O(pt()),this,this.options)):n=i[r],n._$AI(o),r++;r<i.length&&(this._$AR(n&&n._$AB.nextSibling,r),i.length=r)}_$AR(e=this._$AA.nextSibling,i){var n;for((n=this._$AP)==null?void 0:n.call(this,!1,!0,i);e!==this._$AB;){const r=Rn(e).nextSibling;Rn(e).remove(),e=r}}setConnected(e){var i;this._$AM===void 0&&(this._$Cv=e,(i=this._$AP)==null||i.call(this,e))}}class It{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,i,n,r,o){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=i,this._$AM=r,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=d}_$AI(e,i=this,n,r){const o=this.strings;let s=!1;if(o===void 0)e=tt(this,e,i,0),s=!ut(e)||e!==this._$AH&&e!==ve,s&&(this._$AH=e);else{const a=e;let c,h;for(e=o[0],c=0;c<o.length-1;c++)h=tt(this,a[n+c],i,c),h===ve&&(h=this._$AH[c]),s||(s=!ut(h)||h!==this._$AH[c]),h===d?e=d:e!==d&&(e+=(h??"")+o[c+1]),this._$AH[c]=h}s&&!r&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class nl extends It{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}}class rl extends It{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}}class ol extends It{constructor(e,i,n,r,o){super(e,i,n,r,o),this.type=5}_$AI(e,i=this){if((e=tt(this,e,i,0)??d)===ve)return;const n=this._$AH,r=e===d&&n!==d||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,o=e!==d&&(n===d||r);r&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var i;typeof this._$AH=="function"?this._$AH.call(((i=this.options)==null?void 0:i.host)??this.element,e):this._$AH.handleEvent(e)}}class sl{constructor(e,i,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=i,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){tt(this,e)}}const al={I:ct},ar=Dt.litHtmlPolyfillSupport;ar==null||ar(Nt,ct),(Dt.litHtmlVersions??(Dt.litHtmlVersions=[])).push("3.3.3");const ll=(t,e,i)=>{const n=(i==null?void 0:i.renderBefore)??e;let r=n._$litPart$;if(r===void 0){const o=(i==null?void 0:i.renderBefore)??null;n._$litPart$=r=new ct(e.insertBefore(pt(),o),o,void 0,i??{})}return r._$AI(t),r};const mt=globalThis;let ft=class extends et{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ll(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return ve}};var lr;ft._$litElement$=!0,ft.finalized=!0,(lr=mt.litElementHydrateSupport)==null||lr.call(mt,{LitElement:ft});const cr=mt.litElementPolyfillSupport;cr==null||cr({LitElement:ft}),(mt.litElementVersions??(mt.litElementVersions=[])).push("4.2.2");const dr={card:"#FFF8EC",outline:"#5A4636",ink:"#4A3828",muted:"#8A7462",page:"#C6E8C4",mint:"#BDE7C8",peach:"#FFCBA8",butter:"#FFE08A",beige:"#E6D8C3",cream:"#FFF8EC",fine:"#7FC77F",watch:"#F2C94C",alert:"#E8655A",sky:"#A9DCF5",skyLight:"#E4F6FD",skyDark:"#2F7FB5",wood:"#C8956A",leaf:"#C8E6A0",leafDark:"#B5DC8A",leafInk:"#3F8A3D",heatInk:"#C25E22",cheek:"#FF9FA8",petal:"#FFB7C5"},cl=t=>t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),dl=Object.freeze(Object.fromEntries(Object.entries(dr).map(([t,e])=>[t,Object.freeze({cssVar:`--boberopia-${cl(t)}`,fallback:e})])));function x(t){const{cssVar:e,fallback:i}=dl[t];return`var(${e}, ${i})`}const pl=Object.freeze({HEAT:{bg:"#F08A4B",text:"#FFFFFF"},WATER:{bg:"#4FA3D9",text:"#FFFFFF"},LEAF:{bg:"#6CB86A",text:"#FFFFFF"},SPARK:{bg:"#F2C94C",text:dr.ink},STONE:{bg:"#A0784F",text:"#FFFFFF"}}),pr=Object.freeze({fine:x("fine"),watch:x("watch"),alert:x("alert"),off:x("beige")}),Bt=Object.freeze({ok:"fine",warn:"watch",bad:"alert",off:"off"}),p="#5A4636",U="#4A3828",F="#D9D2C8",A="#BDB4A8",it=x("cheek"),l=t=>Math.round(t*100)/100,v=(t,e,i,n)=>u`<path class="creature-zee" d="M${l(t)} ${l(e)} L${l(t+i)} ${l(e)} L${l(t)} ${l(e+i)} L${l(t+i)} ${l(e+i)}"
    fill="none" style="stroke: ${x("muted")}" stroke-width=${n} stroke-linecap="round"
    stroke-linejoin="round"></path>`,y=(t,e,i=U)=>u`<path d=${t} fill="none" stroke=${i} stroke-width=${e} stroke-linecap="round"
    stroke-linejoin="round"></path>`,L=(t,e,i,n)=>u`<path d="M${l(t)} ${l(e)} q${l(i*.45)} ${l(i*.6)} 0 ${l(i)} q${l(-i*.45)} ${l(-i*.4)} 0 ${l(-i)} Z"
    style="fill: ${x("sky")}" stroke=${p} stroke-width=${n} stroke-linejoin="round"></path>`,qt=(t,e,i,n)=>{const r=l(i*.3);return u`<path d="M${l(t)} ${l(e-i)} L${l(t+r)} ${l(e-r)} L${l(t+i)} ${l(e)} L${l(t+r)} ${l(e+r)}
    L${l(t)} ${l(e+i)} L${l(t-r)} ${l(e+r)} L${l(t-i)} ${l(e)} L${l(t-r)} ${l(e-r)} Z"
    fill="#FFD84D" stroke=${p} stroke-width=${n} stroke-linejoin="round"></path>`},ul=0;function hl(){const t=new Map;let e=[];return{register(i){if(t.has(i.id))throw new Error(`Creature id already registered: ${i.id}`);const n=e.find(r=>r.dexNo===i.dexNo);if(n)throw new Error(`Creature dexNo ${i.dexNo} already taken by ${n.id}`);t.set(i.id,i),e=Object.freeze([...e,i].sort((r,o)=>r.dexNo-o.dexNo))},creatureFor(i){let n,r=0;for(const s of e){const a=s.matches(i);a>r&&(n=s,r=a)}if(n)return n;const o=e.find(s=>s.dexNo===ul);if(!o)throw new Error("No fallback creature (#000) is registered");return o},all:()=>e}}const Fi=hl(),W=t=>{Fi.register(t)},X=t=>Fi.creatureFor(t),le=()=>Fi.all(),ml="#FBE5BE",fl="#E06A5A";function Ti(t,e){const i=3.5*t.k;return u`<g class="creature-eyes">${[-e,e].map(n=>u`<circle cx=${l(t.x+n)} cy=${l(t.y)} r=${l(i)} fill=${U}></circle>
      <circle cx=${l(t.x+n+i*.35)} cy=${l(t.y-i*.35)} r=${l(i*.36)}
        fill="#FFFFFF"></circle>`)}</g>`}const be=(t,e,i=U)=>u`<path d=${t} fill="none" stroke=${i} stroke-width=${e.lw} stroke-linecap="round"
    stroke-linejoin="round"></path>`;function ur(t,e){const{x:i,y:n,k:r}=e,o=9*r,s=n+8*r,a=t==="offline"?d:u`<circle cx=${l(i-16*r)} cy=${l(n+6*r)} r=${l(3.5*r)} style="fill: ${it}"></circle>
          <circle cx=${l(i+16*r)} cy=${l(n+6*r)} r=${l(3.5*r)} style="fill: ${it}"></circle>`;switch(t){case"happy":return u`${a}${Ti(e,o)}
        <path d="M${l(i-6*r)} ${l(s-2*r)} Q${l(i)} ${l(s+7*r)} ${l(i+6*r)} ${l(s-2*r)} Z"
          fill=${fl} stroke=${U} stroke-width=${l(e.lw*.8)} stroke-linejoin="round"></path>`;case"busy":{const c=n-6*r;return u`${a}
        ${be(`M${l(i-o-5*r)} ${l(c-2*r)} L${l(i-o+4*r)} ${l(c+1*r)}`,e)}
        ${be(`M${l(i+o+5*r)} ${l(c-2*r)} L${l(i+o-4*r)} ${l(c+1*r)}`,e)}
        ${Ti(e,o)}
        ${be(`M${l(i-3.5*r)} ${l(s)} L${l(i+3.5*r)} ${l(s)}`,e)}`}case"asleep":{const c=h=>`M${l(h-4*r)} ${l(n)} Q${l(h)} ${l(n+4*r)} ${l(h+4*r)} ${l(n)}`;return u`${a}<g class="creature-eyes">${be(c(i-o),e)}${be(c(i+o),e)}</g>
        <circle cx=${l(i)} cy=${l(s+.5*r)} r=${l(1.8*r)} fill=${U}></circle>`}case"worried":{const c=n-7*r;return u`${a}
        ${be(`M${l(i-o-5*r)} ${l(c+1.5*r)} L${l(i-o+4*r)} ${l(c-2*r)}`,e)}
        ${be(`M${l(i+o+5*r)} ${l(c+1.5*r)} L${l(i+o-4*r)} ${l(c-2*r)}`,e)}
        ${Ti(e,o)}
        ${be(`M${l(i-6*r)} ${l(s+1*r)} q${l(3*r)} ${l(-3*r)} ${l(6*r)} 0 q${l(3*r)} ${l(3*r)} ${l(6*r)} 0`,e)}`}case"offline":{const c=3.2*r,h=f=>`M${l(f-c)} ${l(n-c)} L${l(f+c)} ${l(n+c)} M${l(f+c)} ${l(n-c)} L${l(f-c)} ${l(n+c)}`;return u`<g class="creature-eyes">${be(h(i-o),e)}${be(h(i+o),e)}</g>
        ${be(`M${l(i-4*r)} ${l(s)} L${l(i+4*r)} ${l(s)}`,e)}`}}}function hr(t){return t==="offline"?{brick:F,leaf:A,leafDark:A}:{brick:ml,leaf:x("leaf"),leafDark:x("leafDark")}}const mr=(t,e,i,n)=>u`<path d="M${l(t)} ${l(e)} q${l(i*.45)} ${l(i*.6)} 0 ${l(i)} q${l(-i*.45)} ${l(-i*.4)} 0 ${l(-i)} Z"
    style="fill: ${x("sky")}" stroke=${p} stroke-width=${n} stroke-linejoin="round"></path>`;function bl(t){const e=hr(t);return u`
    <g class="blockle-body-sprout">
    <path d="M48 25 C48 20 47 16 48 12" fill="none" stroke=${p} stroke-width="2.5"
      stroke-linecap="round"></path>
    <path d="M48 15 C42 16 37 12 37 7 C43 6 48 10 48 15 Z" style="fill: ${e.leafDark}"
      stroke=${p} stroke-width="2" stroke-linejoin="round"></path>
    <path d="M48 13 C51 8 57 6 61 9 C58 14 53 15 48 13 Z" style="fill: ${e.leaf}"
      stroke=${p} stroke-width="2" stroke-linejoin="round"></path>
    </g>
    <rect class="blockle-brick" x="29" y="17" width="13" height="10" rx="3" style="fill: ${e.brick}" stroke=${p}
      stroke-width="3"></rect>
    <rect x="54" y="17" width="13" height="10" rx="3" style="fill: ${e.brick}" stroke=${p}
      stroke-width="3"></rect>
    <rect class="creature-foot-a" x="33" y="58" width="10" height="9" rx="3" fill=${p}></rect>
    <rect class="creature-foot-b" x="53" y="58" width="10" height="9" rx="3" fill=${p}></rect>
    <rect x="20" y="24" width="56" height="38" rx="10" style="fill: ${e.brick}" stroke=${p}
      stroke-width="3"></rect>
    ${t==="offline"?d:u`<rect x="26" y="29" width="10" height="3" rx="1.5" fill="#FFFFFF" opacity="0.7"></rect>`}
    ${ur(t,{x:48,y:40,k:1,lw:2.5})}
    ${t==="asleep"?u`${v(76,14,7,2.5)}${v(85,4,5,2)}`:d}
    ${t==="busy"?mr(81,22,14,2):d}
  `}function gl(t){const e=hr(t);return u`
    <g class="blockle-sprout">
    <path d="M16 9 C16 6 15.5 4 16 2.5" fill="none" stroke=${p} stroke-width="1.6"
      stroke-linecap="round"></path>
    <path d="M16 5 C13 5 11 3 11 1.5 C14 1.5 16 3 16 5 Z" style="fill: ${e.leafDark}" stroke=${p}
      stroke-width="1.2" stroke-linejoin="round"></path>
    </g>
    <rect x="6" y="5.5" width="7" height="6" rx="2" style="fill: ${e.brick}" stroke=${p}
      stroke-width="2"></rect>
    <rect x="19" y="5.5" width="7" height="6" rx="2" style="fill: ${e.brick}" stroke=${p}
      stroke-width="2"></rect>
    <rect x="2" y="9" width="28" height="21" rx="6" style="fill: ${e.brick}" stroke=${p}
      stroke-width="2"></rect>
    ${ur(t,{x:16,y:18,k:.66,lw:1.8})}
    ${t==="asleep"?v(25,1,4.5,1.6):d}
    ${t==="busy"?mr(28.5,1,7.5,1.4):d}
  `}const yl={id:"blockle",dexNo:0,name:"Blockle",tag:"STONE",blurb:"Holds the house together, one brick at a time",body:bl,head:gl,matches:()=>0};W(yl);const wl="#E06A5A";function Ei(t,e,i=3.5){const n=i*t.k;return u`<g class="creature-eyes">${[-e,e].map(r=>u`<circle cx=${l(t.x+r)} cy=${l(t.y)} r=${l(n)} fill=${U}></circle>
      <circle cx=${l(t.x+r+n*.35)} cy=${l(t.y-n*.35)} r=${l(n*.36)}
        fill="#FFFFFF"></circle>`)}</g>`}const Pt=(t,e,i)=>{const{y:n,k:r}=t,o=i?4*r:-4*r,s=i?n:n+1.5*r;return y(`M${l(e-4*r)} ${l(s)} Q${l(e)} ${l(s+o)} ${l(e+4*r)} ${l(s)}`,t.lw)},$l=(t,e)=>{const i=3.2*t.k,n=r=>`M${l(r-i)} ${l(t.y-i)} L${l(r+i)} ${l(t.y+i)} M${l(r+i)} ${l(t.y-i)} L${l(r-i)} ${l(t.y+i)}`;return u`<g class="creature-eyes">${y(n(t.x-e),t.lw)}${y(n(t.x+e),t.lw)}</g>`},Li=(t,e,i)=>{const{x:n,y:r,k:o}=t,s=r-6.5*o,[a,c]=i?[1.5*o,-2*o]:[-2*o,1*o];return u`${y(`M${l(n-e-5*o)} ${l(s+a)} L${l(n-e+4*o)} ${l(s+c)}`,t.lw)}
    ${y(`M${l(n+e+5*o)} ${l(s+a)} L${l(n+e-4*o)} ${l(s+c)}`,t.lw)}`},xl=(t,e,i=it)=>u`${[-e,e].map(n=>u`<circle cx=${l(t.x+n)} cy=${l(t.y+5.5*t.k)} r=${l(3.3*t.k)}
        style="fill: ${i}"></circle>`)}`;function kl(t,e,i,n){const{x:r,k:o}=e,s=y(`M${l(r-3.5*o)} ${l(i)} L${l(r+3.5*o)} ${l(i)}`,e.lw),a=u`<path d="M${l(r-5.5*o)} ${l(i-2*o)} Q${l(r)} ${l(i+6.5*o)} ${l(r+5.5*o)} ${l(i-2*o)} Z"
    fill=${wl} stroke=${U} stroke-width=${l(e.lw*.8)} stroke-linejoin="round"></path>`,c=u`<ellipse cx=${l(r)} cy=${l(i+.5*o)} rx=${l(1.9*o)} ry=${l(2.2*o)}
    fill=${U}></ellipse>`;switch(t){case"happy":return n.smile==="line"?y(`M${l(r-4*o)} ${l(i-1*o)} Q${l(r)} ${l(i+3.5*o)} ${l(r+4*o)} ${l(i-1*o)}`,e.lw):a;case"busy":return n.busy==="joy"?a:n.busy==="oh"?c:s;case"asleep":return u`<circle cx=${l(r)} cy=${l(i+.5*o)} r=${l(1.7*o)} fill=${U}></circle>`;case"worried":return y(`M${l(r-5*o)} ${l(i+1*o)} q${l(2.5*o)} ${l(-2.5*o)} ${l(5*o)} 0 q${l(2.5*o)} ${l(2.5*o)} ${l(5*o)} 0`,e.lw);case"offline":return s}}function z(t,e,i={}){const n=(i.dx??9)*e.k,r=e.y+(i.my??8)*e.k,o=t==="offline"?d:xl(e,(i.cheekDx??16)*e.k,i.cheekColor),s=i.noMouth?d:kl(t,e,r,i);let a,c=d;switch(t){case"happy":a=Ei(e,n);break;case"busy":i.busy==="joy"?a=u`<g class="creature-eyes">${Pt(e,e.x-n,!1)}${Pt(e,e.x+n,!1)}</g>`:(a=Ei(e,n,i.busy==="oh"?3.9:3.5),i.busy!=="oh"&&(c=Li(e,n,!1)));break;case"asleep":a=u`<g class="creature-eyes">${Pt(e,e.x-n,!0)}${Pt(e,e.x+n,!0)}</g>`;break;case"worried":a=Ei(e,n),c=Li(e,n,!0);break;case"offline":a=$l(e,n);break}return u`${o}${c}${a}${s}`}const Le={cardType:3,domain:2,icon:1,idWord:.5,catchAll:.25};function vl(t,e){return`-${t}-`.includes(`-${e}-`)}function fr(t){const e=t.indexOf(".");return t.slice(e+1).toLowerCase().split(/[_.-]+/).filter(i=>i!=="")}function ie(t,e){var i,n,r,o,s;const a=t.cardType;if(a&&(i=e.cardTypes)!=null&&i.some(h=>a.endsWith(`-${h}`)))return Le.cardType;if(t.domain&&(n=e.domains)!=null&&n.includes(t.domain)||t.deviceClass&&(r=e.deviceClasses)!=null&&r.includes(t.deviceClass))return Le.domain;const c=(o=t.icon)==null?void 0:o.slice(t.icon.indexOf(":")+1).toLowerCase();if(c&&(s=e.icons)!=null&&s.some(h=>vl(c,h)))return Le.icon;if(t.entityId&&e.idWords){const h=fr(t.entityId);if(e.idWords.some(f=>h.includes(f)))return Le.idWord}return 0}const Cl="#FFB38A",Al="#FFD6B8",Ml="#FF8F3F",Ht="#CFC6BC",br=t=>t==="offline"?{body:F,lid:F,drawer:A}:{body:Cl,lid:Al,drawer:Ml};function Fl(t){const e=br(t);return u`
    ${t==="busy"?u`<g class="fryble-steam">${y("M40 18 q-4.5 -4 0 -8 q4.5 -4 0 -8",2.5,Ht)}${y("M56 18 q4.5 -4 0 -8 q-4.5 -4 0 -8",2.5,Ht)}</g>`:d}
    <rect class="creature-foot-a" x="30" y="58" width="11" height="9" rx="3" fill=${p}></rect>
    <rect class="creature-foot-b" x="55" y="58" width="11" height="9" rx="3" fill=${p}></rect>
    <rect x="13" y="35" width="10" height="12" rx="4" fill=${e.lid} stroke=${p} stroke-width="3"></rect>
    <rect x="73" y="35" width="10" height="12" rx="4" fill=${e.lid} stroke=${p} stroke-width="3"></rect>
    <g class="fryble-knob">
    <circle cx="48" cy="15" r="4.5" fill=${e.drawer} stroke=${p} stroke-width="2.5"></circle>
    ${y("M48 12 V15",1.5,p)}
    </g>
    <rect x="19" y="26" width="58" height="37" rx="12" fill=${e.body} stroke=${p}
      stroke-width="3"></rect>
    <rect x="25" y="17" width="46" height="12" rx="6" fill=${e.lid} stroke=${p}
      stroke-width="3"></rect>
    ${t==="offline"?d:u`<rect x="31" y="20" width="9" height="3" rx="1.5" fill="#FFFFFF" opacity="0.8"></rect>`}
    ${t==="happy"?u`<g class="fryble-fries" opacity="0" fill="#FFD268" stroke=${p} stroke-width="1.7" stroke-linejoin="round">
      <path d="M37 54 l-3 -8 4 -2 4 9 Z"></path><path d="M43 54 l1 -13 4 0 -1 14 Z"></path>
      <path d="M50 54 l4 -9 4 2 -4 9 Z"></path></g>`:d}
    <g class="fryble-drawer"><rect x="34" y="50" width="28" height="10" rx="4" fill=${e.drawer} stroke=${p}
      stroke-width="2.5"></rect>
    ${y("M43 55 L53 55",2.5,p)}</g>
    ${z(t,{x:48,y:37,k:.9,lw:2.5},{busy:"joy",my:7.5})}
    ${t==="asleep"?u`${v(78,12,7,2.5)}${v(87,3,5,2)}`:d}
    ${t==="worried"?L(84,18,13,2):d}
  `}function Tl(t){const e=br(t);return u`
    ${t==="busy"?u`${y("M5 8 q-2.5 -2.5 0 -5",1.6,Ht)}${y("M27 8 q2.5 -2.5 0 -5",1.6,Ht)}`:d}
    <circle cx="16" cy="4.5" r="2.6" fill=${e.drawer} stroke=${p} stroke-width="1.6"></circle>
    <rect x="0.8" y="15" width="4" height="7" rx="2" fill=${e.lid} stroke=${p} stroke-width="1.6"></rect>
    <rect x="27.2" y="15" width="4" height="7" rx="2" fill=${e.lid} stroke=${p} stroke-width="1.6"></rect>
    <rect x="3.5" y="9.5" width="25" height="21" rx="6" fill=${e.body} stroke=${p}
      stroke-width="2"></rect>
    <rect x="7" y="5.5" width="18" height="6.5" rx="3.25" fill=${e.lid} stroke=${p}
      stroke-width="2"></rect>
    <rect x="11" y="25.5" width="10" height="3.5" rx="1.5" fill=${e.drawer}></rect>
    ${z(t,{x:16,y:17,k:.6,lw:1.7},{busy:"joy",my:7,cheekDx:15})}
    ${t==="asleep"?v(25.5,.5,4,1.5):d}
    ${t==="worried"?L(29.5,2,6.5,1.2):d}
  `}const El={idWords:["cook","fryer","fry","oven","airfryer"],icons:["pot-steam","pot-mix","chef-hat","fryer","stove","toaster-oven","oven","microwave","kettle","grill","food"]},gr=new Set(["finished","done","complete"]),Ll={id:"fryble",dexNo:1,name:"Fryble",tag:"HEAT",blurb:"Wakes up at the smell of fries",body:Fl,head:Tl,matches:t=>ie(t,El),say:({state:t,name:e})=>t!==void 0&&gr.has(t.toLowerCase())?`${e}: all done, come and get it`:null};W(Ll);const zl="#A9D8F2",Sl="#E4F3FC",Nl="#5DB7E8",Ol="#7FBEE3",yr=t=>t==="offline"?{body:F,cloud:F,water:A,foot:A}:{body:zl,cloud:Sl,water:Nl,foot:Ol};function Dl(t,e){const i=e==null?void 0:e.tank;return i!==void 0&&!Number.isNaN(i)?Math.min(1,Math.max(0,i)):t==="worried"?1:.3}const Ut=(t,e,i,n,r)=>u`<path d="M${l(t)} ${l(e)} q${l(i*.45)} ${l(i*.6)} 0 ${l(i)} q${l(-i*.45)} ${l(-i*.4)} 0 ${l(-i)} Z"
    fill=${r} stroke=${p} stroke-width=${n} stroke-linejoin="round"></path>`;function jl(t,e){const i=yr(t),n=l(14*Dl(t,e));return u`
    <rect class="creature-foot-a" x="35" y="59" width="10" height="8" rx="4" fill=${i.foot}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="59" width="10" height="8" rx="4" fill=${i.foot}
      stroke=${p} stroke-width="2"></rect>
    ${t==="happy"?u`<g class="dampling-sip" opacity="0">${Ut(16,40,10,2,i.water)}</g>`:d}
    <g class="dampling-cloud">
    <circle cx="37" cy="17" r="8.5" fill=${i.cloud} stroke=${p} stroke-width="3"></circle>
    <circle cx="49" cy="12" r="10.5" fill=${i.cloud} stroke=${p} stroke-width="3"></circle>
    <circle cx="61" cy="18" r="7.5" fill=${i.cloud} stroke=${p} stroke-width="3"></circle>
    </g>
    <rect x="29" y="18" width="38" height="45" rx="15" fill=${i.body} stroke=${p}
      stroke-width="3"></rect>
    ${t==="offline"?d:u`<rect x="34" y="23" width="3" height="9" rx="1.5" fill="#FFFFFF" opacity="0.8"></rect>`}
    <rect x="37" y="42" width="22" height="17" rx="5" fill="#FFFFFF" stroke=${p}
      stroke-width="2.5"></rect>
    ${n>0?u`<rect x="39.5" y=${l(57-n)} width="17" height=${n} rx="2.5" fill=${i.water}></rect>`:d}
    ${z(t,{x:48,y:30,k:.8,lw:2.5},{dx:9,my:7.5,cheekDx:14.5,busy:"oh"})}
    ${t==="busy"?u`<g class="dampling-drops">
        <g>${Ut(17,34,7,1.5,i.water)}</g>
        <g>${Ut(77,40,6,1.5,i.water)}</g>
        <g>${Ut(21,48,5,1.5,i.water)}</g>
      </g>`:d}
    ${t==="asleep"?u`${v(72,8,7,2.5)}${v(82,.5,5,2)}`:d}
    ${t==="worried"?L(75,20,13,2):d}
  `}function Il(t){const e=yr(t);return u`
    <circle cx="9.5" cy="8.5" r="5" fill=${e.cloud} stroke=${p} stroke-width="1.8"></circle>
    <circle cx="16.5" cy="5.5" r="5.5" fill=${e.cloud} stroke=${p} stroke-width="1.8"></circle>
    <circle cx="23" cy="9" r="4.5" fill=${e.cloud} stroke=${p} stroke-width="1.8"></circle>
    <rect x="4" y="9" width="24" height="22" rx="8" fill=${e.body} stroke=${p}
      stroke-width="2"></rect>
    <rect x="11" y="25" width="10" height="4" rx="1.5" fill=${e.water}></rect>
    ${z(t,{x:16,y:16.5,k:.6,lw:1.7},{dx:9,my:6.5,cheekDx:14,busy:"oh"})}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29.5,10,6.5,1.2):d}
  `}const Bl={idWords:["dehumid","dehumidifier","dryer","humid","humidifier","tank"],domains:["humidifier"],deviceClasses:["humidifier","dehumidifier","humidity","moisture"],icons:["air-humidifier","dehumidifier","humidifier","water-percent","cup-water","water-alert"]},ql=t=>t===!0||typeof t=="string"&&["true","on"].includes(t.trim().toLowerCase()),Pl={id:"dampling",dexNo:2,name:"Dampling",tag:"WATER",blurb:"Drinks the damp out of the air",body:jl,head:Il,matches:t=>ie(t,Bl),say:({state:t,attrs:e,name:i})=>ql(e==null?void 0:e.tank_full)||(t==null?void 0:t.toLowerCase())==="full"?`${i}: my tank is full`:null};W(Pl);const Hl="#9ED9B8",Ul="#5FAE86",Ql="#7FC77F",Gl="#B8E6A8",Zl="#7DBF9C",Qt="#7FC2A8",zi="#D2CCC5",wr=t=>t==="offline"?{body:F,grille:A,leaf:A,leafLight:F,foot:A}:{body:Hl,grille:Ul,leaf:Ql,leafLight:Gl,foot:Zl},$r=(t,e,i,n,r)=>u`<g transform="translate(${e} ${i}) scale(${n})">
    <g class="breezle-sprout">
    <path d="M0 0 C-2 -8 3 -15 12 -15 C11 -6 6 -1 0 0 Z" fill=${t.leaf} stroke=${p}
      stroke-width=${r/n} stroke-linejoin="round"></path>
    <path d="M0 0 C-5 -6 -12 -6 -15 -1 C-9 2 -4 2 0 0 Z" fill=${t.leafLight} stroke=${p}
      stroke-width=${r/n} stroke-linejoin="round"></path>
    </g>
  </g>`;function Yl(t){const e=wr(t);return u`
    ${t==="worried"?u`<circle cx="14" cy="34" r="6" fill=${zi}></circle><circle cx="20" cy="27" r="4.5" fill=${zi}></circle><circle cx="82" cy="44" r="5.5" fill=${zi}></circle>`:d}
    ${t==="busy"?u`${y("M8 30 Q15 25 22 30",2.5,Qt)}${y("M5 41 Q12 36 19 41",2.5,Qt)}${y("M77 32 Q84 27 91 32",2.5,Qt)}${y("M80 43 Q87 38 94 43",2.5,Qt)}`:d}
    <ellipse class="creature-foot-a" cx="39" cy="62.5" rx="6" ry="4.5" fill=${e.foot}
      stroke=${p} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="57" cy="62.5" rx="6" ry="4.5" fill=${e.foot}
      stroke=${p} stroke-width="2"></ellipse>
    ${t==="happy"?u`<path class="breezle-seed" opacity="0" d="M0 0 Q1 -7 9 -7 Q9 0 0 0 Z" fill=${e.foot} stroke=${p} stroke-width="2"></path>`:d}
    ${$r(e,48,18,1,2.5)}
    <circle cx="48" cy="40" r="22.5" fill=${e.body} stroke=${p} stroke-width="3"></circle>
    ${t==="offline"?d:u`<path d="M33 30 Q36 24 42 22" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.75"></path>`}
    <circle cx="48" cy="53" r="6.5" fill="none" stroke=${e.grille} stroke-width="2.2"></circle>
    <circle cx="48" cy="53" r="2.6" fill="none" stroke=${e.grille} stroke-width="2.2"></circle>
    ${z(t,{x:48,y:36,k:.85,lw:2.5},{dx:9,my:7,cheekDx:15.5,busy:"joy",smile:"line"})}
    ${t==="happy"?u`${qt(16,30,6,1.5)}${qt(81,22,4.5,1.5)}`:d}
    ${t==="asleep"?u`${v(74,12,7,2.5)}${v(84,3,5,2)}`:d}
    ${t==="worried"?L(75,18,12,2):d}
  `}function Vl(t){const e=wr(t);return u`
    ${$r(e,16,7.5,.5,1.5)}
    <circle cx="16" cy="18.5" r="12.5" fill=${e.body} stroke=${p} stroke-width="2"></circle>
    <circle cx="16" cy="27" r="2.4" fill="none" stroke=${e.grille} stroke-width="1.4"></circle>
    ${z(t,{x:16,y:17,k:.58,lw:1.7},{dx:9,my:6.5,cheekDx:15,busy:"joy",smile:"line"})}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29,3,6.5,1.2):d}
  `}const Wl={idWords:["purifier","purify","fan","air"],cardTypes:["fan"],domains:["fan","air_quality"],deviceClasses:["aqi","pm1","pm25","pm10","volatile_organic_compounds"],icons:["air-purifier","air-filter","fan","weather-windy","windsock","leaf"]},Rl=10,Kl=t=>typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN,Xl={id:"breezle",dexNo:3,name:"Breezle",tag:"LEAF",blurb:"Keeps the air fresh and the leaves happy",body:Yl,head:Vl,matches:t=>ie(t,Wl),say:({state:t,attrs:e,name:i})=>Kl(e==null?void 0:e.filter_life)<Rl||t!=null&&t.toLowerCase().includes("filter")?`${i}: time for a new filter`:null};W(Xl);const Jl="#B5DC8A",_l="#8FBF68",ec="#A6D67A",tc=x("petal"),ic=22,nc=38;function rc(t){const e=t===void 0||Number.isNaN(t)?1:Math.min(1,Math.max(0,t));return l(-29*(1-e))||0}const xr=t=>t==="offline"?{body:F,segment:A,head:F,tip:A}:{body:Jl,segment:_l,head:ec,tip:tc},Ve=t=>`fill: ${t}`,ce=(t,e,i=U)=>u`<path d=${t} fill="none" stroke=${i} stroke-width=${e} stroke-linecap="round"
    stroke-linejoin="round"></path>`,kr=()=>u`<g class="creature-eyes">${[-6,6].map(t=>u`<circle cx=${t} cy="-2" r="3.2" fill=${U}></circle>
      <circle cx=${t+1.1} cy="-3.1" r="1.1" fill="#FFFFFF"></circle>`)}</g>`,oc=t=>u`<g class="creature-eyes">${[-6,6].map(e=>u`<circle cx=${e} cy="-2" r="4" fill="#FFFFFF" stroke=${U}
        stroke-width=${l(t*.5)}></circle>
      <circle cx=${e+1.6} cy="-1.6" r="2.3" fill=${U}></circle>`)}</g>`;function sc(t,e){const i=t==="offline"?d:u`<circle cx="-11.5" cy="4.5" r="2.8" style=${Ve(it)}></circle>
          <circle cx="11.5" cy="4.5" r="2.8" style=${Ve(it)}></circle>`;switch(t){case"happy":return u`${i}${kr()}${ce("M-4 5 Q0 9.5 4 5",e)}`;case"busy":return u`${i}${oc(e)}
        <ellipse cx="0.5" cy="7" rx="1.8" ry="2" fill=${U}></ellipse>`;case"asleep":return u`${i}<g class="creature-eyes">${ce("M-9.5 -2 Q-6 1.5 -2.5 -2",e)}${ce("M2.5 -2 Q6 1.5 9.5 -2",e)}</g>
        <circle cx="0" cy="6.5" r="1.6" fill=${U}></circle>`;case"worried":return u`${i}
        ${ce("M-10.5 -6.5 L-3 -9.5",l(e*.85))}${ce("M10.5 -6.5 L3 -9.5",l(e*.85))}
        ${kr()}${ce("M-3.5 6.5 L3.5 6.5",e)}`;case"offline":{const n=r=>`M${r-2.8} -4.8 L${r+2.8} 0.8 M${r+2.8} -4.8 L${r-2.8} 0.8`;return u`<g class="creature-eyes">${ce(n(-6),e)}${ce(n(6),e)}</g>${ce("M-3.5 6.5 L3.5 6.5",e)}`}}}function ac(t,e,i,n){const r=t==="worried",o=r?"M-7 -15 Q-12 -23 -19 -21 M7 -15 Q12 -23 19 -21":"M-7 -15 Q-8.5 -22 -12 -27 M7 -15 Q8.5 -22 12 -27",s=r?[[-19.5,-20.5],[19.5,-20.5]]:[[-12,-28],[12,-28]];return u`${ce(o,i,p)}
    ${s.map(([a,c])=>u`<circle cx=${a} cy=${c} r="3.2" style=${Ve(e.tip)} stroke=${p}
          stroke-width=${n}></circle>`)}`}function vr(t,e,i){const n=xr(t);return u`<g class="rollipede-feelers">${ac(t,n,i,l(e*.67))}</g>
    <circle cx="0" cy="0" r="17" style=${Ve(n.head)} stroke=${p}
      stroke-width=${e}></circle>
    ${t==="offline"?d:u`<path d="M-11 -9 Q-8 -13 -3 -14" fill="none" stroke="#FFFFFF" stroke-width=${i} stroke-linecap="round" opacity="0.7"></path>`}
    ${sc(t,i)}`}const lc=u`<style>
  @media (prefers-reduced-motion: no-preference) {
    .rollipede-segments {
      transition: transform 600ms ease-out;
    }
  }
</style>`;function cc(t,e){const i=xr(t),n=rc(t==="asleep"?0:e==null?void 0:e.unroll),r=(o,s)=>u`<rect class="creature-foot-${s}" x=${o} y="51" width="7" height="8"
      rx="2.5" style=${Ve(i.segment)} stroke=${p} stroke-width="2"></rect>`;return u`${lc}
    <g class="rollipede-segments" style=${`transform: translateX(${n}px)`}>
      ${t==="busy"?ce("M92.5 33 L95 33 M91.5 40 L95 40 M92.5 47 L95 47",2,p):d}
      ${r(41,"a")}${r(53,"b")}${r(71,"a")}
      <rect x="34" y="26" width="41" height="26" rx="13" style=${Ve(i.body)} stroke=${p}
        stroke-width="3"></rect>
      <path d="M47.5 27.5 L47.5 50.5 M55.5 27.5 L55.5 50.5" stroke=${i.segment} stroke-width="2.5"
        stroke-linecap="round"></path>
      <circle cx="75" cy="39" r="14" style=${Ve(i.body)} stroke=${p}
        stroke-width="3"></circle>
      <path d="M75 39.5 a2.2 2.2 0 1 1 2.2 2.2 a5 5 0 0 1 -5.4 -5.6 a8 8 0 0 1 9.4 -6.4"
        fill="none" stroke=${i.segment} stroke-width="2.5" stroke-linecap="round"></path>
    </g>
    <g transform="translate(${ic} ${nc})">${vr(t,3,2.5)}</g>
    ${t==="asleep"?u`${v(64,14,7,2.5)}${v(75,4,5,2)}`:d}
  `}const Si=.6;function dc(t){return u`<g transform="translate(16 20) scale(${Si})">
      ${vr(t,l(2/Si),l(1.6/Si))}
    </g>
    ${t==="asleep"?v(26,6.5,4,1.6):d}
    ${t==="busy"?ce("M1 12 L4 12 M0.5 16 L4 16",1.4,p):d}`}const pc={id:"rollipede",dexNo:4,name:"Rollipede",tag:"STONE",blurb:"Curls up when the sun gets too bright",body:cc,head:dc,matches:t=>{var e;return t.domain==="cover"||(e=t.cardType)!=null&&e.endsWith("-covers")?3:0}};W(pc);const uc="#CDB8F0",hc="#B9A6DF",mc="#E8DDFA",fc="#FFB347",bc="#6FA8DC",gc="#3E3450",Cr="#FF5A5F",Ar=t=>t==="offline"?{body:F,tuft:A,belly:F,beak:A,lens:F,rim:A}:{body:uc,tuft:hc,belly:mc,beak:fc,lens:bc,rim:gc};function yc(t,e,i){const{x:n,y:r,k:o,lw:s}=i,a=10*o,c=n-a,h=n+a,f=7.5*o,b=8.5*o,w=T=>y(`M${l(T-4.5*o)} ${l(r)} Q${l(T)} ${l(r+4.5*o)} ${l(T+4.5*o)} ${l(r)}`,s),g=T=>{const K=3.2*o;return y(`M${l(T-K)} ${l(r-K)} L${l(T+K)} ${l(r+K)} M${l(T+K)} ${l(r-K)} L${l(T-K)} ${l(r+K)}`,s)},k=u`<circle cx=${l(c)} cy=${l(r)} r=${l(f)} fill="#FFFFFF" stroke=${p}
    stroke-width=${l(s*.8)}></circle>`,E=u`<circle cx=${l(h)} cy=${l(r)} r=${l(b)} fill=${e.rim} stroke=${p}
    stroke-width=${l(s*.8)}></circle>`,Y=u`${E}
    <circle cx=${l(h)} cy=${l(r)} r=${l(5*o)} fill=${e.lens}></circle>
    <circle cx=${l(h)} cy=${l(r)} r=${l(2.2*o)} fill=${e.rim}></circle>
    <circle cx=${l(h+2.4*o)} cy=${l(r-2.4*o)} r=${l(1.5*o)} fill="#FFFFFF"></circle>`,V=u`${E}
    <circle cx=${l(h)} cy=${l(r)} r=${l(6*o)} fill=${e.tuft}></circle>`,Q=T=>u`<circle cx=${l(c+.5*o)} cy=${l(r+.5*o)} r=${l(T*o)} fill=${U}></circle>
      <circle cx=${l(c+1.6*o)} cy=${l(r-.8*o)} r=${l(1.2*o)} fill="#FFFFFF"></circle>`;switch(t){case"happy":case"worried":return u`<g class="creature-eyes">${k}<g class="hootle-pupil">${Q(3.6)}</g>${Y}</g>`;case"busy":return u`<g class="creature-eyes">${k}${Q(2.6)}${Y}</g>`;case"asleep":return u`<g class="creature-eyes">${w(c)}${V}${w(h)}</g>`;case"offline":return u`<g class="creature-eyes">${k}${g(c)}${V}${g(h)}</g>`}}function Mr(t,e,i){const{x:n,y:r,k:o}=i,s=r+9*o,a=t==="offline"?d:u`${[-1,1].map(f=>u`<circle cx=${l(n+f*17*o)} cy=${l(r+8.5*o)} r=${l(3*o)}
              style="fill: ${it}"></circle>`)}`,c=t==="worried"?Li({x:n,y:r-2.5*o,k:o,lw:i.lw},10*o,!0):d,h=u`<path d="M${l(n-3.8*o)} ${l(s-2*o)} L${l(n+3.8*o)} ${l(s-2*o)} L${l(n)} ${l(s+3.5*o)} Z"
    fill=${e.beak} stroke=${p} stroke-width=${l(i.lw*.8)} stroke-linejoin="round"></path>`;return u`${a}${c}${yc(t,e,i)}${h}`}function wc(t){const e=Ar(t),i=t==="happy"||t==="busy";return u`
    ${t==="happy"?u`<g class="hootle-firefly" opacity="0">
      <circle r="4.3" fill="#FFE189" stroke=${p} stroke-width="1.6"></circle>
      <path d="M-1 -3 q-5 -6 -6 -2 q1 3 6 3 M1 -3 q2 -6 5 -4 q2 3 -5 5" fill="#E0F5F4" stroke=${p} stroke-width="1.2"></path></g>`:d}
    <ellipse class="creature-foot-a" cx="41" cy="63.5" rx="4.5" ry="3.5" fill=${e.beak}
      stroke=${p} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="55" cy="63.5" rx="4.5" ry="3.5" fill=${e.beak}
      stroke=${p} stroke-width="2"></ellipse>
    <g class="react-part hootle-reaction"><g class="hootle-tilt">
    <path d="M29 24 L25 6 L41 17 Z" fill=${e.tuft} stroke=${p} stroke-width="3"
      stroke-linejoin="round"></path>
    <path d="M67 24 L71 6 L55 17 Z" fill=${e.tuft} stroke=${p} stroke-width="3"
      stroke-linejoin="round"></path>
    <path d="M27 38 Q16 46 23 56 Q28 50 31 44 Z" fill=${e.tuft} stroke=${p} stroke-width="2.5"
      stroke-linejoin="round"></path>
    <path d="M69 38 Q80 46 73 56 Q68 50 65 44 Z" fill=${e.tuft} stroke=${p} stroke-width="2.5"
      stroke-linejoin="round"></path>
    <ellipse cx="48" cy="39" rx="22.5" ry="23.5" fill=${e.body} stroke=${p}
      stroke-width="3"></ellipse>
    <ellipse cx="48" cy="52" rx="12" ry="8.5" fill=${e.belly}></ellipse>
    ${y("M42 51 q2 2 4 0 M50 51 q2 2 4 0 M46 55.5 q2 2 4 0",1.8,e.tuft)}
    ${Mr(t,e,{x:48,y:33,k:1,lw:2.5})}
    </g></g>
    ${i?u`<circle cx="80" cy="12" r="4" fill=${Cr} stroke=${p} stroke-width="2"></circle>`:d}
    ${t==="busy"?y("M74 25 Q78 33 74 41 M79 22 Q85 33 79 44",2.2,e.lens):d}
    ${t==="asleep"?u`${v(75,12,7,2.5)}${v(85,3,5,2)}`:d}
    ${t==="worried"?L(78,18,12,2):d}
  `}function $c(t){const e=Ar(t);return u`
    <path d="M6.5 11 L4 1.5 L12.5 7 Z" fill=${e.tuft} stroke=${p} stroke-width="1.8"
      stroke-linejoin="round"></path>
    <path d="M25.5 11 L28 1.5 L19.5 7 Z" fill=${e.tuft} stroke=${p} stroke-width="1.8"
      stroke-linejoin="round"></path>
    <ellipse cx="16" cy="18" rx="13.5" ry="12.5" fill=${e.body} stroke=${p}
      stroke-width="2"></ellipse>
    ${Mr(t,e,{x:16,y:15.5,k:.62,lw:1.6})}
    ${t==="happy"||t==="busy"?u`<circle cx="28.5" cy="27" r="2.3" fill=${Cr} stroke=${p} stroke-width="1.2"></circle>`:d}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29.5,12,6,1.2):d}
  `}const xc={cardTypes:["camera","gallery"],domains:["camera","image"],icons:["cctv","camera","webcam","video","doorbell-video","eye"]},kc={id:"hootle",dexNo:5,name:"Hootle",tag:"SPARK",blurb:"Keeps watch at night, one eye always open",body:wc,head:$c,matches:t=>ie(t,xc)};W(kc);const vc="#FFE08A",Cc="#FFF2C2",Ac="#E9C85A",Mc="#FF9E8A",Fc="#A9B8CC",Tc="#9ED9B8",Ec="#D9CFC4",Fr=t=>t==="offline"?{base:F,dome:F,bumper:A,light:A,puck:A,slit:F}:{base:vc,dome:Cc,bumper:Ac,light:Mc,puck:Fc,slit:U};function Gt(t,e,i,n,r){const o=[0,1,2,3,4,5].map(s=>{const a=Math.PI/3*s+Math.PI/6;return`M${e} ${i} L${l(e+Math.cos(a)*n)} ${l(i+Math.sin(a)*n)}`}).join(" ");return u`${y(o,r,p)}<circle cx=${e} cy=${i} r=${l(n*.32)} fill=${t.light}
    stroke=${p} stroke-width=${l(r*.7)}></circle>`}function Lc(t){const e=Fr(t);return u`
    ${t==="asleep"?u`<rect x="8" y="63" width="80" height="7" rx="3.5" fill=${Tc} stroke=${p} stroke-width="2.5"></rect>`:d}
    ${t==="busy"?u`<g class="scuttlebot-dust" fill=${Ec}>
        <circle cx="4" cy="50" r="2.5"></circle>
        <circle cx="9" cy="45" r="3.2"></circle>
        <circle cx="4" cy="40" r="2"></circle>
      </g>`:d}
    ${t==="happy"?u`<g class="scuttlebot-crumb" opacity="0" fill="#C99456" stroke=${p} stroke-width="1.7">
      <path d="M2 62 l4 -5 5 3 -2 5 Z"></path><circle cx="3" cy="68" r="1.8"></circle></g>`:d}
    <rect class="creature-foot-a" x="28" y="56" width="10" height="9" rx="4.5" fill=${p}></rect>
    <rect class="creature-foot-b" x="58" y="56" width="10" height="9" rx="4.5" fill=${p}></rect>
    <ellipse cx="48" cy="50" rx="37" ry="11.5" fill=${e.base} stroke=${p} stroke-width="3"></ellipse>
    ${y("M15 53 Q48 66 81 53",2.5,e.bumper)}
    <g class="scuttlebot-brush">${Gt(e,19,60,7.5,2.2)}</g>
    <g class="scuttlebot-brush">${Gt(e,77,60,7.5,2.2)}</g>
    <rect x="40" y="27" width="16" height="9" rx="3" fill=${e.puck} stroke=${p}
      stroke-width="2.5"></rect>
    <rect x="43" y="30.2" width="10" height="2.4" rx="1.2" fill=${e.slit}></rect>
    <path d="M21 49 C21 31 75 31 75 49 Z" fill=${e.dome} stroke=${p} stroke-width="3"
      stroke-linejoin="round"></path>
    ${t==="offline"?d:u`<path d="M28 43 Q31 38.5 37 37" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"></path>`}
    ${z(t,{x:48,y:41.5,k:.72,lw:2.4},{dx:10,my:6,cheekDx:19,busy:"focus"})}
    ${t==="busy"?y("M86 34 L93 34 M88 40 L95 40",2.5,p):d}
    ${t==="asleep"?u`${v(72,14,7,2.5)}${v(82,5,5,2)}`:d}
    ${t==="worried"?L(80,18,12,2):d}
  `}function zc(t){const e=Fr(t);return u`
    <ellipse cx="16" cy="24" rx="14.5" ry="6" fill=${e.base} stroke=${p} stroke-width="2"></ellipse>
    <rect x="11.5" y="8.5" width="9" height="6" rx="1.8" fill=${e.puck} stroke=${p}
      stroke-width="1.6"></rect>
    <path d="M3.5 23.5 C3.5 11.5 28.5 11.5 28.5 23.5 Z" fill=${e.dome} stroke=${p}
      stroke-width="2" stroke-linejoin="round"></path>
    ${Gt(e,5,28,3.6,1.3)}${Gt(e,27,28,3.6,1.3)}
    ${z(t,{x:16,y:18,k:.52,lw:1.6},{dx:11,my:6.5,cheekDx:19,busy:"focus"})}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29.5,5,6.5,1.2):d}
  `}const Sc=new Set(["error","problem"]),Nc={cardTypes:["vacuum"],domains:["vacuum","lawn_mower"],icons:["robot-vacuum","robot-mower","robot","vacuum","broom"]},Oc={id:"scuttlebot",dexNo:6,name:"Scuttlebot",tag:"STONE",blurb:"Collects every crumb it can find",body:Lc,head:zc,matches:t=>ie(t,Nc),say:({state:t,name:e})=>t!==void 0&&Sc.has(t)?`${e}: I'm stuck, can you help?`:null};W(Oc);const Dc="#C9A083",jc="#F4E1CC",Ic="#F08A4B",Bc="#FFCBA8",qc="#FFF8EC",Pc="#FF9FA8",Hc="#F7B8B0",Uc="#E8655A",Qc="#F4A270",Tr=t=>t==="offline"?{fur:F,belly:F,hat:A,cuff:F,pom:F,nose:A,paw:F,mercury:A}:{fur:Dc,belly:jc,hat:Ic,cuff:Bc,pom:qc,nose:Pc,paw:Hc,mercury:Uc};function Gc(t){const e=Tr(t);return u`
    ${t==="busy"?u`<g class="thermole-heat">${y("M12 52 q-3 -4 0 -8 q3 -4 0 -8 q-3 -4 0 -8 M20 48 q-3 -4 0 -8 q3 -4 0 -8",2.5,Qc)}</g>`:d}
    <rect class="creature-foot-a" x="34" y="58" width="11" height="9" rx="4" fill=${e.paw}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="58" width="11" height="9" rx="4" fill=${e.paw}
      stroke=${p} stroke-width="2"></rect>
    <ellipse cx="48" cy="44" rx="22" ry="19" fill=${e.fur} stroke=${p} stroke-width="3"></ellipse>
    <ellipse cx="48" cy="54" rx="13" ry="7.5" fill=${e.belly}></ellipse>
    <ellipse cx="27" cy="50" rx="5" ry="4" fill=${e.paw} stroke=${p} stroke-width="2"></ellipse>
    <g class="thermole-inspect"><g class="react-part thermole-probe">
    <rect x="71" y="28" width="7" height="22" rx="3.5" fill="#FFFFFF" stroke=${p} stroke-width="2"></rect>
    <rect x="73.2" y="36" width="2.6" height="14" rx="1.3" fill=${e.mercury}></rect>
    <circle cx="74.5" cy="52" r="4.5" fill=${e.mercury} stroke=${p} stroke-width="2"></circle>
    <ellipse cx="69" cy="48" rx="5" ry="4" fill=${e.paw} stroke=${p} stroke-width="2"></ellipse>
    </g></g>
    <circle class="thermole-pom" cx="48" cy="11" r="5.5" fill=${e.pom} stroke=${p} stroke-width="2.5"></circle>
    <path d="M29 32 C29 12 67 12 67 32 Z" fill=${e.hat} stroke=${p} stroke-width="3"
      stroke-linejoin="round"></path>
    ${y("M40 17 L40 30 M48 15.5 L48 30 M56 17 L56 30",2,t==="offline"?F:"#D9703A")}
    <rect x="26" y="28" width="44" height="8" rx="4" fill=${e.cuff} stroke=${p}
      stroke-width="2.5"></rect>
    ${z(t,{x:48,y:42,k:.75,lw:2.5},{dx:9,my:10.5,cheekDx:17,busy:"focus",smile:"line"})}
    <ellipse cx="48" cy="47.5" rx="4.5" ry="3.3" fill=${e.nose} stroke=${p} stroke-width="2"></ellipse>
    ${t==="offline"?d:u`<circle cx="46.6" cy="46.5" r="1.1" fill="#FFFFFF"></circle>`}
    ${t==="asleep"?u`${v(76,10,7,2.5)}${v(86,1.5,5,2)}`:d}
    ${t==="worried"?L(20,24,12,2):d}
  `}function Zc(t){const e=Tr(t);return u`
    <ellipse cx="16" cy="20.5" rx="13.5" ry="10.5" fill=${e.fur} stroke=${p} stroke-width="2"></ellipse>
    <circle cx="16" cy="3.2" r="2.8" fill=${e.pom} stroke=${p} stroke-width="1.5"></circle>
    <path d="M5 13 C5 1 27 1 27 13 Z" fill=${e.hat} stroke=${p} stroke-width="2"
      stroke-linejoin="round"></path>
    <rect x="3.5" y="10.5" width="25" height="5" rx="2.5" fill=${e.cuff} stroke=${p}
      stroke-width="1.6"></rect>
    ${z(t,{x:16,y:20,k:.55,lw:1.6},{dx:10,my:11,cheekDx:19,busy:"focus",smile:"line"})}
    <ellipse cx="16" cy="24" rx="3" ry="2.2" fill=${e.nose} stroke=${p} stroke-width="1.3"></ellipse>
    ${t==="asleep"?v(26.5,.5,4,1.5):d}
    ${t==="worried"?L(29.5,12,6,1.2):d}
    ${t==="busy"?y("M1.5 28 q-1.5 -2 0 -4 q1.5 -2 0 -4",1.3,U):d}
  `}const Yc={cardTypes:["setpoint"],domains:["climate","water_heater"],deviceClasses:["temperature"],icons:["thermometer","thermostat","radiator","heat-wave","heating-coil","snowflake","fire","air-conditioner","hvac","water-boiler"]},Vc={id:"thermole",dexNo:7,name:"Thermole",tag:"HEAT",blurb:"Keeps every room just the right warm",body:Gc,head:Zc,matches:t=>ie(t,Yc)};W(Vc);const Wc="#FFD0DA",Rc="#E8C46A",Kc="#F2C94C",Xc="#E79AAE",Jc="#E7A2B3",Ni="#F2C94C",Er=t=>t==="offline"?{body:F,prong:A,bolt:A,cord:A,foot:A}:{body:Wc,prong:Rc,bolt:Kc,cord:Xc,foot:Jc},_c=(t,e,i,n,r)=>u`<path transform="translate(${e} ${i}) scale(${n})" d="M2 0 L-5 9 L0 9 L-2 17 L6 6 L1 6 L3 0 Z"
    fill=${t.bolt} stroke=${p} stroke-width=${r/n} stroke-linejoin="round"></path>`;function ed(t){const e=Er(t),i=t==="happy"||t==="busy";return u`
    ${t==="happy"?u`<path class="plugsy-prong-arc" opacity="0" d="M40 8 l4 -4 2 7 5 -6 5 3" fill="none" stroke="#F2B723" stroke-width="3" stroke-linejoin="round"></path>`:d}
    <g class="plugsy-idle-cord">
    <g class="plugsy-cord">
    ${y("M67 52 C80 50 86 58 81 63 C77 67 72 61 77 58 C82 55 89 58 90 64",6,p)}
    ${y("M67 52 C80 50 86 58 81 63 C77 67 72 61 77 58 C82 55 89 58 90 64",2.5,e.cord)}
    </g>
    </g>
    <rect class="creature-foot-a" x="33" y="58" width="10" height="9" rx="3.5" fill=${e.foot}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="53" y="58" width="10" height="9" rx="3.5" fill=${e.foot}
      stroke=${p} stroke-width="2"></rect>
    <g class="plugsy-idle-body">
    <g class="plugsy-body">
    <rect x="37" y="7" width="6" height="17" rx="2" fill=${e.prong} stroke=${p} stroke-width="2.5"></rect>
    <rect x="53" y="7" width="6" height="17" rx="2" fill=${e.prong} stroke=${p} stroke-width="2.5"></rect>
    <path d="M28 30 C28 22 34 19 42 19 L54 19 C62 19 68 22 68 30 L68 48 C68 57 62 62 54 62 L42 62 C34 62 28 57 28 48 Z"
      fill=${e.body} stroke=${p} stroke-width="3" stroke-linejoin="round"></path>
    ${t==="offline"?d:u`<rect x="33" y="25" width="3" height="10" rx="1.5" fill="#FFFFFF" opacity="0.8"></rect>`}
    ${_c(e,48,47,.75,2)}
    <g class="plugsy-face">${z(t,{x:48,y:33,k:.85,lw:2.5},{dx:9,my:6.5,cheekDx:14.5,busy:"oh"})}</g>
    ${i?u`<g class="plugsy-grin" opacity="0">
          ${y("M35 34 q3.5 -6 8 0 M53 34 q4.5 -6 8 0",2.2)}
          <path d="M42 39 Q48 49 54 39 Z" fill="#E06A5A" stroke=${p} stroke-width="1.7"></path>
          <ellipse cx="35" cy="39" rx="3" ry="1.9" fill="#F38691"></ellipse>
          <ellipse cx="61" cy="39" rx="3" ry="1.9" fill="#F38691"></ellipse>
        </g>`:d}
    ${i?u`${y("M30 12 L25 9 M31 6 L28 2 M66 12 L71 9 M65 6 L68 2",2.2,Ni)}`:d}
    </g>
    </g>
    ${i?u`<path class="plugsy-heart" opacity="0" d="M78 20 C75 18 70 14 74 11 Q77 9 79 12 Q82 9 85 12 C88 16 81 20 78 22 Z"
          fill="#F38691" stroke=${p} stroke-width="1.6" stroke-linejoin="round"></path>`:d}
    ${i?u`<g class="plugsy-idle-static" opacity="0" fill="#FFE26D" stroke=${p}
          stroke-width="1.2" stroke-linejoin="round">
          <path d="M33 8 L25 13 L30 14 L27 21 L38 12 L32 12 Z"></path>
          <path d="M64 2 L74 8 L70 9 L76 15 L64 11 L68 8 Z"></path>
        </g>`:d}
    ${t==="busy"?y("M24 18 L19 17 M72 18 L77 17",2.2,Ni):d}
    ${t==="asleep"?u`${v(74,12,7,2.5)}${v(84,3,5,2)}`:d}
    ${t==="worried"?L(20,20,12,2):d}
  `}function td(t){const e=Er(t);return u`
    <rect x="10" y="0.8" width="4" height="9" rx="1.2" fill=${e.prong} stroke=${p} stroke-width="1.5"></rect>
    <rect x="18" y="0.8" width="4" height="9" rx="1.2" fill=${e.prong} stroke=${p} stroke-width="1.5"></rect>
    <rect x="3.5" y="8" width="25" height="22.5" rx="8" fill=${e.body} stroke=${p}
      stroke-width="2"></rect>
    ${z(t,{x:16,y:16.5,k:.6,lw:1.7},{dx:9,my:6.5,cheekDx:14,busy:"oh"})}
    ${t==="happy"||t==="busy"?y("M7 4 L4 2 M25 4 L28 2",1.4,Ni):d}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29.5,8,6.5,1.2):d}
  `}const id={cardTypes:["switchboard"],domains:["switch","input_boolean"],deviceClasses:["outlet","power","energy"],icons:["power-plug","power-socket","toggle-switch","light-switch","electric-switch","flash","lightning-bolt"]},nd={id:"plugsy",dexNo:8,name:"Plugsy",tag:"SPARK",blurb:"Flips things on with a happy little fizz",body:ed,head:td,matches:t=>ie(t,id)};W(nd);const rd="#A9DC9A",Lr="#5E9F4E",od="#7FC46E",sd="#FFF8EC",ad="#E8655A",ld="#B8A898",cd="#FFF0C2",zr=t=>t==="offline"?{bean:F,frond:A,leaf:A,window:F,red:A}:{bean:rd,frond:Lr,leaf:od,window:sd,red:ad};function Sr(t,e){const i=e==null?void 0:e.value;return i!==void 0&&!Number.isNaN(i)?Math.min(1,Math.max(0,i)):t==="worried"?.92:t==="asleep"||t==="offline"?.08:.5}const Zt=(t,e,i,n)=>{const r=Math.PI*(1-n);return[l(t+Math.cos(r)*i),l(e-Math.sin(r)*i)]};function Nr(t,e,i,n,r,o,s){const a=[0,.25,.5,.75,1].map(g=>{const[k,E]=Zt(e,i,n*.72,g),[Y,V]=Zt(e,i,n*.92,g);return`M${k} ${E} L${Y} ${V}`}).join(" "),[c,h]=Zt(e,i,n*.84,.75),[f,b]=Zt(e,i,n*.84,1),w=l(e-n*.78);return u`${s?y(a,l(o*.6),ld):d}
    <path d="M${c} ${h} A${l(n*.84)} ${l(n*.84)} 0 0 1 ${f} ${b}" fill="none"
      stroke=${t.red} stroke-width=${l(o*1.1)} stroke-linecap="round"></path>
    <g class="peeplet-needle" style=${`transform-origin: ${e}px ${i}px; transform: rotate(${l(r*180)}deg)`}>
      ${y(`M${e} ${i} H${w}`,o,U)}
    </g>
    <circle cx=${e} cy=${i} r=${l(o*.95)} fill=${U}></circle>`}const Yt=(t,e,i,n,r,o,s="")=>{const a=u`<path transform="translate(${e} ${i}) rotate(${r})"
    d="M${-n/2} 0 Q0 ${l(-n*.42)} ${n/2} 0 Q0 ${l(n*.42)} ${-n/2} 0 Z" fill=${t}
    stroke=${p} stroke-width=${o} stroke-linejoin="round"></path>`;return s?u`<g class=${s}>${a}</g>`:a},Or=(t,e,i,n,r)=>u`<g transform="translate(${e} ${i}) scale(${n})">
    ${y("M0 0 C-1 -7 1 -13 7 -15 C12 -16.5 15 -12.5 12.5 -9.5 C10.5 -7.5 7.5 -9 8.5 -11.5",r/n,p)}
    ${y("M0 0 C-1 -7 1 -13 7 -15 C12 -16.5 15 -12.5 12.5 -9.5 C10.5 -7.5 7.5 -9 8.5 -11.5",l(r/n*.45),t.frond)}
  </g>`;function dd(t,e){const i=zr(t);return u`
    ${Yt(i.leaf,38,64,13,-12,2,"creature-foot-a")}
    ${Yt(i.leaf,58,64,13,12,2,"creature-foot-b")}
    ${Yt(i.leaf,19.5,45,11,-35,2)}
    ${Yt(i.leaf,76.5,45,11,35,2,"peeplet-count")}
    <g class="peeplet-frond">${Or(i,47,21,1,3)}</g>
    <ellipse cx="48" cy="42" rx="27" ry="21.5" fill=${i.bean} stroke=${p} stroke-width="3"></ellipse>
    ${t==="offline"?d:u`<path d="M28 31 Q31 25.5 37 23.5" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.75"></path>`}
    <path d="M31 57 L31 50 A17 17 0 0 1 65 50 L65 57 Q65 59 63 59 L33 59 Q31 59 31 57 Z"
      fill=${i.window} stroke=${p} stroke-width="2.5" stroke-linejoin="round"></path>
    ${Nr(i,48,55,14,Sr(t,e),2.2,!0)}
    ${z(t,{x:48,y:30,k:.68,lw:2.3},{dx:11,my:5.2,cheekDx:21,busy:"oh",smile:"line"})}
    ${t==="busy"?y("M82 24 Q86 28 82 32 M87 20 Q93 28 87 36",2.2,Lr):d}
    ${t==="asleep"?u`${v(72,9,6.5,2.3)}${v(82,1.5,4.5,1.8)}`:d}
    ${t==="worried"?L(79,22,11,2):d}
  `}function pd(t){const e=zr(t);return u`
    ${Or(e,16,7,.42,1.6)}
    <circle cx="16" cy="18.5" r="12.5" fill=${e.bean} stroke=${p} stroke-width="2"></circle>
    <path d="M7 16 A9 9 0 0 1 25 16 Z" fill=${t==="offline"?e.window:cd} stroke=${p} stroke-width="1.5"
      stroke-linejoin="round"></path>
    ${Nr(e,16,16,8,Sr(t),1.4,!1)}
    ${z(t,{x:16,y:21,k:.48,lw:1.5},{dx:10,my:5.5,cheekDx:18,busy:"oh",smile:"line"})}
    ${t==="asleep"?v(26.5,.5,4,1.5):d}
    ${t==="worried"?L(29.5,4,6,1.2):d}
  `}const ud={cardTypes:["gauges"],domains:["input_number","number","counter"],icons:["gauge","speedometer","chart","counter","sine-wave","information","numeric"]},hd=new Set(["sensor","binary_sensor"]),md=t=>Math.max(ie(t,ud),t.domain!==void 0&&hd.has(t.domain)?Le.catchAll:0),fd={id:"peeplet",dexNo:9,name:"Peeplet",tag:"LEAF",blurb:"Peeks at every number in the garden",body:dd,head:pd,matches:md};W(fd);const bd="#FFE08A",Dr="#F2DDA6",gd="#F4C3E2",yd="#E9A8D2",wd="#FFF6E2",$d="#FFF3B8",xd="#E9A8D2",jr=t=>{if(t==="offline")return{body:F,wing:F,wingLow:A,collar:F,glow:A,feeler:A};const e=t==="happy"||t==="busy";return{body:e?bd:Dr,wing:gd,wingLow:yd,collar:wd,glow:e?$d:Dr,feeler:xd}},kd=t=>t?u`<circle cx="48" cy="40" r="31" fill="#FFF0A8" opacity="0.45"></circle>
      <circle cx="48" cy="40" r="24" fill="#FFE68A" opacity="0.35"></circle>`:d;function vd(t){const e=jr(t),i=t==="happy"||t==="busy";return u`
    <g class="glowmoth-body-aura">${kd(i)}</g>
    ${y("M43 18 Q41 11 36 9",2.5,p)}
    ${y("M53 18 Q55 11 60 9",2.5,p)}
    <path d="M37 9 Q28 1 22 5 Q28 12 37 9 Z" fill=${e.feeler} stroke=${p} stroke-width="2"
      stroke-linejoin="round"></path>
    <path d="M59 9 Q68 1 74 5 Q68 12 59 9 Z" fill=${e.feeler} stroke=${p} stroke-width="2"
      stroke-linejoin="round"></path>
    ${y("M27 5 L29 9 M31 4 L32 8.5 M69 5 L67 9 M65 4 L64 8.5",1.4,p)}
    <g class="glowmoth-body-wings">
    <path d="M34 30 C22 14 6 16 8 30 C9 40 20 44 34 40 Z" fill=${e.wing} stroke=${p}
      stroke-width="3" stroke-linejoin="round"></path>
    <path d="M62 30 C74 14 90 16 88 30 C87 40 76 44 62 40 Z" fill=${e.wing} stroke=${p}
      stroke-width="3" stroke-linejoin="round"></path>
    <path d="M35 44 C24 44 15 50 18 58 C21 64 31 60 37 52 Z" fill=${e.wingLow} stroke=${p}
      stroke-width="3" stroke-linejoin="round"></path>
    <path d="M61 44 C72 44 81 50 78 58 C75 64 65 60 59 52 Z" fill=${e.wingLow} stroke=${p}
      stroke-width="3" stroke-linejoin="round"></path>
    ${t==="offline"?d:u`<circle cx="19" cy="28" r="3" fill="#FFFFFF" opacity="0.7"></circle>
      <circle cx="77" cy="28" r="3" fill="#FFFFFF" opacity="0.7"></circle>`}
    </g>
    <ellipse class="creature-foot-a" cx="42" cy="64" rx="4.5" ry="3.5" fill=${e.wingLow}
      stroke=${p} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="54" cy="64" rx="4.5" ry="3.5" fill=${e.wingLow}
      stroke=${p} stroke-width="2"></ellipse>
    <ellipse cx="48" cy="40" rx="16" ry="22" fill=${e.body} stroke=${p} stroke-width="3"></ellipse>
    <ellipse cx="48" cy="52" rx="9.5" ry="7.5" fill=${e.glow} stroke=${p} stroke-width="2"></ellipse>
    ${i?u`<circle cx="48" cy="52" r="3.5" fill="#FFFFFF" opacity="0.9"></circle>`:d}
    <path d="M33 25 q3.75 -5 7.5 0 q3.75 -5 7.5 0 q3.75 -5 7.5 0 q3.75 -5 7.5 0 L60 28 Q48 22 36 28 Z"
      fill=${e.collar} stroke=${p} stroke-width="2.5" stroke-linejoin="round"></path>
    ${z(t,{x:48,y:35,k:.75,lw:2.3},{dx:8,my:6,cheekDx:12,busy:"joy"})}
    ${i?u`${qt(86,50,4.5,1.5)}${qt(10,46,3.5,1.5)}`:d}
    ${t==="busy"?y("M48 66 L48 70 M36 64 L33 67 M60 64 L63 67",2,"#F2C94C"):d}
    ${t==="asleep"?u`${v(74,9,6,2.2)}${v(83,2,4.5,1.8)}`:d}
    ${t==="worried"?L(68,36,11,2):d}
  `}function Cd(t){const e=jr(t);return u`
    ${t==="happy"||t==="busy"?u`<circle class="glowmoth-aura" cx="16" cy="18" r="15.5" fill="#FFF0A8" opacity="0.55"></circle>`:d}
    ${y("M13 8 Q11 4 7 2.5 M19 8 Q21 4 25 2.5",1.5,p)}
    <ellipse cx="6.5" cy="2.8" rx="2.6" ry="1.7" fill=${e.feeler} stroke=${p} stroke-width="1.2"></ellipse>
    <ellipse cx="25.5" cy="2.8" rx="2.6" ry="1.7" fill=${e.feeler} stroke=${p} stroke-width="1.2"></ellipse>
    <g class="glowmoth-wings">
    <path d="M9 14 C3 6 -1 12 1 19 C2 24 6 25 9 22 Z" fill=${e.wing} stroke=${p}
      stroke-width="1.6" stroke-linejoin="round"></path>
    <path d="M23 14 C29 6 33 12 31 19 C30 24 26 25 23 22 Z" fill=${e.wing} stroke=${p}
      stroke-width="1.6" stroke-linejoin="round"></path>
    </g>
    <ellipse cx="16" cy="18.5" rx="10" ry="12" fill=${e.body} stroke=${p} stroke-width="2"></ellipse>
    <path d="M7.5 11.5 q2.1 -2.6 4.2 0 q2.1 -2.6 4.2 0 q2.1 -2.6 4.2 0 q2.1 -2.6 4.2 0 L23 13.5 Q16 10.5 9 13.5 Z"
      fill=${e.collar} stroke=${p} stroke-width="1.4" stroke-linejoin="round"></path>
    ${z(t,{x:16,y:18.5,k:.55,lw:1.6},{dx:8.5,my:7,cheekDx:12,busy:"joy"})}
    ${t==="asleep"?v(26,4,4,1.5):d}
    ${t==="worried"?L(28,23,6,1.2):d}
  `}const Ad={idWords:["light","lights","lamp","bulb","led","lantern"],domains:["light"],icons:["lightbulb","lamp","lamps","ceiling-light","floor-lamp","desk-lamp","led-strip","led-strip-variant","string-lights","track-light","wall-sconce","lava-lamp","outdoor-lamp","coach-lamp","chandelier"]},Md={id:"glowmoth",dexNo:10,name:"Glowmoth",tag:"SPARK",blurb:"Glows softly wherever a lamp is on",body:vd,head:Cd,matches:t=>ie(t,Ad)};W(Md);const Fd="#A9B6CA",Td="#5E6B82",Ed="#E6ECF4",Ld="#F2B8C6",zd="#56627A",Sd="#76839B",Nd="#6E7B93",Ir=t=>t==="offline"?{fur:F,mask:A,muzzle:F,earIn:A,rack:A,bay:F,ring:A}:{fur:Fd,mask:Td,muzzle:Ed,earIn:Ld,rack:zd,bay:Sd,ring:Nd},Br=t=>{switch(t){case"happy":return"#7FC77F";case"busy":return"#F2C94C";case"worried":return"#E8655A";default:return null}},qr=(t,e,i,n,r)=>{const o=8.5*n;return u`<path d="M${l(e-19*n)} ${l(i-1*n)} Q${l(e-12*n)} ${l(i-8*n)} ${l(e)} ${l(i-3*n)}
      Q${l(e+12*n)} ${l(i-8*n)} ${l(e+19*n)} ${l(i-1*n)} Q${l(e+14*n)} ${l(i+7*n)} ${l(e)} ${l(i+3*n)}
      Q${l(e-14*n)} ${l(i+7*n)} ${l(e-19*n)} ${l(i-1*n)} Z"
      fill=${t.mask} stroke=${p} stroke-width=${r} stroke-linejoin="round"></path>
    ${[-o,o].map(s=>u`<circle cx=${l(e+s)} cy=${l(i)} r=${l(5.2*n)} fill="#FFFFFF"></circle>`)}`};function Od(t){const e=Ir(t),i=Br(t),n=[41,48,55].map((r,o)=>u`<g class="rackoon-bay"><rect x="38" y=${r} width="20" height="5" rx="1.5" fill=${e.bay}></rect>
      <circle class="rackoon-led" cx="54.5" cy=${r+2.5} r="1.5"
        fill=${i&&!(t==="busy"&&o===1)?i:e.rack}></circle></g>`);return u`
    <g class="rackoon-tail">
    <path d="M64 56 C78 58 86 48 82 36" fill="none" stroke=${p} stroke-width="11"
      stroke-linecap="round"></path>
    <path d="M64 56 C78 58 86 48 82 36" fill="none" stroke=${e.fur} stroke-width="6"
      stroke-linecap="round"></path>
    ${y("M71 52.5 L73 59 M78 49 L83 53 M80 41 L86 41",3,e.ring)}
    </g>
    <rect class="creature-foot-a" x="33" y="59" width="11" height="8" rx="4" fill=${e.mask}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="52" y="59" width="11" height="8" rx="4" fill=${e.mask}
      stroke=${p} stroke-width="2"></rect>
    <rect x="30" y="30" width="36" height="33" rx="11" fill=${e.fur} stroke=${p}
      stroke-width="3"></rect>
    <rect x="35" y="38" width="26" height="22" rx="4" fill=${e.rack} stroke=${p}
      stroke-width="2.5"></rect>
    <g class="rackoon-trays">${n}</g>
    <circle cx="31" cy="11" r="7" fill=${e.fur} stroke=${p} stroke-width="3"></circle>
    <circle cx="65" cy="11" r="7" fill=${e.fur} stroke=${p} stroke-width="3"></circle>
    <circle cx="31" cy="11" r="3.5" fill=${e.earIn}></circle>
    <circle cx="65" cy="11" r="3.5" fill=${e.earIn}></circle>
    <ellipse cx="48" cy="23" rx="22" ry="15" fill=${e.fur} stroke=${p} stroke-width="3"></ellipse>
    ${qr(e,48,21,1,2)}
    <ellipse cx="48" cy="30" rx="7" ry="4.5" fill=${e.muzzle}></ellipse>
    <ellipse cx="48" cy="27" rx="2.2" ry="1.6" fill=${p}></ellipse>
    ${z(t,{x:48,y:21,k:.78,lw:2.3},{dx:11,my:11.5,cheekDx:21,busy:"focus",smile:"line"})}
    ${t==="busy"?y("M20 40 L14 40 M21 46 L13 46 M20 52 L14 52",2.2,"#F2C94C"):d}
    ${t==="asleep"?u`${v(72,6,7,2.5)}${v(82,-1,5,2)}`:d}
    ${t==="worried"?L(18,14,12,2):d}
  `}function Dd(t){const e=Ir(t),i=Br(t);return u`
    <circle cx="6" cy="7" r="4.8" fill=${e.fur} stroke=${p} stroke-width="1.8"></circle>
    <circle cx="26" cy="7" r="4.8" fill=${e.fur} stroke=${p} stroke-width="1.8"></circle>
    <circle cx="6" cy="7" r="2.2" fill=${e.earIn}></circle>
    <circle cx="26" cy="7" r="2.2" fill=${e.earIn}></circle>
    <ellipse cx="16" cy="18" rx="14.5" ry="12.5" fill=${e.fur} stroke=${p} stroke-width="2"></ellipse>
    ${qr(e,16,16,.72,1.4)}
    <ellipse cx="16" cy="24" rx="5" ry="3.4" fill=${e.muzzle}></ellipse>
    <ellipse cx="16" cy="21.8" rx="1.6" ry="1.2" fill=${p}></ellipse>
    ${z(t,{x:16,y:16,k:.56,lw:1.5},{dx:11,my:12,cheekDx:21,busy:"focus",smile:"line"})}
    ${i?u`<circle cx="27.5" cy="27" r="2.3" fill=${i} stroke=${p} stroke-width="1.2"></circle>`:d}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(3,16,6,1.2):d}
  `}const jd={idWords:["server","docker","container","containers","nas","cpu","disk","host"],cardTypes:["docker-table"],icons:["server","docker","database","harddisk","nas","cpu-64-bit","memory","console"]},Id={id:"rackoon",dexNo:11,name:"Rackoon",tag:"STONE",blurb:"Keeps every little box humming in its rack",body:Od,head:Dd,matches:t=>ie(t,jd)};W(Id);const Bd="#86D9CE",qd="#4FB5A8",Pd="#D8F4EF",Hd="#F3FBFA",Pr=t=>t==="offline"?{body:F,dark:A,belly:F,dish:F}:{body:Bd,dark:qd,belly:Pd,dish:Hd},Vt=(t,e,i,n,r,o,s,a)=>u`${y(`M${i} ${n} Q${l(i+e*s*.2)} ${l(o+s)} ${r} ${l(o+s*.35)}`,a,p)}
    <g transform="rotate(${e*30} ${r} ${o})">
      <path d="M${l(r-s)} ${o} A${s} ${l(s*.75)} 0 0 0 ${l(r+s)} ${o} Z" fill=${t.dish}
        stroke=${p} stroke-width=${a} stroke-linejoin="round"></path>
      <ellipse cx=${r} cy=${o} rx=${s} ry=${l(s*.28)} fill=${t.dark} stroke=${p}
        stroke-width=${l(a*.8)}></ellipse>
      ${y(`M${r} ${o} L${r} ${l(o-s*.55)}`,l(a*.8),p)}
      <circle cx=${r} cy=${l(o-s*.6)} r=${l(s*.2)} fill=${t.dish} stroke=${p}
        stroke-width=${l(a*.6)}></circle>
    </g>`;function Ud(t){const e=Pr(t),i=t==="happy"||t==="busy",n=t==="worried";return u`
    <rect class="creature-foot-a" x="34" y="58" width="11" height="8" rx="4" fill=${e.dark}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="58" width="11" height="8" rx="4" fill=${e.dark}
      stroke=${p} stroke-width="2"></rect>
    <g class="wiffle-dish-left">${Vt(e,-1,36,28,24,13,8,2.5)}</g>
    <g class="wiffle-dish-right">${Vt(e,1,60,28,72,13,8,2.5)}</g>
    <path d="M23 47 Q12 49 13 57 Q20 57 25 53 Z" fill=${e.dark} stroke=${p} stroke-width="2.5"
      stroke-linejoin="round"></path>
    <path d="M73 47 Q84 49 83 57 Q76 57 71 53 Z" fill=${e.dark} stroke=${p} stroke-width="2.5"
      stroke-linejoin="round"></path>
    <path d="M20 50 C20 30 33 24 48 24 C63 24 76 30 76 50 C76 58 66 62 48 62 C30 62 20 58 20 50 Z"
      fill=${e.body} stroke=${p} stroke-width="3" stroke-linejoin="round"></path>
    <path d="M26 53 q5.5 -4 11 0 t11 0 t11 0 t11 0 Q68 60 48 60.5 Q28 60 26 53 Z" fill=${e.belly}></path>
    ${t==="offline"?d:u`<ellipse cx="31" cy="34" rx="3" ry="5" fill="#FFFFFF" opacity="0.7"></ellipse>`}
    ${z(t,{x:48,y:39,k:.85,lw:2.5},{dx:10,my:7,cheekDx:17,busy:"joy"})}
    ${i?u`<g class="wiffle-signal">
          ${y("M42 17 Q48 12 54 17",2.8,e.dark)}
          ${y("M37 12 Q48 3 59 12",2.8,e.dark)}
        </g>`:d}
    ${n?y("M42 17 Q48 12 54 17",2.8,e.dark):d}
    ${t==="busy"?y("M11 4 Q7 12 11 20 M85 4 Q89 12 85 20",2.4,e.dark):d}
    ${t==="asleep"?u`${v(80,36,7,2.5)}${v(88,29,5,2)}`:d}
    ${t==="worried"?L(84,30,12,2):d}
  `}function Qd(t){const e=Pr(t),i=t==="happy"||t==="busy";return u`
    ${Vt(e,-1,10,13,5,6,4.5,1.4)}
    ${Vt(e,1,22,13,27,6,4.5,1.4)}
    <path d="M1.5 24 C1.5 14 8 11 16 11 C24 11 30.5 14 30.5 24 C30.5 29 24 31 16 31 C8 31 1.5 29 1.5 24 Z"
      fill=${e.body} stroke=${p} stroke-width="2" stroke-linejoin="round"></path>
    ${z(t,{x:16,y:20.5,k:.6,lw:1.7},{dx:10,my:7,cheekDx:16,busy:"joy"})}
    ${i?y("M12.5 7.5 Q16 4.5 19.5 7.5 M10 4 Q16 -0.5 22 4",1.7,e.dark):d}
    ${t==="worried"?y("M12.5 7.5 Q16 4.5 19.5 7.5",1.7,e.dark):d}
    ${t==="asleep"?v(24,.5,4,1.5):d}
    ${t==="worried"?L(29.5,12,6.5,1.2):d}
  `}const Gd=new Set(["off","disconnected","down"]),Zd={idWords:["wifi","wan","lan","uplink","internet","network","router","ping","vpn","wireguard","wg","peer","peers"],cardTypes:["uplink","wg-peers","lan-devices"],deviceClasses:["connectivity"],icons:["wifi","wifi-strength-4","lan","lan-connect","lan-disconnect","router","router-wireless","router-network","access-point","access-point-network","network","ethernet","vpn","web","earth","cloud-check","ip-network"]},Yd={id:"wiffle",dexNo:12,name:"Wiffle",tag:"WATER",blurb:"Listens for every little signal in the air",body:Ud,head:Qd,matches:t=>ie(t,Zd),say:({state:t,name:e})=>t!==void 0&&Gd.has(t.toLowerCase())?`${e}: I lost the connection`:null};W(Yd);const Vd="#E9BE5C",Wd="#C99A3A",Rd="#F6D77E",Kd="#FFF8EC",Xd="#C99A3A",Hr=t=>t==="offline"?{body:F,dark:A,bell:F,dial:"#ECE7E0",key:A}:{body:Vd,dark:Wd,bell:Rd,dial:Kd,key:Xd},Ur=(t,e,i,n,r)=>{let o="";for(let s=0;s<12;s+=1){const a=s*Math.PI/6,c=s%3===0?i*.78:i*.86;o+=`M${l(t+Math.sin(a)*c)} ${l(e-Math.cos(a)*c)} L${l(t+Math.sin(a)*i)} ${l(e-Math.cos(a)*i)} `}return y(o.trim(),n,r)},Wt=(t,e,i,n,r,o)=>u`<path d="M${l(e-n)} ${l(i+r*n*.25)} A${n} ${n} 0 0 1 ${l(e+n)} ${l(i-r*n*.25)} Z"
    fill=${t.bell} stroke=${p} stroke-width=${o} stroke-linejoin="round"></path>`;function Jd(t){const e=Hr(t),i=t==="busy"||t==="worried";return u`
    ${y("M38 58 L33 66",5,p)}${y("M58 58 L63 66",5,p)}
    <ellipse class="creature-foot-a" cx="32" cy="66" rx="5" ry="3" fill=${e.dark} stroke=${p}
      stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="64" cy="66" rx="5" ry="3" fill=${e.dark} stroke=${p}
      stroke-width="2"></ellipse>
    <rect x="72" y="35" width="7" height="5" fill=${e.key} stroke=${p} stroke-width="2"></rect>
    <path class="tockle-key" d="M79 37.5 L84 31 Q89 31 88 37.5 Q89 44 84 44 Z" fill=${e.key} stroke=${p}
      stroke-width="2.5" stroke-linejoin="round"></path>
    <g class="tockle-hammer">${y("M45 15 L48 9 L51 15",3,p)}
    <circle cx="48" cy="8" r="3" fill=${e.dark} stroke=${p} stroke-width="2"></circle></g>
    <g class="tockle-bell">${Wt(e,31,16,10,-1,3)}</g>
    <g class="tockle-bell">${Wt(e,65,16,10,1,3)}</g>
    <circle cx="48" cy="38" r="25" fill=${e.body} stroke=${p} stroke-width="3"></circle>
    <circle cx="48" cy="38" r="19" fill=${e.dial} stroke=${p} stroke-width="2.5"></circle>
    ${Ur(48,38,17,1.8,e.dark)}
    ${t==="offline"?d:u`<path d="M30 24 Q33 19 39 16" fill="none" stroke="#FFFFFF"
      stroke-width="2.5" stroke-linecap="round" opacity="0.8"></path>`}
    ${z(t,{x:48,y:37,k:.8,lw:2.4},{dx:8,my:7,cheekDx:12,busy:"oh"})}
    ${i?y("M17 8 L13 4 M15 15 L9 14 M79 8 L83 4 M81 15 L87 14",2.4,e.dark):d}
    ${t==="asleep"?u`${v(78,52,7,2.5)}${v(87,45,5,2)}`:d}
    ${t==="worried"?L(16,30,12,2):d}
  `}function _d(t){const e=Hr(t);return u`
    ${Wt(e,7,7.5,5.2,-1,1.6)}
    ${Wt(e,25,7.5,5.2,1,1.6)}
    <circle cx="16" cy="18" r="13.5" fill=${e.body} stroke=${p} stroke-width="2"></circle>
    <circle cx="16" cy="18" r="10.5" fill=${e.dial} stroke=${p} stroke-width="1.5"></circle>
    ${Ur(16,18,9.5,1.1,e.dark)}
    ${z(t,{x:16,y:17.5,k:.5,lw:1.5},{dx:8,my:7,cheekDx:12,busy:"oh"})}
    ${t==="busy"||t==="worried"?y("M2 14 L0.5 13 M30 14 L31.5 13",1.3,e.dark):d}
    ${t==="asleep"?v(27,.5,4,1.5):d}
    ${t==="worried"?L(29.5,19,6.5,1.2):d}
  `}const ep={idWords:["timer","countdown","clock","stopwatch"],cardTypes:["clock","countdown"],domains:["timer"],icons:["clock","alarm-check","alarm-snooze","alarm-multiple","alarm-plus","timer","timer-sand","av-timer","hourglass","calendar-clock","progress-clock"]},tp={id:"tockle",dexNo:13,name:"Tockle",tag:"STONE",blurb:"Counts every minute and rings right on time",body:Jd,head:_d,matches:t=>ie(t,ep)};W(tp);const ip="#EE7466",Qr="#C9564A",np="#FFF1E0",rp="#FFF1E0",op="#8A5A48",Gr=t=>t==="offline"?{shell:F,dark:A,face:"#ECE7E0",arrow:"#ECE7E0",leg:A}:{shell:ip,dark:Qr,face:np,arrow:rp,leg:op},Zr=(t,e,i,n,r)=>{const o=-Math.PI*.3,s=Math.PI*1.15,a=(h,f=i)=>`${l(t+Math.cos(h)*f)} ${l(e+Math.sin(h)*f)}`,c=i*.55;return u`${y(`M${a(o)} A${i} ${i} 0 1 1 ${a(s)}`,n,r)}
    <path d="M${a(o,i-c)} L${a(o,i+c)} L${a(o-.75)} Z" fill=${r}
      stroke=${r} stroke-width=${l(n*.5)} stroke-linejoin="round"></path>`},Rt=(t,e,i,n,r)=>{const o=t+i*7*n,s=e-9*n;return u`${y(`M${l(t)} ${l(e)} Q${l(t+i*1*n)} ${l(s)} ${l(o)} ${l(s)}`,r,p)}
    ${y(`M${l(o-i*2.5*n)} ${l(s-2.5*n)} L${l(o)} ${l(s)} L${l(o-i*2.5*n)} ${l(s+2.5*n)}`,r,p)}`};function sp(t){const e=Gr(t),i=t==="busy";return u`
    ${y("M30 50 L20 54 M31 57 L23 63 M66 50 L76 54 M65 57 L73 63",3,e.leg)}
    <rect class="creature-foot-a" x="34" y="59" width="10" height="8" rx="4" fill=${e.leg}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="52" y="59" width="10" height="8" rx="4" fill=${e.leg}
      stroke=${p} stroke-width="2"></rect>
    <ellipse cx="48" cy="45" rx="23" ry="18" fill=${e.shell} stroke=${p} stroke-width="3"></ellipse>
    ${y("M48 30 L48 62",2.5,p)}
    <g class="rebootle-shell-arrow">${Zr(48,49,7.5,3,e.arrow)}</g>
    ${t==="offline"?d:u`<ellipse cx="33" cy="40" rx="3" ry="5" fill="#FFFFFF" opacity="0.6"></ellipse>`}
    <g class="rebootle-tuck">
    ${Rt(42,14,-1,1,2.5)}${Rt(54,14,1,1,2.5)}
    <circle cx="48" cy="26" r="14" fill=${e.face} stroke=${p} stroke-width="3"></circle>
    ${z(t,{x:48,y:25,k:.75,lw:2.3},{dx:8,my:6.5,cheekDx:12.5,busy:"focus"})}
    </g>
    ${i?y("M16 34 Q12 44 16 54 M80 34 Q84 44 80 54 M10 38 Q7 44 10 50 M86 38 Q89 44 86 50",2.2,e.dark):d}
    ${t==="asleep"?u`${v(70,8,7,2.5)}${v(80,1,5,2)}`:d}
    ${t==="worried"?L(68,12,12,2):d}
  `}function ap(t){const e=Gr(t);return u`
    <path d="M2 31 Q2 20 16 20 Q30 20 30 31 Z" fill=${e.shell} stroke=${p} stroke-width="1.8"
      stroke-linejoin="round"></path>
    ${Rt(12.5,8,-1,.6,1.5)}${Rt(19.5,8,1,.6,1.5)}
    <circle cx="16" cy="17" r="11" fill=${e.face} stroke=${p} stroke-width="2"></circle>
    ${z(t,{x:16,y:16.5,k:.55,lw:1.6},{dx:8,my:6.5,cheekDx:12.5,busy:"focus"})}
    <g class="rebootle-arrow">${Zr(26.5,26.5,2.6,1.4,t==="offline"?A:Qr)}</g>
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29,7,6.5,1.2):d}
  `}const lp={idWords:["restart","reboot","reload","script","automation","routine"],cardTypes:["restart-button"],domains:["script","automation"],icons:["restart","reload","refresh","power-cycle","power","backup-restore","script","script-text","play-circle","gesture-tap-button","button-pointer","cog-play"]},cp=new Set(["button","input_button"]),dp=t=>Math.max(ie(t,lp),t.domain!==void 0&&cp.has(t.domain)?Le.catchAll:0),pp={id:"rebootle",dexNo:14,name:"Rebootle",tag:"LEAF",blurb:"Happy to go round and try it all again",body:sp,head:ap,matches:dp};W(pp);const up="#FBF1E4",hp="#9DAEEA",mp="#7287D6",fp="#4A3828",bp="#FFFDF7",gp="#E79AAE",Yr=t=>t==="offline"?{body:"#ECE7E0",feather:F,featherDark:A,tip:A,scroll:"#ECE7E0",nose:A}:{body:up,feather:hp,featherDark:mp,tip:fp,scroll:bp,nose:gp},Oi=(t,e,i,n,r,o,s)=>{const a=Math.sin(n),c=-Math.cos(n),h=-c,f=a,b=(k,E)=>`${l(e+a*r*k+h*o*E)} ${l(i+c*r*k+f*o*E)}`,w=`M${b(.08,0)} C${b(.3,1.35)} ${b(.95,1.2)} ${b(1,0)} C${b(.95,-1.2)} ${b(.3,-1.35)} ${b(.08,0)} Z`,g=`M${b(.55,.98)} L${b(.5,.55)} M${b(.72,-.85)} L${b(.66,-.45)}`;return u`<path d=${w} fill=${t.feather} stroke=${p} stroke-width=${s}
      stroke-linejoin="round"></path>
    ${y(g,s*.7,p)}
    ${y(`M${b(0,0)} L${b(.9,0)}`,s*.7,t.featherDark)}`},Vr=(t,e,i,n,r)=>u`${[-1.15,1.15,-.58,.58,0].map(o=>Oi(t,e,i,o,(o===0?37:Math.abs(o)<1?35:31)*n,7.5*n,r))}`;function yp(t){const e=Yr(t);return u`
    <g class="quillow-fan">${Vr(e,48,40,1,2.5)}</g>
    <rect class="creature-foot-a" x="35" y="59" width="10" height="8" rx="4" fill=${e.featherDark}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="59" width="10" height="8" rx="4" fill=${e.featherDark}
      stroke=${p} stroke-width="2"></rect>
    <ellipse cx="48" cy="42" rx="21" ry="20" fill=${e.body} stroke=${p} stroke-width="3"></ellipse>
    <path d="M45.5 37.5 L50.5 37.5 L48 41 Z" fill=${e.nose} stroke=${p} stroke-width="1.5"
      stroke-linejoin="round"></path>
    ${z(t,{x:48,y:33,k:.78,lw:2.3},{dx:9,my:10,cheekDx:14.5,busy:"focus",smile:"line"})}
    <rect x="35" y="47" width="26" height="13" rx="2" fill=${e.scroll} stroke=${p} stroke-width="2.2"></rect>
    <rect x="33" y="45" width="4" height="17" rx="2" fill=${e.featherDark} stroke=${p} stroke-width="2"></rect>
    <rect x="59" y="45" width="4" height="17" rx="2" fill=${e.featherDark} stroke=${p} stroke-width="2"></rect>
    ${t==="happy"?u`<g class="quillow-autograph" opacity="0">
      <path class="quillow-ink" d="M40 56 l3 -4 2 4 3 -3 2 2 5 -1" fill="none" stroke=${e.tip} stroke-width="2" stroke-linecap="round"></path>
      <g class="quillow-pen">${Oi(e,40,56,.72,18,3.9,1.7)}</g></g>`:d}
    ${y(t==="happy"?"M40 50 L56 50":t==="busy"?"M40 51 L56 51 M40 55 L48 55":"M40 51 L56 51 M40 55 L53 55",1.6,e.featherDark)}
    ${t==="busy"?u`${y("M50 55 q1.5 -2 3 0 t3 0",1.6,e.tip)}
      <circle cx="74" cy="58" r="2" fill=${e.tip}></circle>`:d}
    ${t==="happy"?u`<g class="react-part quillow-quill" opacity="0">
          ${Oi(e,56,55,.62,18,3.9,1.7)}
        </g>`:d}
    ${t==="asleep"?u`${v(76,34,7,2.5)}${v(86,27,5,2)}`:d}
    ${t==="worried"?L(72,34,12,2):d}
  `}function wp(t){const e=Yr(t);return u`
    ${Vr(e,16,19,.5,1.4)}
    <circle cx="16" cy="19.5" r="11.5" fill=${e.body} stroke=${p} stroke-width="2"></circle>
    <path d="M14.5 22.3 L17.5 22.3 L16 24.4 Z" fill=${e.nose} stroke=${p} stroke-width="1"
      stroke-linejoin="round"></path>
    ${z(t,{x:16,y:18.5,k:.55,lw:1.6},{dx:9,my:10,cheekDx:14.5,busy:"focus",smile:"line"})}
    ${t==="asleep"?v(27,15,4,1.5):d}
    ${t==="worried"?L(29.5,17,6.5,1.2):d}
  `}const $p={idWords:["log","logbook","history","journal","notes","note","events","diary"],cardTypes:["event-log"],domains:["todo","input_text"],icons:["history","notebook","note","note-text","text-box","clipboard-text","format-list-bulleted","book-open","feather","fountain-pen","pencil","message-text"]},xp={id:"quillow",dexNo:15,name:"Quillow",tag:"LEAF",blurb:"Writes down every little thing that happens",body:yp,head:wp,matches:t=>ie(t,$p)};W(xp);const Wr=["xmas","christmas"],Rr="M16 0.9 L17.7 4.3 L21.5 4.8 L18.8 7.5 L19.4 11.2 L16 9.5 L12.6 11.2 L13.2 7.5 L10.5 4.8 L14.3 4.3 Z",kp=[{x:8,y:28,colour:"#FF526A",glass:"#A64C58"},{x:24,y:24,colour:"#FFCE46",glass:"#BC9752"},{x:10,y:14,colour:"#56F2A5",glass:"#4E947B"}];function vp(t){const e=t==="happy"||t==="busy";return u`<path d="M4.5 26 Q11 32 23 25 Q29 21 21 20 Q12 19 9 14 Q9 12 15 10"
      fill="none" stroke=${t==="offline"?A:"#477357"} stroke-width="1.1" stroke-linecap="round"></path>
    ${kp.map(({x:i,y:n,colour:r,glass:o},s)=>u`<g class="treekachu-bulb">
      <circle cx=${i} cy=${n} r="2.25" fill=${t==="offline"?A:o}
        stroke=${p} stroke-width=".85"></circle>
      ${e?u`<circle class="treekachu-bulb-lit" cx=${i} cy=${n} r="2.05" fill=${r}></circle>`:d}
      ${t==="asleep"&&s===1?u`<circle class="treekachu-nightlight" cx=${i} cy=${n} r="2" fill=${r} opacity=".45"></circle>`:d}
      <circle cx=${i-.55} cy=${n-.65} r=".55" fill="#FFF6DD" opacity=".8"></circle>
    </g>`)}`}function Kr(t){const e=t==="offline",i=t==="happy"||t==="busy",n=e?F:"#83CA91",r=e?A:i?"#FFE268":"#D9C893";return u`<g class="treekachu-canopy" ?data-treekachu-awake=${i} transform=${t==="asleep"?"translate(0 3) scale(1 0.9)":d}>
    <path d="M16 7 L22 13 L25 13 L23 17 L29 23 L24 23 L30 29 Q16 34 2 29 L8 23
      L3 23 L10 17 L7 15 L11 14 Z"
      fill=${n} stroke=${p} stroke-width="1.7" stroke-linejoin="round"></path>
    ${vp(t)}
    ${i?u`<circle class="treekachu-halo" cx="16" cy="5.5" r="6" fill="#FFE487" opacity="0"></circle>`:d}
    <g class="treekachu-star">
    <path d=${Rr} fill=${e?A:"#BCAB83"} stroke=${p} stroke-width="1.2" stroke-linejoin="round"></path>
    ${i?u`<path class="treekachu-star-lit" d=${Rr} fill="#FFE568"></path>
      <path class="treekachu-star-rays" d="M7.8 4.3 l-2 -.8 M8.7 8.5 l-2.1 1 M24.2 4.3 l2 -.8 M23.3 8.5 l2.1 1"
        fill="none" stroke="#D79121" stroke-width="1.3" stroke-linecap="round" opacity="0"></path>`:d}
    </g>
    <g class="treekachu-face">${z(t,{x:16,y:18.5,k:.57,lw:1.4},{cheekDx:11,cheekColor:r,smile:"line"})}</g>
    ${i?u`<g class="treekachu-grin" opacity="0">
          ${y("M8.2 19 q2.8 -4 5.2 0 M18.6 19 q2.4 -4 5.2 0",1.35)}
          <path d="M13.2 22 Q16 27 18.8 22 Z" fill="#E06A5A" stroke=${p} stroke-width="1"></path>
          <circle cx="8.5" cy="21.4" r="1.5" fill="#FFE268"></circle>
          <circle cx="23.5" cy="21.4" r="1.5" fill="#FFE268"></circle>
        </g>`:d}
    ${i?u`<path class="treekachu-cheek-spark" d="M10 19.7 l-2.7 2.4 1.5 .2 -1.1 2.6 3.5 -3 -1.5 -.2 Z"
      fill="#FFF280" stroke="#A65F2D" stroke-width=".65" stroke-linejoin="round" opacity="0"></path>`:d}
    ${i?u`<g class="treekachu-sparks" fill="#FFE268" stroke=${p} stroke-width="0.7"
          stroke-linejoin="round">
          <path d="M6 3 L1 8 H3.8 L2 13 L8 7 H5 Z"></path>
          <path d="M27.5 4 L24 8.5 H26.4 L25.4 13 L31 7.7 H28 Z"></path>
        </g>`:d}
  </g>`}function Cp(t){const e=t==="offline"?A:"#A87452";return u`
    <ellipse class="creature-foot-a" cx="36" cy="61" rx="8" ry="5"
      fill=${e} stroke=${p} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="60" cy="61" rx="8" ry="5"
      fill=${e} stroke=${p} stroke-width="2"></ellipse>
    <g class="treekachu-idle-trunk">
      <g transform="translate(18 2) scale(1.875)">${Kr(t)}</g>
    </g>
    ${t==="asleep"?u`${v(73,15,7,2.3)}${v(83,6,5,1.8)}`:d}
  `}const Ap={id:"treekachu",dexNo:16,name:"Treekachu",tag:"SPARK",blurb:"Collects stray sparks to light its star",body:Cp,head:Kr,matches:({entityId:t,icon:e,domain:i})=>{const n=(e==null?void 0:e.slice(e.indexOf(":")+1).toLowerCase().split("-"))??[];return t&&fr(t).some(r=>Wr.includes(r))||n.some(r=>Wr.includes(r))?i==="switch"||i==="light"?Le.domain+Le.idWord:Le.idWord:0}};W(Ap);const Kt={ATTRIBUTE:1,CHILD:2,ELEMENT:6},bt=t=>(...e)=>({_$litDirective$:t,values:e});let gt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const Xr="important",Mp=" !"+Xr,H=bt(class extends gt{constructor(t){var e;if(super(t),t.type!==Kt.ATTRIBUTE||t.name!=="style"||((e=t.strings)==null?void 0:e.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const n=t[i];return n==null?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){const{style:i}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?i.removeProperty(n):i[n]=null);for(const n in e){const r=e[n];if(r!=null){this.ft.add(n);const o=typeof r=="string"&&r.endsWith(Mp);n.includes("-")||o?i.setProperty(n,o?r.slice(0,-11):r,o?Xr:""):i[n]=r}}return ve}}),Fp=500,Tp=10,Jr="data-bober-own-action";function Ie(t,e){t.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}function _r(t,e,i){const n=i==="tap"?e.tap_action:e.hold_action;!n||n.action==="none"||t.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:e,action:i}}))}class eo{constructor(e){this.el=null,this.timer=null,this.pressed=!1,this.held=!1,this.suppress=!1,this.startX=0,this.startY=0,this.captured=null,this.onDown=i=>{i.isPrimary&&(this.cancel(),this.held=!1,this.suppress=!1,!(i.button>0||this.isOwnAction(i)||this.isDisabled())&&(this.pressed=!0,this.startX=i.clientX,this.startY=i.clientY,this.capture(i),this.options.hasHold()&&(this.timer=setTimeout(()=>{this.timer=null,this.held=!0,this.suppress=!0,this.options.onAction("hold")},Fp))))},this.onMove=i=>{!this.pressed||!i.isPrimary||this.movedTooFar(i)&&this.cancel()},this.onUp=i=>{if(!this.pressed||!i.isPrimary)return;const n=!this.held&&!this.movedTooFar(i);this.cancel(),n&&this.options.onAction("tap")},this.onCancel=i=>{i.isPrimary&&this.cancel()},this.onLostCapture=()=>{this.cancel()},this.onClick=i=>{this.suppress&&(this.suppress=!1,i.preventDefault(),i.stopPropagation())},this.onContextMenu=i=>{!this.held&&!this.pressed||(i.preventDefault(),i.stopPropagation())},this.onKeyDown=i=>{i.target!==this.el||i.repeat||this.isDisabled()||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),this.options.onAction("tap"))},this.options=e}get element(){return this.el}attach(e){if(e===this.el)return;this.cancel();const i=this.el;i&&(i.removeEventListener("pointerdown",this.onDown),i.removeEventListener("pointermove",this.onMove),i.removeEventListener("pointerup",this.onUp),i.removeEventListener("pointercancel",this.onCancel),i.removeEventListener("lostpointercapture",this.onLostCapture),i.removeEventListener("click",this.onClick,!0),i.removeEventListener("contextmenu",this.onContextMenu,!0),i.removeEventListener("keydown",this.onKeyDown)),this.el=e,e&&(e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerup",this.onUp),e.addEventListener("pointercancel",this.onCancel),e.addEventListener("lostpointercapture",this.onLostCapture),e.addEventListener("click",this.onClick,!0),e.addEventListener("contextmenu",this.onContextMenu,!0),e.addEventListener("keydown",this.onKeyDown))}isOwnAction(e){for(const i of e.composedPath()){if(i===this.el)return!1;if(i instanceof Element&&i.hasAttribute(Jr))return!0}return!1}isDisabled(){var e;return((e=this.el)==null?void 0:e.matches(":disabled"))??!1}cancel(){var e;this.timer!==null&&clearTimeout(this.timer),this.timer=null,this.pressed=!1;const i=this.captured;if(this.captured=null,i!==null)try{(e=this.el)==null||e.releasePointerCapture(i)}catch{}}capture(e){var i;try{(i=this.el)==null||i.setPointerCapture(e.pointerId),this.captured=e.pointerId}catch{}}movedTooFar(e){return Math.hypot(e.clientX-this.startX,e.clientY-this.startY)>Tp}}class Ep{constructor(e,{getTarget:i,onAction:n,isInteractive:r,hasHold:o}){this.getTarget=i,this.isInteractive=r??(()=>!0),this.tracker=new eo({onAction:n,hasHold:o??(()=>!0)}),e.addController(this)}hostConnected(){this.sync()}hostUpdated(){this.sync()}hostDisconnected(){this.tracker.attach(null)}sync(){this.tracker.attach(this.getTarget());const e=this.tracker.element;e&&(this.isInteractive()?(e.getAttribute("tabindex")!=="0"&&e.setAttribute("tabindex","0"),e.getAttribute("role")!=="button"&&e.setAttribute("role","button")):(e.removeAttribute("tabindex"),e.removeAttribute("role")))}}const Di=3e4,Xt=new Map;function Lp(t,e=Di){let i=Xt.get(e);if(!i){const r=new Set;i={timer:setInterval(()=>{for(const o of[...r])o()},e),listeners:r},Xt.set(e,i)}const n=i;return n.listeners.add(t),()=>{n.listeners.delete(t),n.listeners.size===0&&Xt.get(e)===n&&(clearInterval(n.timer),Xt.delete(e))}}class zp{constructor(e,i){this.connected=!1,this.period=null,this.unsubscribe=null,this.host=e,this.getPeriod=i,e.addController(this)}hostConnected(){this.connected=!0,this.sync()}hostUpdated(){this.sync()}hostDisconnected(){this.connected=!1,this.sync()}sync(){var e;const i=this.connected?this.getPeriod():null,n=i!==null&&Number.isFinite(i)&&i>0?i:null;n!==this.period&&((e=this.unsubscribe)==null||e.call(this),this.unsubscribe=null,this.period=n,n!==null&&(this.unsubscribe=Lp(()=>this.host.requestUpdate(),n)))}}const ji=class extends ft{constructor(){super(...arguments),this.actionController=new Ep(this,{getTarget:()=>{var e;return((e=this.shadowRoot)==null?void 0:e.querySelector("ha-card"))??null},onAction:e=>this.handleAction(e),isInteractive:()=>this.hasActions(),hasHold:()=>this.hasHold()}),this.clock=new zp(this,()=>this.cardConfig?this.tickMs():null)}get config(){if(!this.cardConfig)throw new Error("setConfig() has not been called yet");return this.cardConfig}get maybeConfig(){return this.cardConfig}setConfig(e){if(e.fill!==void 0&&typeof e.fill!="boolean")throw new Error("fill must be true or false");this.validateConfig(e),this.cardConfig={...e}}validateConfig(e){}watchedEntities(){return this.config.entity?[this.config.entity]:[]}tickMs(){return null}requestUpdate(...e){e[0]===void 0&&(this.forcedUpdate=!0),super.requestUpdate(...e)}shouldUpdate(e){const i=this.forcedUpdate===!0;if(this.forcedUpdate=!1,!this.cardConfig)return!1;if(i||e.size===0)return!0;for(const o of e.keys())if(o!=="hass")return!0;if(!e.has("hass"))return!0;const n=e.get("hass"),r=this.hass;return!n||!r?!0:this.watchedEntities().some(o=>n.states[o]!==r.states[o])}fillsCell(){return!0}willUpdate(e){var i;super.willUpdate(e);const n=(i=this.cardConfig)==null?void 0:i.fill;this.toggleAttribute("data-bober-fill",n??this.fillsCell())}stateObj(...e){var i;const n=e.length===0?this.config.entity:e[0];return n?(i=this.hass)==null?void 0:i.states[n]:void 0}cardClass(){return""}cardStyle(){return{}}render(){const e=`bober-card ${this.hasActions()?"hold":""} ${this.cardClass()}`,i=this.cardStyle();return Object.keys(i).length?m`<ha-card class=${e} style=${H(i)}>${this.renderBody()}</ha-card>`:m`<ha-card class=${e}>${this.renderBody()}</ha-card>`}defaultActions(){return{}}getCardSize(){return 2}getGridOptions(){return{columns:6,rows:"auto"}}mergedActions(){const e=this.config,i={entity:this.config.entity,...this.defaultActions()};return e.tap_action&&(i.tap_action=e.tap_action),e.hold_action&&(i.hold_action=e.hold_action),i}hasActions(){if(!this.cardConfig)return!1;const{tap_action:e,hold_action:i}=this.mergedActions();return[e,i].some(n=>!!n&&n.action!=="none")}hasHold(){if(!this.cardConfig)return!1;const{hold_action:e}=this.mergedActions();return!!e&&e.action!=="none"}handleAction(e){this.cardConfig&&_r(this,this.mergedActions(),e)}};ji.styles=[],ji.properties={hass:{attribute:!1},cardConfig:{state:!0}};let j=ji;const I=(t="entity")=>({name:t,selector:{entity:{}}}),$=(t,{multiline:e=!1}={})=>({name:t,selector:{text:e?{multiline:!0}:{}}}),nt=(t="icon")=>({name:t,selector:{icon:{}}}),Ce=(t,e={})=>({name:t,selector:{number:{mode:"box",...e}}}),Jt=t=>({name:t,selector:{boolean:{}}}),yt=(t,e)=>({name:t,selector:{select:{mode:"dropdown",options:e}}}),Ae=t=>({name:t,selector:{ui_action:{}}}),to={warn:"Warn threshold",bad:"Bad threshold",invert:"Invert thresholds",icon_anim:"Icon animation",tap_action:"Tap action",hold_action:"Hold action"};function B(t){if(to[t.name])return to[t.name];const e=t.name.replace(/_/g," ");return e.charAt(0).toUpperCase()+e.slice(1)}function Ii(t,e){const i=Object.keys((t==null?void 0:t.states)??{});if(e){const n=i.find(r=>e.includes(r.split(".")[0]));if(n)return n}return i[0]}function J(t,e){return Object.keys((t==null?void 0:t.states)??{}).find(i=>e.includes(i.split(".")[0]))}function wt(t,e,i){var n;return(n=Object.entries((t==null?void 0:t.states)??{}).find(([r,o])=>{const s=o==null?void 0:o.attributes;return r.startsWith(`${e}.`)&&typeof s=="object"&&s!==null&&s[i]!=null}))==null?void 0:n[0]}const io=class extends j{static getConfigForm(){return{schema:[$("name"),nt(),$("icon_color"),I(),Ae("tap_action"),Ae("hold_action")],computeLabel:B}}static getStubConfig(e){const i=Ii(e),n={type:`custom:${this.cardType}`,name:"Action",icon:"mdi:console"};return i?{...n,tap_action:{action:"more-info"},entity:i}:{...n,tap_action:{action:"none"}}}validateConfig(e){if(!e.tap_action)throw new Error("tap_action is required")}getGridOptions(){return{columns:6,rows:1}}};io.cardType="";let Sp=io;function q(t,e,i){if(!t.type)throw new Error("registerCard: the card type is empty");const n=e.cardType;if(n!==void 0&&n!==t.type)throw new Error(n===""?`registerCard: ${t.type} has an empty static cardType; set it in the card set's subclass`:`registerCard: ${t.type} has static cardType ${JSON.stringify(n)}`);customElements.get(t.type)||customElements.define(t.type,e);const r=window.customCards??(window.customCards=[]);r.some(o=>o.type===t.type)||r.push({type:t.type,name:t.name,description:t.description,preview:!0,documentationURL:`${i}/blob/main/docs/cards/${t.type}.md`})}const S="https://github.com/giampierobono/boberopia-cards",Np="data:font/woff2;base64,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";let no=!1;function N(){if(!no){no=!0;try{document.fonts.add(new FontFace("Fredoka",`url(${Np})`,{weight:"300 700"}))}catch{}}}function ro(t,e,{cls:i="",style:n={},placeholder:r=!1}={}){if(!t)return r?m`<span></span>`:d;const o=H({"--bober-icon-size":`${e}px`,...n});return m`<ha-icon class=${i} .icon=${t} style=${o}></ha-icon>`}const Op=new Set(["on","open","playing","cleaning","heat","cool","auto"]),Dp=new Set(["unavailable","unknown"]);function ne(t,e={}){return t===void 0||Dp.has(t)?"offline":e.attention?"worried":e.active?"busy":Op.has(t)?"happy":"asleep"}const jp=new Set(["asleep","offline"]);function Ip(t,e,i={}){const n=i.size??96,r=i.idle&&!jp.has(e)?" idle":"";return m`<svg
    class="creature mood-${e}${r}"
    viewBox="0 0 96 72"
    width=${n}
    height=${n*3/4}
    role=${i.label?"img":d}
    aria-label=${i.label||d}
    aria-hidden=${i.label?d:"true"}
  >
    ${t.body(e,i.pose)}
  </svg>`}function oo(t,e,i=28){return m`<svg
    class="creature-head mood-${e}"
    viewBox="0 0 32 32"
    width=${i}
    height=${i}
    aria-hidden="true"
  >
    ${t.head(e)}
  </svg>`}const Bp=28;class qp extends gt{render(e,i){return this.last&&(this.last.mood!==e||this.last.reaction!==i)&&(this.value=this.value==="a"?"b":"a"),this.last={mood:e,reaction:i},this.value??d}}const Pp=bt(qp);function Hp(t,e,i){var n;if(e.creature){const o=t.all().find(s=>s.id===e.creature);if(o)return o}if(e.icon){const o={cardType:e.cardType,icon:e.icon},s=t.creatureFor(o);return s.matches(o)>=1?s:void 0}const r=o=>typeof o=="string"?o:void 0;return t.creatureFor({cardType:e.cardType,domain:(n=e.entity)==null?void 0:n.split(".")[0],deviceClass:r(i==null?void 0:i.device_class),icon:r(i==null?void 0:i.icon),entityId:e.entity})}function Up(t){return(e,i)=>{var n;const r=i.size!==void 0&&i.size>0&&Number.isFinite(i.size)?i.size:Bp,o=i.entity?e==null?void 0:e.states[i.entity]:void 0,s=i.mood??(i.entity?ne(o==null?void 0:o.state):"happy"),a=Hp(t,i,o==null?void 0:o.attributes),c=(n=i.entity)==null?void 0:n.split(".")[0],h=(a==null?void 0:a.id)==="blockle"&&c==="weather"||(a==null?void 0:a.id)==="rebootle"&&(c==="button"||c==="input_button"),f=i.reaction??(h?o==null?void 0:o.state:void 0),b=H({"--boberopia-head-size":`${r}px`}),w=a?oo(a,s,r):m`<span class="head-badge mood-${s}"
          >${ro(i.icon,Math.round(r*4/7))}</span
        >`;return m`<span
      class="entity-head"
      data-creature=${(a==null?void 0:a.id)??d}
      title=${a?`${a.name} \xB7 ${a.tag}
${a.blurb}`:d}
      data-pop=${Pp(s,f)}
      style=${b}
      >${w}</span
    >`}}const _=Up({creatureFor:X,all:le}),so=t=>{const e=C(t);return M`
    .entity-head[data-pop=${e}] .creature-head:not(.mood-offline) .blockle-sprout {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: blockle-sprout-${e} 560ms ease-out;
    }
    .entity-head[data-pop=${e}] :is(.mood-happy, .mood-busy) .glowmoth-wings {
      transform-box: fill-box;
      transform-origin: center;
      animation: glowmoth-wing-${e} 500ms ease-in-out;
    }
    .entity-head[data-pop=${e}] .glowmoth-aura {
      animation: glowmoth-aura-${e} 620ms ease-out;
    }
    .entity-head[data-pop=${e}] .creature-head:not(.mood-offline) .rebootle-arrow {
      transform-box: view-box;
      transform-origin: 26.5px 26.5px;
      animation: rebootle-arrow-${e} 620ms ease-in-out;
    }
    @keyframes blockle-sprout-${e} {
      0%,
      100% {
        transform: rotate(0);
      }
      26% {
        transform: rotate(-24deg);
      }
      54% {
        transform: rotate(16deg);
      }
      76% {
        transform: rotate(-7deg);
      }
    }
    @keyframes glowmoth-wing-${e} {
      0%,
      44%,
      100% {
        transform: scaleX(1);
      }
      22%,
      65% {
        transform: scaleX(0.6);
      }
    }
    @keyframes glowmoth-aura-${e} {
      0%,
      100% {
        opacity: 0.55;
      }
      35% {
        opacity: 0.95;
      }
    }
    @keyframes rebootle-arrow-${e} {
      from {
        transform: rotate(0);
      }
      to {
        transform: rotate(360deg);
      }
    }
  `},ee=M`
  .entity-head {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--boberopia-head-size, 28px);
    height: var(--boberopia-head-size, 28px);
  }
  .entity-head > svg {
    display: block;
  }
  .head-badge {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: ${C(x("cream"))};
    /* A card may tint the ring (a terminal icon_color); the creature art is never tinted. */
    border: 2px solid var(--boberopia-head-ring, ${C(x("outline"))});
    box-shadow: inset 0 -3px 0 rgba(90, 70, 54, 0.16);
    color: ${C(x("ink"))};
  }
  .head-badge ha-icon {
    display: inline-flex;
    --mdc-icon-size: var(--bober-icon-size);
    width: var(--bober-icon-size);
    height: var(--bober-icon-size);
  }
  .head-badge.mood-offline {
    background: ${C(x("beige"))};
    color: ${C(x("muted"))};
  }
  @media (prefers-reduced-motion: no-preference) {
    ${so("a")}
    ${so("b")}
    .entity-head[data-pop='a'] {
      animation: boberopia-head-pop-a 180ms ease-out;
    }
    .entity-head[data-pop='b'] {
      animation: boberopia-head-pop-b 180ms ease-out;
    }
    .entity-head[data-pop='a'] .treekachu-sparks {
      animation: treekachu-discharge-a 520ms ease-out;
    }
    .entity-head[data-pop='b'] .treekachu-sparks {
      animation: treekachu-discharge-b 520ms ease-out;
    }
    .entity-head[data-pop] [data-treekachu-awake] .creature-eyes {
      transform-box: fill-box;
      transform-origin: center;
      animation: treekachu-blink 340ms ease-out;
    }
    @keyframes treekachu-discharge-a {
      0% {
        opacity: 0.35;
      }
      30% {
        opacity: 1;
      }
      55% {
        opacity: 0.45;
      }
      100% {
        opacity: 1;
      }
    }
    @keyframes treekachu-discharge-b {
      0% {
        opacity: 0.35;
      }
      30% {
        opacity: 1;
      }
      55% {
        opacity: 0.45;
      }
      100% {
        opacity: 1;
      }
    }
    @keyframes treekachu-blink {
      0%,
      45%,
      100% {
        transform: scaleY(1);
      }
      16% {
        transform: scaleY(0.15);
      }
    }
    /* Two names for the same pop, so a mood change can restart it. */
    @keyframes boberopia-head-pop-a {
      from {
        transform: scale(0.9);
      }
      to {
        transform: scale(1);
      }
    }
    @keyframes boberopia-head-pop-b {
      from {
        transform: scale(0.9);
      }
      to {
        transform: scale(1);
      }
    }
  }
`,Qp={green:"#00ff9c",cyan:"#00e5ff",amber:"#ffb000",red:"#ff3b5c",dim:"#4f7a66",bright:"#e6fff3",text:"#a8ffd2"},Bi=new Map([["green",x("leafInk")],["cyan",x("skyDark")],["amber",x("heatInk")],["red",x("alert")],["dim",x("muted")],["bright",x("ink")],["text",x("ink")]]),Gp=new Map(Object.entries(Qp).map(([t,e])=>[e,Bi.get(t)])),Zp=/^var\(\s*--bober-([a-z]+)\s*(?:,[^()]*)?\)$/;function Yp(t){const e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(t);if(!e)return;const i=e[1];return i.length===3?`#${i[0]}${i[0]}${i[1]}${i[1]}${i[2]}${i[2]}`:`#${i}`}function _t(t){var e;if(t===void 0)return;const i=t.trim().toLowerCase(),n=(e=Zp.exec(i))==null?void 0:e[1];if(n!==void 0)return Bi.get(n)??t;const r=Yp(i);return(r&&Gp.get(r))??t}const Vp=t=>Bi.get(t),qi=t=>C(x(t));function G(t){const e=t.creature;return typeof e=="string"&&e!==""?e:void 0}const ei=(t,e)=>!!t&&(e===void 0||e==="unavailable");function ao(t,e){return t?ei(t,e)?"offline":e==="unknown"?"happy":ne(e):"happy"}function ti(t){const e=_t((t==null?void 0:t.trim())||void 0);return e?{"--boberopia-accent":e,"--boberopia-head-ring":e}:{}}const Be=M`
  :host {
    padding-top: 0;
  }
  .small-name {
    min-width: 0;
    font-weight: 700;
    color: var(--boberopia-accent, inherit);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`,ii=M`
  ha-card.brick-btn {
    display: grid;
    width: 100%;
    min-height: 44px;
    padding: 6px 10px;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.25;
    text-align: start;
    justify-content: stretch;
    cursor: default;
  }
  ha-card.brick-btn.hold {
    cursor: pointer;
  }
  ha-card.brick-btn:not(.hold):active {
    transform: none;
    box-shadow: 0 4px 0 ${qi("outline")};
  }
  /* Unavailable: dusty beige and muted, like a switchboard brick. */
  ha-card.brick-btn.dead {
    background: ${qi("beige")};
    color: ${qi("muted")};
  }
`,O=t=>C(x(t)),P=M`
  :host {
    display: block;
    box-sizing: border-box;
    /* The creature peeks over the card's top edge, inside the host box; the bottom
       padding keeps the 7px brick shadow inside it too. */
    padding-top: 34px;
    padding-bottom: 7px;
    font-family: 'Fredoka', 'Nunito', 'Segoe UI Rounded', system-ui, sans-serif;
    color: ${O("ink")};
  }
  /* Fill the grid cell when the core asks for it (bober-core fillsCell()). stretch
     leaves room for layout margins; 100% is the fallback. The host is border-box, so
     the card fills what is left below the creature's headroom. */
  :host([data-bober-fill]) {
    height: 100%;
    height: stretch;
  }
  :host([data-bober-fill]) ha-card {
    height: 100%;
  }
  ha-card {
    position: relative;
    box-sizing: border-box;
    padding: 16px;
    background: ${O("card")};
    border: 3px solid ${O("outline")};
    border-radius: 12px;
    box-shadow: 0 7px 0 ${O("outline")};
    color: ${O("ink")};
    font-size: 14px;
    line-height: 1.35;
    text-align: start;
    /* A creature may overlap the top edge. */
    overflow: visible;
  }

  :focus-visible {
    outline: 3px solid ${O("outline")};
    outline-offset: 2px;
  }

  /* Identity line: #004, the name, the type tag; the muted subtitle below. */
  .identity {
    display: flex;
    align-items: center;
    gap: 4px 8px;
    flex-wrap: wrap;
    margin-block-end: 8px;
  }
  .identity .dex {
    font-size: 13px;
    font-weight: 600;
    color: ${O("muted")};
  }
  .identity .name {
    font-size: 18px;
    font-weight: 700;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  /* The type supplies its own colours. */
  .identity .type-chip {
    display: inline-block;
    padding: 1px 10px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    line-height: 1.4;
    border: 2px solid ${O("outline")};
    border-radius: 999px;
  }
  .creature-blurb {
    flex-basis: 100%;
    min-width: 0;
    font-size: 13px;
    line-height: 1.35;
    color: ${O("muted")};
    overflow-wrap: anywhere;
  }
  .subtitle {
    margin-top: 2px;
    font-size: 13px;
    font-weight: 500;
    color: ${O("muted")};
  }

  /* Reduced motion: nothing moves anywhere in the shadow root; decorations stay put. */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`,ge=M`
  .brick-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    box-sizing: border-box;
    min-height: 40px;
    padding: 7px 12px;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    color: ${O("ink")};
    background: ${O("cream")};
    border: 3px solid ${O("outline")};
    border-radius: 10px;
    box-shadow: 0 4px 0 ${O("outline")};
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .brick-btn.go {
    background: ${O("mint")};
  }
  .brick-btn.close {
    background: ${O("peach")};
  }
  .brick-btn.lit {
    background: ${O("butter")};
  }
  .brick-btn.off {
    background: ${O("beige")};
  }
  .brick-btn.neutral {
    background: ${O("cream")};
  }
  .brick-btn:active:not([disabled]) {
    transform: translateY(4px);
    box-shadow: 0 0 0 ${O("outline")};
  }
  .brick-btn[disabled] {
    opacity: 0.5;
    cursor: default;
  }
  /* The press squash eases only when motion is welcome. */
  @media (prefers-reduced-motion: no-preference) {
    .brick-btn {
      transition: transform 80ms ease-out;
    }
  }
`,$t=M`
  .energy-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .energy-label {
    flex: none;
    min-width: 44px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: ${O("muted")};
  }
  .energy-value {
    flex: none;
    min-width: 44px;
    font-size: 14px;
    font-weight: 700;
    text-align: end;
  }
  .energy {
    flex: 1 1 auto;
    min-width: 0;
    height: 14px;
    border: 3px solid ${O("outline")};
    border-radius: 999px;
    background: #ffffff;
    overflow: hidden;
  }
  .energy .fill {
    height: 100%;
    border-radius: 999px;
  }
`,de=M`
  /* The status region is the bubble row: a real box, always displayed (never
     display: none), that puts the bubble at its end. */
  .bubble-status {
    display: flex;
    justify-content: flex-end;
    width: 100%;
  }
  .bubble {
    position: relative;
    padding: 8px 12px;
    font-size: 15px;
    font-weight: 600;
    background: ${O("cream")};
    border: 3px solid ${O("outline")};
    border-radius: 12px;
    transform-origin: left center;
  }
  .bubble[hidden] {
    display: none;
  }
  .bubble::before {
    content: '';
    position: absolute;
    left: -11px;
    top: 12px;
    width: 14px;
    height: 14px;
    background: ${O("cream")};
    border-left: 3px solid ${O("outline")};
    border-bottom: 3px solid ${O("outline")};
    transform: rotate(45deg);
  }
  /* It pops in only when motion is welcome. */
  @media (prefers-reduced-motion: no-preference) {
    .bubble {
      animation: boberopia-pop 180ms ease-out both;
    }
    @keyframes boberopia-pop {
      from {
        opacity: 0;
        transform: scale(0.85);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  }
`,pe=M`
  .creature {
    display: block;
  }
  /* It bobs only when motion is welcome. */
  @media (prefers-reduced-motion: no-preference) {
    .creature.idle {
      animation: boberopia-bob 3s ease-in-out infinite;
    }
    @keyframes boberopia-bob {
      0%,
      100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-2px);
      }
    }
  }
`,Pi=class va extends Sp{connectedCallback(){super.connectedCallback(),N()}cardClass(){var e;return`brick-btn ${ei(this.config.entity,(e=this.stateObj())==null?void 0:e.state)?"dead":""}`}cardStyle(){return ti(this.config.icon_color)}renderBody(){var e;const i=this.config;return m`${_(this.hass,{entity:i.entity,icon:i.icon||void 0,cardType:va.cardType,creature:G(i),mood:ao(i.entity,(e=this.stateObj())==null?void 0:e.state)})} <span class="name small-name" title=${i.name}>${i.name}</span>`}};Pi.cardType="boberopia-action",Pi.styles=[P,ge,ee,Be,ii,M`
      ha-card.brick-btn {
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 8px;
        align-items: center;
      }
    `];let lo=Pi;q({type:lo.cardType,name:"Boberopia Action",description:"A small command brick with a creature head; a tap runs its action"},lo,S);const co=class extends j{static getConfigForm(){return{schema:[$("name"),nt(),$("icon_color"),I(),yt("size",["large","small"]),Ae("tap_action")],computeLabel:B}}static getStubConfig(e){const i=J(e,["light","switch","input_boolean"]);return{type:`custom:${this.cardType}`,name:"Button",...i?{entity:i}:{}}}get small(){return this.config.size==="small"}get lit(){var e;return((e=this.stateObj())==null?void 0:e.state)==="on"}defaultActions(){return this.config.entity?{tap_action:{action:"toggle"}}:{}}getGridOptions(){return this.small?{columns:3,rows:2}:{columns:6,rows:1}}};co.cardType="";let Wp=co;const Rp=32;function Kp(t,e){return ei(t,e)?"dead":t?e==="on"?"lit":"off":"neutral"}const Hi=class Ca extends Wp{connectedCallback(){super.connectedCallback(),N()}cardClass(){var e;return`brick-btn ${Kp(this.config.entity,(e=this.stateObj())==null?void 0:e.state)} ${this.small?"small":""}`}cardStyle(){return ti(this.config.icon_color)}renderBody(){var e;const i=this.config;return m`${_(this.hass,{entity:i.entity,icon:i.icon||void 0,cardType:Ca.cardType,creature:G(i),mood:ao(i.entity,(e=this.stateObj())==null?void 0:e.state),size:this.small?Rp:void 0})} <span class="name small-name" title=${i.name}>${i.name}</span>`}};Hi.cardType="boberopia-button",Hi.styles=[P,ge,ee,Be,ii,M`
      ha-card.brick-btn {
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 10px;
        align-items: center;
        padding: 8px 12px;
      }
      .name {
        font-size: 16px;
      }
      /* The stacked layout: the head over the name, both centred; the name wraps. */
      ha-card.brick-btn.small {
        grid-template-columns: minmax(0, 1fr);
        justify-items: center;
        align-content: center;
        row-gap: 4px;
        padding: 8px 6px;
      }
      ha-card.small .name {
        max-width: 100%;
        font-size: 14px;
        line-height: 1.2;
        white-space: normal;
        overflow-wrap: anywhere;
        text-align: center;
      }
    `];let po=Hi;q({type:po.cardType,name:"Boberopia Button",description:"A touch brick with a creature head that lights up while its entity is on"},po,S);function qe(t,e,i,n){if(!t)return;const r=o=>{console.warn(`bober: ${e}.${i} failed`,o)};try{Promise.resolve(t.callService(e,i,n)).catch(r)}catch(o){r(o)}}const Xp=["unavailable","unknown","off"];function uo(t){return t!==void 0&&!Xp.includes(t)}function Jp(t,e){const i=t?t.state:"unavailable",n=t==null?void 0:t.attributes.friendly_name;return{live:uo(i),state:i,name:typeof n=="string"&&n?n:e}}const ho=class extends j{static getConfigForm(){return{schema:[I(),$("label"),$("aspect")],computeLabel:B,computeHelper:e=>e.name==="entity"?"The PTZ buttons are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["camera"]);return{type:`custom:${this.cardType}`,entity:i??"camera.example",label:"CAM"}}validateConfig(e){if(!e.entity||typeof e.entity!="string")throw new Error("entity is required (a camera entity)");const i=e.ptz;if(i!=null&&(typeof i!="object"||Array.isArray(i)))throw new Error("ptz must be a map of left, right, up and down button entities")}ptz(){return this.config.ptz??{}}watchedEntities(){const e=this.ptz();return[this.config.entity,e.left,e.right,e.up,e.down].filter(i=>typeof i=="string"&&i!=="")}tickMs(){return 1e3}getCardSize(){return this.config.ptz?6:5}getGridOptions(){return{columns:12,rows:"auto"}}model(){return Jp(this.stateObj(),this.config.entity)}ptzButton(e){var i;const n=this.ptz()[e];if(!n)return null;const r=(i=this.hass)==null?void 0:i.states[n];return{id:n,disabled:!r||r.state==="unavailable"}}pressPtz(e){const i=e.startsWith("input_button.")?"input_button":"button";qe(this.hass,i,"press",{entity_id:e})}innerCardMod(){}shouldUpdate(e){return e.has("hass")&&this.inner&&(this.inner.hass=this.hass),super.shouldUpdate(e)}willUpdate(e){super.willUpdate(e),this.ensureInner()}aspect(){return this.config.aspect||"16x9"}ensureInner(){var e;if(!uo((e=this.stateObj())==null?void 0:e.state)){this.inner=void 0,this.innerKey=void 0,this.failedKey=void 0;return}const i=`${this.config.entity}|${this.aspect()}`;if(i===this.innerKey||i===this.failedKey)return;const n=window.loadCardHelpers;if(typeof n!="function")return;this.innerKey=i,this.failedKey=void 0;const r=this.innerCardMod(),o={type:"picture-entity",entity:this.config.entity,camera_view:"live",show_name:!1,show_state:!1,aspect_ratio:this.aspect(),tap_action:{action:"more-info"},...r===void 0?{}:{card_mod:{style:r}}};n().then(s=>{if(this.innerKey!==i)return;const a=s.createCardElement(o);a.hass=this.hass,this.inner=a,this.requestUpdate()}).catch(s=>{this.innerKey===i&&(this.innerKey=void 0,this.failedKey=i),console.warn("bober: camera stream card could not be created",s)})}};ho.cardType="";let _p=ho;function Pe(t){return t===void 0||t==="unavailable"||t==="unknown"}function eu(t){return Pe(t)?"r":t==="on"?"g":t==="off"?"d":"c"}function rt(t){return t==null?[]:(Array.isArray(t)?t:[t]).map(e=>e===!0?"on":e===!1?"off":String(e))}function tu(t){if(t!=null)return String(t)}function mo(t,e){if(t==null)return null;const i=(e-Date.parse(t))/6e4;if(Number.isNaN(i))return null;const n=i<1;return i<60?{value:Math.round(i),unit:"m",justNow:n}:i<1440?{value:Math.round(i/60),unit:"h",justNow:n}:{value:Math.round(i/1440),unit:"d",justNow:n}}const fo=new Map;function ni(t,e){const i=`${String(t)}|${JSON.stringify(e)}`;let n=fo.get(i);if(!n){try{n=new Intl.DateTimeFormat(t,e)}catch{n=new Intl.DateTimeFormat("en",e)}fo.set(i,n)}return n}const iu=t=>t.replace(/[\u202f\u00a0]/g," "),nu={day:"D",month:"M",year:"Y"};function bo(t,e){var i,n,r;const o=(i=t==null?void 0:t.locale)==null?void 0:i.date_format,s=o==="system"?void 0:((n=t==null?void 0:t.locale)==null?void 0:n.language)||"en",a=ni(s,{year:"numeric",month:"numeric",day:"numeric"}).formatToParts(e),c=b=>{var w;return((w=a.find(g=>g.type===b))==null?void 0:w.value)??""},h=((r=a.find(b=>b.type==="literal"))==null?void 0:r.value)??"/",f=o==="DMY"||o==="MDY"||o==="YMD"?o:a.filter(b=>b.type==="day"||b.type==="month"||b.type==="year").map(b=>nu[b.type]).join("");return{text:f==="DMY"||f==="MDY"||f==="YMD"?[0,1,2].map(b=>c(f[b]==="D"?"day":f[b]==="M"?"month":"year")).join(h):a.map(b=>b.value).join(""),monthFirst:f.startsWith("M")}}function Ui(t,e,i=!1){var n,r;const o=(n=t==null?void 0:t.locale)==null?void 0:n.time_format,s=o==="system"?void 0:((r=t==null?void 0:t.locale)==null?void 0:r.language)||"en",a=o==="12"?{hour12:!0}:o==="24"?{hourCycle:"h23"}:{},c=f=>({hour:f,minute:"2-digit",...i?{second:"2-digit"}:{},...a}),h=ni(s,c("numeric")).resolvedOptions().hourCycle;return iu(ni(s,c(h==="h23"||h==="h24"?"2-digit":"numeric")).format(e))}function ru(t,e){var i;const n=ni(((i=t==null?void 0:t.locale)==null?void 0:i.language)||"en",{day:"numeric",month:"short"}).formatToParts(e),r=o=>{var s;return((s=n.find(a=>a.type===o))==null?void 0:s.value)??""};return`${r("day")} ${r("month").replace(/\.$/,"")}`}function go(t,e,i=!1){const{text:n,monthFirst:r}=bo(t,e);return`${n}${r?", ":" "}${Ui(t,e,i)}`}function ou(t,e){const i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(i){const[o,s,a]=[Number(i[1]),Number(i[2]),Number(i[3])],c=new Date(o,s-1,a);return c.getFullYear()===o&&c.getMonth()===s-1&&c.getDate()===a?bo(t,c).text:null}const n=/^\d{10}$/.test(e)?Number(e)*1e3:/^\d{13}$/.test(e)?Number(e):/^\d+(\.\d*)?$/.test(e)?NaN:Date.parse(e),r=new Date(n);return Number.isNaN(r.getTime())?null:go(t,r)}function su(t,e){return e?/^[%°]/.test(e)?`${t}${e}`:`${t} ${e}`:t}function ri(t){const e=typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN;return Number.isFinite(e)?Math.min(20,Math.max(0,Math.trunc(e))):null}const au={comma_decimal:["en-US","en"],decimal_comma:["de","es","it"],space_comma:["fr","sv","cs"],quote_decimal:["de-CH"]};function lu(t){var e,i;const n=((e=t==null?void 0:t.locale)==null?void 0:e.language)||"en",r=(i=t==null?void 0:t.locale)==null?void 0:i.number_format;if(!r||r==="language")return{locales:n,useGrouping:!0};if(r==="system")return{locales:void 0,useGrouping:!0};if(r==="none")return{locales:"en-US",useGrouping:!1};const o=au[r];if(o)return{locales:o,useGrouping:!0};try{return{locales:Intl.getCanonicalLocales(r),useGrouping:!0}}catch{return{locales:n,useGrouping:!0}}}function cu(t){const e=String(Math.abs(t));if(e.includes("e"))return 20;const i=e.indexOf(".");return i<0?0:Math.min(20,e.length-i-1)}const yo=new Map;function D(t,e,i,n={}){const r=ri(i)??cu(e),o=lu(t),{locales:s}=o,a=o.useGrouping&&n.grouping!==!1,c=[String(s),a,r].join("|");let h=yo.get(c);if(!h){try{h=new Intl.NumberFormat(s,{minimumFractionDigits:r,maximumFractionDigits:r,useGrouping:a})}catch{return e.toFixed(r)}yo.set(c,h)}return h.format(e)}function du(t,e){var i,n;const r=e.attributes.display_precision;if(ri(r)!==null)return r;const o=(n=(i=t==null?void 0:t.entities)==null?void 0:i[e.entity_id])==null?void 0:n.display_precision;return ri(o)!==null?o:void 0}function pu(t){return t.trim()!==""&&Number.isFinite(Number(t))}function wo(t,e,i){const n=e.state;if(!pu(n))return n;const r=ri(i)??du(t,e);return r===void 0?oi(t,e):D(t,Number(n),r)}function $o(t,e,i={}){const n=/^(-?)(0|[1-9]\d*)(?:\.(\d+))?$/.exec(e);if(!n||n[2].length>15)return e;const r=n[3],o=`${n[1]}${n[2]}${r!=null&&r.replace(/0+$/,"")?`.${r.replace(/0+$/,"")}`:""}`;return String(Number(e))!==o?e:D(t,Number(e),(r==null?void 0:r.length)??0,i)}const uu=["number","input_number","counter"];function xo(t){const e=t.entity_id.split(".")[0];if(uu.includes(e))return!0;const i=t.attributes;return e==="sensor"&&(!!i.unit_of_measurement||!!i.state_class)}function oi(t,e,i=!1){return e?i||xo(e)?$o(t,e.state):e.state:""}const ko=["B/s","KB/s","MB/s","GB/s"];function hu(t,e){if(e===null||!Number.isFinite(e))return null;let i=e,n=0;for(;Number(i.toFixed(n?1:0))>=1024&&n<ko.length-1;)i/=1024,n++;return`${D(t,i,n?1:0)} ${ko[n]}`}const{I:mu}=al,vo=t=>t,fu=t=>t.strings===void 0,Co=()=>document.createComment(""),xt=(t,e,i)=>{var n;const r=t._$AA.parentNode,o=e===void 0?t._$AB:e._$AA;if(i===void 0){const s=r.insertBefore(Co(),o),a=r.insertBefore(Co(),o);i=new mu(s,a,t,t.options)}else{const s=i._$AB.nextSibling,a=i._$AM,c=a!==t;if(c){let h;(n=i._$AQ)==null||n.call(i,t),i._$AM=t,i._$AP!==void 0&&(h=t._$AU)!==a._$AU&&i._$AP(h)}if(s!==o||c){let h=i._$AA;for(;h!==s;){const f=vo(h).nextSibling;vo(r).insertBefore(h,o),h=f}}}return i},We=(t,e,i=t)=>(t._$AI(e,i),t),bu={},gu=(t,e=bu)=>t._$AH=e,yu=t=>t._$AH,Qi=t=>{t._$AR(),t._$AA.remove()};const kt=(t,e)=>{var i;const n=t._$AN;if(n===void 0)return!1;for(const r of n)(i=r._$AO)==null||i.call(r,e,!1),kt(r,e);return!0},si=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while((i==null?void 0:i.size)===0)},Ao=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),xu(e)}};function wu(t){this._$AN!==void 0?(si(this),this._$AM=t,Ao(this)):this._$AM=t}function $u(t,e=!1,i=0){const n=this._$AH,r=this._$AN;if(r!==void 0&&r.size!==0)if(e)if(Array.isArray(n))for(let o=i;o<n.length;o++)kt(n[o],!1),si(n[o]);else n!=null&&(kt(n,!1),si(n));else kt(this,t)}const xu=t=>{t.type==Kt.CHILD&&(t._$AP??(t._$AP=$u),t._$AQ??(t._$AQ=wu))};class ku extends gt{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,i,n){super._$AT(e,i,n),Ao(this),this.isConnected=e._$AU}_$AO(e,i=!0){var n,r;e!==this.isConnected&&(this.isConnected=e,e?(n=this.reconnected)==null||n.call(this):(r=this.disconnected)==null||r.call(this)),i&&(kt(this,e),si(this))}setValue(e){if(fu(this._$Ct))this._$Ct._$AI(e,this);else{const i=[...this._$Ct._$AH];i[this._$Ci]=e,this._$Ct._$AI(i,this,0)}}disconnected(){}reconnected(){}}const vu="button, a[href], input, select, textarea";function Cu(t){t.matches(vu)||(t.hasAttribute("tabindex")||t.setAttribute("tabindex","0"),t.hasAttribute("role")||t.setAttribute("role","button"))}class Au extends ku{constructor(e){if(super(e),this.handlers={},this.element=null,this.tracker=new eo({onAction:i=>{var n;(n=i==="tap"?this.handlers.tap:this.handlers.hold)==null||n()},hasHold:()=>this.handlers.hold!==void 0}),e.type!==Kt.ELEMENT)throw new Error("press() must be used in element position: <button ${press({...})}>")}render(e){return ve}update(e,[i]){return this.handlers=i,e.element!==this.element&&(this.element=e.element,this.element.setAttribute(Jr,""),Cu(this.element)),this.element.classList.toggle("hold",i.hold!==void 0),this.isConnected&&this.tracker.attach(this.element),ve}disconnected(){this.tracker.attach(null)}reconnected(){this.tracker.attach(this.element)}}const Z=bt(Au),Gi={name:"happy",seconds:13,stops:[[0,100],[6,100],[23.5,50],[33.5,50],[51,0],[59,0],[94,100],[100,100]],turns:[[25,-1],[30,1],[54,-1],[96,1]],turn:.35,step:.32},Zi={name:"busy",seconds:5,stops:[[0,100],[4,100],[46,0],[54,0],[96,100],[100,100]],turns:[[48,-1],[96.4,1]],turn:.2,step:.18},Mu=2,Fu=t=>`${Number(t.toFixed(2))}%`,Yi=(t,e)=>`@keyframes ${t} {
${e.map(([i,n])=>`  ${Fu(i)} { transform: ${n}; }`).join(`
`)}
}`;function Tu(t){return Yi(`boberopia-walk-${t.name}`,t.stops.map(([e,i])=>[e,`translateX(${i}%)`]))}function Eu(t){const e=t.turn/t.seconds*100,i=[[0,"scaleX(1)"]];let n=1;for(const[r,o]of t.turns)i.push([r,`scaleX(${n})`],[r+e,`scaleX(${o})`]),n=o;return i.push([100,`scaleX(${n})`]),Yi(`boberopia-face-${t.name}`,i)}function Mo(t,e){const i=t.step/t.seconds*100,n="translateY(0)",r=`translateY(-${Mu}px)`,o=[[0,n]];for(let s=1;s<t.stops.length;s++){const[a,c]=t.stops[s-1],[h,f]=t.stops[s];if(c===f)continue;const b=Math.floor((h-a)/i);o.push([a,n]);for(let w=1;w<b;w++){const g=e==="a"?w%2===1:w%2===0;o.push([a+w*i,g?r:n])}o.push([h,n])}return o.push([100,n]),Yi(`boberopia-feet-${e}-${t.name}`,o)}function Fo(t){return[Tu(t),Eu(t),Mo(t,"a"),Mo(t,"b")].join(`
`)}const Lu=M`
  /* Keep the perch still. The moving parts below belong to the drawing, so live
     measurements (the gauge needle and water level) keep their actual values. */
  .peek .creature.mood-happy,
  .peek:not(.walking)[data-creature='tockle'] .creature.mood-busy {
    animation: none;
  }

  .peek .mood-happy .blockle-brick {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: blockle-seat-brick 5.9s ease-out -2s infinite;
  }
  @keyframes blockle-seat-brick {
    0%,
    28%,
    70%,
    100% {
      transform: none;
    }
    42% {
      transform: translate(-2px, -10px) rotate(-17deg);
    }
    52% {
      transform: translateY(-9px) rotate(3deg);
    }
    58% {
      transform: scale(1.15, 0.78);
    }
    63% {
      transform: scale(0.97, 1.06);
    }
  }

  .peek .mood-happy .fryble-drawer {
    animation: fryble-open 5.3s ease-in-out -1s infinite;
  }
  .peek .mood-happy .fryble-fries {
    animation: fryble-peek 5.3s ease-out -1s infinite;
  }
  @keyframes fryble-open {
    0%,
    19%,
    76%,
    100% {
      transform: none;
    }
    32%,
    64% {
      transform: translateY(6px);
    }
  }
  @keyframes fryble-peek {
    0%,
    25%,
    70%,
    100% {
      opacity: 0;
      transform: translateY(9px);
    }
    39% {
      opacity: 1;
      transform: translateY(1px);
    }
    48%,
    60% {
      opacity: 1;
      transform: translateY(3px);
    }
  }

  .peek .mood-happy .dampling-sip {
    transform-box: fill-box;
    transform-origin: center;
    animation: dampling-sip 4.3s ease-in-out -1s infinite;
  }
  @keyframes dampling-sip {
    0%,
    16% {
      opacity: 0;
      transform: translate(-7px, 6px) scale(0.3);
    }
    31% {
      opacity: 1;
      transform: translate(0, -4px);
    }
    52% {
      opacity: 1;
      transform: translate(10px, -10px);
    }
    63%,
    100% {
      opacity: 0;
      transform: translate(30px, -4px) scale(0.25);
    }
  }

  .peek .mood-happy .breezle-seed {
    animation: breezle-loft 5.6s ease-in-out -1.6s infinite;
  }
  @keyframes breezle-loft {
    0%,
    10% {
      opacity: 0;
      transform: translate(13px, 54px) rotate(-25deg);
    }
    20% {
      opacity: 1;
      transform: translate(17px, 45px) rotate(-35deg);
    }
    40% {
      opacity: 1;
      transform: translate(22px, 18px) rotate(65deg);
    }
    59% {
      opacity: 1;
      transform: translate(58px, 8px) rotate(160deg);
    }
    78%,
    100% {
      opacity: 0;
      transform: translate(87px, 27px) rotate(295deg);
    }
  }

  .peek .mood-happy .hootle-firefly {
    animation: hootle-firefly 6.7s ease-in-out -1s infinite;
  }
  .peek .mood-happy .hootle-pupil {
    animation: hootle-follow 6.7s ease-in-out -1s infinite;
  }
  @keyframes hootle-firefly {
    0%,
    8% {
      opacity: 0;
      transform: translate(12px, 43px);
    }
    19% {
      opacity: 1;
      transform: translate(16px, 30px);
    }
    33% {
      opacity: 1;
      transform: translate(9px, 23px);
    }
    48% {
      opacity: 1;
      transform: translate(28px, 8px);
    }
    65% {
      opacity: 1;
      transform: translate(74px, 10px);
    }
    82%,
    100% {
      opacity: 0;
      transform: translate(87px, 28px);
    }
  }
  @keyframes hootle-follow {
    0%,
    10%,
    87%,
    100% {
      transform: none;
    }
    22%,
    36% {
      transform: translate(-3px, -1px);
    }
    50% {
      transform: translate(-1px, -3px);
    }
    67%,
    76% {
      transform: translate(3px, -2px);
    }
  }

  .peek .mood-happy .scuttlebot-brush {
    transform-box: fill-box;
    transform-origin: center;
    animation: scuttlebot-whisk 4.2s ease-in-out infinite;
  }
  .peek .mood-happy .scuttlebot-crumb {
    animation: scuttlebot-collect 4.2s ease-in infinite;
  }
  @keyframes scuttlebot-whisk {
    0%,
    22% {
      transform: rotate(0);
    }
    66%,
    100% {
      transform: rotate(2turn);
    }
  }
  @keyframes scuttlebot-collect {
    0%,
    12% {
      opacity: 0;
      transform: none;
    }
    23% {
      opacity: 1;
      transform: none;
    }
    40% {
      opacity: 1;
      transform: translate(4px, -4px);
    }
    51% {
      opacity: 1;
      transform: translate(10px, 0);
    }
    62%,
    100% {
      opacity: 0;
      transform: translate(20px, -5px);
    }
  }

  .peek .mood-happy .thermole-inspect {
    transform-origin: 67px 49px;
    animation: thermole-read 6.4s ease-in-out -2.4s infinite;
  }
  @keyframes thermole-read {
    0%,
    18%,
    82%,
    100% {
      transform: none;
    }
    36%,
    58% {
      transform: translate(-5px, -5px) rotate(-31deg);
    }
    66% {
      transform: translate(-4px, -3px) rotate(-19deg);
    }
  }

  .peek .mood-happy .peeplet-count {
    transform-origin: 67px 46px;
    animation: peeplet-tap 4.9s ease-in-out -0.6s infinite;
  }
  @keyframes peeplet-tap {
    0%,
    19%,
    72%,
    100% {
      transform: none;
    }
    32%,
    49% {
      transform: rotate(68deg);
    }
    40%,
    56% {
      transform: rotate(108deg);
    }
  }

  .peek .mood-happy .rackoon-trays > :nth-child(2) {
    animation: rackoon-eject 6.1s ease-in-out -2.1s infinite;
  }
  @keyframes rackoon-eject {
    0%,
    22%,
    79%,
    100% {
      transform: none;
    }
    32% {
      transform: translateX(4px);
    }
    49%,
    66% {
      transform: translateX(13px);
    }
  }

  .peek .mood-happy .wiffle-dish-left,
  .peek .mood-happy .wiffle-dish-right {
    transform-origin: 36px 28px;
    animation: wiffle-tune 5.1s ease-out -1.8s infinite;
  }
  .peek .mood-happy .wiffle-dish-right {
    transform-origin: 60px 28px;
    animation-delay: -0.8s;
    animation-direction: reverse;
  }
  @keyframes wiffle-tune {
    0%,
    13%,
    77%,
    100% {
      transform: none;
    }
    22%,
    37% {
      transform: rotate(34deg);
    }
    44%,
    59% {
      transform: rotate(18deg);
    }
  }

  .peek :is(.mood-happy, .mood-busy) .tockle-hammer {
    transform-origin: 48px 16px;
    animation: tockle-strike 2s ease-in-out infinite;
  }
  @keyframes tockle-strike {
    0%,
    23%,
    51%,
    79%,
    100% {
      transform: none;
    }
    16% {
      transform: rotate(-48deg);
    }
    70% {
      transform: rotate(48deg);
    }
  }

  .peek .mood-happy .quillow-autograph {
    animation: quillow-write 6.3s linear -1s infinite;
  }
  .peek .mood-happy .quillow-pen {
    animation: quillow-script 6.3s linear -1s infinite;
  }
  .peek .mood-happy .quillow-ink {
    transform-origin: 40px 56px;
    animation: quillow-stroke 6.3s linear -1s infinite;
  }
  @keyframes quillow-write {
    0%,
    9%,
    88%,
    100% {
      opacity: 0;
    }
    16%,
    78% {
      opacity: 1;
    }
  }
  @keyframes quillow-script {
    0%,
    18% {
      transform: none;
    }
    28% {
      transform: translate(3px, -4px);
    }
    35% {
      transform: translate(5px, 0);
    }
    45% {
      transform: translate(8px, -3px);
    }
    51% {
      transform: translate(10px, -1px);
    }
    64% {
      transform: translate(15px, -2px);
    }
    76%,
    100% {
      transform: translate(16px, -7px);
    }
  }
  @keyframes quillow-stroke {
    0%,
    18% {
      transform: scaleX(0);
    }
    64%,
    100% {
      transform: scaleX(1);
    }
  }

  .peek
    :is(.mood-happy, .mood-busy)
    :is(
      .blockle-body-sprout,
      .breezle-sprout,
      .rollipede-feelers,
      .peeplet-frond,
      .quillow-fan,
      .thermole-pom,
      .fryble-knob
    ) {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: boberopia-part-sway 4s ease-in-out infinite;
    animation-duration: var(--boberopia-gesture-period, 4s);
  }

  .peek .blockle-body-sprout {
    --boberopia-gesture-left: rotate(-15deg);
    --boberopia-gesture-right: rotate(12deg);
    --boberopia-gesture-period: 5.3s;
  }

  .peek .mood-happy .breezle-sprout {
    --boberopia-gesture-left: rotate(15deg);
    --boberopia-gesture-right: rotate(-9deg);
    --boberopia-gesture-period: 3.5s;
  }

  .peek .rollipede-feelers {
    --boberopia-gesture-left: rotate(-12deg) scaleY(0.88);
    --boberopia-gesture-right: rotate(9deg);
    --boberopia-gesture-period: 2.9s;
  }

  .peek .peeplet-frond {
    --boberopia-gesture-left: rotate(8deg) scaleY(0.9);
    --boberopia-gesture-right: rotate(-11deg);
    --boberopia-gesture-period: 4.7s;
  }

  .peek .quillow-fan {
    --boberopia-gesture-left: scaleX(0.89) rotate(-5deg);
    --boberopia-gesture-right: scaleX(1.05) rotate(3deg);
    --boberopia-gesture-period: 5.9s;
  }

  .peek .thermole-pom {
    --boberopia-gesture-left: translate(-2px, -1px);
    --boberopia-gesture-right: translate(2px, 0);
    --boberopia-gesture-period: 5.1s;
  }

  .peek .fryble-knob {
    transform-origin: center;
    --boberopia-gesture-left: rotate(24deg);
    --boberopia-gesture-right: rotate(11deg);
    --boberopia-gesture-period: 4.3s;
  }

  .peek :is(.mood-happy, .mood-busy) .dampling-cloud {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: dampling-cloud-puff 3.9s ease-in-out infinite;
  }

  .peek .mood-busy .scuttlebot-brush {
    transform-box: fill-box;
    transform-origin: center;
    animation: boberopia-tool-turn 690ms linear infinite;
  }

  .peek .mood-busy .scuttlebot-brush + .scuttlebot-brush {
    animation-direction: reverse;
  }

  .peek :is(.mood-happy, .mood-busy) .glowmoth-body-wings {
    transform-box: fill-box;
    transform-origin: center;
    animation: glowmoth-wingbeat 3.8s ease-in-out infinite;
  }

  .peek :is(.mood-happy, .mood-busy) .glowmoth-body-aura {
    animation: glowmoth-body-glow 3.8s ease-in-out infinite;
  }

  .peek .mood-busy .tockle-key {
    transform-box: fill-box;
    transform-origin: left center;
    animation: tockle-wind 1s linear infinite;
    animation-timing-function: steps(2, end);
  }

  .peek :is(.mood-happy, .mood-busy) .rebootle-shell-arrow {
    transform-box: view-box;
    transform-origin: 48px 49px;
    animation: rebootle-ready 4.6s ease-in-out infinite;
  }

  @keyframes boberopia-part-sway {
    0%,
    62%,
    100% {
      transform: none;
    }
    74% {
      transform: var(--boberopia-gesture-left, rotate(-8deg));
    }
    87% {
      transform: var(--boberopia-gesture-right, rotate(6deg));
    }
  }

  @keyframes dampling-cloud-puff {
    0%,
    58%,
    100% {
      transform: none;
    }
    76% {
      transform: scale(1.09, 1.15);
    }
    88% {
      transform: scale(1.02, 0.96);
    }
  }

  @keyframes boberopia-tool-turn {
    to {
      transform: rotate(1turn);
    }
  }

  @keyframes glowmoth-wingbeat {
    0%,
    56%,
    100% {
      transform: scaleX(1);
    }
    62%,
    76% {
      transform: scaleX(0.7);
    }
    69%,
    83% {
      transform: scaleX(1.025);
    }
  }

  @keyframes glowmoth-body-glow {
    0%,
    56%,
    100% {
      opacity: 0.64;
    }
    75% {
      opacity: 1;
    }
  }

  @keyframes tockle-wind {
    0%,
    100% {
      transform: scaleY(1);
    }
    50% {
      transform: scaleY(0.42);
    }
  }

  .peek .mood-happy .rebootle-tuck {
    transform-origin: 48px 39px;
    animation: rebootle-tuck 4.6s ease-in-out infinite;
  }
  @keyframes rebootle-tuck {
    0%,
    45%,
    96%,
    100% {
      transform: none;
    }
    64%,
    82% {
      transform: translateY(6px) scale(0.84, 0.66);
    }
    90% {
      transform: translateY(-2px);
    }
  }

  .peek:not(.walking)[data-creature='glowmoth'] .mood-happy {
    animation: glowmoth-flight 6.8s ease-in-out -1s infinite;
  }
  @keyframes glowmoth-flight {
    0%,
    12%,
    83%,
    100% {
      transform: none;
    }
    27% {
      transform: translate(-6px, -4px) rotate(-8deg);
    }
    46% {
      transform: translate(-19px, 0) rotate(-12deg);
    }
    63% {
      transform: translate(-10px, -5px) rotate(9deg);
    }
  }

  @keyframes rebootle-ready {
    0%,
    66% {
      transform: rotate(0);
    }
    88%,
    100% {
      transform: rotate(360deg);
    }
  }
`,ye=M`7.2s`;function To(t){const e=C(t);return M`
    .peek[data-reaction=${e}] .treekachu-canopy {
      animation: treekachu-charge-${e} 1050ms ease-in-out;
    }
    .peek[data-reaction=${e}] :is(.treekachu-halo, .treekachu-sparks) {
      animation: treekachu-release-${e} 1050ms ease-out;
    }
    .peek[data-reaction=${e}] .treekachu-star {
      animation: treekachu-star-${e} 1050ms ease-out;
    }
    .peek[data-reaction=${e}] .plugsy-body {
      animation: plugsy-lean-${e} 1050ms ease-in-out;
    }
    .peek[data-reaction=${e}] .plugsy-cord {
      animation: plugsy-tail-${e} 1050ms ease-in-out;
    }
    .peek[data-reaction=${e}] .plugsy-heart {
      animation: plugsy-heart-${e} 1050ms ease-out;
    }
    .peek[data-reaction=${e}] .plugsy-face {
      animation: electric-face-${e} 1050ms ease-in-out;
    }
    .peek[data-reaction=${e}] .plugsy-grin {
      animation: electric-grin-${e} 1050ms ease-in-out;
    }

    /* The one-shot wins during activation, then the running idle track is visible again. */
    .peek[data-reaction=${e}] .treekachu-bulb-lit {
      animation:
        treekachu-light-up ${ye} ease-out infinite backwards,
        treekachu-all-on-${e} 1050ms ease-out;
      animation-delay: var(--boberopia-lamp-delay, 0s), 0s;
    }
    .peek[data-reaction=${e}] .treekachu-star-lit {
      animation:
        treekachu-final-light ${ye} ease-out infinite,
        treekachu-all-on-${e} 1050ms ease-out;
    }
    .peek[data-reaction=${e}] .treekachu-canopy .treekachu-face {
      animation:
        treekachu-resting-face ${ye} linear infinite,
        electric-face-${e} 1050ms ease-in-out;
    }
    .peek[data-reaction=${e}] .treekachu-canopy .treekachu-grin {
      animation:
        treekachu-pleased ${ye} linear infinite,
        electric-grin-${e} 1050ms ease-in-out;
    }

    @keyframes treekachu-all-on-${e} {
      12%,
      78% {
        opacity: 1;
      }
    }

    @keyframes treekachu-charge-${e} {
      0%,
      100% {
        transform: none;
      }
      24% {
        transform: rotate(-6deg) scale(1.09, 0.88);
      }
      47% {
        transform: rotate(4deg) scale(0.98, 1.03);
      }
      71% {
        transform: rotate(-2deg);
      }
    }

    @keyframes treekachu-release-${e} {
      0%,
      26%,
      100% {
        opacity: 0;
        transform: scale(0.74);
      }
      40% {
        opacity: 0.9;
        transform: scale(1.18);
      }
      66% {
        opacity: 0.42;
        transform: scale(1.3);
      }
    }

    @keyframes treekachu-star-${e} {
      0%,
      100% {
        transform: none;
      }
      24% {
        transform: scale(0.9) rotate(-8deg);
      }
      44% {
        transform: scale(1.2) rotate(8deg);
      }
      73% {
        transform: scale(1.04);
      }
    }

    @keyframes plugsy-lean-${e} {
      0%,
      100% {
        transform: none;
      }
      20% {
        transform: rotate(-9deg) scale(1.07, 0.93);
      }
      43% {
        transform: rotate(11deg) scale(0.98, 1.04);
      }
      65% {
        transform: rotate(-4deg);
      }
      83% {
        transform: rotate(2deg);
      }
    }

    @keyframes plugsy-tail-${e} {
      0%,
      100% {
        transform: none;
      }
      21% {
        transform: rotate(12deg) scaleX(0.78);
      }
      44% {
        transform: rotate(-18deg) scaleX(1.12);
      }
      64% {
        transform: rotate(8deg) scaleX(0.93);
      }
      82% {
        transform: rotate(-3deg);
      }
    }

    @keyframes plugsy-heart-${e} {
      0%,
      27% {
        opacity: 0;
        transform: translate(-6px, 3px) scale(0.35);
      }
      46% {
        opacity: 1;
        transform: translate(-2px, -2px) scale(1);
      }
      73% {
        opacity: 0.9;
        transform: translate(1px, -5px) scale(1.04);
      }
      100% {
        opacity: 0;
        transform: translate(3px, -9px) scale(0.78);
      }
    }

    @keyframes electric-face-${e} {
      0%,
      28%,
      86%,
      100% {
        opacity: 1;
      }
      35%,
      76% {
        opacity: 0;
      }
    }

    @keyframes electric-grin-${e} {
      0%,
      28%,
      86%,
      100% {
        opacity: 0;
      }
      35%,
      76% {
        opacity: 1;
      }
    }
  `}const zu=M`
  .peek:is([data-creature='plugsy'], [data-creature='treekachu'])
    .creature:is(.mood-happy, .mood-busy) {
    animation: none;
  }

  .peek .treekachu-canopy,
  .peek .plugsy-body {
    transform-box: fill-box;
    transform-origin: center bottom;
  }

  .peek :is(.treekachu-star, .treekachu-sparks, .treekachu-halo, .plugsy-heart) {
    transform-box: fill-box;
    transform-origin: center;
  }

  .peek .plugsy-cord {
    transform-box: fill-box;
    transform-origin: left center;
  }

  .peek .treekachu-sparks {
    opacity: 0;
  }

  /* One clock for the cheek spark, the three bulbs, the late star and the grin. */
  .peek .treekachu-cheek-spark {
    animation: treekachu-flying-spark ${ye} ease-in infinite;
  }
  .peek .treekachu-bulb-lit {
    animation: treekachu-light-up ${ye} ease-out infinite;
    animation-delay: var(--boberopia-lamp-delay, 0s);
    animation-fill-mode: backwards;
  }
  .peek .treekachu-bulb + .treekachu-bulb {
    --boberopia-lamp-delay: 0.48s;
  }
  .peek .treekachu-bulb + .treekachu-bulb + .treekachu-bulb {
    --boberopia-lamp-delay: 0.96s;
  }
  .peek .treekachu-nightlight {
    animation: treekachu-nightlight 2.4s ease-in-out infinite;
  }
  .peek .treekachu-star-lit,
  .peek .treekachu-star-rays {
    animation: treekachu-final-light ${ye} ease-out infinite;
  }
  .peek .treekachu-canopy[data-treekachu-awake] .creature-eyes > circle {
    animation: treekachu-look-up ${ye} ease-in-out infinite;
  }
  .peek .treekachu-canopy[data-treekachu-awake] .treekachu-face {
    animation: treekachu-resting-face ${ye} linear infinite;
  }
  .peek .treekachu-canopy[data-treekachu-awake] .treekachu-grin {
    animation: treekachu-pleased ${ye} linear infinite;
  }
  .peek :is(.mood-happy, .mood-busy) .treekachu-idle-trunk {
    transform-box: view-box;
    transform-origin: 48px 59px;
    animation: treekachu-branch-shake ${ye} ease-in-out infinite;
  }

  @keyframes treekachu-flying-spark {
    0%,
    8% {
      opacity: 0;
      transform: none;
    }
    12% {
      opacity: 1;
      transform: translate(-2px, -1.8px);
    }
    17% {
      opacity: 1;
      transform: translate(-4px, 1px);
    }
    21% {
      opacity: 1;
      transform: translate(-1px, 5px);
    }
    23%,
    100% {
      opacity: 0;
      transform: translate(-1px, 6px);
    }
  }
  @keyframes treekachu-light-up {
    0%,
    19%,
    85%,
    100% {
      opacity: 0;
    }
    22%,
    76% {
      opacity: 1;
    }
  }
  @keyframes treekachu-look-up {
    0%,
    38%,
    69%,
    100% {
      transform: none;
    }
    43%,
    65% {
      transform: translate(0.3px, -2.35px);
    }
  }
  @keyframes treekachu-branch-shake {
    0%,
    49%,
    66%,
    100% {
      transform: none;
    }
    52% {
      transform: skewX(10deg) scale(1.05, 0.94);
    }
    55% {
      transform: skewX(-11deg);
    }
    59% {
      transform: skewX(6deg);
    }
    62% {
      transform: skewX(-2deg);
    }
  }
  @keyframes treekachu-final-light {
    0%,
    57%,
    92%,
    100% {
      opacity: 0;
    }
    61%,
    83% {
      opacity: 1;
    }
  }
  @keyframes treekachu-pleased {
    0%,
    61%,
    89%,
    100% {
      opacity: 0;
    }
    64%,
    85% {
      opacity: 1;
    }
  }
  @keyframes treekachu-resting-face {
    0%,
    61%,
    89%,
    100% {
      opacity: 1;
    }
    64%,
    85% {
      opacity: 0;
    }
  }
  @keyframes treekachu-nightlight {
    0%,
    100% {
      opacity: 0.16;
    }
    50% {
      opacity: 0.86;
    }
  }

  .peek :is(.mood-happy, .mood-busy) .plugsy-idle-body {
    transform-box: view-box;
    transform-origin: 48px 59px;
    animation: plugsy-idle-lean 4.8s ease-in-out infinite;
  }

  .peek .plugsy-idle-static {
    animation: plugsy-idle-fizz 4.8s ease-out infinite;
  }

  .peek :is(.mood-happy, .mood-busy) .plugsy-idle-cord {
    transform-box: view-box;
    transform-origin: 67px 52px;
    animation: plugsy-tail-idle 4.8s ease-in-out infinite;
  }

  .peek .plugsy-prong-arc {
    animation: plugsy-idle-fizz 4.8s ease-out infinite;
  }
  @keyframes plugsy-idle-lean {
    0%,
    24%,
    62%,
    100% {
      transform: none;
    }
    34% {
      transform: scale(1.09, 0.88);
    }
    42% {
      transform: scale(0.94, 1.08);
    }
    49% {
      transform: scale(1.035, 0.96);
    }
  }

  @keyframes plugsy-idle-fizz {
    0%,
    35%,
    60%,
    100% {
      opacity: 0;
    }
    42% {
      opacity: 0.88;
    }
    49% {
      opacity: 0.28;
    }
    53% {
      opacity: 0.76;
    }
  }

  @keyframes plugsy-tail-idle {
    0%,
    14%,
    72%,
    100% {
      transform: none;
    }
    31%,
    37% {
      transform: rotate(16deg) scaleX(0.56);
    }
    44% {
      transform: rotate(-32deg) scaleX(1.07);
    }
    54% {
      transform: rotate(-17deg) scaleX(0.94);
    }
  }

  ${To("a")}
  ${To("b")}
`;function Su(t){const e=pl[t.tag];return m`<div class="identity">
      <span class="dex">#${String(t.dexNo).padStart(3,"0")}</span>
      <span class="name">${t.name}</span>
      <span class="type-chip" style=${H({background:e.bg,color:e.text})}
        >${t.tag}</span
      >
      ${t.blurb?m`<span class="creature-blurb">${t.blurb}</span>`:d}
    </div>
    ${t.subtitle?m`<div class="subtitle">${t.subtitle}</div>`:d}`}function ai(t){const e=t.pct===null||Number.isNaN(t.pct)?null:Math.min(100,Math.max(0,t.pct));return m`<div class="energy-row">
    ${t.label?m`<span class="energy-label">${t.label}</span>`:d}
    <div
      class="energy"
      role="progressbar"
      aria-label=${t.label||d}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${e??d}
      aria-valuetext=${t.valueText||d}
    >
      <div
        class="fill"
        style=${H({width:`${e??0}%`,background:pr[t.level]})}
      ></div>
    </div>
    ${t.valueText?m`<span class="energy-value">${t.valueText}</span>`:d}
  </div>`}function Nu(t){const e=m`<div class="bubble" ?hidden=${!t}>${t??""}</div>`;return m`<div class="bubble-status" role="status">${e}</div>`}const Ou=t=>C(x(t)),Eo=54,vt=96,Du=vt*3/4,ju={happy:Gi,busy:Zi};function Lo(t){const e=i=>C(`boberopia-${i}-${t.name} ${t.seconds}s ease-in-out infinite`);return M`
    .peek.walk-${C(t.name)} .peek-walker {
      animation: ${e("walk")};
    }
    .peek.walk-${C(t.name)} .peek-facing {
      animation: ${e("face")};
    }
    .peek.walk-${C(t.name)} .creature-foot-a {
      animation: ${e("feet-a")};
    }
    .peek.walk-${C(t.name)} .creature-foot-b {
      animation: ${e("feet-b")};
    }
  `}const zo=t=>t==="happy"||t==="busy";class Iu extends gt{constructor(){super(...arguments),this.variant="b",this.visible=!1}render(e,i,n,r){const o=this.previous;this.previous={id:e,mood:i,active:n,cue:r};const s=r!==void 0&&(o==null?void 0:o.cue)!==r;return(o==null?void 0:o.id)!==e||!zo(i)&&!(i==="worried"&&r!==void 0)?this.visible=!1:(s||n!=null&&n.some(a=>{var c;return!((c=o.active)!=null&&c.includes(a))})||zo(i)&&n===void 0&&o.mood!==i)&&(this.variant=this.variant==="a"?"b":"a",this.visible=!0),this.visible?this.variant:d}}const Bu=bt(Iu),So=t=>{const e=C(`boberopia-react-${t}`);return M`
    .peek[data-reaction=${C(t)}] .react-part {
      animation: ${e} 480ms ease-out;
    }
    @keyframes ${e} {
      0%,
      100% {
        transform: none;
      }
      35% {
        transform: var(--boberopia-react-transform, none);
      }
      70% {
        transform: var(--boberopia-react-settle, none);
        opacity: var(--boberopia-react-opacity, 1);
      }
    }
  `},ue=M`
  /* The resident peeks over the card's top edge; its highest point (the sleepy "z")
     stays inside the host box, even with the 2px idle bob. */
  :host {
    padding-top: ${Eo}px;
  }
  /*
   * The peek is a track across the card's top. The walker box is the track minus the
   * creature, so translateX(100%) of its own width is the whole travel: 100% parks the
   * resident at the right end (where it rests when it does not walk, and under reduced
   * motion), 0% is the left end.
   */
  .peek {
    position: absolute;
    top: -${Eo}px;
    left: 16px;
    right: 16px;
    height: ${Du}px;
    z-index: 2;
    pointer-events: none;
    /* The walker box spills right while parked (translateX(100%)); clip it sideways only,
       so the z's, the bob and the bubble still rise above the card. */
    overflow-x: clip;
  }
  .peek-walker {
    width: calc(100% - ${vt}px);
    height: 100%;
    transform: translateX(100%);
  }
  .peek-facing {
    width: ${vt}px;
  }
  .peek .creature {
    display: block;
    pointer-events: none;
  }
  .peek .creature-foot-a,
  .peek .creature-foot-b,
  .peek .creature-eyes {
    transform-box: fill-box;
    transform-origin: center;
  }
  .peek .creature.mood-asleep {
    transform-origin: 50% 82%;
  }
  /*
   * The one speech bubble sits on the card's top edge, left of the resident's face. The
   * status region inside is the bubble row (bubbleStyles); this box only places it.
   */
  .peek-bubble {
    position: absolute;
    right: ${vt+16+2}px;
    bottom: calc(100% - 14px);
    left: 8px;
    display: block;
    z-index: 2;
    pointer-events: none;
  }
  .peek-bubble .bubble {
    max-width: 100%;
    padding: 6px 10px;
    font-size: 13px;
    line-height: 1.3;
    transform-origin: right bottom;
    box-shadow: 0 3px 0 ${Ou("outline")};
  }
  .peek-bubble .bubble::before {
    left: auto;
    right: -11px;
    top: auto;
    bottom: 9px;
    transform: rotate(-135deg);
  }

  /*
   * The resident walks only when motion is welcome: slowly when happy, briskly when busy,
   * stepping its feet and blinking now and then. Asleep it breathes where it is parked.
   */
  @media (prefers-reduced-motion: no-preference) {
    ${Lo(Gi)}
    ${Lo(Zi)}
    .peek .hootle-reaction {
      transform-box: fill-box;
      transform-origin: center bottom;
      --boberopia-react-transform: rotate(-12deg);
      --boberopia-react-settle: rotate(5deg);
    }
    .peek .fryble-steam {
      animation: fryble-puff 1.65s ease-out infinite;
    }
    @keyframes fryble-puff {
      0% {
        opacity: 0.25;
        transform: translateY(3px);
      }
      34% {
        opacity: 1;
      }
      76%,
      100% {
        opacity: 0;
        transform: translateY(-3px);
      }
    }
    .peek .scuttlebot-dust > circle {
      animation: scuttlebot-sweep 950ms ease-out infinite;
    }
    .peek .scuttlebot-dust > circle:nth-child(2) {
      animation-delay: -220ms;
    }
    .peek .scuttlebot-dust > circle:nth-child(3) {
      animation-delay: -520ms;
    }
    .peek .dampling-drops > g {
      animation: dampling-drip 1.35s ease-in infinite;
    }
    .peek .dampling-drops > g:nth-child(2) {
      animation-delay: -450ms;
    }
    .peek .dampling-drops > g:nth-child(3) {
      animation-delay: -900ms;
    }
    .peek .wiffle-signal > path {
      animation: wiffle-wave 1.85s ease-out infinite;
    }
    .peek .wiffle-signal > path:nth-child(2) {
      animation-delay: 200ms;
    }
    .peek .peeplet-needle {
      transition: transform 230ms ease-out;
    }
    @keyframes scuttlebot-sweep {
      0% {
        opacity: 0.8;
        transform: translate(3px, 2px);
      }
      75%,
      100% {
        opacity: 0;
        transform: translate(-6px, -4px);
      }
    }
    @keyframes dampling-drip {
      0% {
        opacity: 0;
        transform: translateY(-5px);
      }
      25% {
        opacity: 1;
      }
      70%,
      100% {
        opacity: 0;
        transform: translateY(9px);
      }
    }
    @keyframes wiffle-wave {
      0%,
      100% {
        opacity: 0.2;
        transform: translateY(1px);
      }
      24% {
        opacity: 1;
      }
      64% {
        opacity: 0.42;
        transform: translateY(-2px);
      }
    }
    ${So("a")}
    ${So("b")}
    .peek .creature.idle:not(.mood-worried) .creature-eyes,
    .peek.walking .creature-eyes {
      animation: boberopia-blink 4.6s ease-in-out infinite;
    }
    .peek .creature.mood-asleep {
      animation: boberopia-breathe 4s ease-in-out infinite;
    }
    .peek .creature.mood-busy {
      animation: boberopia-work 850ms ease-in-out infinite;
    }
    .peek .creature.mood-worried {
      animation: boberopia-tremble 3.4s ease-in-out infinite;
    }
    .peek .creature.mood-offline {
      animation: boberopia-fade 4.8s ease-in-out infinite;
    }
    .peek .mood-asleep .creature-zee {
      animation: boberopia-sleep-zee 2.4s ease-out infinite;
    }
    .peek .mood-asleep .creature-zee + .creature-zee {
      animation-delay: -1.2s;
    }
    .peek .quillow-quill {
      --boberopia-react-transform: translate(-8px, -2px) rotate(-7deg);
      --boberopia-react-settle: translate(-3px, 1px);
      --boberopia-react-opacity: 1;
      transform-box: fill-box;
      transform-origin: center bottom;
    }
    .peek .thermole-probe {
      --boberopia-react-transform: translateY(-4px) rotate(-10deg);
      --boberopia-react-settle: translateY(-1px);
      transform-box: fill-box;
      transform-origin: left bottom;
    }
    .peek .thermole-heat {
      animation: thermole-rise 1.8s ease-out infinite;
    }
    .peek :is(.mood-happy, .mood-busy) .rackoon-tail {
      transform-box: view-box;
      transform-origin: 64px 56px;
      animation: rackoon-wag 2.8s ease-in-out infinite;
    }
    .peek :is(.mood-happy, .mood-busy) .rackoon-led {
      animation: rackoon-probe 1.8s ease-in-out infinite;
    }
    .peek :is(.mood-happy, .mood-busy) .rackoon-bay:nth-child(2) .rackoon-led {
      animation-delay: -600ms;
    }
    .peek :is(.mood-happy, .mood-busy) .rackoon-bay:nth-child(3) .rackoon-led {
      animation-delay: -1.2s;
    }
    .peek .mood-busy .tockle-bell {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: tockle-tick 1s ease-in-out infinite;
    }
    .peek .mood-busy .tockle-bell + .tockle-bell {
      animation-delay: -500ms;
    }
    @keyframes boberopia-work {
      0%,
      100% {
        transform: translateY(0);
      }
      46% {
        transform: translateY(-3px);
      }
    }
    @keyframes boberopia-tremble {
      0%,
      72%,
      92%,
      100% {
        transform: translateX(0);
      }
      77%,
      86% {
        transform: translateX(-1.5px);
      }
      81% {
        transform: translateX(1.5px);
      }
    }
    @keyframes boberopia-fade {
      0%,
      54%,
      100% {
        opacity: 1;
      }
      75% {
        opacity: 0.72;
      }
    }
    @keyframes boberopia-sleep-zee {
      0% {
        opacity: 0;
        transform: translateY(4px) scale(0.82);
      }
      32% {
        opacity: 1;
      }
      86%,
      100% {
        opacity: 0;
        transform: translateY(-4px) scale(1.08);
      }
    }
    .peek .creature-zee {
      transform-box: fill-box;
      transform-origin: center bottom;
    }
    @keyframes thermole-rise {
      0% {
        opacity: 0.3;
        transform: translateY(3px);
      }
      35% {
        opacity: 0.95;
      }
      88%,
      100% {
        opacity: 0;
        transform: translateY(-4px);
      }
    }
    @keyframes rackoon-wag {
      0%,
      68%,
      100% {
        transform: rotate(0);
      }
      78% {
        transform: rotate(-12deg);
      }
      88% {
        transform: rotate(8deg);
      }
    }
    @keyframes rackoon-probe {
      0%,
      56%,
      100% {
        opacity: 0.65;
      }
      32% {
        opacity: 1;
      }
    }
    @keyframes tockle-tick {
      0%,
      42%,
      100% {
        transform: rotate(0);
      }
      15% {
        transform: rotate(-14deg);
      }
      28% {
        transform: rotate(8deg);
      }
    }

    .peek .mood-happy .hootle-tilt,
    .peek .mood-busy .hootle-tilt {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: hootle-look 7s ease-in-out infinite;
    }
    @keyframes hootle-look {
      0%,
      72%,
      100% {
        transform: rotate(0);
      }
      80%,
      89% {
        transform: rotate(9deg);
      }
    }
    ${Lu}
    ${zu}
    ${C(Fo(Gi))}
    ${C(Fo(Zi))}
    @keyframes boberopia-blink {
      0%,
      94% {
        transform: scaleY(1);
      }
      95.3% {
        transform: scaleY(0.1);
      }
      96.6%,
      100% {
        transform: scaleY(1);
      }
    }
    @keyframes boberopia-breathe {
      0%,
      100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.03);
      }
    }
  }
`;function he(t,e,i){const n=i.walk?ju[e]:void 0,r=Ip(t,e,{size:vt,pose:i.pose,idle:!0,label:i.label??t.name});return m`<div
      class="peek${n?` walking walk-${n.name}`:""}"
      data-creature=${t.id}
      data-reaction=${Bu(t.id,e,i.active,i.cue)}
    >
      <div class="peek-walker">
        <div class="peek-facing">${r}</div>
      </div>
    </div>
    <div class="peek-bubble">${Nu(i.bubble)}</div>
    ${Su({...t,subtitle:i.subtitle})}`}const me=t=>t.charAt(0).toUpperCase()+t.slice(1),He=t=>me(t.replace(/_/g," ").trim()),Vi=(t,e)=>`${t} ${e}${t===1?"":"s"}`,we=t=>C(x(t)),qu="Cam",Pu="I can't see anything",Wi=12,Hu=52,Uu=[{key:"left",icon:"\u25C0",title:"Pan left"},{key:"up",icon:"\u25B2",title:"Tilt up"},{key:"down",icon:"\u25BC",title:"Tilt down"},{key:"right",icon:"\u25B6",title:"Pan right"}];function Qu(t){const e=t.live?"happy":t.state==="off"?"asleep":"offline";return{mood:e,status:t.live?"Live":e==="asleep"?"Off":"Offline",stateText:me(t.state),bubble:t.state==="unavailable"?`${t.name}: ${Pu}`:null}}const Ri=class Aa extends _p{connectedCallback(){super.connectedCallback(),N()}cardClass(){return"camera"}renderHud(e,i){const n=this.config.label||qu;return m`<div class="hud ${e.live?"live":"down"}">
      <div class="pills">
        <span class="pill status"
          ><span class="dot" aria-hidden="true"></span
          ><span class="status-text" title=${`${i.status} \xB7 ${n}`}
            >${i.status}<span class="label"> · ${n}</span></span
          ></span
        >
        <span class="pill clock">${Ui(this.hass,new Date,!0)}</span>
      </div>
      ${e.live?d:m`<div class="nosig ${i.mood}">
              <span class="nosig-title"
                >${i.mood==="asleep"?"Hootle is napping":"No picture"}</span
              >
              <span class="nosig-state">${i.stateText}</span>
            </div>`}
    </div>`}renderPtz(){return this.config.ptz?m`<div class="ptz">
      ${Uu.map(({key:e,icon:i,title:n})=>{const r=this.ptzButton(e);return r?m`<button
          class="brick-btn neutral"
          title=${n}
          aria-label=${n}
          ?disabled=${r.disabled}
          ${Z({tap:()=>this.pressPtz(r.id)})}
        >
          <span class="glyph" aria-hidden="true">${i}</span>
        </button>`:m`<span></span>`})}
    </div>`:d}renderBody(){const e=this.model(),i=Qu(e),n=X({cardType:Aa.cardType,domain:"camera",entityId:this.config.entity});return m`${he(n,i.mood,{walk:!1,bubble:i.bubble})}
      <div class="frame">
        <div class="screen">
          <div class="cam" data-bober-own-action>
            ${this.inner??m`<div class="placeholder"></div>`}
          </div>
          ${this.renderHud(e,i)}
        </div>
      </div>
      <div class="caption">
        <span class="cam-name" title=${e.name}>${e.name}</span
        ><span class="cam-state">${i.stateText}</span>
      </div>
      ${this.renderPtz()}`}};Ri.cardType="boberopia-camera",Ri.styles=[P,ge,de,pe,ue,M`
      ha-card.camera {
        padding: ${Wi}px;
      }
      .camera .identity {
        margin-block-end: 16px;
      }
      /* Hootle stays parked on the right, feet on the frame's top edge. */
      .camera .peek {
        top: -${Hu}px;
        left: ${Wi}px;
        right: ${Wi+6}px;
      }

      /* The brick frame: warm wood with mortar lines, the outline and a brick shadow. */
      .frame {
        position: relative;
        padding: 7px;
        border: 3px solid ${we("outline")};
        border-radius: 12px;
        box-shadow: 0 4px 0 ${we("outline")};
        background-color: ${we("wood")};
        background-image:
          linear-gradient(rgba(90, 70, 54, 0.22) 2px, transparent 2px),
          linear-gradient(90deg, rgba(90, 70, 54, 0.22) 2px, transparent 2px);
        background-size: 26px 13px;
        background-position: -1px -1px;
      }
      .screen {
        position: relative;
        container-type: inline-size;
        overflow: hidden;
        border: 3px solid ${we("outline")};
        border-radius: 7px;
        background: #2b2333;
        /* Its own layer: the stream repaints without touching the card around it. */
        isolation: isolate;
      }
      /* The picture-entity card's own ha-card, flattened through the variables it reads. */
      .cam {
        --ha-card-border-width: 0;
        --ha-card-border-radius: 0;
        --ha-card-box-shadow: none;
        --ha-card-background: #2b2333;
        min-width: 0;
      }
      .placeholder {
        aspect-ratio: 16 / 9;
        background: linear-gradient(160deg, #3d3350, #241d2c);
      }

      /* Pills on the screen: whether it is live, the label, the clock. */
      .hud {
        position: absolute;
        inset: 0;
        z-index: 3;
        pointer-events: none;
      }
      /* The pills share the top row; the status pill gives way first. */
      .pills {
        position: absolute;
        top: 8px;
        left: 8px;
        right: 8px;
        display: flex;
        justify-content: space-between;
        gap: 6px;
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-width: 0;
        padding: 1px 8px;
        font-size: 12px;
        font-weight: 600;
        line-height: 18px;
        white-space: nowrap;
        color: ${we("ink")};
        background: ${we("cream")};
        border: 2px solid ${we("outline")};
        border-radius: 999px;
      }
      .status {
        flex: 0 1 auto;
        overflow: hidden;
      }
      .status-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .clock {
        flex: none;
        font-variant-numeric: tabular-nums;
      }
      /* A small screen keeps the status word and the clock; a tiny one (two cameras side
         by side on a phone) keeps the dot and the clock. */
      @container (max-width: 199px) {
        .label {
          display: none;
        }
      }
      @container (max-width: 159px) {
        .status-text {
          display: none;
        }
        .status {
          padding-inline: 6px;
        }
      }
      .dot {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: ${we("alert")};
        box-shadow: 0 0 0 1.5px ${we("outline")};
      }
      .down .dot {
        background: ${we("beige")};
      }

      /* No picture: a quiet night panel with what the camera says. */
      .nosig {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 0 12px;
        text-align: center;
        color: #f3ecff;
        background:
          radial-gradient(circle at 22% 30%, rgba(255, 255, 255, 0.5) 0 1px, transparent 1.5px),
          radial-gradient(circle at 74% 22%, rgba(255, 255, 255, 0.4) 0 1px, transparent 1.5px),
          radial-gradient(circle at 62% 72%, rgba(255, 255, 255, 0.35) 0 1px, transparent 1.5px),
          linear-gradient(160deg, #3d3350, #241d2c);
      }
      .nosig.offline {
        filter: grayscale(1);
      }
      .nosig-title {
        font-size: 16px;
        font-weight: 700;
      }
      .nosig-state {
        font-size: 13px;
        opacity: 0.8;
      }

      /* Under the frame: the camera name and its state. */
      .caption {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin-top: 12px;
        padding: 0 2px;
      }
      .cam-name {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 16px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cam-state {
        flex: none;
        font-size: 13px;
        font-weight: 600;
        color: ${we("muted")};
      }

      .ptz {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
        margin-top: 10px;
        padding-bottom: 4px;
      }
      .ptz .brick-btn {
        min-width: 0;
        padding-inline: 4px;
      }
      .glyph {
        font-size: 14px;
        line-height: 1;
      }

      /* The rec dot glows softly while live, only when motion is welcome. */
      @media (prefers-reduced-motion: no-preference) {
        .live .dot {
          animation: boberopia-rec 2.4s ease-in-out infinite;
        }
        @keyframes boberopia-rec {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.35;
          }
        }
      }
    `];let No=Ri;q({type:No.cardType,name:"Boberopia Camera",description:"A live camera in a brick frame, with Hootle perched on top keeping watch"},No,S);const Gu=["g","c","a","r","d","w","alarm","blink","ell","t-xs","t-s","t-m","t-l","t-xl","t-row","t-line","t-gap","t-track"],Zu=32,Oo="Text or a template. Markup: span, b, i, div, br, small with the classes g c a r d w alarm blink ell t-xs t-s t-m t-l t-xl t-row t-line t-gap t-track.",Yu=new Set(Gu),Do="http://www.w3.org/1999/xhtml",Vu=new Map([["span",(t,e)=>m`<span class=${t}>${e}</span>`],["b",(t,e)=>m`<b class=${t}>${e}</b>`],["i",(t,e)=>m`<i class=${t}>${e}</i>`],["div",(t,e)=>m`<div class=${t}>${e}</div>`],["small",(t,e)=>m`<small class=${t}>${e}</small>`],["br",t=>m`<br class=${t} />`]]),Wu=new Set(["script","style","template","noscript"]);function Ru(t){const e=(t.getAttribute("class")??"").split(/[\t\n\f\r ]+/).filter(i=>Yu.has(i));return e.length?[...new Set(e)].join(" "):d}function Ku(t){let e="";const i=[t];for(let n=i.pop();n;n=i.pop())if(n.nodeType===Node.TEXT_NODE)e+=n.nodeValue??"";else if(n.nodeType===Node.ELEMENT_NODE&&!Xu(n)){const r=n.childNodes;for(let o=r.length-1;o>=0;o--)i.push(r[o])}return e}function Xu(t){return t.localName==="script"||t.localName==="style"?!0:t.namespaceURI===Do&&Wu.has(t.localName)}function jo(t,e){const i=[];return t.childNodes.forEach(n=>{const r=Ju(n,e);r!==""&&i.push(r)}),i}function Ju(t,e){if(t.nodeType===Node.TEXT_NODE)return t.nodeValue??"";if(t.nodeType!==Node.ELEMENT_NODE)return"";const i=t,n=i.namespaceURI===Do?Vu.get(i.localName):void 0;return!n||e>=Zu?Ku(i):n(Ru(i),jo(i,e+1))}function Ki(t){const e=document.createElement("template");return e.innerHTML=t,m`${jo(e.content,0)}`}const Io=t=>t.includes("{{")||t.includes("{%");function Xi(t){return typeof t=="string"&&Io(t)}function _u(t){return t==null?"":typeof t=="string"?t:JSON.stringify(t)}class Ct{constructor(e,i){this.connected=!1,this.rendered="",this.renderedFor=null,this.warned=new Set,this.active=null,this.stop=null,this.host=e,this.getSource=i,e.addController(this)}get value(){const e=this.getSource().template??"";return Io(e)?this.renderedFor===e?this.rendered:"":e}hostConnected(){this.connected=!0,this.sync()}hostUpdate(){this.sync()}hostDisconnected(){this.connected=!1,this.sync()}sync(){var e,i,n;const{hass:r,template:o}=this.connected?this.getSource():{},s=r==null?void 0:r.connection,a=s&&Xi(o)?{template:o,connection:s}:null;(a==null?void 0:a.template)===((e=this.active)==null?void 0:e.template)&&(a==null?void 0:a.connection)===((i=this.active)==null?void 0:i.connection)||((n=this.stop)==null||n.call(this),this.stop=null,this.active=a,a&&(a.template!==this.renderedFor&&(this.rendered="",this.renderedFor=a.template,this.warned=new Set),this.stop=this.subscribe(a.connection,a.template)))}warn(e,i){const n=i instanceof Error?i.message:JSON.stringify(i);this.warned.has(n)||(this.warned.add(n),console.warn("bober: template failed",e,i))}fail(e,i){this.warn(e,i),this.rendered="",this.host.requestUpdate()}subscribe(e,i){let n=!0,r=null;const o=a=>{try{Promise.resolve(a()).catch(()=>{})}catch{}},s=a=>{if(!n)return;const c=a;if(c.error!==void 0){c.level==="WARNING"?this.warn(i,c.error):this.fail(i,c.error);return}this.rendered=_u(c.result),this.host.requestUpdate()};return e.subscribeMessage(s,{type:"render_template",template:i,report_errors:!0}).then(a=>{n?r=a:o(a)},a=>{n&&this.fail(i,a)}),()=>{n=!1,r&&o(r),r=null}}}const Bo="HH:mm",qo="ddd D MMMM",eh=6e4,li=t=>{const e=new Intl.DateTimeFormat("en-GB",t);return i=>e.format(i)},th=li({weekday:"short"}),ih=li({weekday:"long"}),nh=li({month:"short"}),rh=li({month:"long"}),At=t=>String(t).padStart(2,"0"),Po=t=>t.getHours()%12||12,oh={YYYY:t=>String(t.getFullYear()),MMMM:rh,MMM:nh,MM:t=>At(t.getMonth()+1),M:t=>String(t.getMonth()+1),dddd:ih,ddd:th,DD:t=>At(t.getDate()),D:t=>String(t.getDate()),HH:t=>At(t.getHours()),H:t=>String(t.getHours()),hh:t=>At(Po(t)),h:t=>String(Po(t)),mm:t=>At(t.getMinutes()),A:t=>t.getHours()<12?"AM":"PM"},sh=/\[([^\]]*)\]|YYYY|MMMM|MMM|MM|M|dddd|ddd|DD|D|HH|H|hh|h|mm|A/g;function Ho(t,e){return e.replace(sh,(i,n)=>n??oh[i](t))}const ah=`Tokens: HH H (24 h), hh h (12 h), mm, A (AM/PM), [text] literal. Default ${Bo}.`,lh=`Tokens: dddd ddd (weekday), D DD (day), MMMM MMM MM M (month), YYYY, [text] literal. Default ${qo}.`,Uo=t=>typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):"",Ji=class extends j{constructor(){super(),this.body=new Ct(this,()=>{var e;return{hass:this.hass,template:Uo((e=this.maybeConfig)==null?void 0:e.body)}}),this.onNightClick=e=>{e.stopPropagation(),this.hideNight()},this.onNightKey=e=>{e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),e.stopPropagation(),this.hideNight())},this.nightHidden=!1}static getConfigForm(){return{schema:[$("body",{multiline:!0}),{name:"night_entity",selector:{entity:{domain:["input_boolean","binary_sensor"]}}},$("time_format"),$("date_format")],computeLabel:B,computeHelper:e=>({body:Oo,time_format:ah,date_format:lh})[e.name]}}static getStubConfig(){return{type:`custom:${this.cardType}`}}validateConfig(e){const i=this.constructor.cardType;for(const n of["time_format","date_format"]){const r=e[n];if(r!=null&&typeof r!="string")throw new Error(`${i}: ${n} must be text`)}}watchedEntities(){const e=this.config;return[e.entity,e.night_entity].filter(i=>!!i)}tickMs(){return 1e4}getCardSize(){return 5}getGridOptions(){return{columns:6,rows:"auto"}}disconnectedCallback(){super.disconnectedCallback(),this.resetNight()}willUpdate(e){super.willUpdate(e),this.isNight()||this.resetNight()}isNight(){var e,i;const n=this.config.night_entity;return!!n&&((i=(e=this.hass)==null?void 0:e.states[n])==null?void 0:i.state)==="on"}showNight(){return this.isNight()&&!this.nightHidden}resetNight(){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.nightHidden=!1}hideNight(){this.resetNight(),this.nightHidden=!0,this.hideTimer=setTimeout(()=>{this.hideTimer=void 0,this.nightHidden=!1},eh)}timeText(){return Ho(new Date,this.config.time_format||Bo)}dateText(){return Ho(new Date,this.config.date_format||qo)}hasBody(){return Uo(this.config.body)!==""}bodyText(){return this.body.value}};Ji.cardType="",Ji.properties={nightHidden:{state:!0}};let ch=Ji;const ot=t=>C(Vp(t)??"inherit"),dh=Object.freeze({"t-xs":"0.8em","t-s":"0.9em","t-m":"1.15em","t-l":"1.5em","t-xl":"2.2em"}),Mt=t=>C(dh[t]),ze=M`
  .g {
    color: ${ot("green")};
    font-weight: 600;
  }
  .c {
    color: ${ot("cyan")};
    font-weight: 600;
  }
  .a {
    color: ${ot("amber")};
    font-weight: 600;
  }
  .r {
    color: ${ot("red")};
    font-weight: 600;
  }
  .d {
    color: ${ot("dim")};
  }
  .w {
    color: ${ot("bright")};
    font-weight: 700;
  }
  .ell {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }

  .t-xs {
    font-size: ${Mt("t-xs")};
  }
  .t-s {
    font-size: ${Mt("t-s")};
  }
  .t-m {
    font-size: ${Mt("t-m")};
  }
  .t-l {
    font-size: ${Mt("t-l")};
  }
  .t-xl {
    font-size: ${Mt("t-xl")};
  }
  .t-row {
    display: flex;
    flex-wrap: wrap;
    column-gap: 1.2em;
  }
  .t-line {
    display: block;
  }
  .t-gap {
    margin-top: 6px;
  }
  .t-track {
    letter-spacing: 0.16em;
  }

  /* alarm and blink fade (opacity only) when motion is welcome; otherwise they stay solid. */
  @media (prefers-reduced-motion: no-preference) {
    .blink {
      animation: boberopia-markup-blink 1s step-end infinite;
    }
    .alarm {
      animation: boberopia-markup-alarm 0.8s ease-in-out infinite;
    }
    @keyframes boberopia-markup-blink {
      50% {
        opacity: 0.25;
      }
    }
    @keyframes boberopia-markup-alarm {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.3;
      }
    }
  }
`,_i=t=>C(x(t)),ph=56,en=class Ma extends ch{connectedCallback(){super.connectedCallback(),N()}render(){const e=this.showNight()?m`<div
          class="night"
          role="button"
          tabindex="0"
          aria-label="Hide the night screen for a minute"
          data-bober-own-action
          @click=${this.onNightClick}
          @keydown=${this.onNightKey}
        >
          <div class="night-time">${this.timeText()}</div>
        </div>`:d;return m`${super.render()}${e}`}renderBody(){const e=this.config,i=_(this.hass,{entity:e.entity,cardType:Ma.cardType,creature:G(e),size:ph}),n=this.hasBody()?m`<div class="body">${Ki(this.bodyText())}</div>`:d;return m`<div class="wrap">
      <div>
        <div class="now">${i}<span class="time">${this.timeText()}</span></div>
        <div class="date">${this.dateText()}</div>
      </div>
      ${n}
    </div>`}};en.cardType="boberopia-clock",en.styles=[P,ee,ze,M`
      /* No creature peeks over the card (the head sits inside), so no headroom above it.
         The night overlay is position: fixed in this shadow root: containment on the host
         or ha-card would make them its containing block and trap it. */
      :host {
        padding-top: 0;
        content-visibility: visible;
        contain: none;
      }
      ha-card {
        content-visibility: visible;
        contain: none;
        overflow: visible;
      }
      ha-card.hold {
        cursor: pointer;
      }
      .wrap {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 16px;
        height: 100%;
        min-height: 300px;
        /* The size container lives here, never on the host or ha-card (see above). */
        container-type: inline-size;
      }
      .now {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      .time {
        min-width: 0;
        font-size: clamp(36px, min(6.5vw, 30cqw), 110px);
        font-weight: 700;
        line-height: 1;
        letter-spacing: -0.02em;
        color: ${_i("ink")};
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }
      .date {
        font-size: 22px;
        font-weight: 600;
        margin-top: 10px;
        color: ${_i("skyDark")};
        overflow-wrap: anywhere;
      }
      .body {
        font-size: 22px;
        line-height: 1.5;
        padding-top: 12px;
        border-top: 2px dashed ${_i("beige")};
        overflow-wrap: anywhere;
      }
      .night {
        position: fixed;
        inset: 0;
        z-index: 1000;
        background: #1e1812;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-family: 'Fredoka', 'Nunito', 'Segoe UI Rounded', system-ui, sans-serif;
      }
      .night-time {
        font-size: 120px;
        color: #5a4636;
        font-weight: 700;
        line-height: 1.45;
        text-shadow: none;
      }
    `];let Qo=en;q({type:Qo.cardType,name:"Boberopia Clock",description:"A wall clock with Tockle, the date, a templated body and a night screen"},Qo,S);function uh(t,e,i){const n=e==null?void 0:e.attributes.friendly_name,r=e==null?void 0:e.attributes.unit_of_measurement;return{name:t.name??n??t.entity,state:(e==null?void 0:e.state)??"unavailable",valueText:e?wo(i,e):"unavailable",unit:r||null}}const Go=class extends j{static getConfigForm(){return{schema:[I(),$("name"),nt(),Ae("tap_action"),Ae("hold_action")],computeLabel:B}}static getStubConfig(e){const i=J(e,["light","switch","input_boolean","fan"]);return{type:`custom:${this.cardType}`,entity:i??"light.example"}}validateConfig(e){if(!e.entity)throw new Error("entity is required")}defaultActions(){return{tap_action:{action:"toggle"},hold_action:{action:"more-info"}}}getGridOptions(){return{columns:6,rows:1}}model(){return uh(this.config,this.stateObj(),this.hass)}};Go.cardType="";let hh=Go;const Re=t=>C(x(t));function mh(t){switch(eu(t)){case"g":return"lit";case"d":return"off";case"r":return"dead";default:return"value"}}function fh(t){const e=t.valueText===t.state?me(t.valueText.replace(/_/g," ")):t.valueText;return t.unit?`${e} ${t.unit}`:e}function bh(t){return Pe(t)?"offline":t==="off"?"asleep":"happy"}const tn=class Fa extends hh{connectedCallback(){super.connectedCallback(),N()}cardClass(){return`brick-btn ${Pe(this.model().state)?"dead":""}`}renderBody(){const e=this.config,i=this.model(),n=fh(i);return m`${_(this.hass,{entity:e.entity,icon:e.icon||void 0,cardType:Fa.cardType,creature:G(e),mood:bh(i.state)})}
      <span class="name small-name" title=${i.name}>${i.name}</span>
      <span class="pill ${mh(i.state)}" title=${n}>${n}</span>`}};tn.cardType="boberopia-control",tn.styles=[P,ge,ee,Be,ii,M`
      ha-card.brick-btn {
        grid-template-columns: auto minmax(5ch, 1fr) minmax(0, max-content);
        column-gap: 8px;
        align-items: center;
      }
      .pill {
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
        padding: 2px 9px;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.3;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        border: 2px solid ${Re("outline")};
        border-radius: 999px;
        background: ${Re("cream")};
      }
      .pill.lit {
        background: ${Re("butter")};
      }
      .pill.off {
        background: ${Re("beige")};
        color: ${Re("muted")};
      }
      .pill.value {
        color: ${Re("skyDark")};
      }
      /* Coral text stays bold. */
      .pill.dead {
        color: ${Re("alert")};
        font-weight: 700;
      }
    `];let Zo=tn;q({type:Zo.cardType,name:"Boberopia Control",description:"A compact control brick with a creature head, the name and its state"},Zo,S);const gh=["off","idle","standby"];function yh(t){const e=Math.round(t);return e>=60?`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`:String(e)}function wh(t,e,i,n){const r=t==="unavailable"||t==="unknown",o=t.trim().toLowerCase(),s=n.map(c=>String(c).toLowerCase()).includes(o),a=!r&&!s&&e!==null&&e>0;return{status:r?"offline":a?"running":s?"idle":"done",pct:a&&i?Math.max(0,Math.min(1,e/i)):0,remainingText:a?yh(e):null,hours:a&&Math.round(e)>=60,state:t.trim()}}function $h(t,e,i){const n=(e==null?void 0:e.state)??"unavailable",r=n==="unavailable"||n==="unknown";return{entity:t.entity,label:t.label??"",value:r||!e?null:oi(i,e).trim(),unit:t.unit??(e==null?void 0:e.attributes.unit_of_measurement)??""}}function Yo(t){const e=parseFloat((t==null?void 0:t.state)??"");return Number.isNaN(e)?null:e}const Vo=class extends j{static getConfigForm(){return{schema:[$("title"),$("source"),I("remaining_entity"),I("total_entity"),I("status_entity")],computeLabel:B,computeHelper:e=>e.name==="title"?"Idle states and rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["sensor"]);return{type:`custom:${this.cardType}`,remaining_entity:i??"sensor.example",status_entity:i??"sensor.example"}}validateConfig(e){if(e.rows!=null&&!Array.isArray(e.rows))throw new Error("rows must be a list");if(e.idle!=null&&!Array.isArray(e.idle))throw new Error("idle must be a list");if((e.rows??[]).some(i=>!(i!=null&&i.entity)))throw new Error("each row needs an entity")}watchedEntities(){const e=this.config;return[e.remaining_entity,e.total_entity,e.status_entity,...(e.rows??[]).map(i=>i.entity)].filter(i=>!!i)}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}model(){var e;const i=this.config;return wh(((e=this.stateObj(i.status_entity))==null?void 0:e.state)??"unknown",Yo(this.stateObj(i.remaining_entity)),Yo(this.stateObj(i.total_entity)),i.idle??gh)}rows(){return(this.config.rows??[]).map(e=>$h(e,this.stateObj(e.entity),this.hass))}openRow(e){Ie(this,e)}};Vo.cardType="";let xh=Vo;const Wo=(t,e,i)=>{const n=new Map;for(let r=e;r<=i;r++)n.set(t[r],r);return n},Me=bt(class extends gt{constructor(t){if(super(t),t.type!==Kt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let n;i===void 0?i=e:e!==void 0&&(n=e);const r=[],o=[];let s=0;for(const a of t)r[s]=n?n(a,s):s,o[s]=i(a,s),s++;return{values:o,keys:r}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,n]){const r=yu(t),{values:o,keys:s}=this.dt(e,i,n);if(!Array.isArray(r))return this.ut=s,o;const a=this.ut??(this.ut=[]),c=[];let h,f,b=0,w=r.length-1,g=0,k=o.length-1;for(;b<=w&&g<=k;)if(r[b]===null)b++;else if(r[w]===null)w--;else if(a[b]===s[g])c[g]=We(r[b],o[g]),b++,g++;else if(a[w]===s[k])c[k]=We(r[w],o[k]),w--,k--;else if(a[b]===s[k])c[k]=We(r[b],o[k]),xt(t,c[k+1],r[b]),b++,k--;else if(a[w]===s[g])c[g]=We(r[w],o[g]),xt(t,r[b],r[w]),w--,g++;else if(h===void 0&&(h=Wo(s,g,k),f=Wo(a,b,w)),h.has(a[b]))if(h.has(a[w])){const E=f.get(s[g]),Y=E!==void 0?r[E]:null;if(Y===null){const V=xt(t,r[b]);We(V,o[g]),c[g]=V}else c[g]=We(Y,o[g]),xt(t,r[b],Y),r[E]=null;g++}else Qi(r[w]),w--;else Qi(r[b]),b++;for(;g<=k;){const E=xt(t,c[k+1]);We(E,o[g]),c[g++]=E}for(;b<=w;){const E=r[b++];E!==null&&Qi(E)}return this.ut=s,gu(t,c),ve}}),Ro=t=>C(x(t)),re=M`
  .titled {
    container-type: inline-size;
    min-width: 0;
  }
  .title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    column-gap: 12px;
    row-gap: 2px;
    margin-bottom: 10px;
    padding-bottom: 8px;
    border-bottom: 2px dashed ${Ro("beige")};
  }
  .title-text {
    min-width: 0;
    font-size: 1.15em;
    font-weight: 700;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .source {
    min-width: 0;
    margin-inline-start: auto;
    font-size: 0.9em;
    font-weight: 500;
    color: ${Ro("muted")};
    text-align: end;
    overflow-wrap: anywhere;
  }
  @container (max-width: 279px) {
    .source {
      flex-basis: 100%;
      margin-inline-start: 0;
      text-align: start;
    }
  }
`;function st(t,e){const i=e==null?void 0:e.trim();return m`<div class="title">
    <span class="title-text">${t}</span>
    ${i?m`<span class="source">${i}</span>`:d}
  </div>`}const $e=t=>C(x(t)),kh=.1,Ko=t=>t.status==="running"&&t.pct>0&&t.pct<=kh;function vh(t){const e=He(t.state);switch(t.status){case"offline":return{mood:"offline",level:"off",big:"Off",sub:"No signal",statusText:"Offline",statusTone:"alert"};case"running":return{mood:Ko(t)?"worried":"busy",level:Ko(t)?"alert":"fine",big:t.remainingText??"",sub:t.hours?"h:mm left":"min left",statusText:e,statusTone:"warm"};case"idle":return{mood:"asleep",level:"off",big:"Idle",sub:e,statusText:e,statusTone:"fine"};case"done":return{mood:"happy",level:"fine",big:"Done",sub:e,statusText:e,statusTone:"fine"}}}const Ch=t=>t.value===null?"--":He(t.value),nn=class Ta extends xh{connectedCallback(){super.connectedCallback(),N()}renderRow(e){const i=Ch(e),n=e.value!==null&&e.unit?e.unit:"";return m`<div class="kv-row" ${Z({tap:()=>this.openRow(e.entity)})}>
      <span class="lbl" title=${e.label||d}>${e.label}</span>
      <span
        class="val ${e.value===null?"missing":""}"
        title=${n?`${i} ${n}`:i}
        >${i}${n?m` <span class="unit">${n}</span>`:d}</span
      >
    </div>`}renderBody(){const e=this.config,i=this.model(),n=vh(i),r=_(this.hass,{entity:e.status_entity,cardType:Ta.cardType,creature:G(e),mood:n.mood,size:44});return m`<div class="titled">
      ${st(e.title??"Timer",e.source)}
      <div class="hero">
        ${r}
        <div class="left">
          <span class="big">${n.big}</span>
          <span class="sub" title=${n.sub}>${n.sub}</span>
        </div>
      </div>
      <div class="bar">${ai({pct:i.pct*100,level:n.level})}</div>
      <div class="status-row">
        <span class="label">Status</span>
        <span class="status ${n.statusTone}" title=${n.statusText}>${n.statusText}</span>
      </div>
      ${Me(this.rows(),(o,s)=>`${s}:${o.entity}`,o=>this.renderRow(o))}
    </div>`}};nn.cardType="boberopia-countdown",nn.styles=[P,$t,ee,re,M`
      :host {
        padding-top: 0;
      }
      ha-card {
        padding: 12px 14px;
      }
      .hero {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .left {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        column-gap: 8px;
        min-width: 0;
      }
      .big {
        font-size: 30px;
        font-weight: 700;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }
      .sub {
        min-width: 0;
        font-size: 14px;
        font-weight: 600;
        color: ${$e("muted")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .bar {
        margin: 10px 0 12px;
      }
      .status-row {
        display: flex;
        align-items: baseline;
        gap: 10px;
        min-width: 0;
        margin-bottom: 4px;
      }
      .label {
        flex: none;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${$e("muted")};
      }
      .status {
        min-width: 0;
        font-size: 18px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .status.warm {
        color: ${$e("heatInk")};
      }
      .status.fine {
        color: ${$e("leafInk")};
      }
      /* Coral text stays bold. */
      .status.alert {
        color: ${$e("alert")};
        font-weight: 700;
      }
      .kv-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, max-content);
        align-items: center;
        column-gap: 10px;
        min-height: 40px;
        box-sizing: border-box;
        padding: 4px 6px;
        border-top: 2px dashed ${$e("beige")};
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .kv-row:hover {
        background: ${$e("skyLight")};
      }
      .kv-row:focus-visible {
        outline: 3px solid ${$e("skyDark")};
        outline-offset: -3px;
      }
      .lbl,
      .val {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lbl {
        color: ${$e("muted")};
        font-weight: 500;
      }
      .val {
        text-align: end;
        font-weight: 700;
      }
      .val.missing {
        color: ${$e("muted")};
        font-weight: 500;
      }
      .unit {
        font-weight: 500;
        color: ${$e("muted")};
      }
    `];let Xo=nn;q({type:Xo.cardType,name:"Boberopia Countdown",description:"A timer whose energy bar drains, with Tockle fretting near the end"},Xo,S);function Ah(t,e,i){const n=(t==null?void 0:t.state)??"unavailable",r=n==="unavailable"||n==="unknown",o=t==null?void 0:t.attributes.current_position;let s=null;o!=null&&o!==""&&!Number.isNaN(Number(o))?s=Number(o):n==="open"?s=100:n==="closed"&&(s=0);const a=r?"offline":n==="opening"||n==="closing"?"moving":s!==null&&s>0?"open":"closed",c=r||e;return{pos:s,posText:s===null?null:D(i,Math.round(s),0),state:n,status:a,disabled:{open:c||s!==null&&s>=100,stop:c,close:c||s!==null&&s<=0}}}const Jo=class extends j{constructor(){super(...arguments),this.source=new Ct(this,()=>{var e;return{hass:this.hass,template:(e=this.maybeConfig)==null?void 0:e.source}})}static getConfigForm(){return{schema:[$("title"),$("source")],computeLabel:B,computeHelper:e=>e.name==="title"?"Rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["cover"])??"cover.example";return{type:`custom:${this.cardType}`,rows:[{label:"COVER",entity:i}]}}validateConfig(e){if(!Array.isArray(e.rows))throw new Error("rows must be a list");if(e.rows.some(i=>!(i!=null&&i.entity)))throw new Error("each row needs an entity")}watchedEntities(){const e=[];for(const i of this.config.rows)e.push(i.entity),i.auto_entity&&e.push(i.auto_entity),i.lock_entity&&e.push(i.lock_entity);return e}getCardSize(){return 1+this.config.rows.length*2}getGridOptions(){return{columns:12,rows:"auto"}}toggle(e){qe(this.hass,e.split(".")[0]==="switch"?"switch":"homeassistant","toggle",{entity_id:e})}rowModel(e){const i=r=>{var o;return((o=this.stateObj(r))==null?void 0:o.state)==="on"},n=i(e.lock_entity);return{...Ah(this.stateObj(e.entity),n,this.hass),locked:n,autoOn:i(e.auto_entity)}}coverCommand(e,i){qe(this.hass,"cover",`${i}_cover`,{entity_id:e})}rowName(e){var i;if(e.label)return e.label;const n=(i=this.stateObj(e.entity))==null?void 0:i.attributes.friendly_name;return typeof n=="string"&&n!==""?n:e.entity}};Jo.cardType="";let Mh=Jo;const se=t=>C(x(t)),Se={w:120,h:84,frame:5,rail:3,rider:26},xe={w:80,h:60,frame:4,rail:2,rider:20},Fh=t=>t.h-2*t.frame-t.rail,Th=t=>t.layout==="big"?"big":"medium",Eh="I can't reach this shutter";function rn(t){const e=t.status==="offline",i=t.status==="moving",n=e?"Offline":i?t.state==="closing"?"Closing\u2026":"Opening\u2026":t.status==="open"?"Open":"Closed",r=100-(t.pos??(t.status==="open"?100:0)),o=Number.isFinite(r)?Math.min(100,Math.max(0,r)):100;return{label:n,level:e?"alert":i?"watch":"fine",shutterPct:o,unroll:o/100,bubble:e&&t.state!=="unknown"?Eh:null}}function Lh(t,e){const i=t.posText===null?null:`${t.posText}%`;return t.status==="open"?i??e.label:t.status==="moving"&&i!==null?`${e.label} ${i}`:e.label}const zh={offline:"offline",moving:"busy",open:"happy",closed:"asleep"};function Sh(t){const e=t.filter(i=>i.status==="offline").length;return t.length>0&&e===t.length?"offline":e>0?"worried":t.some(i=>i.status==="moving")?"busy":t.some(i=>i.status==="open")?"happy":"asleep"}const Nh=90,ci=t=>Math.round(t*100)/100,on=class extends Mh{connectedCallback(){super.connectedCallback(),N()}renderWindow(e,i,n){const r=i.shutterPct/100,o=ci(r*Fh(n)),s=zh[e.status];return m`<div class="window" aria-hidden="true">
      <div class="glass">
        <div class="cloud"></div>
        <div class="shutter" style=${H({transform:`scaleY(${ci(r)})`})}></div>
        <div class="rail" style=${H({transform:`translateY(${o}px)`})}></div>
      </div>
      <div class="rider" style=${H({transform:`translateY(${o}px)`})}>
        ${oo(X({domain:"cover"}),s,n.rider)}
      </div>
    </div>`}renderToggles(e,i){const n=e.auto_entity,r=e.lock_entity;if(!n&&!r)return d;const o=(s,a,c,h)=>m`<button
        class="brick-btn ${c}"
        aria-pressed=${h===void 0?d:h?"true":"false"}
        ${Z({tap:()=>this.toggle(s)})}
      >
        ${a}
      </button>`;return m`<div class="toggles">
      ${n?o(n,"Auto",i.autoOn?"lit":"off",i.autoOn):d}
      ${r?o(r,i.locked?"Locked":"Unlocked",i.locked?"off":"lit"):d}
    </div>`}renderCoverButtons(e,i,n,r){const o=(s,a,c,h)=>m`<button
        class="brick-btn ${h}"
        ?disabled=${i.disabled[c]}
        aria-label="${a} ${n}"
        ${Z({tap:()=>this.coverCommand(e.entity,c)})}
      >
        <span class="glyph" aria-hidden="true">${s}</span>${r?` ${a}`:d}
      </button>`;return m`<div class="cover-btns">
      ${o("\u25B2","Open","open","go")} ${o("\u25A0","Stop","stop","neutral")}
      ${o("\u25BC","Close","close","close")}
    </div>`}renderBar(e,i){return ai({pct:e.pos,level:i.level,label:i.label,valueText:e.posText===null?void 0:`${e.posText}%`})}renderRowName(e,i,n){const r=()=>Ie(this,e.entity),o=m`<span class="row-name-text">${i}</span>`;return m`<div class="row-name" title=${n?i:d} ${Z({tap:r})}>${o}</div>`}renderBigRow(e,i){const n=rn(i),r=this.rowName(e);return m`<div class="row ${i.status}">
      ${this.renderRowName(e,r,!1)}
      <div class="row-main">
        ${this.renderWindow(i,n,Se)} ${this.renderCoverButtons(e,i,r,!0)}
      </div>
      ${this.renderBar(i,n)} ${this.renderToggles(e,i)}
    </div>`}renderMediumRow(e,i){const n=rn(i),r=this.rowName(e);return m`<div class="row ${i.status}">
      ${this.renderWindow(i,n,xe)}
      <div class="row-head">
        ${this.renderRowName(e,r,!0)}<span class="row-value">${Lh(i,n)}</span>
      </div>
      ${this.renderBar(i,n)}
      <div class="row-ctrls">
        ${this.renderCoverButtons(e,i,r,!1)} ${this.renderToggles(e,i)}
      </div>
    </div>`}renderBody(){const e=this.config,i=Th(e),n=e.rows.map(g=>({r:g,m:this.rowModel(g)})),r=n.map(g=>g.m),o=r.map(rn),s=X({domain:"cover"}),a=o.length?o.reduce((g,k)=>g+k.unroll,0)/o.length:1,c=o.findIndex(g=>g.bubble!==null),h=c<0?null:o[c].bubble,f=h===null?null:`${this.rowName(n[c].r)}: ${h}`,b=this.source.value.trim(),w=Sh(r);return m`${he(s,w,{pose:{unroll:a},walk:!0,bubble:f,subtitle:`${e.title??"Shutters"}${b?` \xB7 ${b}`:""}`})}
      <div class="rows ${i}">
        ${n.map(({r:g,m:k})=>i==="big"?this.renderBigRow(g,k):this.renderMediumRow(g,k))}
      </div>`}};on.cardType="boberopia-covers",on.styles=[P,ge,$t,de,pe,ue,M`
      .rows {
        display: flex;
        flex-direction: column;
        gap: 14px;
        margin-top: 12px;
      }
      .row {
        container-type: inline-size;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .row + .row {
        padding-top: 14px;
        border-top: 2px dashed ${se("beige")};
      }
      .row-name {
        align-self: flex-start;
        max-width: 100%;
        font-size: 16px;
        font-weight: 700;
        overflow-wrap: anywhere;
        border-radius: 6px;
        position: relative;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      /*
       * The row name is about 18–22px tall; an invisible band centred on it makes the tap target
       * 40px without moving anything.
       */
      .row-name::after {
        content: '';
        position: absolute;
        top: calc(50% - 20px);
        right: 0;
        left: 0;
        height: 40px;
      }
      .row-main {
        display: flex;
        align-items: center;
        gap: 16px;
      }

      /* The window: a wood frame, an outline, the sky and the shutter. */
      .window {
        position: relative;
        flex: none;
        box-sizing: border-box;
        width: ${Se.w}px;
        height: ${Se.h}px;
        border: ${Se.frame}px solid ${se("wood")};
        border-radius: 8px;
        box-shadow: 0 0 0 2px ${se("outline")};
        background: ${se("wood")};
      }
      .glass {
        position: absolute;
        inset: 0;
        overflow: hidden;
        border-radius: 3px;
        background: linear-gradient(${se("sky")}, ${se("skyLight")});
      }
      .cloud {
        position: absolute;
        left: 16px;
        bottom: 14px;
        width: 30px;
        height: 9px;
        border-radius: 999px;
        background: #ffffff;
        opacity: 0.9;
      }
      .cloud::before {
        content: '';
        position: absolute;
        left: 7px;
        bottom: 4px;
        width: 14px;
        height: 12px;
        border-radius: 999px;
        background: #ffffff;
      }
      .shutter {
        position: absolute;
        inset: 0;
        transform-origin: top;
        background: repeating-linear-gradient(${se("leaf")} 0 9px, ${se("leafDark")} 9px 12px);
      }
      .rail {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: ${Se.rail}px;
        background: ${se("outline")};
      }
      .rider {
        position: absolute;
        top: ${ci(Se.rail/2-Se.rider/2)}px;
        right: 8px;
        width: ${Se.rider}px;
        height: ${Se.rider}px;
        z-index: 1;
      }
      .rider .creature-head {
        display: block;
      }
      .row.offline .glass {
        filter: grayscale(1);
      }

      .cover-btns {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .cover-btns .brick-btn {
        width: 100%;
      }
      .glyph {
        font-size: 12px;
      }

      .row .energy-label {
        min-width: 64px;
        text-transform: uppercase;
      }
      .toggles {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .toggles .brick-btn {
        flex: 1 1 0;
        min-width: 96px;
        font-size: 14px;
      }

      /* A narrow row: the window takes the width, the buttons line up below it. */
      @container (max-width: 299px) {
        .row-main {
          flex-wrap: wrap;
          gap: 12px;
        }
        .window {
          width: 100%;
          margin-top: 12px;
        }
        .cover-btns {
          flex-direction: row;
          flex-basis: 100%;
        }
        .cover-btns .brick-btn {
          flex: 1 1 0;
          min-width: 0;
          padding-inline: 4px;
        }
      }

      /*
       * The medium layout (the default): a smaller window on the left; on the right the
       * name and value, the bar, then one line of icon-only buttons and the chips. Its
       * rules are all scoped to .medium, so the big layout above stays as it was.
       */
      /* The rows box is the container for the narrow query: a row cannot query itself. */
      .rows.medium {
        container-type: inline-size;
        gap: 10px;
      }
      .medium .row {
        display: grid;
        grid-template-columns: ${xe.w}px minmax(0, 1fr);
        grid-template-areas:
          'win head'
          'win bar'
          'win ctrls';
        align-items: center;
        gap: 6px 12px;
      }
      .medium .row + .row {
        padding-top: 10px;
      }
      .medium .window {
        grid-area: win;
        /* Centred on the first 90px (name, bar, buttons), even when the chips wrap below. */
        align-self: start;
        width: ${xe.w}px;
        height: ${xe.h}px;
        margin-top: ${(Nh-xe.h)/2}px;
        border-width: ${xe.frame}px;
        border-radius: 6px;
      }
      .medium .glass {
        border-radius: 2px;
      }
      .medium .cloud {
        left: 10px;
        bottom: 9px;
        width: 20px;
        height: 6px;
      }
      .medium .cloud::before {
        left: 5px;
        bottom: 3px;
        width: 9px;
        height: 8px;
      }
      .medium .shutter {
        background: repeating-linear-gradient(${se("leaf")} 0 6px, ${se("leafDark")} 6px 8px);
      }
      .medium .rail {
        height: ${xe.rail}px;
      }
      .medium .rider {
        top: ${ci(xe.rail/2-xe.rider/2)}px;
        right: 5px;
        width: ${xe.rider}px;
        height: ${xe.rider}px;
      }
      .row-head {
        grid-area: head;
        display: flex;
        align-items: baseline;
        gap: 8px;
        min-width: 0;
      }
      .medium .row-name {
        flex: 0 1 auto;
        align-self: auto;
        min-width: 0;
        font-size: 15px;
        line-height: 1.2;
        white-space: nowrap;
      }
      /* The text inside clips with an ellipsis, so the name's hit band is not clipped with it. */
      .medium .row-name-text {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .row-value {
        flex: none;
        margin-left: auto;
        font-size: 14px;
        font-weight: 700;
        line-height: 1.2;
        white-space: nowrap;
      }
      .medium .energy-row {
        grid-area: bar;
      }
      /* The bar's label and value are already on the line above. */
      .medium .energy-label,
      .medium .energy-value {
        display: none;
      }
      .row-ctrls {
        grid-area: ctrls;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .medium .cover-btns {
        flex: none;
        flex-direction: row;
        gap: 6px;
      }
      .medium .cover-btns .brick-btn {
        flex: none;
        width: 48px;
        min-width: 44px;
        padding-inline: 0;
      }
      .medium .glyph {
        font-size: 15px;
        line-height: 1;
      }
      .medium .toggles {
        flex: 0 1 auto;
        gap: 6px;
      }
      .medium .toggles .brick-btn {
        position: relative;
        flex: none;
        min-width: 0;
        min-height: 32px;
        padding: 2px 11px;
        font-size: 13px;
        border-radius: 999px;
        box-shadow: 0 3px 0 ${se("outline")};
      }
      /*
       * The chips look 32px tall; an invisible band above and below makes the tap target
       * 40px. The band is placed from the padding box, inside the 3px outline, so it
       * reaches 4px past the outline with an inset of 3 + 4 = 7px.
       */
      .medium .toggles .brick-btn::after {
        content: '';
        position: absolute;
        inset: -7px 0;
      }
      .medium .toggles .brick-btn:active:not([disabled]) {
        transform: translateY(3px);
        box-shadow: 0 0 0 ${se("outline")};
      }
      /* A narrow medium row: the buttons share the full width, the chips get their own line. */
      @container (max-width: 299px) {
        .medium .row {
          grid-template-areas:
            'win head'
            'win bar'
            'ctrls ctrls';
          row-gap: 8px;
        }
        .medium .window {
          align-self: center;
          margin-top: 0;
        }
        /* The value drops below the name rather than squeezing it. */
        .medium .row-head {
          flex-wrap: wrap;
          row-gap: 2px;
        }
        .medium .row-name {
          flex: 1 0 auto;
          max-width: 100%;
        }
        .medium .cover-btns {
          flex: 1 1 100%;
        }
        .medium .cover-btns .brick-btn {
          flex: 1 1 0;
          width: auto;
        }
        .medium .toggles {
          flex: 1 1 100%;
          flex-wrap: wrap;
        }
      }

      /* The shutter and its rider glide to a new position only when motion is welcome. */
      @media (prefers-reduced-motion: no-preference) {
        .shutter,
        .rail,
        .rider {
          transition: transform 600ms ease-in-out;
        }
      }
    `];let _o=on;q({type:_o.cardType,name:"Boberopia Covers",description:"Shutters with a window that shows their real position, and Rollipede rolling along"},_o,S);function R(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function di(t){return Array.isArray(t)?t.filter(e=>R(e)&&typeof e.name=="string"&&e.name!==""):[]}function Ke(t,e,i){var n;const r=e?(n=t==null?void 0:t.states[e])==null?void 0:n.attributes:void 0;return R(r)?r[i]:void 0}function es(t){const e=Number(t);return Number.isFinite(e)?e:0}function sn(t){return typeof t=="string"||typeof t=="number"?String(t):""}function Oh(t,e){const i=new Map;for(const n of di(e))i.set(n.name,n);return di(t).map(n=>{const r=i.get(n.name),o=sn(n.state).toLowerCase(),s=sn(n.health).toLowerCase(),a=sn(n.status),c=o==="restarting"||s==="unhealthy"||a.toLowerCase().includes("unhealthy");return{name:n.name,state:o,health:s,status:a,bad:c,cpu:es(r==null?void 0:r.cpu_percent),mem:es(r==null?void 0:r.memory_usage_mib)}}).sort((n,r)=>Number(r.bad)-Number(n.bad)||+(r.state==="running")-+(n.state==="running")||r.cpu-n.cpu)}function Dh(t){return{total:t.length,running:t.filter(e=>e.state==="running").length,faults:t.filter(e=>e.bad).length,cpuSum:t.reduce((e,i)=>e+i.cpu,0),memSumMiB:t.reduce((e,i)=>e+i.mem,0)}}function jh(t,e,i){const n=Oh(t,e),r=Dh(n);return{rows:n.map(o=>{const s=o.state==="running";return{...o,kind:o.bad?"fault":s?"running":"other",running:s,healthText:o.health&&o.health!=="none"?o.health:null,cpuText:D(i,o.cpu,1),memText:D(i,Math.round(o.mem),0,{grouping:!1})}}),summary:r,cpuSumText:D(i,r.cpuSum,1),memSumGiBText:D(i,r.memSumMiB/1024,2,{grouping:!1})}}const ts=class extends j{static getConfigForm(){return{schema:[$("title"),I("containers_entity"),I("stats_entity")],computeLabel:B,computeHelper:e=>e.name==="containers_entity"?"Sensors with a `containers` attribute list; stats join by container name.":void 0}}static getStubConfig(e){const i=wt(e,"sensor","containers");return{type:`custom:${this.cardType}`,containers_entity:i??"sensor.docker_containers",stats_entity:"sensor.docker_container_stats"}}validateConfig(e){if(!e.containers_entity)throw new Error("containers_entity is required")}watchedEntities(){const e=this.config;return[e.containers_entity,e.stats_entity].filter(i=>!!i)}getCardSize(){return 4}getGridOptions(){return{columns:12,rows:"auto"}}tableModel(){const e=this.config;return jh(Ke(this.hass,e.containers_entity,"containers"),Ke(this.hass,e.stats_entity,"containers"),this.hass)}};ts.cardType="";let Ih=ts;const Xe=t=>C(x(t)),Bh="I can't reach this device",an=24,qh="No container data";function Ph(t){return Math.max(0,Math.min(8,Math.round(t/25*8)))}const Hh=Object.freeze({fault:"r",running:"g",other:"d"}),Uh=t=>t.state?He(t.state):"?",Qh=t=>t.healthText?He(t.healthText):"\u2014",Gh=t=>t.running&&!t.bad?"happy":"worried";function Zh(t){const e=new Map;return t.map(i=>{const n=e.get(i.name)??0;return e.set(i.name,n+1),{key:n?`${i.name}#${n}`:i.name,row:i}})}const ln=t=>typeof t=="string"?t:void 0;function Yh(t,e,i,n){var r;const o=ln(i==null?void 0:i.attributes.friendly_name)||n,s=i==null?void 0:i.state;if(s===void 0||ne(s)==="offline")return{mood:"offline",bubble:s==="unknown"?null:`${o}: ${Bh}`};if(!e.rows.length)return{mood:"offline",bubble:null};const a=((r=t.say)==null?void 0:r.call(t,{state:s,attrs:i==null?void 0:i.attributes,name:o}))??null;return{mood:e.summary.faults||a!==null?"worried":"happy",bubble:a}}const Vh=["#","","Container","State","Health","CPU","Mem","Status"],cn=class Pn extends Ih{connectedCallback(){super.connectedCallback(),N()}resident(e,i){const n=G(this.config),r=n?le().find(s=>s.id===n):void 0;if(r)return r;const o=i==null?void 0:i.attributes;return X({cardType:Pn.cardType,domain:e.split(".")[0],deviceClass:ln(o==null?void 0:o.device_class),icon:ln(o==null?void 0:o.icon),entityId:e})}renderRow(e,i){const n=Hh[e.kind],r=Qh(e),o=`${e.cpuText}%`,s=`${e.memText}M`,a=Ph(e.cpu),c=_(this.hass,{entity:this.config.containers_entity,cardType:Pn.cardType,creature:G(this.config),mood:Gh(e),size:an}),h=`cpu ${o} \xB7 mem ${s} \xB7 ${r} \xB7 ${e.status}`;return m`<div class="drow ${e.kind} ${e.bad?"bad":""}">
      <span class="cell xs d num">${String(i+1).padStart(2,"0")}</span>
      ${c}
      <span class="cell dname ell" title=${e.name}
        >${e.bad?m`<span class="mark r alarm">▲</span> `:d}${e.name}</span
      >
      <span class="state ${n} ${e.bad?"alarm":""}">● ${Uh(e)}</span>
      <span class="cell xs d ell" title=${r}>${r}</span>
      <span class="cell xs cpu"
        ><span class="bar" data-cells=${a}
          ><span class="fill" style=${H({width:`${a*12.5}%`})}></span></span
        ><span class="w num">${o}</span></span
      >
      <span class="cell xs c num">${s}</span>
      <span class="cell xs d ell" title=${e.status}>${e.status}</span>
      <span class="sm-only d ell" title=${h}
        >cpu <span class="w">${o}</span> · mem <span class="c">${s}</span> · ${r} ·
        ${e.status}</span
      >
    </div>`}renderBody(){const e=this.config,i=e.containers_entity,n=this.tableModel(),{rows:r,summary:o}=n,s=this.stateObj(i),a=this.resident(i,s),c=Yh(a,n,s,i);return m`${he(a,c.mood,{walk:!1,bubble:c.bubble})}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title||"Containers"}</span>
          <span class="source summary"
            >${Vi(o.total,"container")} · <span class="g">${o.running} up</span> ·
            ${o.faults?m`<span class="r alarm">${Vi(o.faults,"fault")}</span>`:"no faults"}
            · cpu <span class="w">${n.cpuSumText}%</span> · mem
            <span class="c">${n.memSumGiBText}G</span></span
          >
        </div>
        <div class="procs">
          <div class="drow head">${Vh.map(h=>m`<span>${h}</span>`)}</div>
          ${r.length?Me(Zh(r),h=>h.key,(h,f)=>this.renderRow(h.row,f)):m`<div class="empty">${qh}</div>`}
        </div>
      </div>`}};cn.cardType="boberopia-docker-table",cn.styles=[P,de,pe,ue,ee,ze,re,M`
      /* A little more room on top, so the resident's bubble clears the title. */
      ha-card {
        padding: 22px 14px 12px;
      }
      .summary .g,
      .summary .r,
      .summary .w,
      .summary .c {
        font-weight: 700;
      }
      .drow {
        display: grid;
        grid-template-columns:
          22px ${an}px minmax(0, 1.6fr) 104px 76px minmax(0, 1.3fr)
          64px minmax(0, 1.2fr);
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 36px;
        padding: 3px 4px;
        box-sizing: border-box;
        border-radius: 8px;
      }
      .drow + .drow {
        border-top: 2px dashed ${Xe("beige")};
      }
      .drow.bad {
        background: ${Xe("peach")};
      }
      .drow.head {
        min-height: 0;
        padding-bottom: 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${Xe("muted")};
      }
      .drow.head span {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cell {
        min-width: 0;
        font-size: 13px;
      }
      .num {
        font-variant-numeric: tabular-nums;
      }
      .dname {
        font-weight: 700;
      }
      .drow.other .dname {
        color: ${Xe("muted")};
        font-weight: 600;
      }
      .mark {
        font-weight: 700;
      }
      .state {
        white-space: nowrap;
        font-size: 13px;
      }
      .state.r {
        font-weight: 700;
      }
      /* The CPU bar: a small rounded track that fills leaf green, full at 25%. */
      .cpu {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .bar {
        flex: 0 1 56px;
        min-width: 24px;
        height: 8px;
        box-sizing: border-box;
        background: #ffffff;
        border: 2px solid ${Xe("outline")};
        border-radius: 999px;
        overflow: hidden;
      }
      .fill {
        display: block;
        height: 100%;
        background: ${Xe("fine")};
      }
      .sm-only {
        display: none;
      }
      .empty {
        color: ${Xe("muted")};
        font-weight: 500;
      }
      /* Narrow: head, name and state on the first line; the numbers below, muted. */
      @container (max-width: 599px) {
        .drow {
          grid-template-columns: ${an}px minmax(0, 1fr) auto;
          row-gap: 0;
        }
        .drow > .xs {
          display: none;
        }
        .drow .sm-only {
          display: block;
          grid-column: 2 / -1;
          font-size: 12px;
        }
        .drow.head {
          display: none;
        }
        .drow.head + .drow {
          border-top: none;
        }
      }
    `];let is=cn;q({type:is.cardType,name:"Boberopia Docker Table",description:"Containers in rows with a Rackoon head each, faults first, then by CPU"},is,S);const Wh=["on","none","home","running","ok"],Rh=25;function pi(t){return typeof t=="number"?String(t):typeof t=="string"&&t!==""?t:null}function ns(t,e){return typeof e=="number"&&Number.isFinite(e)?D(t,e):pi(e)}function Kh(t,e,i){const n=(pi(e)??"").toLowerCase();if(Wh.includes(n))return"good";if(n==="off"){const r=pi(t)??"";return i.some(o=>r.startsWith(o))?"quiet":"bad"}return"other"}function rs(t){if(!R(t)||typeof t.t!="string")return;const e=new Date(t.t);return Number.isNaN(e.getTime())?void 0:e}function Xh(t,e,i,n){if(!Array.isArray(t))return[];let r="";const o=[];for(const s of t.slice(0,i)){const a=rs(s);if(!a||!R(s))continue;const c=a.toDateString();o.push({at:a,newDay:c!==r,label:pi(s.name||s.id),from:ns(n,s.from),to:ns(n,s.to),status:Kh(s.id,s.to,e)}),r=c}return o}function Jh(t,e){const i=Array.isArray(t)?t.map(rs).find(n=>n!==void 0):void 0;return i?Math.max(0,Math.round((e-i.getTime())/6e4)):null}const os=class extends j{static getConfigForm(){return{schema:[$("title"),I("entity"),Ce("rows",{min:1,max:200})],computeLabel:B,computeHelper:e=>e.name==="entity"?'Sensor with an `events` attribute: [{t, id, name, from, to}], newest first. `quiet` (entity id prefixes whose "off" is normal) is YAML-only.':void 0}}static getStubConfig(e){return{type:`custom:${this.cardType}`,entity:wt(e,"sensor","events")??"sensor.event_log"}}validateConfig(e){if(!e.entity)throw new Error("entity is required");if(e.quiet!=null&&!(Array.isArray(e.quiet)&&e.quiet.every(i=>typeof i=="string")))throw new Error("quiet must be a list of entity id prefixes (strings)")}tickMs(){return 6e4}getCardSize(){return 4}getGridOptions(){return{columns:12,rows:"auto"}}logModel(e){const i=this.config,n=Ke(this.hass,i.entity,"events"),r=typeof i.rows=="number"&&i.rows>0?i.rows:Rh;return{lines:Xh(n,i.quiet??[],r,this.hass),lastMinutes:Jh(n,e)}}};os.cardType="";let _h=os;const ae=t=>C(x(t)),em="Event log",tm="Waiting for the first state change",im="I can't read the log",nm=Object.freeze({good:"g",bad:"r",quiet:"d",other:"a"}),ss=t=>t===null?"\u2014":He(t);function rm(t,e){const i={time:Ui(e,t.at,!0),label:t.label??"?",from:ss(t.from),to:ss(t.to),cls:nm[t.status],status:t.status};return t.newDay&&(i.daySep=ru(e,t.at)),i}function om(t){return t===null?"no events yet":t<60?`last ${t}m ago`:t<1440?`last ${Math.round(t/60)}h ago`:`last ${Math.round(t/1440)}d ago`}function sm(t,e){const i=new Map;return t.map((n,r)=>{const o=`${e[r].at.getTime()}|${n.label}|${n.to}`,s=i.get(o)??0;return i.set(o,s+1),{key:s?`${o}#${s}`:o,line:n}})}const dn=t=>typeof t=="string"?t:void 0;function am(t,e,i){const n=t==null?void 0:t.state;if(n===void 0||ne(n)==="offline"){const r=dn(t==null?void 0:t.attributes.friendly_name)||e;return{mood:"offline",bubble:n==="unknown"?null:`${r}: ${im}`}}return{mood:i?"happy":"asleep",bubble:null}}const pn=class Ea extends _h{connectedCallback(){super.connectedCallback(),N()}resident(e,i){const n=G(this.config),r=n?le().find(s=>s.id===n):void 0;if(r)return r;const o=i==null?void 0:i.attributes;return X({cardType:Ea.cardType,domain:e.split(".")[0],deviceClass:dn(o==null?void 0:o.device_class),icon:dn(o==null?void 0:o.icon),entityId:e})}renderLine(e){const i=`${e.from} \u2192 ${e.to}`;return m`${e.daySep?m`<div class="daysep"><span>${e.daySep}</span></div>`:d}
      <div class="row ${e.cls==="r"?"bad":""}">
        <span class="dot ${e.status}" aria-hidden="true"></span>
        <span class="d time">${e.time}</span>
        <span class="label ell" title=${e.label}>${e.label}</span>
        <span class="arrow ell" title=${i}
          ><span class="d">${e.from} →</span> <span class="to ${e.cls}">${e.to}</span></span
        >
      </div>`}renderBody(){var e;const i=this.config,n=this.logModel(Date.now()),r=n.lines.map(b=>rm(b,this.hass)),o=sm(r,n.lines),s=this.stateObj(i.entity),a=am(s,i.entity,r.length),c=Math.max(8,...r.map(b=>b.time.length)),h=H({"--boberopia-time-w":`${c}ch`}),f=this.resident(i.entity,s);return m`${he(f,a.mood,{bubble:a.bubble,cue:f.id==="quillow"?(e=o[0])==null?void 0:e.key:void 0})}
      <div class="titled">
        <div class="title">
          <span class="title-text">${i.title||em}</span>
          <span class="source"
            >${Vi(r.length,"event")} · ${om(n.lastMinutes)}</span
          >
        </div>
        <div class="log" style=${h}>
          ${r.length?Me(o,b=>b.key,b=>this.renderLine(b.line)):m`<div class="empty">${tm}</div>`}
        </div>
      </div>`}};pn.cardType="boberopia-event-log",pn.styles=[P,de,pe,ue,ze,re,M`
      /* A little more room on top, so the resident's bubble clears the title. */
      ha-card {
        padding: 22px 14px 12px;
      }
      .log {
        max-height: 420px;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: ${ae("beige")} transparent;
      }
      .log .row {
        display: grid;
        grid-template-columns: 14px var(--boberopia-time-w, 8ch) minmax(0, 1fr) auto;
        grid-template-areas: 'dot time label arrow';
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 30px;
        padding: 3px 6px;
        box-sizing: border-box;
        font-size: 13px;
        border-radius: 8px;
      }
      .row + .row {
        border-top: 2px dashed ${ae("beige")};
      }
      .row.bad {
        background: ${ae("peach")};
      }
      /* The status bullet: a small round brick in the colour of the new state. */
      .dot {
        grid-area: dot;
        width: 12px;
        height: 12px;
        box-sizing: border-box;
        border: 2px solid ${ae("outline")};
        border-radius: 50%;
        background: ${ae("butter")};
      }
      .dot.good {
        background: ${ae("fine")};
      }
      .dot.bad {
        background: ${ae("alert")};
      }
      .dot.quiet {
        background: ${ae("beige")};
      }
      .time {
        grid-area: time;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .label {
        grid-area: label;
        font-weight: 700;
      }
      .arrow {
        grid-area: arrow;
        text-align: right;
      }
      .arrow .r {
        font-weight: 700;
      }
      /* The day label: a small beige pill between the rows of two days. */
      .daysep {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 8px 0 4px;
        font-size: 12px;
        font-weight: 600;
        color: ${ae("muted")};
      }
      .daysep::after {
        content: '';
        flex: 1;
        border-top: 2px dashed ${ae("beige")};
      }
      .daysep span {
        padding: 0 8px;
        background: ${ae("beige")};
        border: 2px solid ${ae("outline")};
        border-radius: 999px;
      }
      .daysep + .row {
        border-top: none;
      }
      .empty {
        color: ${ae("muted")};
        font-weight: 500;
      }
      /* Narrow: the name and the time on the first line, the change under the name. */
      @container (max-width: 399px) {
        .log .row {
          grid-template-columns: 14px minmax(0, 1fr) auto;
          grid-template-areas:
            'dot label time'
            '. arrow arrow';
          row-gap: 0;
        }
        .arrow {
          text-align: left;
          font-size: 12px;
        }
      }
    `];let as=pn;q({type:as.cardType,name:"Boberopia Event Log",description:"A log of state changes with day labels and a status bullet per row, with Quillow"},as,S);function lm(t,e,i){if(!t.entity||!e)return null;const n=e.attributes,r=e.state==="on",o=e.state==="unavailable"||e.state==="unknown",s=Number(n.percentage)||0,a=Number(n.percentage_step)||0,c=a>0&&a<100?Math.round(100/a):0,h=c&&s?Math.round(s/a):0,f=typeof n.preset_mode=="string"?n.preset_mode:"",b=n.preset_modes;return{entityId:t.entity,on:r,dead:o,status:o?"offline":r?"on":"standby",mode:r?f?"preset":s?"manual":"on":"off",pct:s,pctText:D(i,s,0),step:a,n:c,lvl:h,preset:f,presets:(t.presets??(Array.isArray(b)?b:[])).map(String),speeds:t.speeds!==!1&&c>0}}function cm(t,e){const i=Math.round(100/e);return Math.min(100,Math.floor(100*t/i))}const ls=class extends j{static getConfigForm(){return{schema:[I(),$("title"),$("source"),Jt("speeds")],computeLabel:B,computeHelper:e=>e.name==="entity"?"Presets are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["fan"]);return{type:`custom:${this.cardType}`,entity:i??"fan.example"}}validateConfig(e){if(e.presets!=null&&!Array.isArray(e.presets))throw new Error("presets must be a list")}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}model(){return lm(this.config,this.stateObj(),this.hass)}call(e,i,n={}){e.dead||qe(this.hass,"fan",i,{entity_id:e.entityId,...n})}togglePower(e){this.call(e,e.on?"turn_off":"turn_on")}setSpeed(e,i){this.call(e,"set_percentage",{percentage:cm(i,e.step)})}setPreset(e,i){this.call(e,"set_preset_mode",{preset_mode:i})}};ls.cardType="";let dm=ls;const ke=t=>C(x(t)),pm="I can't reach this device",um=Object.freeze({offline:"Offline",on:"On",standby:"Off"}),cs=t=>t.replace(/_/g," ");function hm(t){switch(t.mode){case"off":return"--";case"preset":return me(cs(t.preset));case"manual":return`Manual ${t.pctText}%`;case"on":return"On"}}function mm(t){return(t?2.6-2.2*t/100:4.5).toFixed(2)}const ui=t=>typeof t=="string"?t:void 0;function fm(t,e,i){var n;const r=ui(e==null?void 0:e.attributes.friendly_name)||i,o=e==null?void 0:e.state;if(o===void 0||ne(o)==="offline")return{mood:"offline",bubble:o==="unknown"?null:`${r}: ${pm}`,walk:!1};const s=((n=t.say)==null?void 0:n.call(t,{state:o,attrs:e==null?void 0:e.attributes,name:r}))??null;return s!==null?{mood:"worried",bubble:s,walk:!1}:o==="on"?{mood:"busy",bubble:null,walk:!0}:{mood:"asleep",bubble:null,walk:!1}}const bm=["mint","butter","peach","sky"],gm="M50 50 C50 34 58 18 76 14 C80 30 70 46 50 50 Z",ym="#D9D2C8",un=class La extends dm{connectedCallback(){super.connectedCallback(),N()}resident(e,i){const n=ui(this.config.creature),r=n?le().find(s=>s.id===n):void 0;if(r)return r;const o=i==null?void 0:i.attributes;return X({cardType:La.cardType,domain:e.split(".")[0],deviceClass:ui(o==null?void 0:o.device_class),icon:ui(o==null?void 0:o.icon),entityId:e})}delayFor(e,i){var n;if(!e)return this.spin=void 0,"";if(((n=this.spin)==null?void 0:n.spinS)!==i){const r=(Date.now()/1e3%Number(i)).toFixed(2);this.spin={spinS:i,delay:`-${r}s`}}return this.spin.delay}renderWheel(e){const i=!e||e.dead,n=!!(e!=null&&e.on),r=mm((e==null?void 0:e.pct)??0),o=this.delayFor(n,r),s=H({"--boberopia-spin":`${r}s`,"--boberopia-spin-delay":o||void 0});return m`<div class="wheel ${n?"spin":"off"}" style=${s} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <g class="blades">
          ${bm.map((a,c)=>u`<path d=${gm} transform="rotate(${c*90} 50 50)" fill=${i?ym:x(a)}
                stroke="#5A4636" stroke-width="3" stroke-linejoin="round"></path>`)}
        </g>
        <circle cx="50" cy="50" r="8" fill="#FFF8EC" stroke="#5A4636" stroke-width="3"></circle>
      </svg>
    </div>`}renderControls(e){const{on:i,dead:n,n:r,lvl:o,preset:s}=e;return m`<div class="controls">
      <button
        class="brick-btn pwr ${i?"lit":"off"}"
        aria-pressed=${i?"true":"false"}
        ?disabled=${n}
        ${Z({tap:()=>this.togglePower(e)})}
      >
        ⏻ ${i?"On":"Off"}
      </button>
      ${e.speeds?m`<div class="speeds" role="group" aria-label="Speed">
              ${Array.from({length:r},(a,c)=>c+1).map(a=>m`<button
                    class="brick-btn speed ${i&&a<=o?"lit":"neutral"}"
                    aria-label="Speed ${a} of ${r}"
                    aria-pressed=${i&&!s&&o===a?"true":"false"}
                    ?disabled=${n}
                    ${Z({tap:()=>this.setSpeed(e,a)})}
                  >
                    ${a}
                  </button>`)}
            </div>`:d}
      ${e.presets.length?m`<div class="presets">
              ${e.presets.map(a=>m`<button
                    class="brick-btn preset ${i&&s===a?"lit":"neutral"}"
                    aria-pressed=${i&&s===a?"true":"false"}
                    ?disabled=${n}
                    ${Z({tap:()=>this.setPreset(e,a)})}
                  >
                    ${me(cs(a))}
                  </button>`)}
            </div>`:d}
    </div>`}renderBody(){const e=this.config,i=e.entity,n=this.model();let r=d;if(i){const a=this.stateObj(),c=this.resident(i,a),h=fm(c,a,i);r=he(c,h.mood,{walk:h.walk,bubble:h.bubble})}const o=i?m`<span class="source link" ${Z({tap:()=>Ie(this,i)})}
          >${e.source||i} ⋯</span
        >`:d,s=(n==null?void 0:n.status)??"offline";return m`${r}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title??"Fan"}</span>
          ${o}
        </div>
        <div class="fan-main">
          ${this.renderWheel(n)}
          <div class="fan-info">
            <div class="label">Status</div>
            <div class="status ${s}">${n?um[s]:"No entity"}</div>
            ${n?m`<div class="label">Mode</div>
                    <div class="mode ${n.on?"":"idle"}">${hm(n)}</div>`:d}
            ${n!=null&&n.n?m`<div class="label">Speed ${n.on&&n.lvl?`${n.lvl}/${n.n}`:"--"}</div>
                    ${n.speeds?d:m`<div class="meter">
                            ${Array.from({length:n.n},(a,c)=>m`<i class=${n.on&&c<n.lvl?"lit":""}></i>`)}
                          </div>`}`:d}
          </div>
        </div>
        ${n?this.renderControls(n):d}
      </div>`}};un.cardType="boberopia-fan",un.styles=[P,ge,de,pe,ue,re,M`
      .link {
        position: relative;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      /*
       * The source link is about 17px tall; an invisible band centred on it makes the tap target
       * 40px without moving anything.
       */
      .link::after {
        content: '';
        position: absolute;
        top: calc(50% - 20px);
        right: 0;
        left: 0;
        height: 40px;
      }
      .fan-main {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .wheel {
        flex: none;
        width: 92px;
        height: 92px;
        border: 3px solid ${ke("outline")};
        border-radius: 50%;
        background: ${ke("skyLight")};
        box-shadow: 0 4px 0 ${ke("outline")};
        box-sizing: border-box;
        overflow: hidden;
      }
      .wheel.off {
        background: ${ke("beige")};
      }
      .wheel svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .blades {
        transform-origin: 50px 50px;
        transform-box: view-box;
      }
      .fan-info {
        min-width: 0;
        flex: 1 1 auto;
      }
      .label {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${ke("muted")};
      }
      .status {
        font-size: 24px;
        font-weight: 700;
        line-height: 1.15;
      }
      .status.offline {
        color: ${ke("alert")};
        font-weight: 700;
      }
      .status.standby {
        color: ${ke("muted")};
      }
      .mode {
        font-size: 15px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .mode.idle {
        color: ${ke("muted")};
      }
      .meter {
        display: flex;
        gap: 4px;
        margin-top: 4px;
      }
      .meter i {
        flex: 1 1 0;
        max-width: 22px;
        height: 10px;
        border: 2px solid ${ke("outline")};
        border-radius: 4px;
        background: #ffffff;
      }
      .meter i.lit {
        background: ${ke("butter")};
      }
      .controls {
        display: flex;
        flex-wrap: wrap;
        gap: 10px 8px;
        margin-top: 16px;
      }
      .controls .pwr {
        flex: 0 0 auto;
        min-width: 84px;
      }
      /* One brick per core step, wrapping like the terminal twin's segment grid. */
      .speeds {
        display: grid;
        flex-basis: 100%;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 44px), 1fr));
        gap: 10px 6px;
        min-width: 0;
      }
      .speeds .brick-btn {
        min-width: 0;
        padding-inline: 4px;
      }
      .presets {
        display: flex;
        flex-wrap: wrap;
        gap: 10px 8px;
        flex-basis: 100%;
      }
      .presets .brick-btn {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .none {
        color: ${ke("alert")};
        font-weight: 700;
      }
      @media (prefers-reduced-motion: no-preference) {
        .wheel.spin .blades {
          animation: boberopia-fan-spin 2s linear infinite;
          animation-duration: var(--boberopia-spin, 2s);
          animation-delay: var(--boberopia-spin-delay, 0s);
        }
        @keyframes boberopia-fan-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      }
    `];let ds=un;q({type:ds.cardType,name:"Boberopia Fan",description:"A fan or air purifier with a turning pinwheel, speed bricks and presets, with Breezle"},ds,S);function wm(t,e,i){const n=e==null?void 0:e.attributes.entity_picture;return{src:typeof n=="string"&&n&&!i.has(n)?n:void 0,label:t.label||t.entity,updated:e==null?void 0:e.state}}const ps=class extends j{constructor(){super(...arguments),this.failed=new Set}static getConfigForm(){return{schema:[$("title"),$("min")],computeLabel:B,computeHelper:e=>e.name==="title"?"Images are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["image"])??"image.example";return{type:`custom:${this.cardType}`,title:"SNAPSHOTS",images:[{entity:i,label:"last"}]}}validateConfig(e){if(!Array.isArray(e.images))throw new Error("images must be a list");if(e.images.some(i=>!(i!=null&&i.entity)))throw new Error("each image needs an entity")}watchedEntities(){return this.config.images.map(e=>e.entity)}tickMs(){return Di}getCardSize(){return 1+Math.ceil(this.config.images.length/3)*2}getGridOptions(){return{columns:12,rows:"auto"}}shotModel(e){var i;return wm(e,(i=this.hass)==null?void 0:i.states[e.entity],this.failed)}pictureFailed(e){this.failed.add(e),this.requestUpdate()}openImage(e){Ie(this,e.entity)}};ps.cardType="";let $m=ps;const Ne=t=>C(x(t)),us="Snapshots",hs="No data",ms="120px",xm="I can't see anything";function km(t,e){const i=mo(t,e);return i?`${i.value}${i.unit} ago`:hs}function vm(t,e){const i=t.filter(n=>{var r;return ei(n.entity,(r=n.stateObj)==null?void 0:r.state)});if(i.length){const n=i.length===1?i[0].shot.label:e;return{mood:i.length===t.length?"offline":"worried",bubble:`${n}: ${xm}`}}return{mood:t.some(n=>n.shot.src)?"happy":"asleep",bubble:null}}const hn=class za extends $m{connectedCallback(){super.connectedCallback(),N()}resident(){const e=G(this.config),i=e?le().find(o=>o.id===e):void 0;if(i)return i;const n=this.config.images,r=n.length?n[0].entity:void 0;return X({cardType:za.cardType,domain:r==null?void 0:r.split(".")[0],entityId:r})}renderShot(e,i,n){const{src:r,label:o,updated:s}=i,a=km(s,n);return m`<div
      class="shot"
      aria-label=${`${o}, ${a}`}
      ${Z({tap:()=>this.openImage(e)})}
    >
      <div class="pic">
        ${r?m`<img
                src=${r}
                loading="lazy"
                alt=""
                @error=${()=>{this.pictureFailed(r)}}
              />`:d}
        <span class="empty" aria-hidden=${r?"true":d}>${hs}</span>
      </div>
      <div class="cap">
        <span class="label" title=${o}>${o}</span><span class="age">${a}</span>
      </div>
    </div>`}renderBody(){const e=this.config,i=Date.now(),n=e.images.map(s=>{var a;return{im:s,entity:s.entity,shot:this.shotModel(s),stateObj:(a=this.hass)==null?void 0:a.states[s.entity]}}),r=vm(n,e.title||us),o=H({"--boberopia-min":e.min||ms});return m`${he(this.resident(),r.mood,{walk:!1,bubble:r.bubble})}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title||us}</span>
          <span class="source">Tap to open</span>
        </div>
        <div class="gallery" style=${o}>
          ${n.map(s=>this.renderShot(s.im,s.shot,i))}
        </div>
      </div>`}};hn.cardType="boberopia-gallery",hn.styles=[P,de,pe,ue,re,M`
      /* A little more room on top, so the resident's bubble clears the title. */
      ha-card {
        padding: 22px 14px 14px;
      }
      .identity {
        margin-block-end: 16px;
      }
      .gallery {
        display: grid;
        grid-template-columns: repeat(
          auto-fill,
          minmax(min(100%, var(--boberopia-min, ${C(ms)})), 1fr)
        );
        gap: 12px;
        padding-bottom: 4px;
      }
      /* One frame: a small brick tile that squashes when pressed. */
      .shot {
        box-sizing: border-box;
        min-width: 0;
        min-height: 40px;
        padding: 5px;
        background: ${Ne("wood")};
        border: 3px solid ${Ne("outline")};
        border-radius: 10px;
        box-shadow: 0 4px 0 ${Ne("outline")};
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .shot:active {
        transform: translateY(4px);
        box-shadow: 0 0 0 ${Ne("outline")};
      }
      .shot:focus-visible {
        outline: 3px solid ${Ne("skyDark")};
        outline-offset: 2px;
      }
      .pic {
        position: relative;
        display: grid;
        place-items: center;
        aspect-ratio: 4 / 3;
        overflow: hidden;
        border: 2px solid ${Ne("outline")};
        border-radius: 6px;
        background: linear-gradient(160deg, #3d3350, #241d2c);
      }
      .pic img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .empty {
        padding: 0 6px;
        font-size: 13px;
        font-weight: 600;
        color: #f3ecff;
        text-align: center;
      }
      .cap {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 6px;
        margin-top: 5px;
        padding: 3px 7px;
        font-size: 13px;
        line-height: 1.3;
        background: ${Ne("cream")};
        border: 2px solid ${Ne("outline")};
        border-radius: 999px;
      }
      .label {
        min-width: 0;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .age {
        flex: none;
        font-weight: 600;
        color: ${Ne("muted")};
        font-variant-numeric: tabular-nums;
      }
      /* The press squash eases only when motion is welcome. */
      @media (prefers-reduced-motion: no-preference) {
        .shot {
          transition: transform 80ms ease-out;
        }
      }
    `];let fs=hn;q({type:fs.cardType,name:"Boberopia Gallery",description:"Snapshot images in brick frames with their age, with Hootle; tap to open"},fs,S);function Cm(t,e){if(t===null)return"off";const i=n=>n!=null&&(e.invert?t<=n:t>=n);return i(e.bad)?"bad":i(e.warn)?"warn":"ok"}function Am(t,e=100){return t===null?0:Math.max(0,Math.min(1,t/(e||100)))}function bs(t,e){var i;const n=parseFloat(((i=t==null?void 0:t.states[e])==null?void 0:i.state)??"");return Number.isNaN(n)?null:n}function Mm(t,e){const i=bs(e,t.entity);return{level:Cm(i,t),pct:Am(i,t.max),valueText:i===null?null:D(e,Math.round(i),0),unit:t.unit??null,label:t.label??""}}function Fm(t,e){const i=r=>{const o=bs(e,r);if(t.format==="rate")return hu(e,o);if(t.decimals!==void 0&&o!==null)return D(e,o,t.decimals);const s=e==null?void 0:e.states[r];return s?oi(e,s):null},n=t.entities??(t.entity?[t.entity]:[]);return{label:t.label??"",values:n.map(i),unit:t.unit??"",cls:t.cls??null}}const gs=t=>t??[],ys=class extends j{static getConfigForm(){return{schema:[$("title"),$("source")],computeLabel:B,computeHelper:e=>e.name==="title"?"Items and footer are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["sensor"]);return{type:`custom:${this.cardType}`,title:"GAUGES",items:[{entity:i??"sensor.example",label:"VALUE",warn:70,bad:90}]}}validateConfig(e){if(!Array.isArray(e.items))throw new Error("items must be a list");if(e.items.some(i=>!(i!=null&&i.entity)))throw new Error("each item needs an entity");if(e.footer!==void 0&&!Array.isArray(e.footer))throw new Error("footer must be a list")}watchedEntities(){const e=this.config.items.map(i=>i.entity);for(const i of gs(this.config.footer))i&&(i.entity&&e.push(i.entity),e.push(...i.entities??[]));return e}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}gauges(){return this.config.items.map(e=>Mm(e,this.hass))}footer(){return gs(this.config.footer).filter(e=>e!==null).map(e=>Fm(e,this.hass))}};ys.cardType="";let Tm=ys;const hi=t=>C(x(t)),Em="I can't reach this device",Lm=Bt;function zm(t){return{pct:Math.round(t.pct*1e3)/10,level:Lm[t.level],valueText:t.valueText===null?"--":`${t.valueText}${t.unit??"%"}`}}function Sm(t){return t.values.map(e=>e??"--").join(" ")}const mi=t=>typeof t=="string"?t:void 0;function Nm(t,e,i,n){var r;const o=mi(i==null?void 0:i.attributes.friendly_name)||n,s=i==null?void 0:i.state;if(s===void 0||ne(s)==="offline")return{mood:"offline",bubble:s==="unknown"?null:`${o}: ${Em}`};const a=((r=t.say)==null?void 0:r.call(t,{state:s,attrs:i==null?void 0:i.attributes,name:o}))??null;return{mood:e.some(c=>c.level==="bad")||a!==null?"worried":"happy",bubble:a}}const mn=class Sa extends Tm{connectedCallback(){super.connectedCallback(),N()}willUpdate(e){super.willUpdate(e),this.toggleAttribute("data-quiet",this.config.items.length===0)}resident(e,i){const n=mi(this.config.creature),r=n?le().find(s=>s.id===n):void 0;if(r)return r;const o=i==null?void 0:i.attributes;return X({cardType:Sa.cardType,domain:e.split(".")[0],deviceClass:mi(o==null?void 0:o.device_class),icon:mi(o==null?void 0:o.icon),entityId:e})}renderGauge(e){const i=zm(e);return m`<div class="gauge ${i.level}">
      ${ai({pct:i.pct,level:i.level,label:e.label,valueText:i.valueText})}
    </div>`}renderFooter(e){const i=e.label?m`<span class="foot-label">${e.label}</span> `:d;return m`<span class="foot"
      >${i}<span class=${e.cls??"w"}>${Sm(e)}${e.unit}</span></span
    >`}renderBody(){var e;const i=this.config,n=this.gauges(),r=i.items.map((c,h)=>({it:c,m:n[h]})),o=this.footer();let s=d;const a=(e=i.items[0])==null?void 0:e.entity;if(a){const c=this.stateObj(a),h=this.resident(a,c),f=Nm(h,n,c,a);s=he(h,f.mood,{pose:{value:n[0].pct},walk:!1,bubble:f.bubble})}return m`${s}
      <div class="titled">
        ${st(i.title??"Gauges",i.source)}
        <div class="gauges">
          ${Me(r,(c,h)=>`${h}:${c.it.entity}`,c=>this.renderGauge(c.m))}
        </div>
        ${o.length?m`<div class="footer">${o.map(c=>this.renderFooter(c))}</div>`:d}
      </div>`}};mn.cardType="boberopia-gauges",mn.styles=[P,de,pe,ue,$t,ze,re,M`
      /* A card with no gauges has no resident, so no headroom above it. */
      :host([data-quiet]) {
        padding-top: 0;
      }
      /*
       * One row per gauge on a shared grid, so the labels, bars and values line up: each
       * energy row spans the grid and takes its columns (subgrid).
       */
      .gauges {
        display: grid;
        grid-template-columns: max-content minmax(0, 1fr) max-content;
        column-gap: 10px;
        row-gap: 10px;
        align-items: center;
      }
      .gauge {
        display: contents;
      }
      .gauges .energy-row {
        display: grid;
        grid-column: 1 / -1;
        grid-template-columns: subgrid;
        align-items: center;
      }
      .gauges .energy-label {
        min-width: 0;
        max-width: 9em;
        overflow-wrap: anywhere;
      }
      .gauges .energy-value {
        min-width: 3.2em;
      }
      .gauge.off .energy-label,
      .gauge.off .energy-value {
        color: ${hi("muted")};
      }
      .gauge.alert .energy-value {
        color: ${hi("alert")};
      }
      .footer {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin-top: 12px;
        padding-top: 8px;
        border-top: 2px dashed ${hi("beige")};
        font-size: 13px;
      }
      .foot-label {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${hi("muted")};
      }
      /* Narrow: the label sits above its bar and value. */
      @container (max-width: 279px) {
        .gauges .energy-row {
          grid-template-columns: minmax(0, 1fr) max-content;
          row-gap: 2px;
        }
        .gauges .energy-label {
          grid-column: 1 / -1;
          max-width: none;
        }
      }
    `];let ws=mn;q({type:ws.cardType,name:"Boberopia Gauges",description:"Gauges as energy bars with warn and bad thresholds, and Peeplet keeping watch"},ws,S);function at(t,e){const i=e?t==null?void 0:t.states[e]:void 0;return i?i.state:"unknown"}const fi=t=>t??[];function $s(t){return t==null||t===""?NaN:Number(t)}const Om=["none","unknown","unavailable",""];function Dm(t,e){const i=[];for(const n of fi(e.checks)){if(!(n!=null&&n.entity))continue;const r=at(t,n.entity);(n.bad?rt(n.bad).includes(r):r!==(rt(n.ok)[0]??"on"))&&i.push({kind:"check",text:n.message||n.entity})}for(const n of fi(e.limits)){if(!(n!=null&&n.entity))continue;const r=parseFloat(at(t,n.entity)),o=(f,b)=>b?parseFloat(at(t,b))+($s(n.offset)||0):$s(f),s=o(n.min,n.min_entity),a=o(n.max,n.max_entity),c=!Number.isNaN(s)&&r<=s,h=!Number.isNaN(a)&&r>=a;!Number.isNaN(r)&&(c||h)&&i.push({kind:"limit",text:n.message||n.entity})}if(e.problems_entity){const n=at(t,e.problems_entity);Om.includes(n)||i.push({kind:"fault",state:n})}return i}function jm(t,e){return!e.health_entity||at(t,e.health_entity)==="on"}function Im(t,e,i){const n=Dm(t,e);return{ok:jm(t,e)&&n.length===0,issues:n,uptime:e.uptime_entity?at(t,e.uptime_entity):null,timeText:go(t,i,!0)}}const xs=class extends j{constructor(){super(...arguments),this.meta=new Ct(this,()=>{var e;return{hass:this.hass,template:(e=this.maybeConfig)==null?void 0:e.meta}})}static getConfigForm(){return{schema:[$("prompt"),$("command"),$("tagline"),$("meta"),I("health_entity"),I("problems_entity"),I("uptime_entity"),Jt("sweep")],computeLabel:B,computeHelper:e=>e.name==="prompt"?"Checks and limits are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["binary_sensor"]);return{type:`custom:${this.cardType}`,health_entity:i??"binary_sensor.healthy"}}validateConfig(e){if(e.checks!==void 0&&!Array.isArray(e.checks))throw new Error("checks must be a list");if(e.limits!==void 0&&!Array.isArray(e.limits))throw new Error("limits must be a list")}watchedEntities(){const e=this.config,i=[e.entity,e.health_entity,e.problems_entity,e.uptime_entity];for(const n of fi(e.checks))i.push(n==null?void 0:n.entity);for(const n of fi(e.limits))i.push(n==null?void 0:n.entity,n==null?void 0:n.min_entity,n==null?void 0:n.max_entity);return i.filter(n=>!!n)}tickMs(){return 1e3}getCardSize(){return 3}getGridOptions(){return{columns:"full",rows:"auto"}}healthDown(){var e;const i=this.config.health_entity,n=i?(e=this.hass)==null?void 0:e.states[i]:void 0;return!!n&&n.state!=="on"}metaText(){return this.meta.value}model(){return Im(this.hass,this.config,new Date)}};xs.cardType="";let Bm=xs;const oe=t=>C(x(t)),fn=Object.freeze({tagline:"Boberopia",prompt:"",command:"Status"});function qm(t){return t.kind==="fault"?`Fault: ${He(t.state)}`:t.text}const Pm=u`
  <path d="M4 26 Q4 8 26 4 Q26 24 4 26 Z" fill="#B5DC8A" stroke="#5A4636" stroke-width="2.2"
    stroke-linejoin="round"></path>
  <path d="M5 25 Q12 15 21 9" fill="none" stroke="#5A4636" stroke-width="1.8"
    stroke-linecap="round"></path>
  <path d="M11 18 L10 13 M15 14 L18 15" fill="none" stroke="#6CB86A" stroke-width="1.8"
    stroke-linecap="round"></path>`,bn=class extends Bm{connectedCallback(){super.connectedCallback(),N()}cardClass(){return this.healthDown()?"bad":""}renderBody(){const e=this.config,i=this.model(),n=e.prompt??fn.prompt,r=i.ok?m`<span class="pill ok">All good</span>`:m`<span class="pill bad">Needs a look</span>
          <span class="issues"
            >${i.issues.map(qm).join(" \xB7 ")||"Health check failed"}</span
          >`,o=i.uptime!==null?m`<span class="up">Uptime <span class="uptime">${He(i.uptime)}</span> ·</span>`:d;return m`<div class="top">
        <span>${e.tagline??fn.tagline}</span>
        <span class="meta">${this.metaText()}</span>
      </div>
      <div class="title">
        <svg class="leaf" viewBox="0 0 30 30" width="26" height="26" aria-hidden="true">
          ${Pm}
        </svg>
        <span class="title-text"
          >${n?m`<span class="prompt">${n}</span> `:d}${e.command??fn.command}</span
        >
      </div>
      <div class="status">
        <span class="verdict">${r}</span
        ><span class="stamp">${o}<span class="time">${i.timeText}</span></span>
      </div>
      <span class="ledge" aria-hidden="true"></span>`}};bn.cardType="boberopia-header",bn.styles=[P,M`
      /* No creature peeks over a header, so no headroom above it. */
      :host {
        padding-top: 0;
      }
      ha-card {
        /* Room at the bottom for the ledge, inside the outline. */
        padding: 12px 16px 24px;
        overflow: hidden;
        container-type: inline-size;
      }
      /* The ledge: a row of small bricks along the card's bottom edge. */
      .ledge {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 12px;
        border-top: 3px solid ${oe("outline")};
        background-color: ${oe("wood")};
        background-image:
          linear-gradient(90deg, ${oe("outline")} 2px, transparent 2px),
          linear-gradient(
            0deg,
            transparent 5px,
            ${oe("outline")} 5px,
            ${oe("outline")} 6px,
            transparent 6px
          );
        background-size:
          28px 100%,
          100% 100%;
      }
      ha-card.bad .ledge {
        background-color: ${oe("alert")};
      }
      .top {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 2px 12px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${oe("muted")};
      }
      .top > span {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .title {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 6px 0 8px;
      }
      .leaf {
        flex: none;
        display: block;
      }
      .title-text {
        min-width: 0;
        font-size: clamp(20px, 7cqw, 30px);
        font-weight: 700;
        line-height: 1.2;
        overflow-wrap: anywhere;
      }
      /* The prompt is a greeting on its own line above the title, so any prompt and command
         read naturally together ("Welcome home", then "Living room"). */
      .prompt {
        display: block;
        color: ${oe("muted")};
        font-size: 0.6em;
        font-weight: 500;
      }
      .status {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 6px 14px;
        font-size: 13px;
      }
      .verdict {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 8px;
        min-width: 0;
      }
      .pill {
        flex: none;
        padding: 1px 10px;
        font-weight: 700;
        border: 2px solid ${oe("outline")};
        border-radius: 999px;
      }
      .pill.ok {
        background: ${oe("mint")};
      }
      /* Coral text stays bold. */
      .pill.bad {
        background: ${oe("alert")};
        color: #ffffff;
      }
      .issues {
        min-width: 0;
        color: ${oe("alert")};
        font-weight: 700;
        overflow-wrap: anywhere;
      }
      /* The uptime and the time each stay on one line; between them the stamp may wrap. */
      .stamp {
        display: flex;
        flex-wrap: wrap;
        gap: 0 6px;
        min-width: 0;
        color: ${oe("muted")};
        font-weight: 500;
      }
      .stamp > span {
        white-space: nowrap;
      }
      .uptime {
        color: ${oe("skyDark")};
        font-weight: 600;
      }
    `];let ks=bn;q({type:ks.cardType,name:"Boberopia Header",description:"A section title on a brick ledge with a leaf, the verdict and the time"},ks,S);function Hm(t,e,i,n){const r=t.attribute?e==null?void 0:e.attributes[t.attribute]:e==null?void 0:e.state,o=!!t.attribute&&(r==null||r===""),s=tu(r),a=o?"--":s??"unavailable",c=t.format==="ago"?"ago":t.format==="date"?"date":t.scale!==void 0||t.decimals!==void 0||t.format==="raw"?"value":"state";let h,f=null;if(o)h=null;else if(c==="ago")h=s??null,f=mo(s,i);else if(c==="date")h=ou(n,a)??a;else if(t.scale!==void 0||t.decimals!==void 0){const g=parseFloat(a);h=Number.isNaN(g)?a:D(n,g*(t.scale??1),t.decimals??0)}else c==="state"?h=(t.attribute?typeof r=="number"&&Number.isFinite(r):e!==void 0&&xo(e))?typeof r=="number"?D(n,r):$o(n,a):a:h=a;const b=rt(t.good).includes(a)?"good":rt(t.bad).includes(a)?"bad":["unavailable","unknown","--"].includes(a)?"dead":"normal",w=o?"":t.unit??(t.attribute||t.format==="ago"||t.format==="date"?"":(e==null?void 0:e.attributes.unit_of_measurement)??"");return{text:h,kind:c,ago:f,unit:w,status:b}}const vs=class extends j{static getConfigForm(){return{schema:[$("title"),$("source")],computeLabel:B,computeHelper:e=>e.name==="title"?"Rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=Ii(e,["sensor"]);return{type:`custom:${this.cardType}`,title:"STATUS",rows:i?[{entity:i,label:"Value"}]:[]}}validateConfig(e){if(!Array.isArray(e.rows))throw new Error("rows must be a list");if(e.rows.some(i=>!(i!=null&&i.entity)||!i.label))throw new Error("each row needs entity and label")}watchedEntities(){return this.config.rows.map(e=>e.entity)}tickMs(){return this.config.rows.some(e=>e.format==="ago")?Di:null}getCardSize(){return 1+Math.ceil(this.config.rows.length/2)}getGridOptions(){return{columns:12,rows:"auto"}}rowModel(e,i){var n;return Hm(e,(n=this.hass)==null?void 0:n.states[e.entity],i,this.hass)}openRow(e,i){_r(e.currentTarget,{entity:i.entity,tap_action:{action:"more-info"}},"tap")}onRowKey(e,i){e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),this.openRow(e,i))}};vs.cardType="";let Um=vs;const Ue=t=>C(x(t));function Qm(t,e){switch(t.kind){case"state":return me(e.replace(/_/g," "));case"ago":return t.ago?t.ago.justNow?"Just now":`${t.ago.value}${t.ago.unit} ago`:me(e);case"date":case"value":return e}}function Gm(t){return{text:t.text===null?"--":Qm(t,t.text),unit:t.unit,status:t.status}}function Zm(t){return t==="bad"?"worried":t==="dead"?"offline":"happy"}const gn=class Na extends Um{connectedCallback(){super.connectedCallback(),N()}renderRow(e,i,n){const{text:r,unit:o,status:s}=Gm(this.rowModel(e,n)),a=o?`${r} ${o}`:r,c=i===0?_(this.hass,{entity:e.entity,cardType:Na.cardType,creature:G(this.config),mood:Zm(s)}):d;return m`<div
      class="kv-row ${i===0?"with-head":""} ${s}"
      data-bober-own-action
      tabindex="0"
      role="button"
      @click=${h=>this.openRow(h,e)}
      @keydown=${h=>this.onRowKey(h,e)}
    >
      ${c}
      <span class="lbl" title=${e.label}>${e.label}</span>
      <span class="val ${s}" title=${a}
        >${r}${o?m` <span class="unit">${o}</span>`:d}</span
      >
    </div>`}renderBody(){const e=this.config,i=Date.now();return m`<div class="titled">
      ${st(e.title??"Status",e.source)}
      ${Me(e.rows,(n,r)=>`${r}:${n.entity}`,(n,r)=>this.renderRow(n,r,i))}
    </div>`}};gn.cardType="boberopia-kv",gn.styles=[P,ee,Be,re,M`
      ha-card {
        padding: 12px 14px;
      }
      .kv-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, max-content);
        align-items: center;
        column-gap: 10px;
        min-height: 40px;
        box-sizing: border-box;
        padding: 4px 6px;
        border-radius: 8px;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .kv-row + .kv-row {
        border-top: 2px dashed ${Ue("beige")};
        border-radius: 0;
      }
      .kv-row.with-head {
        grid-template-columns: auto minmax(0, 1fr) minmax(0, max-content);
      }
      .kv-row:hover {
        background: ${Ue("skyLight")};
      }
      .kv-row:focus-visible {
        outline: 3px solid ${Ue("skyDark")};
        outline-offset: -3px;
      }
      .lbl,
      .val {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lbl {
        color: ${Ue("muted")};
        font-weight: 500;
      }
      .val {
        text-align: end;
        font-weight: 700;
      }
      .val.good {
        color: ${Ue("leafInk")};
      }
      /* Coral text stays bold. */
      .val.bad {
        color: ${Ue("alert")};
        font-weight: 700;
      }
      .val.dead {
        color: ${Ue("muted")};
        font-weight: 500;
      }
      .unit {
        font-weight: 500;
        color: ${Ue("muted")};
      }
    `];let Cs=gn;q({type:Cs.cardType,name:"Boberopia Key/Value",description:"Labels and values in rows with a creature head; tap a row to open its entity"},Cs,S);function Ym(t){return Array.isArray(t)?t.flatMap(e=>R(e)&&Array.isArray(e.peers)?e.peers.filter(R):[]):[]}function As(t,e){let i=Number(e);Number.isFinite(i)||(i=0);let n=0;for(;Number(i.toFixed(n?1:0))>=1024&&n<4;)i/=1024,n++;return{power:n,text:D(t,i,n?1:0,{grouping:!1})}}function Ms(t){return typeof t!="number"||!Number.isFinite(t)?null:t<60?{value:Math.round(Math.max(t,0)),unit:"second"}:t<3600?{value:Math.round(t/60),unit:"minute"}:t<86400?{value:Math.round(t/3600),unit:"hour"}:{value:Math.round(t/86400),unit:"day"}}function Fs(t){return typeof t=="string"&&t!==""||typeof t=="number"?String(t):null}function Vm(t,e){return{connected:!!e.connected,name:typeof e.name=="string"&&e.name!==""?e.name.replace(/^peer_/,""):null,ips:Fs(e.allowed_ips),endpoint:e.endpoint!=="(none)"?Fs(e.endpoint):null,handshake:Ms(e.latest_handshake_age_seconds),rx:As(t,e.transfer_rx),tx:As(t,e.transfer_tx)}}function Wm(t,e){const i=Ym(t).map(n=>Vm(e,n));return{peers:i,live:i.filter(n=>n.connected).length}}const Ts=class extends j{static getConfigForm(){return{schema:[$("title"),I("entity")],computeLabel:B,computeHelper:e=>e.name==="entity"?"Sensor with an `interfaces` attribute: a list of interfaces, each with `peers`.":void 0}}static getStubConfig(e){return{type:`custom:${this.cardType}`,entity:wt(e,"sensor","interfaces")??"sensor.wireguard_peers"}}validateConfig(e){if(!e.entity)throw new Error("entity is required")}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}peersModel(){return Wm(Ke(this.hass,this.config.entity,"interfaces"),this.hass)}};Ts.cardType="";let Rm=Ts;function Ft(t){return typeof t=="string"&&t!==""?t:null}function Km(t){return{name:Ft(t.name),ip:Ft(t.ip),mac:Ft(t.mac),kind:Ft(t.kind),vendor:Ft(t.vendor),online:t.online===!0,seen:Ms(t.last_seen_age)}}function Xm(t){const e=(Array.isArray(t)?t:[]).filter(R).map(i=>Km(i));return{devices:e,online:e.filter(i=>i.online).length}}const Es=class extends j{static getConfigForm(){return{schema:[$("title"),I("entity")],computeLabel:B,computeHelper:e=>e.name==="entity"?"Sensor with a `devices` attribute: a list of devices.":void 0}}static getStubConfig(e){return{type:`custom:${this.cardType}`,entity:wt(e,"sensor","devices")??"sensor.lan_devices"}}validateConfig(e){if(!e.entity)throw new Error("entity is required")}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:"auto"}}devicesModel(){var e,i;const n=this.config.entity,r=(i=(e=this.hass)==null?void 0:e.states[n])==null?void 0:i.state;return{...Xm(Ke(this.hass,n,"devices")),stale:r===void 0||r==="unknown"||r==="unavailable"}}};Es.cardType="";let Jm=Es;const Oe=t=>C(x(t)),_m={0:"B",1:"K",2:"M",3:"G",4:"T"},ef={second:"s",minute:"m",hour:"h",day:"d"},yn=24,tf="WireGuard peers unavailable",Ls=t=>`${t.text}${_m[t.power]}`,zs=t=>t?`${t.value}${ef[t.unit]}`:"Never",nf=t=>t.connected?"happy":"asleep",rf=["Peer","Link","VPN IP","Endpoint","Handshake","RX / TX"],wn=class Oa extends Rm{connectedCallback(){super.connectedCallback(),N()}head(e){return _(this.hass,{entity:this.config.entity,cardType:Oa.cardType,creature:G(this.config),mood:e,size:yn})}renderRow(e){const i=e.connected,n=e.name??"?",r=e.endpoint??"\u2014",o=e.ips??"\u2014",s=zs(e.handshake),a=`\u2193${Ls(e.rx)}`,c=`\u2191${Ls(e.tx)}`,h=m`<span class="c">${a}</span> <span class="a">${c}</span>`,f=`${o} \xB7 hs ${s} \xB7 ${a} ${c}`;return m`<div class="prow ${i?"live":"idle"}">
      ${this.head(nf(e))}
      <span class="pname ell" title=${n}>${n}</span>
      <span class="pill ${i?"live":"idle"}">${i?"Live":"Idle"}</span>
      <span class="cell xs c ell" title=${o}>${o}</span>
      <span class="cell xs d ell" title=${r}>${r}</span>
      <span class="cell xs hs ${i?"live":"d"}">${s}</span>
      <span class="cell xs ell" title=${`${a} ${c}`}>${h}</span>
      <span class="sm-only d ell" title=${f}
        ><span class="c">${o}</span> · hs ${s} · ${h}</span
      >
    </div>`}renderBody(){var e,i;const n=this.config,{peers:r,live:o}=this.peersModel(),s=ne((i=(e=this.hass)==null?void 0:e.states[n.entity])==null?void 0:i.state)==="offline";return m`<div class="titled">
      <div class="title">
        <span class="title-text">${n.title||"WireGuard peers"}</span>
        <span class="source verdict"
          ><span class="g">${o} live</span> / ${r.length} known</span
        >
      </div>
      <div class="peers">
        <div class="prow head"><span></span>${rf.map(a=>m`<span>${a}</span>`)}</div>
        ${r.length?Me(r,(a,c)=>`${c}:${a.name??""}`,a=>this.renderRow(a)):m`<div class="empty">
                ${this.head(s?"offline":"asleep")}<span>${tf}</span>
              </div>`}
      </div>
    </div>`}};wn.cardType="boberopia-wg-peers",wn.styles=[P,ee,ze,re,M`
      /* Heads live in the rows; no creature peeks over the card, so no headroom. */
      :host {
        padding-top: 0;
      }
      ha-card {
        padding: 12px 14px;
      }
      .verdict .g {
        font-weight: 700;
      }
      .prow {
        display: grid;
        grid-template-columns:
          ${yn}px minmax(0, 1.3fr) 64px 112px minmax(0, 1.4fr)
          84px minmax(0, 1fr);
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 36px;
        padding: 3px 4px;
        box-sizing: border-box;
      }
      .prow + .prow {
        border-top: 2px dashed ${Oe("beige")};
      }
      .prow.head {
        min-height: 0;
        padding-bottom: 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${Oe("muted")};
      }
      .prow.head span {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pname {
        font-weight: 700;
      }
      .prow.idle .pname {
        color: ${Oe("muted")};
        font-weight: 600;
      }
      /* The link pill: mint and leaf ink while live, beige and muted while idle. */
      .pill {
        justify-self: start;
        padding: 1px 8px;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.4;
        white-space: nowrap;
        border: 2px solid ${Oe("outline")};
        border-radius: 999px;
      }
      .pill.live {
        background: ${Oe("mint")};
        color: ${Oe("leafInk")};
      }
      .pill.idle {
        background: ${Oe("beige")};
        color: ${Oe("muted")};
        font-weight: 600;
      }
      .cell {
        min-width: 0;
        font-size: 13px;
      }
      .hs.live {
        font-weight: 700;
      }
      .sm-only {
        display: none;
      }
      .empty {
        display: flex;
        align-items: center;
        gap: 8px;
        color: ${Oe("muted")};
        font-weight: 500;
      }
      /* Narrow: head, name and pill on the first line; the details below, muted. */
      @container (max-width: 599px) {
        .prow {
          grid-template-columns: ${yn}px minmax(0, 1fr) auto;
          row-gap: 0;
        }
        .prow > .xs {
          display: none;
        }
        .prow .sm-only {
          display: block;
          grid-column: 2 / -1;
          font-size: 12px;
        }
        .prow.head {
          display: none;
        }
        .prow.head + .prow {
          border-top: none;
        }
      }
    `];let Ss=wn;q({type:Ss.cardType,name:"Boberopia WireGuard Peers",description:"WireGuard peers in rows with a Wiffle head each: link, endpoint, handshake, traffic"},Ss,S);const Fe=t=>C(x(t)),$n=24,of=["IP","Device","Kind","Vendor","State","Seen"],xn=class Da extends Jm{connectedCallback(){super.connectedCallback(),N()}head(e){return _(this.hass,{entity:this.config.entity,cardType:Da.cardType,creature:G(this.config),mood:e,size:$n})}renderRow(e,i){const n=e.online,r=n?"on":"off",o=zs(e.seen),s=e.ip??"\u2014",a=[e.name,e.mac].filter(Boolean).join(" \xB7 "),c=[e.kind,`seen ${o}`,e.vendor].filter(Boolean).join(" \xB7 ");return m`<div class="drow ${r}">
      ${this.head(i?"offline":n?"happy":"asleep")}
      <span class="cell xs c ell">${s}</span>
      <span class="dname ell ${e.name?"":"unnamed"}" title=${a}>${e.name??"Unnamed"}</span>
      <span class="cell xs d ell">${e.kind??"\u2014"}</span>
      <span class="cell xs d ell" title=${e.vendor??""}>${e.vendor??"\u2014"}</span>
      <span class="pill ${r}">${n?"Online":"Offline"}</span>
      <span class="cell xs d">${o}</span>
      <span class="sm-only d ell" title=${`${s} \xB7 ${c}`}
        ><span class="c">${s}</span> · ${c}</span
      >
    </div>`}renderBody(){const{devices:e,online:i,stale:n}=this.devicesModel();return m`<div class="titled">
      <div class="title">
        <span class="title-text">${this.config.title||"Devices at home"}</span>
        <span class="source verdict"
          >${n?m`<span class="r">Scan stopped</span>`:m`<span class="g">${i} online</span> / ${e.length} known`}</span
        >
      </div>
      <div class="devices">
        <div class="drow head"><span></span>${of.map(r=>m`<span>${r}</span>`)}</div>
        ${e.length?Me(e,(r,o)=>r.mac??o,r=>this.renderRow(r,n)):m`<div class="empty">
                ${this.head(n?"offline":"asleep")}<span>No devices found</span>
              </div>`}
      </div>
    </div>`}};xn.cardType="boberopia-lan-devices",xn.styles=[P,ee,ze,re,M`
      /* Heads live in the rows; no creature peeks over the card, so no headroom. */
      :host {
        padding-top: 0;
      }
      ha-card {
        padding: 12px 14px;
      }
      .verdict .g {
        font-weight: 700;
      }
      .drow {
        display: grid;
        grid-template-columns:
          ${$n}px 112px minmax(0, 1.4fr) 76px
          minmax(0, 1.2fr) 78px 48px;
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 36px;
        padding: 3px 4px;
        box-sizing: border-box;
      }
      .drow + .drow {
        border-top: 2px dashed ${Fe("beige")};
      }
      .drow.head {
        min-height: 0;
        padding-bottom: 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${Fe("muted")};
      }
      .drow.head span {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dname {
        font-weight: 700;
      }
      .drow.off .dname {
        color: ${Fe("muted")};
        font-weight: 600;
      }
      /* The state pill: mint and leaf ink while online, beige and muted while offline. */
      .pill {
        justify-self: start;
        padding: 1px 8px;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.4;
        white-space: nowrap;
        border: 2px solid ${Fe("outline")};
        border-radius: 999px;
      }
      .pill.on {
        background: ${Fe("mint")};
        color: ${Fe("leafInk")};
      }
      .pill.off {
        background: ${Fe("beige")};
        color: ${Fe("muted")};
        font-weight: 600;
      }
      .cell {
        min-width: 0;
        font-size: 13px;
      }
      .dname.unnamed {
        font-style: italic;
        color: ${Fe("muted")};
      }
      .sm-only {
        display: none;
      }
      .empty {
        display: flex;
        align-items: center;
        gap: 8px;
        color: ${Fe("muted")};
        font-weight: 500;
      }
      /* Narrow: head, name and pill on the first line; the details below, muted. */
      @container (max-width: 599px) {
        .drow {
          grid-template-columns: ${$n}px minmax(0, 1fr) auto;
          row-gap: 0;
        }
        .drow > .xs {
          display: none;
        }
        .drow .sm-only {
          display: block;
          grid-column: 2 / -1;
          font-size: 12px;
        }
        .drow.head {
          display: none;
        }
        .drow.head + .drow {
          border-top: none;
        }
      }
    `];let Ns=xn;q({type:Ns.cardType,name:"Boberopia LAN Devices",description:"Devices on the network in rows with a Wiffle head each: address, name, maker, last answer"},Ns,S);function sf(t,e,i){var n;const r=e?(n=i==null?void 0:i.states[e])==null?void 0:n.state:void 0,o=parseFloat(r??"");return Number.isNaN(o)?null:D(i,o*(t.scale??1),t.decimals??0)}const Os=class extends j{static getConfigForm(){return{schema:[$("title"),$("source")],computeLabel:B,computeHelper:e=>e.name==="title"?"Columns and rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(){return{type:`custom:${this.cardType}`,title:"STATS",columns:["TODAY","WEEK"],rows:[]}}validateConfig(e){if(!Array.isArray(e.columns))throw new Error("columns must be a list");if(!Array.isArray(e.rows))throw new Error("rows must be a list");if(e.rows.some(i=>!i||!Array.isArray(i.entities)))throw new Error("each row needs an entities list")}watchedEntities(){return this.config.rows.flatMap(e=>e.entities.filter(i=>!!i))}getCardSize(){return 1+Math.ceil((this.config.rows.length+1)/2)}getGridOptions(){return{columns:12,rows:"auto"}}cell(e,i){return sf(e,i,this.hass)}columnCount(){return Math.max(this.config.columns.length,1)}};Os.cardType="";let af=Os;const Qe=t=>C(x(t)),lf=t=>t??"--",cf=24,df=t=>t.entities.find(e=>!!e),pf=t=>t.some(e=>e!==null)?"happy":"offline",kn=class ja extends af{connectedCallback(){super.connectedCallback(),N()}renderCell(e,i,n){const r=lf(i),o=i!==null&&e.unit?e.unit:"",s=o?`${r} ${o}`:r,a=i===null?"missing":e.cls||"w";return m`<span
      class="cell ${i===null?"missing":""}"
      title=${n?`${n}: ${s}`:s}
    >
      <span class="cap">${n}</span>
      <span class="num ${a}"
        >${r}${o?m`<span class="unit"> ${o}</span>`:d}</span
      >
    </span>`}renderRow(e){const i=this.config.columns,n=e.entities.map(o=>this.cell(e,o)),r=_(this.hass,{entity:df(e),cardType:ja.cardType,creature:G(this.config),mood:pf(n),size:cf});return m`<div class="row mrow">
      <span class="rlabel">${r}<span class="lbl" title=${e.label}>${e.label}</span></span>
      ${n.map((o,s)=>this.renderCell(e,o,s<i.length?i[s]:""))}
    </div>`}renderBody(){const e=this.config,i={"--boberopia-cols":String(this.columnCount())};return m`<div class="titled">
      ${st(e.title??"Stats",e.source)}
      <div class="matrix" style=${H(i)}>
        <div class="row head mrow">
          <span></span
          >${e.columns.map(n=>m`<span class="col" title=${n}>${n}</span>`)}
        </div>
        ${Me(e.rows,(n,r)=>`${r}:${n.label}`,n=>this.renderRow(n))}
      </div>
    </div>`}};kn.cardType="boberopia-matrix",kn.styles=[P,ee,ze,re,M`
      :host {
        padding-top: 0;
      }
      ha-card {
        padding: 12px 14px;
      }
      .matrix {
        display: grid;
        row-gap: 8px;
      }
      .mrow {
        display: grid;
        grid-template-columns: minmax(0, 1.4fr) repeat(var(--boberopia-cols, 1), minmax(0, 1fr));
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .head .col {
        min-width: 0;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${Qe("muted")};
        text-align: end;
        padding-inline-end: 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .rlabel {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .lbl {
        min-width: 0;
        font-weight: 600;
        color: ${Qe("ink")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* A cell is a small brick: cream, a thin outline and a short solid shadow. */
      .cell {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        justify-content: center;
        min-width: 0;
        min-height: 32px;
        box-sizing: border-box;
        padding: 3px 8px;
        background: #ffffff;
        border: 2px solid ${Qe("outline")};
        border-radius: 8px;
        box-shadow: 0 2px 0 ${Qe("outline")};
      }
      .cell.missing {
        background: ${Qe("beige")};
      }
      .cap {
        display: none;
      }
      .num {
        max-width: 100%;
        font-size: 15px;
        font-weight: 700;
        line-height: 1.2;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* The markup colour classes set their own weight; numbers stay bold, coral too. */
      .num.g,
      .num.c,
      .num.a,
      .num.r,
      .num.w {
        font-weight: 700;
      }
      .num.missing {
        color: ${Qe("muted")};
        font-weight: 500;
      }
      .unit {
        font-size: 11px;
        font-weight: 500;
        color: ${Qe("muted")};
      }
      /* Narrow: the column names move into the bricks, the label takes its own line and
         the bricks wrap. */
      @container (max-width: 419px) {
        .row.head {
          display: none;
        }
        .mrow {
          grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
        }
        .rlabel {
          grid-column: 1 / -1;
        }
        .cap {
          display: block;
          max-width: 100%;
          font-size: 11px;
          font-weight: 600;
          color: ${Qe("muted")};
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    `];let Ds=kn;q({type:Ds.cardType,name:"Boberopia Matrix",description:"A table of numbers as small bricks, one row per metric with a creature head"},Ds,S);function uf(t,e,i,n,r){return Math.min(n,Math.max(i,+(t+e).toFixed(r)))}function js(t,e){if(t==null||t==="")return e;const i=Number(t);return Number.isFinite(i)?i:e}function Is(t){const e=t==null||t===""?NaN:Number(t);return Number.isFinite(e)&&e>0?e:void 0}function hf(t,e,i){if(!t.entity||!e)return null;const n=e.attributes,r=parseFloat(e.state),o=Number.isNaN(r),s=Is(t.step)??Is(n.step)??1,a=js(n.min,-1/0),c=js(n.max,1/0),h=(String(s).split(".")[1]??"").length;return{entityId:t.entity,name:t.name||n.friendly_name||t.entity,value:o?null:r,valueText:o?null:D(i,r,h),unit:typeof n.unit_of_measurement=="string"&&n.unit_of_measurement!==""?n.unit_of_measurement:null,step:s,range:Number.isFinite(a)&&Number.isFinite(c)?{min:a,max:c}:null,canDecrease:!o&&!(r<=a),canIncrease:!o&&!(r>=c),next:f=>o?null:uf(r,f,a,c,h)}}const Bs=class extends j{static getConfigForm(){return{schema:[I(),$("name"),Ce("step")],computeLabel:B}}static getStubConfig(e){const i=J(e,["number","input_number"]);return{type:`custom:${this.cardType}`,entity:i??"number.example"}}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:"auto"}}model(){return hf(this.config,this.stateObj(),this.hass)}stepBy(e,i){const n=e.next(i);n!==null&&qe(this.hass,e.entityId.split(".")[0],"set_value",{entity_id:e.entityId,value:n})}};Bs.cardType="";let mf=Bs;const lt=t=>C(x(t));function ff(t){return(t==null?void 0:t.value)==null?"offline":"happy"}const vn=class Ia extends mf{connectedCallback(){super.connectedCallback(),N()}head(e){const i=this.config.entity;return i?_(this.hass,{entity:i,cardType:Ia.cardType,creature:G(this.config),mood:ff(e)}):d}renderBody(){const e=this.model();if(!e)return m`<div class="head-row">${this.head(e)}<span class="none">No entity</span></div>`;const i=e.entityId,n=e.range?` \xB7 ${D(this.hass,e.range.min)}\u2013${D(this.hass,e.range.max)}`:"";return m`<div class="head-row">
        ${this.head(e)}
        <span class="head-text" title=${`${e.name}${n}`}
          ><span class="name small-name">${e.name}</span>${n?m`<span class="range">${n}</span>`:d}</span
        >
      </div>
      <div class="step">
        <button
          class="brick-btn neutral minus"
          aria-label="Decrease ${e.name}"
          ?disabled=${!e.canDecrease}
          ${Z({tap:()=>this.stepBy(e,-e.step)})}
        >
          −
        </button>
        <div
          class="step-val ${e.valueText===null?"missing":""}"
          aria-label="${e.name}: ${e.valueText??"--"}${e.unit?` ${e.unit}`:""}"
          ${Z({tap:()=>Ie(this,i)})}
        >
          <span>${e.valueText??"--"}</span>
          ${e.unit?m`<span class="unit">${e.unit}</span>`:d}
        </div>
        <button
          class="brick-btn neutral plus"
          aria-label="Increase ${e.name}"
          ?disabled=${!e.canIncrease}
          ${Z({tap:()=>this.stepBy(e,e.step)})}
        >
          +
        </button>
      </div>`}};vn.cardType="boberopia-number",vn.styles=[P,ge,ee,Be,M`
      ha-card {
        padding: 10px 12px 14px;
      }
      .head-row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        column-gap: 8px;
        margin-bottom: 8px;
        font-size: 14px;
      }
      .head-text {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .range {
        font-weight: 500;
        color: ${lt("muted")};
      }
      .step {
        display: grid;
        grid-template-columns: 48px minmax(0, 1fr) 48px;
        gap: 8px;
        align-items: stretch;
      }
      .step .brick-btn {
        min-width: 0;
        padding: 4px 0;
        font-size: 22px;
        font-weight: 700;
        line-height: 1;
      }
      .step-val {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        column-gap: 4px;
        min-width: 0;
        min-height: 40px;
        box-sizing: border-box;
        padding: 2px 6px;
        border: 2px dashed ${lt("beige")};
        border-radius: 10px;
        font-size: 19px;
        font-weight: 700;
        color: ${lt("skyDark")};
        overflow-wrap: anywhere;
        text-align: center;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .step-val.missing {
        color: ${lt("muted")};
      }
      .unit {
        font-size: 13px;
        font-weight: 500;
        color: ${lt("muted")};
      }
      /* Coral text stays bold. */
      .none {
        color: ${lt("alert")};
        font-weight: 700;
      }
    `];let qs=vn;q({type:qs.cardType,name:"Boberopia Number",description:"A stepper with \u2212 and + bricks and a creature head for number entities"},qs,S);const Cn=["s","m","l"],Ps=["spin","float","pulse"],bf=["title","source","body","icon","icon_color","icon_anim"],gf=["title","source","body"],Tt=t=>typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):"",Hs=class extends j{constructor(){super(...arguments),this.templates=Object.fromEntries(bf.map(e=>[e,new Ct(this,()=>{var i;return{hass:this.hass,template:Tt((i=this.maybeConfig)==null?void 0:i[e])}})]))}static getConfigForm(){return{schema:[$("title"),$("source",{multiline:!0}),$("body",{multiline:!0}),nt(),$("icon_color"),yt("icon_anim",[...Ps]),I(),yt("size",[...Cn]),Ae("tap_action"),Ae("hold_action")],computeLabel:B,computeHelper:e=>e.name==="source"||e.name==="body"?Oo:void 0}}static getStubConfig(){return{type:`custom:${this.cardType}`,title:"PANEL",body:"hello"}}validateConfig(e){const i=this.constructor.cardType;if(gf.every(r=>Tt(e[r])===""))throw new Error(`${i}: set at least one of title, source, body`);const n=e.size;if(n!=null&&!Cn.includes(n))throw new Error(`${i}: size must be one of ${Cn.join(", ")} (got ${JSON.stringify(n)})`)}size(){return this.config.size??"m"}hasHead(){return Tt(this.config.title)!==""||Tt(this.config.source)!==""}hasBody(){return Tt(this.config.body)!==""}fieldText(e){return this.templates[e].value}iconModel(){const e=this.fieldText("icon").trim();if(e==="")return null;const i=this.fieldText("icon_anim").trim();return{icon:e,color:this.fieldText("icon_color").trim(),anim:Ps.includes(i)?i:""}}getCardSize(){return this.hasBody()?3:1}getGridOptions(){return{columns:12,rows:"auto"}}};Hs.cardType="";let yf=Hs;const Us=t=>C(x(t)),wf=new Set(["lightning","lightning-rainy","hail","exceptional"]),$f="I can't reach this device",xf=new Set(["on","cooking","preheating","heating","baking","frying","running","working","busy","drying","dehumidifying","humidifying","purifying","cleaning"]),bi=t=>typeof t=="string"?t:void 0;function kf(t,e,i){var n;const r=bi(e==null?void 0:e.attributes.friendly_name)||i,o=e==null?void 0:e.state;if(o===void 0||ne(o)==="offline")return{mood:"offline",bubble:o==="unknown"?null:`${r}: ${$f}`,walk:!1};if(i.startsWith("weather."))return{mood:wf.has(o.toLowerCase())?"worried":"happy",bubble:null,walk:!1};if(t.id==="tockle"&&Number.isFinite(Number(o))&&Number(o)>0)return{mood:"busy",bubble:null,walk:!1};const s=o.toLowerCase(),a=((n=t.say)==null?void 0:n.call(t,{state:o,attrs:e==null?void 0:e.attributes,name:r}))??null,c=a!==null&&gr.has(s)?"happy":ne(o,{attention:a!==null,active:xf.has(s)});return{mood:c,bubble:a,walk:c==="busy"}}const An=class Ba extends yf{connectedCallback(){super.connectedCallback(),N()}cardClass(){return"panel-card"}resident(e,i){const n=bi(this.config.creature),r=n?le().find(s=>s.id===n):void 0;if(r)return r;const o=i==null?void 0:i.attributes;return X({cardType:Ba.cardType,domain:e.split(".")[0],deviceClass:bi(o==null?void 0:o.device_class),icon:bi(o==null?void 0:o.icon),entityId:e})}willUpdate(e){super.willUpdate(e),this.setAttribute("data-size",this.size()),this.toggleAttribute("data-quiet",!this.config.entity)}renderTitleRow(){if(!this.hasHead())return d;const e=this.fieldText("title"),i=this.fieldText("source");return m`<div class="title${e?"":" source-only"}">
      ${e?m`<span class="title-text">${e}</span>`:d}
      ${i?m`<span class="source">${Ki(i)}</span>`:d}
    </div>`}sideIcon(){const e=this.iconModel();if(!e)return d;const i=_t(e.color.trim()||void 0);return ro(e.icon,30,{cls:e.anim,style:i?{color:i}:{}})}renderBody(){const e=this.config.entity;let i=d;if(e){const a=this.stateObj(),c=this.resident(e,a),h=kf(c,a,e);i=he(c,h.mood,{walk:h.walk,bubble:h.bubble})}const n=this.renderTitleRow(),r=this.hasBody()?m`<div class="body">${Ki(this.fieldText("body"))}</div>`:d,o=this.sideIcon();let s;return o===d?s=m`${n}${r}`:r!==d?s=m`${n}
        <div class="with-icon">
          <div class="text">${r}</div>
          <div class="side">${o}</div>
        </div>`:s=m`<div class="with-icon">
        <div class="text">${n}</div>
        <div class="side">${o}</div>
      </div>`,m`${i}
      <div class="panel">${s}</div>`}};An.cardType="boberopia-panel",An.styles=[P,de,pe,ue,ze,M`
      /* A text-only panel has no resident, so no headroom above it. */
      :host([data-quiet]) {
        padding-top: 0;
      }
      :host([data-size='s']) ha-card {
        font-size: 12px;
      }
      :host([data-size='m']) ha-card {
        font-size: 14px;
      }
      :host([data-size='l']) ha-card {
        font-size: 18px;
      }
      ha-card.hold {
        cursor: pointer;
      }
      .panel {
        container-type: inline-size;
        min-width: 0;
      }
      .title {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        column-gap: 12px;
        row-gap: 2px;
      }
      .title-text {
        min-width: 0;
        font-size: 1.15em;
        font-weight: 700;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .source {
        min-width: 0;
        margin-inline-start: auto;
        font-size: 0.9em;
        font-weight: 500;
        color: ${Us("muted")};
        text-align: end;
        overflow-wrap: anywhere;
      }
      /* With no title, the source is the whole row and reads from the start. */
      .title.source-only .source {
        margin-inline-start: 0;
        text-align: start;
      }
      /* On a narrow card the source drops under the title. */
      @container (max-width: 279px) {
        .source {
          flex-basis: 100%;
          text-align: start;
        }
      }
      /* With an icon: the body (or, with no body, the title row) beside the icon on the right. */
      .with-icon {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .text {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .side {
        flex: none;
        align-self: center;
      }
      .side ha-icon {
        --mdc-icon-size: var(--bober-icon-size, 30px);
        display: block;
        width: var(--bober-icon-size, 30px);
        height: var(--bober-icon-size, 30px);
      }
      @media (prefers-reduced-motion: no-preference) {
        .side .spin {
          animation: boberopia-icon-spin 18s linear infinite;
        }
        .side .float {
          animation: boberopia-icon-float 3.2s ease-in-out infinite;
        }
        .side .pulse {
          animation: boberopia-icon-pulse 1.6s ease-in-out infinite;
        }
        @keyframes boberopia-icon-spin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes boberopia-icon-float {
          50% {
            transform: translateY(-3px);
          }
        }
        @keyframes boberopia-icon-pulse {
          50% {
            opacity: 0.4;
          }
        }
      }
      .body {
        min-width: 0;
        line-height: 1.4;
        overflow-wrap: anywhere;
      }
      .title + .body,
      .title + .with-icon {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 2px dashed ${Us("beige")};
      }
    `];let Qs=An;q({type:Qs.cardType,name:"Boberopia Panel",description:"A free-form text panel with live markup, and the appliance creature living on it"},Qs,S);const Et=t=>typeof t=="string"&&t!==""?t:void 0;function Gs(t,e){if(t==null||t===""||typeof t=="object"||typeof t=="boolean")return null;const i=Number(t);return Number.isFinite(i)?e(i):null}function vf(t,e,i,n){const r=di(i).find(f=>f.name===t)??{},o=di(e).find(f=>f.name===t)??{},s=(Et(o.state)??Et(r.state)??"unknown").toLowerCase(),a=(Et(o.health)??"").toLowerCase(),c=s==="restarting"||a==="unhealthy",h=(Et(o.status)??"").replace(/^Up /,"");return{state:s,health:a&&a!=="none"?a:null,status:c?"alarm":s==="running"?"running":"other",cpuText:Gs(r.cpu_percent,f=>D(n,f,1)),memText:Gs(r.memory_usage_mib,f=>D(n,Math.round(f),0,{grouping:!1})),uptime:h||null}}const Cf='No default: the card never calls a service itself. Choose "Perform action" and add a confirmation in YAML, e.g. `tap_action: {action: perform-action, perform_action: rest_command.docker_restart, data: {name: web}, confirmation: {text: "Restart web?"}}`. Home Assistant asks first and runs it.',Zs=class extends j{static getConfigForm(){return{schema:[$("name"),nt(),$("container_name"),I("containers_entity"),I("stats_entity"),$("icon_color"),$("border_color"),Ae("tap_action"),Ae("hold_action")],computeLabel:B,computeHelper:e=>{switch(e.name){case"container_name":return"Container to show; defaults to `tap_action.data.name`.";case"containers_entity":return"Sensor with a `containers` attribute: [{name, state, health, status}].";case"stats_entity":return"Sensor with a `containers` attribute: [{name, cpu_percent, memory_usage_mib}].";case"tap_action":return Cf;case"hold_action":return"Default: more-info of the containers sensor.";default:return}}}}static getStubConfig(e){return{type:`custom:${this.cardType}`,name:"Restart",container_name:"my-container",containers_entity:wt(e,"sensor","containers")??"sensor.docker_containers",stats_entity:"sensor.docker_container_stats"}}validateConfig(e){if(!e.containers_entity)throw new Error("containers_entity is required");if(!e.stats_entity)throw new Error("stats_entity is required")}watchedEntities(){return[this.config.containers_entity,this.config.stats_entity]}defaultActions(){return{hold_action:{action:"more-info",entity:this.config.containers_entity}}}getCardSize(){return 1}getGridOptions(){return{columns:6,rows:1}}containerName(){var e;const i=this.config,n=(e=i.tap_action)==null?void 0:e.data;return i.container_name||(R(n)?Et(n.name)??"":"")}model(){const e=this.config;return vf(this.containerName(),Ke(this.hass,e.containers_entity,"containers"),Ke(this.hass,e.stats_entity,"containers"),this.hass)}};Zs.cardType="";let Af=Zs;const gi=t=>C(x(t));function Mf(t){const e=t.cpuText===null?"--":`${t.cpuText}%`,i=t.memText===null?"--":`${t.memText}M`;return{cls:t.status,text:`${me(t.state)}${t.health?` / ${t.health}`:""}`,sub:` \xB7 cpu ${e} \xB7 ${i}${t.uptime?` \xB7 ${t.uptime}`:""}`}}function Ys(t,e){return ne(e)==="offline"||t.state==="unknown"?"offline":t.status==="alarm"?"worried":t.status==="running"?"happy":"asleep"}const Mn=class qa extends Af{connectedCallback(){super.connectedCallback(),N()}cardClass(){var e;const i=this.model();return`brick-btn ${Ys(i,(e=this.stateObj(this.config.containers_entity))==null?void 0:e.state)==="offline"?"dead":i.status==="alarm"?"alarm":""}`}cardStyle(){var e;const i=_t(((e=this.config.border_color)==null?void 0:e.trim())||void 0);return{...ti(this.config.icon_color),...i?{"border-color":i}:{}}}renderBody(){var e;const i=this.config,n=this.model(),r=Mf(n);return m`${_(this.hass,{entity:i.containers_entity,icon:i.icon||void 0,cardType:qa.cardType,creature:G(i),reaction:n.state,mood:Ys(n,(e=this.stateObj(i.containers_entity))==null?void 0:e.state)})}
      <span class="name small-name" title=${i.name??""}>${i.name??""}</span>
      <span class="details" title=${`${r.text}${r.sub}`}
        ><span class="st-${r.cls}">${r.text}</span><span class="sub">${r.sub}</span></span
      >`}};Mn.cardType="boberopia-restart-button",Mn.styles=[P,ge,ee,Be,ii,M`
      ha-card.brick-btn {
        grid-template-areas: 'i n' 'i details';
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 8px;
        row-gap: 1px;
        align-content: center;
        min-height: 50px;
      }
      ha-card.brick-btn.alarm {
        background: ${gi("peach")};
      }
      .entity-head {
        grid-area: i;
      }
      .name {
        grid-area: n;
        align-self: end;
      }
      .details {
        grid-area: details;
        min-width: 0;
        font-size: 12px;
        font-weight: 500;
        line-height: 1.25;
        color: ${gi("muted")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .st-running {
        color: ${gi("leafInk")};
        font-weight: 700;
      }
      /* Coral text stays bold. */
      .st-alarm {
        color: ${gi("alert")};
        font-weight: 700;
      }
    `];let Vs=Mn;q({type:Vs.cardType,name:"Boberopia Restart Button",description:"A container restart brick with Rebootle, its live state, cpu, memory and uptime"},Vs,S);function Ff(t,e){if(!t.entity||!e)return null;const i=e.attributes.options,n=t.options??(Array.isArray(i)?i:[]);return{entityId:t.entity,name:t.name||e.attributes.friendly_name||t.entity,state:e.state,stateText:e.state.replace(/_/g," "),dead:Pe(e.state),options:n.map(r=>{const o=String(r);return{value:o,text:o.replace(/_/g," "),current:o===e.state}})}}const Ws=class extends j{static getConfigForm(){return{schema:[I(),$("name"),$("min")],computeLabel:B,computeHelper:e=>e.name==="entity"?"Options are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["select","input_select"]);return{type:`custom:${this.cardType}`,entity:i??"select.example"}}validateConfig(e){if(e.options!=null&&!Array.isArray(e.options))throw new Error("options must be a list")}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:"auto"}}model(){return Ff(this.config,this.stateObj())}choose(e,i){qe(this.hass,e.split(".")[0],"select_option",{entity_id:e,option:i})}};Ws.cardType="";let Tf=Ws;const Rs=t=>C(x(t)),Ef="88px";function Lf(t,e){return t||e.startsWith("input_select.")?i=>i:me}function zf(t){return!t||t.dead?"offline":"happy"}const Fn=class Pa extends Tf{connectedCallback(){super.connectedCallback(),N()}head(e){const i=this.config.entity;return i?_(this.hass,{entity:i,cardType:Pa.cardType,creature:G(this.config),mood:zf(e)}):d}renderBody(){const e=this.model();if(!e)return m`<div class="head-row">${this.head(e)}<span class="none">No entity</span></div>`;const i=e.entityId,n=Lf(this.config.options!=null,i),r=e.options.find(s=>s.current),o=r?n(r.text):me(e.stateText);return m`<div class="head-row">
        ${this.head(e)}
        <span class="name" title=${e.name} ${Z({tap:()=>Ie(this,i)})}
          ><span class="small-name">${e.name}</span></span
        >
        <span class="current ${e.dead?"dead":""}" title=${o}>${o}</span>
      </div>
      <div
        class="seg"
        role="group"
        aria-label=${e.name}
        style=${H({"--boberopia-seg-min":this.config.min??Ef})}
      >
        ${e.options.map(s=>m`<button
              class="brick-btn ${e.dead?"off":s.current?"lit":"neutral"}"
              aria-pressed=${s.current?"true":"false"}
              ?disabled=${e.dead}
              ${Z({tap:()=>this.choose(i,s.value)})}
            >
              ${n(s.text)}
            </button>`)}
      </div>`}};Fn.cardType="boberopia-select",Fn.styles=[P,ge,ee,Be,M`
      ha-card {
        padding: 10px 12px 14px;
      }
      .head-row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) minmax(0, max-content);
        align-items: center;
        column-gap: 8px;
        margin-bottom: 10px;
        font-size: 14px;
      }
      .name {
        position: relative;
        min-width: 0;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      /*
       * The name is about 19px tall; an invisible band centred on it makes the tap target
       * 40px without moving anything.
       */
      .name::after {
        content: '';
        position: absolute;
        top: calc(50% - 20px);
        right: 0;
        left: 0;
        height: 40px;
      }
      /* The text inside clips with an ellipsis, so the band above is not clipped with it. */
      .name > .small-name {
        display: block;
      }
      .current {
        min-width: 0;
        font-weight: 600;
        color: ${Rs("skyDark")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* Coral text stays bold. */
      .current.dead,
      .none {
        color: ${Rs("alert")};
        font-weight: 700;
      }
      /* One brick per option, wrapping like the twin's segment grid. */
      .seg {
        display: grid;
        grid-template-columns: repeat(
          auto-fit,
          minmax(min(100%, var(--boberopia-seg-min, 88px)), 1fr)
        );
        gap: 10px 6px;
      }
      .seg .brick-btn {
        min-width: 0;
        padding: 6px 6px;
        font-size: 14px;
        line-height: 1.2;
        overflow-wrap: break-word;
      }
    `];let Ks=Fn;q({type:Ks.cardType,name:"Boberopia Select",description:"A wrapping row of option bricks with a creature head; the current one is butter"},Ks,S);function Lt(t,e){if(t==null||t==="")return e;const i=Number(t);return Number.isFinite(i)?i:e}function Xs(t){return t==null?5:Math.max(0,Lt(t,0))}function yi(t,e){const i=e?t==null?void 0:t.attributes[e]:t==null?void 0:t.state;if(i==null||i==="")return null;const n=typeof i=="number"?i:typeof i=="string"?parseFloat(i):NaN;return Number.isFinite(n)?n:null}function Sf(t,e,i){const n=Xs(i.tolerance);if(t===null)return{level:"off",off:0,verdict:"no-data"};if(e===null)return{level:"ok",off:0,verdict:"no-target"};const r=t-e,o=i.direction==="below"?Math.max(0,r):i.direction==="above"?Math.max(0,-r):Math.abs(r),s=o<=n?"ok":o<2*n?"warn":"bad",a=o<=n?"on-target":t>e?"above":"below";return{level:s,off:o,verdict:a}}function Nf(t,e,i,n){const r=yi(e,t.attribute||void 0),o=t.target===null||t.target===void 0?null:Lt(t.target,NaN);let s=o!==null&&!Number.isNaN(o)?o:yi(i,t.target_attribute||void 0),a=null;if(s===null&&t.target_attribute==="temperature"){const T=yi(i,"target_temp_low"),K=yi(i,"target_temp_high");T!==null&&K!==null&&(a=[T,K],s=(T+K)/2)}const c=Lt(t.min,0),h=Lt(t.max,100),f=a&&t.tolerance==null?Math.abs(a[1]-a[0])/2:Xs(t.tolerance),b=t.direction==="below"||t.direction==="above"?t.direction:"both",w=t.unit||((e==null?void 0:e.attributes.unit_of_measurement)??""),g=h-c,k=T=>g>0?+Math.max(0,Math.min(100,(T-c)/g*100)).toFixed(3):0,{level:E,verdict:Y}=Sf(r,s,{direction:b,tolerance:f}),V=T=>D(n,T,Lt(t.decimals,0));let Q=null;if(s!==null){const T=k(b==="below"?c:s-f),K=k(b==="above"?h:s+f);Q={left:T,width:+(K-T).toFixed(3)}}return{value:r,valueText:r===null?null:V(r),target:s,targetText:s===null?null:V(s),range:a?{lowText:V(a[0]),highText:V(a[1])}:null,unit:w,level:E,verdict:Y,minText:D(n,c),maxText:D(n,h),valuePos:r===null?null:k(r),targetPos:s===null?null:k(s),band:Q}}const Js=class extends j{static getConfigForm(){return{schema:[I(),I("target_entity"),$("title"),$("source"),$("attribute"),$("target_attribute"),Ce("target"),Ce("min"),Ce("max"),$("unit"),Ce("tolerance",{min:0}),Ce("decimals",{min:0,max:20}),yt("direction",["below","above","both"])],computeLabel:B}}static getStubConfig(e){return{type:`custom:${this.cardType}`,entity:J(e,["sensor"])??"sensor.example",target:50}}watchedEntities(){const e=this.config;return[e.entity,e.target_entity].filter(i=>!!i)}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}model(){const e=this.config;return Nf(e,this.stateObj(),this.stateObj(e.target_entity),this.hass)}};Js.cardType="";let Of=Js;const te=t=>C(x(t)),Df="I can't reach this device",jf=Object.freeze({"no-data":"No data","no-target":"No target","on-target":"On target",above:"Above target",below:"Below target"}),If=new Set(["heating","cooling","preheating","drying","defrosting"]),zt=t=>typeof t=="string"?t:void 0;function Bf(t,e,i,n,r){var o;const s=zt(i==null?void 0:i.attributes.friendly_name)||r,a=i==null?void 0:i.state;if(a===void 0||ne(a)==="offline")return{mood:"offline",bubble:a==="unknown"?null:`${s}: ${Df}`,walk:!1};const c=[i==null?void 0:i.attributes.hvac_action,n==null?void 0:n.attributes.hvac_action].map(zt);if(a==="off"||c.includes("off"))return{mood:"asleep",bubble:null,walk:!1};const h=((o=t.say)==null?void 0:o.call(t,{state:a,attrs:i==null?void 0:i.attributes,name:s}))??null;return h!==null||e.level==="bad"?{mood:"worried",bubble:h,walk:!1}:c.some(f=>f!==void 0&&If.has(f))?{mood:"busy",bubble:null,walk:!0}:{mood:e.value===null?"asleep":"happy",bubble:null,walk:!1}}const Tn=class Ha extends Of{connectedCallback(){super.connectedCallback(),N()}willUpdate(e){super.willUpdate(e),this.toggleAttribute("data-quiet",!this.config.entity)}resident(e,i){const n=zt(this.config.creature),r=n?le().find(s=>s.id===n):void 0;if(r)return r;const o=i==null?void 0:i.attributes;return X({cardType:Ha.cardType,domain:e.split(".")[0],deviceClass:zt(o==null?void 0:o.device_class),icon:zt(o==null?void 0:o.icon),entityId:e})}renderScale(e){const i=Bt[e.level];return m`<div class="scale">
      ${e.targetPos===null?d:m`<div class="tgt" style=${H({left:`${e.targetPos}%`})}>
              ▼ ${e.targetText}
            </div>`}
      <div class="energy">
        ${e.band===null?d:m`<div
                class="band"
                style=${H({left:`${e.band.left}%`,width:`${e.band.width}%`})}
              ></div>`}
        ${e.valuePos===null?d:m`<div
                class="fill"
                style=${H({width:`${e.valuePos}%`,background:pr[i]})}
              ></div>`}
        ${e.targetPos===null?d:m`<div class="tick" style=${H({left:`${e.targetPos}%`})}></div>`}
      </div>
    </div>`}renderBody(){const e=this.config,i=this.model(),n=Bt[i.level];let r=d;if(e.entity){const s=this.stateObj(),a=this.resident(e.entity,s),c=Bf(a,i,s,this.stateObj(e.target_entity),e.entity);r=he(a,c.mood,{walk:c.walk,bubble:c.bubble,cue:a.id==="thermole"&&i.value!==null?String(i.value):void 0})}const o=i.unit?m`<span class="sp-unit">${i.unit}</span>`:d;return m`${r}
      <div class="titled">
        ${st(e.title??"Setpoint",e.source)}
        <div class="sp-top">
          <div>
            <div class="sp-label">Now</div>
            <div class="sp-cur">${i.valueText??"--"}${i.valueText===null?d:o}</div>
          </div>
          <div class="sp-side">
            <div class="sp-label">Target</div>
            <div class="sp-tgt">
              ${i.targetText??"--"}${i.targetText===null?d:o}
            </div>
            ${i.range?m`<div class="sp-range">${i.range.lowText}–${i.range.highText}</div>`:d}
          </div>
        </div>
        ${this.renderScale(i)}
        <div class="sp-foot">
          <span class="sp-lo">${i.minText}</span>
          <span class="sp-verdict ${n}">${jf[i.verdict]}</span>
          <span class="sp-hi">${i.maxText}</span>
        </div>
      </div>`}};Tn.cardType="boberopia-setpoint",Tn.styles=[P,de,pe,ue,$t,re,M`
      /* A setpoint with no entity has no resident, so no headroom above it. */
      :host([data-quiet]) {
        padding-top: 0;
      }
      .sp-top {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 6px 12px;
      }
      .sp-label {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${te("muted")};
      }
      .sp-cur {
        font-size: 40px;
        font-weight: 700;
        line-height: 1.05;
      }
      .sp-unit {
        margin-inline-start: 3px;
        font-size: 15px;
        font-weight: 600;
        color: ${te("muted")};
      }
      .sp-side {
        margin-inline-start: auto;
        text-align: end;
      }
      .sp-tgt {
        font-size: 24px;
        font-weight: 700;
        line-height: 1.1;
        color: ${te("skyDark")};
      }
      .sp-range {
        font-size: 12px;
        color: ${te("muted")};
      }
      /* The scale: the energy track with the tolerance band, the value's fill and the flag. */
      .scale {
        position: relative;
        margin-top: 22px;
      }
      .scale .energy {
        position: relative;
        height: 18px;
      }
      .scale .band {
        position: absolute;
        top: 0;
        bottom: 0;
        background: ${te("mint")};
      }
      .scale .fill {
        position: relative;
      }
      .scale .tgt {
        position: absolute;
        bottom: calc(100% + 1px);
        transform: translateX(-50%);
        font-size: 12px;
        font-weight: 700;
        line-height: 1;
        white-space: nowrap;
        color: ${te("skyDark")};
      }
      .scale .tick {
        position: absolute;
        top: -3px;
        bottom: -3px;
        width: 3px;
        transform: translateX(-50%);
        background: ${te("outline")};
        border-radius: 2px;
      }
      .sp-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        font-size: 12px;
        color: ${te("muted")};
      }
      .sp-verdict {
        padding: 1px 10px;
        font-weight: 700;
        border: 2px solid ${te("outline")};
        border-radius: 999px;
        color: ${te("ink")};
        background: ${te("beige")};
        text-align: center;
      }
      .sp-verdict.fine {
        background: ${te("mint")};
      }
      .sp-verdict.watch {
        background: ${te("butter")};
      }
      .sp-verdict.alert {
        background: ${te("peach")};
        color: ${te("ink")};
      }
    `];let _s=Tn;q({type:_s.cardType,name:"Boberopia Setpoint",description:"A value against its target on a scale with a tolerance band, with Thermole"},_s,S);const qf=["switch","light","input_boolean","fan","siren"],Pf=["binary_sensor","sensor"],ea=t=>t.split(".")[0];function ta(t){const e=ea(t);return Pf.includes(e)?null:qf.includes(e)?[e,"toggle"]:["homeassistant","toggle"]}function Hf(t,e){const i={brightnessText:null,rgb:null};if(!t||ea(t.entity_id)!=="light"||t.state!=="on")return i;const n=t.attributes.brightness,r=t.attributes.rgb_color;return{brightnessText:typeof n=="number"&&n?D(e,Math.round(n/2.55),0):null,rgb:Array.isArray(r)&&r.every(o=>typeof o=="number")?r:null}}function Uf(t,e){var i;const n=t.entity?(i=e==null?void 0:e.states[t.entity])==null?void 0:i.state:void 0;return{label:t.label,tag:t.entity?{offline:Pe(n),state:n??"unavailable"}:null,buttons:t.buttons.map(r=>{const o=e==null?void 0:e.states[r.entity];return{label:r.label,entity:r.entity,infoEntity:r.hold_entity||r.entity,on:(o==null?void 0:o.state)==="on",dead:Pe(o==null?void 0:o.state),readOnly:ta(r.entity)===null,...Hf(o,e)}})}}const ia=class extends j{static getConfigForm(){return{schema:[$("title"),$("source"),$("min")],computeLabel:B,computeHelper:e=>e.name==="title"?"Rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["light","switch"])??"light.example";return{type:`custom:${this.cardType}`,rows:[{label:"LIGHTS",buttons:[{label:"MAIN",entity:i}]}]}}validateConfig(e){if(!Array.isArray(e.rows))throw new Error("rows must be a list");const i=e.rows;for(const n of i){if(!n||!Array.isArray(n.buttons))throw new Error("each row needs a buttons list");if(n.buttons.some(r=>!(r!=null&&r.entity)))throw new Error("each button needs an entity")}}watchedEntities(){const e=[];for(const i of this.config.rows){i.entity&&e.push(i.entity);for(const n of i.buttons)e.push(n.entity),n.hold_entity&&e.push(n.hold_entity)}return e}getCardSize(){return 1+this.config.rows.length}getGridOptions(){return{columns:12,rows:"auto"}}rowModels(){return this.config.rows.map(e=>Uf(e,this.hass))}tapButton(e){const i=ta(e.entity);i?qe(this.hass,i[0],i[1],{entity_id:e.entity}):this.holdButton(e)}holdButton(e){Ie(this,e.infoEntity)}};ia.cardType="";let Qf=ia;const De=t=>C(x(t)),Gf="I can't reach these switches",Zf=24;function Yf(t){return{brightness:t.brightnessText===null?"":` ${t.brightnessText}%`,rgb:t.rgb?`rgb(${t.rgb.join(",")})`:""}}function Vf(t){return t.offline?{cls:"offline",text:"Offline"}:{cls:"online",text:me(t.state)}}function Wf(t,e,i){const n=t.flatMap(r=>r.buttons);return n.length>0&&n.every(r=>r.dead)?{mood:"offline",bubble:n.every(r=>{var o;return((o=i==null?void 0:i.states[r.entity])==null?void 0:o.state)==="unknown"})?null:`${e}: ${Gf}`}:{mood:n.some(r=>!r.dead&&!r.readOnly&&r.on)?"happy":"asleep",bubble:null}}const En=t=>typeof t=="string"?t:void 0;function na(t,e){var i;const n=(i=t==null?void 0:t.states[e])==null?void 0:i.attributes,r={domain:e.split(".")[0],deviceClass:En(n==null?void 0:n.device_class),icon:En(n==null?void 0:n.icon),entityId:e},o=X(r);return o.matches(r)>0?o.id:"plugsy"}function Rf(t,e){let i;for(const[n,r]of e.entries()){const o=na(t,r);if(n>0&&o!==i)return;i=o}if(i!==void 0)return le().find(n=>n.id===i)}const Ln=class Hn extends Qf{connectedCallback(){super.connectedCallback(),N()}resident(e){const i=En(this.config.creature),n=i?le().find(o=>o.id===i):void 0;if(n)return n;const r=e.flatMap(o=>o.buttons.map(s=>s.entity));return Rf(this.hass,r)??X({cardType:Hn.cardType})}renderButton(e){const{brightness:i,rgb:n}=Yf(e),r=e.dead?"dead":e.on?"lit":"off";return m`<button
      class="brick-btn ${r} ${e.readOnly?"ro":""}"
      aria-pressed=${e.readOnly?d:e.on?"true":"false"}
      ?disabled=${e.dead}
      title=${e.entity}
      ${Z({tap:()=>this.tapButton(e),hold:()=>this.holdButton(e)})}
    >
      ${_(this.hass,{entity:e.entity,cardType:Hn.cardType,creature:na(this.hass,e.entity),size:Zf})}
      <span class="sw-text">${e.label}${i}</span>
      ${n?m`<span class="sw-dot" style=${H({background:n})}></span>`:d}
    </button>`}renderRow(e,i){const n=e.tag?Vf(e.tag):null;return m`<div class="sw-row">
      <div class="sw-head">
        <span class="sw-label">${e.label}</span>
        ${n?m`<span class="sw-tag ${n.cls}">${n.text}</span>`:d}
      </div>
      <div class="sw-seg" style=${H({"--boberopia-sw-min":i})}>
        ${Me(e.buttons,(r,o)=>`${o}:${r.entity}`,r=>this.renderButton(r))}
      </div>
    </div>`}renderBody(){const e=this.config,i=this.rowModels(),n=e.title??"Switchboard",r=Wf(i,n,this.hass),o=i.flatMap(s=>s.buttons).filter(s=>!s.readOnly&&!s.dead&&s.on).map(s=>s.entity);return m`${he(this.resident(i),r.mood,{bubble:r.bubble,active:o})}
      <div class="titled">
        ${st(n,e.source)}
        ${i.map(s=>this.renderRow(s,e.min??"64px"))}
      </div>`}};Ln.cardType="boberopia-switchboard",Ln.styles=[P,ge,de,pe,ue,ee,re,M`
      .sw-row {
        padding: 10px 0;
      }
      .sw-row + .sw-row {
        border-top: 2px dashed ${De("beige")};
      }
      .sw-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 4px 8px;
        margin-bottom: 8px;
      }
      .sw-label {
        min-width: 0;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${De("muted")};
        overflow-wrap: anywhere;
      }
      .sw-tag {
        padding: 0 10px;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.5;
        border: 2px solid ${De("outline")};
        border-radius: 999px;
        background: ${De("mint")};
      }
      .sw-tag.offline {
        background: ${De("cream")};
        color: ${De("alert")};
        font-weight: 700;
      }
      /* Few buttons stretch to fill the row (auto-fit), and none is wider than the row. */
      .sw-seg {
        display: grid;
        grid-template-columns: repeat(
          auto-fit,
          minmax(min(100%, var(--boberopia-sw-min, 64px)), 1fr)
        );
        gap: 12px 8px;
      }
      /* A toggle brick: the head on top, the label under it, the light's dot in a corner. */
      .sw-seg .brick-btn {
        position: relative;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        padding: 6px 6px 5px;
        font-size: 13px;
        line-height: 1.15;
        text-align: center;
      }
      .sw-text {
        max-width: 100%;
        overflow-wrap: break-word;
      }
      .brick-btn.ro {
        border-style: dashed;
      }
      .brick-btn.dead {
        background: ${De("beige")};
        color: ${De("muted")};
      }
      .brick-btn.dead .sw-text {
        text-decoration: line-through;
      }
      .sw-dot {
        position: absolute;
        top: 5px;
        right: 5px;
        width: 10px;
        height: 10px;
        border: 2px solid ${De("outline")};
        border-radius: 50%;
      }
    `];let ra=Ln;q({type:ra.cardType,name:"Boberopia Switchboard",description:"Rows of toggle bricks with a creature head each; tap toggles, hold opens the entity"},ra,S);const zn=["ok","warn","bad","off"],oa=["label","value","sub","level","icon","icon_color","icon_anim"];function Kf(t,e){if(t.level)return t.level;if(!t.entity)return"ok";if(!e||Pe(e.state))return"off";if(rt(t.bad_states).includes(e.state))return"bad";if(rt(t.good_states).includes(e.state))return"ok";const i=parseFloat(e.state);if(!Number.isNaN(i))if(t.invert){if(t.bad!=null&&i<=t.bad)return"bad";if(t.warn!=null&&i<=t.warn)return"warn"}else{if(t.bad!=null&&i>=t.bad)return"bad";if(t.warn!=null&&i>=t.warn)return"warn"}return"ok"}function Xf(t,e,i){let n;if(t.value!==void 0)n=t.value;else if(!e||Pe(e.state))n=null;else{const r=t.unit??e.attributes.unit_of_measurement??"";n=su(wo(i,e,t.decimals),r)}return{level:Kf(t,e),label:t.label??(e==null?void 0:e.attributes.friendly_name)??t.entity??"",value:n,sub:t.sub??""}}const sa=class extends j{constructor(){super(...arguments),this.templates=Object.fromEntries(oa.map(e=>[e,new Ct(this,()=>({hass:this.hass,template:this.templateOf(e)}))]))}static getConfigForm(){return{schema:[I(),$("label"),$("sub"),$("unit"),Ce("decimals",{min:0,max:6,step:1}),Ce("warn"),Ce("bad"),Jt("invert"),nt(),$("icon_color"),yt("icon_anim",["spin","float","pulse"]),Ae("tap_action")],computeLabel:B}}static getStubConfig(e){const i=Ii(e,["sensor"]);return{type:`custom:${this.cardType}`,...i?{entity:i}:{},label:"Tile"}}templateOf(e){var i;const n=(i=this.maybeConfig)==null?void 0:i[e];return Xi(n)?n:void 0}resolved(){const e={...this.config},i=e;for(const n of oa)this.templateOf(n)!==void 0&&(i[n]=this.templates[n].value.trim());return this.templateOf("level")!==void 0&&!zn.includes(e.level??"off")&&(e.level="off"),e}validateConfig(e){const i=e.level;if(i!==void 0&&!Xi(i)&&!zn.includes(i))throw new Error(`level must be one of ${zn.join(", ")} (got ${JSON.stringify(i)})`)}defaultActions(){return{tap_action:{action:"more-info"}}}getGridOptions(){return{columns:6,rows:2}}model(e=this.resolved()){return Xf(e,this.stateObj(),this.hass)}};sa.cardType="";let Jf=sa;const Te=t=>C(x(t)),_f=Object.freeze({ok:"Fine",warn:"Keep an eye",bad:"Needs you",off:"Off"});function eb(t,e,i){return t==="ok"?"happy":t==="warn"||t==="bad"?"worried":i&&ne(e)==="offline"?"offline":"asleep"}const Sn=class Ua extends Jf{connectedCallback(){super.connectedCallback(),N()}cardClass(){return`lv-${this.model().level}`}cardStyle(){return ti(this.resolved().icon_color)}renderBody(){var e;const i=this.resolved(),n=this.model(i),r=_(this.hass,{entity:i.entity,icon:i.icon||void 0,cardType:Ua.cardType,creature:G(i),mood:eb(n.level,(e=this.stateObj())==null?void 0:e.state,i.entity)});return m`<span class="bar"></span>
      <div class="top">
        ${r}
        <span class="label small-name" title=${n.label}>${n.label}</span>
      </div>
      <div class="value ${n.value===null?"missing":""}" title=${n.value??"--"}>
        ${n.value??"--"}
      </div>
      <div class="sub" title=${n.sub||d}>${n.sub}</div>
      <span class="sr">${_f[n.level]}</span>`}};Sn.cardType="boberopia-tile",Sn.styles=[P,ee,Be,M`
      /* A column centred vertically, so a tile taller than its content keeps it in the middle. */
      ha-card {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2px;
        min-height: 78px;
        padding: 8px 10px 8px 18px;
        overflow: hidden;
      }
      ha-card.hold {
        cursor: pointer;
      }
      /* The level bar inside the left edge, outlined on its right. */
      .bar {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 7px;
        background: ${Te("butter")};
        border-right: 3px solid ${Te("outline")};
      }
      .lv-warn .bar {
        background: ${Te("watch")};
      }
      .lv-bad .bar {
        background: ${Te("alert")};
      }
      .lv-off .bar {
        background: ${Te("beige")};
      }
      .top {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        column-gap: 6px;
      }
      .label {
        font-size: 12px;
        letter-spacing: 0.04em;
        color: var(--boberopia-accent, ${Te("muted")});
      }
      .value {
        min-width: 0;
        font-size: 19px;
        font-weight: 700;
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lv-warn .value {
        color: ${Te("heatInk")};
      }
      /* Coral text stays bold. */
      .lv-bad .value {
        color: ${Te("alert")};
        font-weight: 700;
      }
      .value.missing {
        color: ${Te("muted")};
      }
      .sub {
        min-height: 1.3em;
        font-size: 12px;
        color: ${Te("muted")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `];let aa=Sn;q({type:aa.cardType,name:"Boberopia Tile",description:"A status tile with a creature head, its value and a level bar on the edge"},aa,S);const Nn=t=>t??[],On=(t,e)=>e&&oi(t,t==null?void 0:t.states[e])||void 0,la=(t,e,i)=>{var n;const r=e?(n=t==null?void 0:t.states[e])==null?void 0:n.attributes[i]:void 0;return typeof r=="number"?r?D(t,r):void 0:r&&typeof r=="string"?r:void 0};function tb(t,e){const i=e??{};return i.text||(i.attribute?la(t,i.entity,i.attribute):On(t,i.entity))||null}function ib(t,e){const i=e??{};return[i.sub,On(t,i.sub_entity),...Nn(i.sub_attributes).map(n=>n?la(t,i.entity,n):void 0)].filter(n=>!!n)}function ca(t,e){const i=e??null;return{title:(i==null?void 0:i.title)??"",value:tb(t,i),subParts:ib(t,i)}}function nb(t,e){const i=Nn(t.routes).filter(n=>n!==null).map(n=>({route:n,up:On(e,n.ok_entity)==="on",from:ca(e,n.from),to:ca(e,n.to)}));return{routes:i,down:i.filter(n=>!n.up).length}}const da=class extends j{static getConfigForm(){return{schema:[$("title"),$("note")],computeLabel:B,computeHelper:e=>e.name==="title"?"Routes are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["binary_sensor"]);return{type:`custom:${this.cardType}`,title:"UPLINK.TRACE",routes:[{ok_entity:i??"binary_sensor.internet_ok",label:"CLEARNET",from:{title:"NODE",text:"home"},to:{title:"WAN",text:"internet"}}]}}validateConfig(e){if(e.routes!=null&&!Array.isArray(e.routes))throw new Error("routes must be a list")}watchedEntities(){const e=[];for(const i of Nn(this.config.routes))if(i){e.push(i.ok_entity);for(const n of[i.from,i.to])e.push(n==null?void 0:n.entity,n==null?void 0:n.sub_entity)}return e.filter(i=>!!i)}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}linkModel(){return nb(this.config,this.hass)}};da.cardType="";let rb=da;const fe=t=>C(x(t)),ob="I can't reach this device",sb="Link broken",ab=t=>t.value??"--",lb=t=>t.subParts.join(" \xB7 "),cb=t=>t?`${t} ${t===1?"link":"links"} down`:"All links up";function db(t){var e;return{cls:t.cls||"g",wire:_t(((e=t.color)==null?void 0:e.trim())||void 0)??x("leafInk")}}const Dn=t=>typeof t=="string"?t:void 0;function pa(t,e){var i;return e.label||Dn((i=t==null?void 0:t.states[e.ok_entity])==null?void 0:i.attributes.friendly_name)||e.ok_entity}function pb(t,e,i){var n,r;const o=h=>i==null?void 0:i.states[h.route.ok_entity],s=h=>{var f;return ne((f=o(h))==null?void 0:f.state)==="offline"};if(e.length&&e.every(s)){const h=e[0];return{mood:"offline",bubble:((n=o(h))==null?void 0:n.state)==="unknown"?null:`${pa(i,h.route)}: ${ob}`}}const a=e.filter(h=>!h.up);if(!a.length)return{mood:"happy",bubble:null};let c=null;for(const h of a){const f=o(h);if(!s(h)&&(c=((r=t.say)==null?void 0:r.call(t,{state:f==null?void 0:f.state,attrs:f==null?void 0:f.attributes,name:pa(i,h.route)}))??null,c!==null))break}return{mood:"worried",bubble:c}}const jn=class Qa extends rb{connectedCallback(){super.connectedCallback(),N()}resident(){var e,i,n;const r=G(this.config),o=r?le().find(c=>c.id===r):void 0;if(o)return o;const s=(e=(this.config.routes??[]).find(c=>c==null?void 0:c.ok_entity))==null?void 0:e.ok_entity,a=s?(n=(i=this.hass)==null?void 0:i.states[s])==null?void 0:n.attributes:void 0;return X({cardType:Qa.cardType,domain:s==null?void 0:s.split(".")[0],deviceClass:Dn(a==null?void 0:a.device_class),icon:Dn(a==null?void 0:a.icon),entityId:s})}renderNode(e,i,n){const r=ab(e),o=lb(e);return m`<div class="node ${n?"down":""}">
      ${e.title?m`<div class="nt">${e.title}</div>`:d}
      <div class="nx ${i} ell" title=${r}>${r}</div>
      <div class="ns ell" title=${o}>${o}</div>
    </div>`}renderRoute(e){const{route:i,up:n}=e,{cls:r,wire:o}=db(i),s=n?i.label??"":sb;return m`<div class="route ${n?"up":"down"}">
      ${this.renderNode(e.from,r,!1)}
      <div class="link">
        <div
          class="wire ${n?"flow":"broken"}"
          style=${H(n?{"--boberopia-wire":o}:{})}
        >
          ${n?m`<span class="pk"></span><span class="pk late"></span>`:d}
        </div>
        <div class="tag ${n?"":"r alarm"}" title=${s}>${s}</div>
      </div>
      ${this.renderNode(e.to,n?r:"r",!n)}
    </div>`}renderBody(){const e=this.config,{routes:i,down:n}=this.linkModel(),r=this.resident(),o=pb(r,i,this.hass);return m`${he(r,o.mood,{walk:!1,bubble:o.bubble})}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title??"Uplink"}</span>
          <span class="source verdict"
            ><span class="${n?"r alarm":"g"}">${cb(n)}</span></span
          >
        </div>
        ${Me(i,(s,a)=>`${a}:${s.route.ok_entity}`,s=>this.renderRoute(s))}
        ${e.note?m`<div class="note ell" title=${e.note}>${e.note}</div>`:d}
      </div>`}};jn.cardType="boberopia-uplink",jn.styles=[P,de,pe,ue,ze,re,M`
      /* A little more room on top, so the resident's bubble clears the title. */
      ha-card {
        padding: 22px 14px 12px;
      }
      .verdict .g,
      .verdict .r {
        font-weight: 700;
      }
      .route {
        display: flex;
        align-items: center;
        min-width: 0;
        margin: 4px 0 12px;
      }
      .route:last-of-type {
        margin-bottom: 4px;
      }
      /* A node is a small brick: white, a thin outline and a short solid shadow. */
      .node {
        display: grid;
        flex: 0 1 40%;
        min-width: 0;
        box-sizing: border-box;
        padding: 6px 10px;
        background: #ffffff;
        border: 2px solid ${fe("outline")};
        border-radius: 10px;
        box-shadow: 0 3px 0 ${fe("outline")};
      }
      .node.down {
        background: ${fe("peach")};
      }
      .nt {
        min-width: 0;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: ${fe("muted")};
        overflow-wrap: anywhere;
      }
      .nx {
        font-size: 15px;
        font-weight: 700;
        line-height: 1.25;
      }
      /* The colour classes set their own weight; values stay bold, coral too. */
      .nx.g,
      .nx.c,
      .nx.a,
      .nx.r,
      .nx.w {
        font-weight: 700;
      }
      .ns {
        font-size: 12px;
        font-weight: 500;
        color: ${fe("muted")};
      }
      .ns:empty {
        display: none;
      }
      .link {
        position: relative;
        flex: 1 1 auto;
        min-width: 56px;
        height: 34px;
        margin: 0 6px;
      }
      /* The wire: a rounded bar in the route's colour (--boberopia-wire). */
      .wire {
        position: absolute;
        left: 0;
        right: 0;
        top: 20px;
        height: 8px;
        box-sizing: border-box;
        border: 2px solid ${fe("outline")};
        border-radius: 999px;
        background: var(--boberopia-wire, #3f8a3d);
        overflow: hidden;
      }
      .wire.broken {
        border: none;
        border-radius: 0;
        background: repeating-linear-gradient(90deg, ${fe("alert")} 0 6px, transparent 6px 12px);
      }
      /* The packets: a box as long as the wire whose left end carries a white dot. */
      .pk {
        position: absolute;
        inset: 0;
      }
      .pk::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #ffffff;
      }
      /* Still (reduced motion, or a broken wire), the packets are not drawn at all. */
      .pk {
        opacity: 0;
      }
      .tag {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        font-size: 11px;
        font-weight: 600;
        text-align: center;
        color: ${fe("muted")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* Coral text stays bold. */
      .tag.r {
        color: ${fe("alert")};
        font-weight: 700;
      }
      .note {
        margin-top: 8px;
        padding-top: 8px;
        border-top: 2px dashed ${fe("beige")};
        font-size: 12px;
        font-weight: 500;
        color: ${fe("muted")};
      }
      @media (prefers-reduced-motion: no-preference) {
        .wire.flow .pk {
          animation: boberopia-packet 1.6s linear infinite;
        }
        .wire.flow .pk.late {
          animation-delay: -0.8s;
        }
        @keyframes boberopia-packet {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 1;
          }
        }
        @keyframes boberopia-packet-v {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(100%);
            opacity: 1;
          }
        }
      }
      /* Narrow: each route stands upright, the wire runs down between its nodes. */
      @container (max-width: 459px) {
        .route {
          flex-direction: column;
          align-items: stretch;
        }
        .node {
          flex: 1 1 auto;
        }
        .link {
          height: 46px;
          min-width: 0;
          margin: 3px 0;
        }
        .wire {
          left: calc(50% - 4px);
          right: auto;
          top: 0;
          bottom: 0;
          width: 8px;
          height: auto;
        }
        .wire.broken {
          left: calc(50% - 2px);
          width: 4px;
          background: repeating-linear-gradient(180deg, ${fe("alert")} 0 6px, transparent 6px 12px);
        }
        .tag {
          top: 50%;
          left: calc(50% + 14px);
          right: 0;
          transform: translateY(-50%);
          text-align: start;
        }
        @media (prefers-reduced-motion: no-preference) {
          .wire.flow .pk {
            animation-name: boberopia-packet-v;
          }
        }
      }
    `];let ua=jn;q({type:ua.cardType,name:"Boberopia Uplink",description:"Routes between two nodes on a wire that breaks when the link drops, with Wiffle"},ua,S);const ub={start:"start",pause:"pause",dock:"return_to_base",stop:"stop",locate:"locate"};function ha(t,e){const i=t==="unavailable"||t==="unknown",n=t==="cleaning"||t==="mopping",r=t.includes("return"),o=t==="docked"||t==="charging",s=t==="error"||t==="problem",a=i?"offline":s?"error":n?"cleaning":r?"returning":o?"docked":"other",c=e===null||Number.isNaN(e)?"off":e<=15?"bad":e<=35?"warn":"ok";return{cleaning:n,returning:r,docked:o,err:s,dead:i,status:a,batteryLevel:c,disabled:{start:i||n,pause:i||!n&&!r,dock:i||o,stop:i||o,locate:i}}}function hb(t,e,i,n,r){if(!t.entity||!e)return null;const o=t.battery_entity?i==null?void 0:i.state:e.attributes.battery_level,s=typeof o=="string"||typeof o=="number"?parseFloat(String(o)):NaN,a=Number.isNaN(s)?null:s;return{...ha(e.state,a),entityId:t.entity,state:e.state,battery:a,batteryText:a===null?null:D(r,Math.round(a),0),charging:(n==null?void 0:n.state)||null,locate:!!t.locate}}const ma=class extends j{static getConfigForm(){return{schema:[{name:"entity",selector:{entity:{domain:"vacuum"}}},$("title"),$("source"),I("battery_entity"),I("charging_entity"),Jt("locate")],computeLabel:B}}static getStubConfig(e){const i=J(e,["vacuum"]);return{type:`custom:${this.cardType}`,entity:i??"vacuum.example"}}getCardSize(){return 4}getGridOptions(){return{columns:12,rows:"auto"}}watchedEntities(){const e=this.config;return[e.entity,e.battery_entity,e.charging_entity].filter(i=>!!i)}model(){const e=this.config;return hb(e,this.stateObj(),this.stateObj(e.battery_entity),this.stateObj(e.charging_entity),this.hass)}command(e,i){e.disabled[i]||qe(this.hass,"vacuum",ub[i],{entity_id:e.entityId})}};ma.cardType="";let mb=ma;const Ee=t=>C(x(t)),fb="I can't reach this device",fa=t=>me(t.replace(/_/g," ")),bb=t=>t.dead?"Offline":fa(t.state),gb=t=>t.batteryText===null?"--":`${t.batteryText}%`,yb=t=>t.cleaning?"3":"1.6",wb=Object.freeze([{cmd:"start",glyph:"\u25B6",word:"Start",fill:"go",on:t=>t.cleaning},{cmd:"pause",glyph:"\u275A\u275A",word:"Pause",fill:"neutral",on:t=>t.state==="paused"},{cmd:"dock",glyph:"\u2302",word:"Dock",fill:"neutral",on:t=>t.returning||t.docked},{cmd:"stop",glyph:"\u25A0",word:"Stop",fill:"neutral",on:()=>!1},{cmd:"locate",glyph:"\u25CE",word:"Locate",fill:"neutral",on:()=>!1}]),wi=t=>typeof t=="string"?t:void 0;function $b(t,e,i){var n;const r=wi(e==null?void 0:e.attributes.friendly_name)||i,o=e==null?void 0:e.state;if(o===void 0||ne(o)==="offline")return{mood:"offline",bubble:o==="unknown"?null:`${r}: ${fb}`,walk:!1};const s=((n=t.say)==null?void 0:n.call(t,{state:o,attrs:e==null?void 0:e.attributes,name:r}))??null,{status:a}=ha(o,null);if(s!==null||a==="error")return{mood:"worried",bubble:s,walk:!1};switch(a){case"cleaning":case"returning":return{mood:"busy",bubble:null,walk:!0};case"docked":return{mood:"asleep",bubble:null,walk:!1};default:return{mood:"happy",bubble:null,walk:!1}}}const xb=[[30,36],[68,30],[72,62],[34,66],[56,44]],ba="#D9D2C8",ga="#B9AFA3",St="#5A4636",kb="#BFAE9C",In=class Ga extends mb{connectedCallback(){super.connectedCallback(),N()}resident(e,i){const n=wi(this.config.creature),r=n?le().find(s=>s.id===n):void 0;if(r)return r;const o=i==null?void 0:i.attributes;return X({cardType:Ga.cardType,domain:e.split(".")[0],deviceClass:wi(o==null?void 0:o.device_class),icon:wi(o==null?void 0:o.icon),entityId:e})}puck(e,i,n){return u`<g class="puck">
      <circle cx=${e} cy=${i} r="10" fill=${n?ba:x("butter")} stroke=${St}
        stroke-width="3"></circle>
      <circle cx=${e} cy=${i-1} r="4.5" fill=${n?ga:x("cream")} stroke=${St}
        stroke-width="2"></circle>
    </g>`}renderTile(e){const i=!e||e.dead,n=!!e&&(e.cleaning||e.returning),r=!!(e!=null&&e.docked),o=i?"offline":e.err?"error":n?"moving":"still",s=H({"--boberopia-lap":e&&n?`${yb(e)}s`:void 0});return m`<div class="tile ${o}" style=${s} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="48"
          r="34"
          fill=${i?ba:x("skyLight")}
          stroke=${St}
          stroke-width="2.5"
        ></circle>
        <circle
          cx="50"
          cy="48"
          r="24"
          fill="none"
          stroke=${St}
          stroke-opacity="0.25"
          stroke-width="2"
          stroke-dasharray="3 4"
        ></circle>
        ${n?xb.map(([a,c],h)=>u`<circle class="crumb" cx=${a} cy=${c} r="2.4" fill=${kb}
                    style=${H({animationDelay:`${(h*.37).toFixed(2)}s`})}></circle>`):d}
        <rect
          x="36"
          y="84"
          width="28"
          height="9"
          rx="4.5"
          fill=${i?ga:x("mint")}
          stroke=${St}
          stroke-width="2.5"
        ></rect>
        ${n?u`<g class="orbit">${this.puck(50,24,!1)}</g>`:this.puck(50,r?74:48,i)}
      </svg>
    </div>`}renderCommands(e){const i=wb.filter(n=>n.cmd!=="locate"||e.locate);return m`<div class="commands" role="group" aria-label="Commands">
      ${i.map(n=>{const r=n.on(e);return m`<button
          class="brick-btn cmd ${n.cmd} ${r?"lit":n.fill}"
          aria-pressed=${r?"true":"false"}
          ?disabled=${e.disabled[n.cmd]}
          ${Z({tap:()=>this.command(e,n.cmd)})}
        >
          <span class="glyph" aria-hidden="true">${n.glyph}</span>
          <span class="word">${n.word}</span>
        </button>`})}
    </div>`}renderBody(){const e=this.config,i=e.entity,n=this.model();let r=d;if(i){const a=this.stateObj(),c=this.resident(i,a),h=$b(c,a,i);r=he(c,h.mood,{walk:h.walk,bubble:h.bubble})}const o=i?m`<span class="source link" ${Z({tap:()=>Ie(this,i)})}
          >${e.source||i} ⋯</span
        >`:d,s=(n==null?void 0:n.status)??"offline";return m`${r}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title??"Vacuum"}</span>
          ${o}
        </div>
        <div class="vac-main">
          ${this.renderTile(n)}
          <div class="vac-info">
            <div class="label">Status</div>
            <div class="status ${s}">${n?bb(n):"No entity"}</div>
            ${n!=null&&n.charging?m`<div class="chg">${fa(n.charging)}</div>`:d}
          </div>
        </div>
        ${n?m`<div class="battery">
                  ${ai({pct:n.battery,level:Bt[n.batteryLevel],label:"Battery",valueText:gb(n)})}
                </div>
                ${this.renderCommands(n)}`:d}
      </div>`}};In.cardType="boberopia-vacuum",In.styles=[P,ge,$t,de,pe,ue,re,M`
      .link {
        position: relative;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      /*
       * The source link is about 17px tall; an invisible band centred on it makes the tap target
       * 40px without moving anything.
       */
      .link::after {
        content: '';
        position: absolute;
        top: calc(50% - 20px);
        right: 0;
        left: 0;
        height: 40px;
      }
      .vac-main {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .tile {
        flex: none;
        width: 92px;
        height: 92px;
        border: 3px solid ${Ee("outline")};
        border-radius: 12px;
        background: ${Ee("leaf")};
        box-shadow: 0 4px 0 ${Ee("outline")};
        box-sizing: border-box;
        overflow: hidden;
      }
      .tile.offline {
        background: ${Ee("beige")};
      }
      .tile.error {
        background: ${Ee("peach")};
      }
      .tile svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .orbit {
        transform-origin: 50px 50px;
        transform-box: view-box;
      }
      .vac-info {
        min-width: 0;
        flex: 1 1 auto;
      }
      .label {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${Ee("muted")};
      }
      .status {
        font-size: 24px;
        font-weight: 700;
        line-height: 1.15;
        overflow-wrap: anywhere;
      }
      .status.offline,
      .status.error {
        color: ${Ee("alert")};
        font-weight: 700;
      }
      .status.returning {
        color: ${Ee("skyDark")};
      }
      .status.docked,
      .status.cleaning {
        color: ${Ee("leafInk")};
      }
      .chg {
        font-size: 15px;
        font-weight: 600;
        color: ${Ee("muted")};
        overflow-wrap: anywhere;
      }
      .battery {
        margin-top: 14px;
      }
      /* One brick per command, wrapping like the fan's speed bricks. */
      .commands {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 44px), 1fr));
        gap: 10px 6px;
        min-width: 0;
        margin-top: 16px;
      }
      .commands .brick-btn {
        min-width: 0;
        flex-direction: column;
        gap: 0;
        padding: 4px 2px;
        font-size: 13px;
        line-height: 1.1;
      }
      .commands .word {
        max-width: 100%;
        overflow-wrap: anywhere;
      }
      @media (prefers-reduced-motion: no-preference) {
        .tile.moving .orbit {
          animation: boberopia-vacuum-lap 3s linear infinite;
          animation-duration: var(--boberopia-lap, 3s);
        }
        .tile.moving .crumb {
          animation: boberopia-vacuum-crumb 1.85s ease-in-out infinite;
        }
        @keyframes boberopia-vacuum-lap {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes boberopia-vacuum-crumb {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.15;
          }
        }
      }
    `];let ya=In;q({type:ya.cardType,name:"Boberopia Vacuum",description:"A robot vacuum lapping its floor tile, a battery bar and command bricks, with Scuttlebot"},ya,S);const wa=["control","fan","cover","vacuum","climate","select","number","camera","image","measure","binary","text"],vb=new Map(Object.entries({light:"control",switch:"control",input_boolean:"control",fan:"fan",cover:"cover",vacuum:"vacuum",climate:"climate",select:"select",input_select:"select",number:"number",input_number:"number",camera:"camera",image:"image",binary_sensor:"binary"}));function Cb(t,e){const i=t.split(".")[0]??"";if(i==="sensor"){const n=e==null?void 0:e.attributes;return R(n)&&(n.unit_of_measurement!=null||n.state_class!=null)?"measure":"text"}return vb.get(i)}const Je=t=>typeof t=="string"&&t!==""?t:void 0;function $i(t){return R(t)?t:{}}function Ab(t,e){return(R(e.attributes)?Je(e.attributes.friendly_name):void 0)??t.slice(t.indexOf(".")+1)}function Mb(t,e){const i=$i(t.entities),n=$i(t.devices),r=$i(t.areas),o=$i(t.states),s=new Map,a=[];for(const[f,b]of Object.entries(o)){if(!R(b))continue;const w=Cb(f,b);if(!w)continue;const g=i[f];let k;if(R(g)){if(g.hidden===!0||g.entity_category==="config"||g.entity_category==="diagnostic")continue;if(k=Je(g.area_id),!k){const Q=Je(g.device_id),T=Q?n[Q]:void 0;k=R(T)?Je(T.area_id):void 0}}const E={entity_id:f,name:Ab(f,b),kind:w},Y=R(b.attributes)?Je(b.attributes.device_class):void 0;if(Y&&(E.device_class=Y),w==="climate"&&R(b.attributes)){const{min_temp:Q,max_temp:T}=b.attributes;typeof Q=="number"&&typeof T=="number"&&Object.assign(E,{min:Q,max:T})}const V=k?r[k]:void 0;if(k&&R(V)){const Q=s.get(k);Q?Q.push(E):s.set(k,[E])}else a.push(E)}const c=f=>f.sort((b,w)=>wa.indexOf(b.kind)-wa.indexOf(w.kind)||b.name.localeCompare(w.name)),h=[];for(const[f,b]of s){const w=r[f],g={id:f,name:Je(w.name)??f,entities:c(b)},k=Je(w.icon);k&&(g.icon=k),h.push(g)}return h.sort((f,b)=>f.name.localeCompare(b.name)),{areas:h,other:{id:"other",name:e,other:!0,entities:c(a)}}}const Fb=new Set(["battery","carbon_monoxide","gas","moisture","problem","safety","smoke","tamper"]),Tb=/^[a-z0-9_]+$/,Bn=4;function qn(t){return/\{\{|\{%|\{#/.test(t)?`{{ ${JSON.stringify(t)} }}`:t}const Eb=(t,e)=>({type:`custom:${e}-panel`,title:t});function $a(t,e,i){const n={type:`custom:${i}-header`,prompt:t.prompt,command:e},r={...n,...t.headerExtras,...n};return{type:"grid",column_span:Bn,cards:[r]}}const Lb=(t,e,i)=>({type:"grid",cards:[Eb(t,i),...e]});function zb(t,e){const i={type:`custom:${e}-tile`,entity:t.entity_id,label:qn(t.name)};return t.device_class&&Fb.has(t.device_class)&&(i.good_states=["off"],i.bad_states=["on"]),i}function Sb(t){const e={entity:t.entity_id,label:t.name};return t.device_class==="timestamp"&&(e.format="ago"),e}const xi=t=>e=>({type:t,entity:e.entity_id});function Nb(t,e,i,n){const r=(...f)=>t.filter(b=>f.includes(b.kind)),o=[],s=(f,b)=>{b.length>0&&o.push(Lb(f,b,i))};s(n.sections.controls,r("control","select","number").map(f=>xi(`custom:${i}-${f.kind}`)(f))),s(n.sections.climate,r("climate").map(f=>({type:`custom:${i}-setpoint`,entity:f.entity_id,target_entity:f.entity_id,attribute:"current_temperature",target_attribute:"temperature",title:n.climateTitle(f.name),...e.unit?{unit:e.unit}:{},...f.min!==void 0&&f.max!==void 0?{min:f.min,max:f.max}:{}}))),s(n.sections.fansVacuums,[...r("fan").map(xi(`custom:${i}-fan`)),...r("vacuum").map(xi(`custom:${i}-vacuum`))]);const a=r("cover");s(n.sections.covers,a.length>0?[{type:`custom:${i}-covers`,rows:a.map(f=>({label:f.name,entity:f.entity_id}))}]:[]);const c=r("text");s(n.sections.sensors,[...r("measure").map(f=>({type:`custom:${i}-tile`,entity:f.entity_id,label:qn(f.name)})),...r("binary").map(f=>zb(f,i)),...c.length>0?[{type:`custom:${i}-kv`,rows:c.map(Sb)}]:[]]);const h=r("image");return s(n.sections.cameras,[...r("camera").map(xi(`custom:${i}-camera`)),...h.length>0?[{type:`custom:${i}-gallery`,images:h.map(f=>({entity:f.entity_id,label:f.name}))}]:[]]),o}const xa=t=>t.other?"other":`area-${t.id}`;function ka(t,e,i,n){const r={title:t.name,path:xa(t),type:"sections",max_columns:Bn,sections:[$a(e,n.groupCommand(t.id),i),...Nb(t.entities,e,i,n)]};return t.icon&&(r.icon=t.icon),r}function Ob(t,e,i){const n=t.entities.length,r=i.entityCount(n),o=xa(t),s=!t.other&&Tb.test(t.id)?i.areaSummary(`{{ area_entities('${t.id}') | select('match', '(light|switch|fan)\\\\.') | select('is_state', 'on') | list | count }}`,r):r;return{type:`custom:${e}-panel`,title:qn(t.name),body:s,tap_action:{action:"navigate",navigation_path:o}}}function Db(t,e,i,n,r){const o=e.entities.length>0?[...t,e]:t,s=o.length>0?o.map(a=>Ob(a,n,r)):[{type:`custom:${n}-panel`,title:r.noDevices.title,body:r.noDevices.body}];return{title:r.homeTitle,path:"home",type:"sections",max_columns:Bn,sections:[$a(i,r.homeCommand,n),{type:"grid",cards:s}]}}function jb(t){const{type:e,cardPrefix:i,docsUrl:n,name:r,description:o,copy:s,headerExtras:a}=t,c=`ll-strategy-dashboard-${e}`;customElements.get(c)||customElements.define(c,class extends HTMLElement{static async generate(f,b){var w,g;const k=typeof f.prompt=="string"&&f.prompt!==""?f.prompt:s.prompt,E=(g=(w=b.config)==null?void 0:w.unit_system)==null?void 0:g.temperature,Y={prompt:k,...typeof E=="string"&&E!==""?{unit:E}:{},...a?{headerExtras:a}:{}},{areas:V,other:Q}=Mb(b,s.otherName),T=[Db(V,Q,Y,i,s),...V.map(K=>ka(K,Y,i,s))];return Q.entities.length>0&&T.push(ka(Q,Y,i,s)),Promise.resolve({title:r,views:T})}});const h=window.customStrategies??(window.customStrategies=[]);h.some(f=>f.type===e)||h.push({type:e,strategyType:"dashboard",name:r,description:o,documentationURL:`${n}#strategy`})}const Ib={prompt:"Welcome home",homeTitle:"Home",otherName:"Other",homeCommand:"Everything at a glance",groupCommand:t=>t==="other"?"Odds and ends":He(t),sections:{controls:"Switches and lights",climate:"Climate",fansVacuums:"Fans and vacuums",covers:"Shutters",sensors:"Sensors",cameras:"Cameras"},climateTitle:t=>t,entityCount:t=>`${t} ${t===1?"thing":"things"}`,areaSummary:(t,e)=>`${t} awake \xB7 ${e}`,noDevices:{title:"Nothing here yet",body:"Add some devices or areas in Home Assistant, then reload this dashboard."}};jb({type:"boberopia",cardPrefix:"boberopia",docsUrl:S,name:"Boberopia",description:"A cozy dashboard built from your areas and devices",copy:Ib,headerExtras:{sweep:!0}}),N(),console.info("BOBEROPIA-CARDS 1.1.0");
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
